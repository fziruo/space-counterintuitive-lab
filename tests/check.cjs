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
      let id = 0, now = 0;
      performance.now = () => now;
      window.requestAnimationFrame = cb => { frames.set(++id, cb); return id; };
      window.cancelAnimationFrame = i => frames.delete(i);
      window.advance = (count = 1100, dt = 40) => {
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
        // Scrubbing from a fresh page must not require playing to the end first.
        const seek = document.querySelector(".play-seek");
        const go = fraction => input(".play-seek", Math.round(fraction * Number(seek.max)));
        const frame = () => JSON.stringify([
          state, document.querySelector(".telemetry-bar").textContent,
          document.querySelector(".play-caption").textContent
        ]);
        const complete = LabCore.isComplete(String(i).padStart(2, "0"));
        go(0.4);
        check(playback.mode === "paused", "preview while ready");
        const middle = frame();
        advance();
        check(frame() === middle, "seek pauses the clock");
        go(0.8);
        check(frame() !== middle, "forward seek");
        go(0.4);
        check(frame() === middle, "restore same data and trajectory");
        check(LabCore.isComplete(String(i).padStart(2, "0")) === complete, "no award on preview");
        go(1);
        const final = frame();
        check(playback.mode === "ended", "seek to end");
        go(0.4);
        check(frame() === middle && !document.querySelector("#feedback-box .next-cta"), "back from end");
        click(".play-toggle");
        advance();
        check(playback.mode === "ended" && frame() === final, "resume to original result");
        click(".play-toggle");
        advance(10);
        check(playback.mode === "playing" && Number(seek.value) < Number(seek.max), "replay");
        click("#reset-btn");
        if (i === 7) {
          click("#action-btn"); advance(497, 1000 / 60); click("#action-btn"); advance();
          const end = frame();
          go(0.4);
          check(state.phase === "driving" && !document.querySelector("#action-btn").disabled, "rewind before brake");
          go(0.7);
          check(state.phase === "braking" && state.cmdArriveT > state.t, "recorded command in flight");
          go(0.2); click(".play-toggle"); advance();
          check(frame() === end, "brake replayed on original tick");
          input(".play-seek", 341); click("#action-btn"); click(".play-toggle"); advance();
          check(Math.abs(state.finalX - 7.96) < 0.01, "new brake replaces old one");
          click("#reset-btn");
        }
        if (i === 5) {
          click(".play-toggle"); advance(100, 10); click("#fan-btn");
          advance(100, 10); click("#deploy-btn"); input("#ori-slider", 180);
          advance(500, 10); click(".play-toggle");
          const safe = frame();
          check(state.won && !state.overheated, "stabilised");
          input(".play-seek", 30);
          check(!state.fanOn && !state.deployed && !state.won, "rewind before fan");
          input(".play-seek", 90);
          check(state.fanOn && !state.deployed, "fan event");
          click(".play-toggle"); advance(550, 10); click(".play-toggle");
          check(frame() === safe, "temperature history and deployment replayed");
          go(1); click(".play-toggle"); advance(10);
          check(Number(seek.max) > 30 * 60, "continuous run extends its timeline");
          click("#reset-btn");
        }
        // Every control must operate the same model, independent of frame rate.
        const sample = () => [
          state.ascentT, state.simT, state.tYr, state.burnProg,
          state.elapsed, state.curMin, state.t, state.tMin
        ][i - 1];
        function playSecond(hz, speed) {
          click("#reset-btn");
          click('[data-rate="' + speed + '"]');
          click(".play-toggle");
          advance(hz, 1000 / hz);
          return sample();
        }
        check(playback.mode === "ready", "no autoplay");
        const at60 = playSecond(60, 1);
        check(at60 > 0 && playback.mode === "playing", "longer than one second");
        check(playSecond(120, 1) === at60, "same position at 60 and 120 Hz");
        const slow = playSecond(30, 0.5);
        check(slow > 0 && slow < at60, "half speed");
        click(".play-toggle");
        const frozen = sample();
        advance(120, 1000 / 60);
        check(playback.mode === "paused" && sample() === frozen, "pause");
        click(".play-step");
        check(playback.mode === "paused" && sample() > frozen, "single step");
        click('[data-rate="0.25"]');
        click(".play-toggle");
        advance(60, 1000 / 60);
        check(sample() === at60, "resume and change speed without restarting");
        click('[data-rate="2"]');
        advance(15, 1000 / 60);
        check(sample() > at60, "accelerate");
        click("#reset-btn");
        click('[data-rate="1"]');
        advance();
        check(playback.mode === "ready" && sample() === 0, "reset cancels frames");
        if (i === 4) {
          click("#launch-btn");
          advance(719, 1000 / 60);
          check(playback.mode === "playing", "burn still running");
          advance(1, 1000 / 60);
          check(playback.mode === "ended", "12 second burn");
        }
        if (i === 6) {
          click("#preset-sun");
          advance(60 * 10, 1000 / 60);
          check(state.curMin === 60, "enter eclipse at 10 seconds");
          advance(60 * 6, 1000 / 60);
          check(state.curMin === 96 && playback.mode === "ended", "16 second orbit");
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
          click("#reset-btn"); click(".play-toggle"); advance();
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
              check(mask < 32 ? state.phase === "won" && Math.abs(state.soc - 8) < 1e-9 : state.phase === "failed", String(mask));
            }
          } finally { draw = paint; }
        }
        if (i === 7) {
          for (const [at, target] of [[7,10.56],[4.4,7.96]]) {
            click("#action-btn");
            // Start with a ground display reading of "at" metres, at 1 m/s.
            advance(Math.round((at + DELAY) * 60), 1000 / 60);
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
