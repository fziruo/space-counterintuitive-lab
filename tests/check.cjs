/* Optional browser checks. The lab itself has no runtime dependencies. */
const assert = require("node:assert/strict");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  try {
    const page = await browser.newPage({ viewport: {width: 1360, height: 850} });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.context().setOffline(true);

    // Advance the real animation callbacks on a controlled clock, without sleeping.
    await page.addInitScript(() => {
      const frames = new Map();
      let id = 0;
      window.requestAnimationFrame = cb => { frames.set(++id, cb); return id; };
      window.cancelAnimationFrame = i => frames.delete(i);
      window.advance = (count = 650, dt = 40) => {
        let now = performance.now();
        while (count-- && frames.size) {
          const batch = [...frames.values()];
          frames.clear();
          now += dt;
          batch.forEach(cb => cb(now));
        }
      };
    });
    await page.goto(pathToFileURL(resolve(__dirname, "../index.html")).href);
    const pages = await page.locator(".exp-card").evaluateAll(links => links.map(a => a.href));
    assert.equal(pages.length, 8);
    for (const [index, url] of pages.entries()) {
      await page.goto(url);
      assert.equal(await page.locator("canvas").count(), 1);
      assert.ok(await page.locator(".sources a").count());
      const results = await page.evaluate(i => {
        const click = sel => document.querySelector(sel).click();
        const input = (sel, v) => {
          const el = document.querySelector(sel);
          el.value = v;
          el.dispatchEvent(new Event("input"));
        };
        const checks = [];
        function check(ok, note) {
          if (!ok) throw new Error(note);
          checks.push(note);
        }
        if (i <= 3) {
          for (const [value, success] of [
            [[90, false], [15, false], [5, true]],
            [[210, false], [0, false], [-480, false], [-210, true]],
            [[0, false], [-90, false], [90, true]]
          ][i - 1]) {
            input(["#pitch-slider", "#dv-slider", "#ang-slider"][i - 1], value);
            click("#launch-btn"); advance();
            check(document.querySelector("#feedback-box").classList.contains("win") === success, String(value));
          }
        }
        if (i === 4) {
          for (const [fuel, stages, expected] of [[40,1,5.05],[640,1,6.66],[120,2,7.81],[160,2,8.20]]) {
            input("#fuel-slider", fuel); click('[data-stage="' + stages + '"]'); advance();
            check(Math.abs(state.curDv - expected) < 0.01, fuel + " t / " + stages);
          }
        }
        if (i === 5) {
          click("#fan-btn");
          check(computeFlows().pConv === 0, "vacuum");
          click("#air-btn");
          check(computeFlows().pConv > 0, "air");
          click("#reset-btn"); advance();
          check(state.overheated, "hot");
          click("#reset-btn"); click("#deploy-btn"); input("#ori-slider", 180); advance();
          check(state.won && state.tempC < 65, "cool");
        }
        if (i === 6) {
          // Suppress repeated canvas painting while testing every four-slot schedule.
          click("#preset-trap"); advance();
          check(Math.abs(state.blackoutMin - 77.45) < 0.02, "blackout time");
          const paint = draw;
          draw = () => {};
          try {
            for (let mask = 0; mask < 256; mask++) {
              state.selected = Array.from({length:8}, (_,j) => Boolean(mask & (1 << j)));
              if (selectedCount() !== 4) continue;
              startRun(); advance();
              check(mask < 32 ? state.phase === "won" && state.soc === 8 : state.phase === "failed", String(mask));
            }
          } finally { draw = paint; }
        }
        if (i === 7) {
          for (const [at, target] of [[7,10.56],[4.4,7.96]]) {
            click("#action-btn");
            // Start with a ground display reading of "at" metres, at 1 m/s.
            state.t = at + DELAY;
            click("#action-btn"); advance();
            check(Math.abs(state.finalX - target) < 0.01, String(at));
          }
          click("#mode-auto"); click("#action-btn"); advance();
          check(state.finalX === 8 && state.phase === "stopped", "onboard");
        }
        if (i === 8) {
          for (const [preset, win, gap] of [["leo1",false,true],["geo",false,false],["leo18",true,false],["leo14",true,true]]) {
            if (preset === "leo14") { input("#cnt-slider",14); click("#run-btn"); }
            else click("#p-" + preset);
            advance();
            check((state.phase === "won") === win && state.rateHist.some(pt => pt.mbps === 0) === gap, preset);
          }
        }
        return checks.length;
      }, index + 1);
      console.log("Experiment", index + 1, results, "checks");
      assert.ok(results > 0);
      assert.deepEqual(errors, []);
    }
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
