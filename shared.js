/* 航天反直觉实验室 · 统一导航与进度核心 */
(function (global) {
  const STORAGE_KEY = "space_counterintuitive_lab_v1";

  const EXPERIMENTS = [
    {
      id: "01",
      zone: "01 · 绕地飞行",
      zoneKey: "motion",
      title: "飞到 600 公里高，为什么还会掉下来？",
      shortTitle: "01 入轨方向",
      trap: "同样的速度，朝上飞和横着飞，哪一种能绕地球一圈？",
      concept: "横向速度与自由落体",
      file: "01_orbit_launch.html"
    },
    {
      id: "02",
      zone: "01 · 绕地飞行",
      zoneKey: "motion",
      title: "追前面的卫星，先加速还是先减速？",
      shortTitle: "02 追赶卫星",
      trap: "两颗卫星在同一条圆轨道上。你只许点火一次，飞完一圈后能靠近多少？",
      concept: "轨道周期与调相",
      file: "02_rendezvous.html"
    },
    {
      id: "03",
      zone: "02 · 改变速度",
      zoneKey: "energy",
      title: "朝太阳发射，为什么会擦肩而过？",
      shortTitle: "03 飞向太阳",
      trap: "从地球轨道出发，用同样大小的速度增量试试三个方向，哪个能逃离太阳引力束缚？",
      concept: "角动量与太阳逃逸速度",
      file: "03_sun_trash.html"
    },
    {
      id: "04",
      zone: "02 · 改变速度",
      zoneKey: "energy",
      title: "推进剂翻倍，速度增量也会翻倍吗？",
      shortTitle: "04 火箭分级",
      trap: "同样多的推进剂，分级抛掉空壳能多获得多少速度增量？",
      concept: "火箭方程与分级",
      file: "04_rocket_equation.html"
    },
    {
      id: "05",
      zone: "03 · 在轨生存",
      zoneKey: "survive",
      title: "真空里，为什么风扇救不了芯片？",
      shortTitle: "05 真空散热",
      trap: "芯片持续发热 150 瓦。开风扇、展开散热板、改变朝向，分别有什么用？",
      concept: "对流与热辐射",
      file: "05_thermal_vacuum.html"
    },
    {
      id: "06",
      zone: "03 · 在轨生存",
      zoneKey: "survive",
      title: "一圈发电够用，卫星还会断电吗？",
      shortTitle: "06 地影供电",
      trap: "要完成四次计算。把同一项任务从地影移到日照，剩余电量会怎样变化？",
      concept: "地影、储能与任务排班",
      file: "06_power_eclipse.html"
    },
    {
      id: "07",
      zone: "04 · 通信与自主决策",
      zoneKey: "comms",
      title: "在地球按下刹车，月球车还会走多远？",
      shortTitle: "07 遥控月球车",
      trap: "画面和指令在地月之间各走约 1.28 秒。让车自己决定刹车，结果会变吗？",
      concept: "通信时延与车载决策",
      file: "07_moon_delay.html"
    },
    {
      id: "08",
      zone: "04 · 通信与自主决策",
      zoneKey: "comms",
      title: "卫星离得近，为什么信号很快就断了？",
      shortTitle: "08 卫星接力",
      trap: "十分钟下载 6 GB。你会升高一颗卫星，还是让多颗低轨卫星接力？",
      concept: "可见时间与星座切换",
      file: "08_leo_handover.html"
    }
  ];

  function getProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return typeof parsed === "object" && parsed ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(map) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function isComplete(id) {
    return Boolean(getProgress()[id]);
  }

  function markComplete(id) {
    const map = getProgress();
    map[id] = true;
    saveProgress(map);
    const pill = document.getElementById("lab-status-pill");
    if (pill) {
      pill.textContent = "已通关 ✓";
      pill.classList.add("done");
    }
  }

  function resetProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  function getNextExperiment(id) {
    const idx = EXPERIMENTS.findIndex((e) => e.id === id);
    if (idx >= 0 && idx < EXPERIMENTS.length - 1) {
      return EXPERIMENTS[idx + 1];
    }
    return null;
  }

  function getPrevExperiment(id) {
    const idx = EXPERIMENTS.findIndex((e) => e.id === id);
    if (idx > 0) {
      return EXPERIMENTS[idx - 1];
    }
    return null;
  }

  function renderTopbar(expId) {
    const header = document.getElementById("lab-topbar");
    if (!header) return;
    const cur = EXPERIMENTS.find((e) => e.id === expId);
    const prev = getPrevExperiment(expId);
    const next = getNextExperiment(expId);
    const done = isComplete(expId);

    const options = EXPERIMENTS.map(
      (e) =>
        `<option value="${e.file}" ${e.id === expId ? "selected" : ""}>${
          isComplete(e.id) ? "✓ " : ""
        }${e.shortTitle}</option>`
    ).join("");

    header.innerHTML = `
      <div class="topbar-left">
        <a class="back-btn" href="../index.html" title="返回航天反直觉实验室首页">← 实验室首页</a>
        <span class="brand-mark">
          <span class="brand-dot"></span>
          <span class="brand-text">航天反直觉实验室</span>
        </span>
        <span class="exp-pill">EXP ${cur ? cur.id : "01"} / 08</span>
      </div>
      <div class="topbar-right">
        <span id="lab-status-pill" class="status-pill ${done ? "done" : ""}">${
          done ? "已通关 ✓" : "待通关"
        }</span>
        <select class="exp-select" id="lab-exp-select" aria-label="切换实验">
          ${options}
        </select>
        <a class="nav-step-btn ${prev ? "" : "disabled"}" href="${
          prev ? "./" + prev.file : "#"
        }" title="上一个实验">← 上一关</a>
        <a class="nav-step-btn ${next ? "" : "disabled"}" href="${
          next ? "./" + next.file : "#"
        }" title="下一个实验">下一关 →</a>
      </div>
    `;

    const sel = document.getElementById("lab-exp-select");
    if (sel) {
      sel.addEventListener("change", (ev) => {
        window.location.href = "./" + ev.target.value;
      });
    }
  }

  function nextLinkHtml(expId) {
    const next = getNextExperiment(expId);
    if (!next) {
      return `<a class="next-cta" href="../index.html">返回首页查看进度 →</a>`;
    }
    return `<a class="next-cta" href="./${next.file}">进入下一关：${next.shortTitle} →</a>`;
  }

  function bindHiDPICanvas(canvas, onResize) {
    let width = 600;
    let height = 450;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize(notify = true) {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(260, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (notify && onResize) onResize(width, height);
    }

    // 首次只测量尺寸。各实验会在状态和 view 初始化后绘制第一帧。
    resize(false);
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(resize);
      ro.observe(canvas.parentElement);
    } else {
      window.addEventListener("resize", resize);
    }

    return {
      getSize: () => ({ width, height })
    };
  }

  function makeStarfield(count, seed) {
    let s = seed || 1337;
    function rand() {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    }
    const stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: rand(),
        y: rand(),
        r: 0.6 + rand() * 1.3,
        a: 0.25 + rand() * 0.65
      });
    }
    return stars;
  }

  function drawStarfield(ctx, w, h, stars) {
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      ctx.fillStyle = `rgba(226, 232, 240, ${st.a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Simulation ticks are fixed. The browser clock decides how many to run before painting.
  function createPlayback({ state, hz, step, finish, render, start, summary, caption,
                            canStart = () => true, onRestore = () => {} }) {
    const canvas = document.querySelector(".canvas-wrap");
    const controls = document.createElement("div");
    controls.className = "playback";
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "播放控制");
    controls.innerHTML = `
      <label class="play-timeline">
        <span class="time-label">演示进度</span>
        <input type="range" class="play-seek" min="0" max="1000" step="1" value="0"
               aria-label="演示进度" title="拖动回看或快进，松开后点击继续">
        <span class="time-readout"></span>
      </label>
      <div class="play-actions">
        <button type="button" class="play-toggle"></button>
        <button type="button" class="play-step" title="暂停后前进约 0.25 秒的演示时间">单步</button>
      </div>
      <span class="play-caption"></span>
      <div class="play-rates" role="group" aria-label="播放速度">
        <span>速度</span>
        ${[0.25, 0.5, 1, 2].map(n => `<button type="button" data-rate="${n}" aria-pressed="${n === 1}">${n}×</button>`).join("")}
      </div>`;
    canvas.after(controls);
    const seek = controls.querySelector(".play-seek");
    const readout = controls.querySelector(".time-readout");
    const feedback = document.getElementById("feedback-box");
    const toggle = controls.querySelector(".play-toggle");
    const single = controls.querySelector(".play-step");
    const label = controls.querySelector(".play-caption");
    const speeds = controls.querySelectorAll("[data-rate]");
    const dot = document.getElementById("live-dot");
    let mode = "ready", speed = 1, frame = null, last = 0, fraction = 0, ticks = 0;

    // Only store the start and the actions that change a run. A seek restores
    // the nearest checkpoint and replays the same fixed model steps, never video.
    const checkpoints = new Map();
    let limit = 0, openEnded = false;

    function savePoint() {
      checkpoints.set(ticks, {
        model: structuredClone(state),
        message: feedback.innerHTML,
        style: feedback.className
      });
    }

    function restorePoint(tick) {
      const point = checkpoints.get(tick);
      Object.assign(state, structuredClone(point.model));
      feedback.className = point.style;
      feedback.innerHTML = point.message;
      controls.closest(".lab-grid").querySelectorAll(".highlight").forEach(el => el.classList.remove("highlight"));
      onRestore();
    }

    // step() mutates only model data. It returns undefined until a terminal
    // tick, so measuring the length never awards a badge or paints a result.
    // The thermal model can run indefinitely. Extend it in 30-second sections.
    function measure() {
      const original = structuredClone(state);
      const boundary = (Math.floor(ticks / (30 * hz)) + 1) * 30 * hz;
      openEnded = true;
      limit = boundary;
      try {
        for (let n = ticks + 1; n <= boundary; n++) {
          if (step(1 / hz, n) !== undefined) {
            limit = n;
            openEnded = false;
            break;
          }
        }
      } finally {
        Object.assign(state, original);
      }
    }

    function record() {
      // An edit in the past replaces subsequent actions, not the earlier run.
      for (const n of checkpoints.keys()) if (n > ticks) checkpoints.delete(n);
      savePoint();
      measure();
      describe();
    }

    function describe() {
      const message = mode === "ready" ? summary : caption(ticks / hz);
      if (label.textContent !== message) label.textContent = message;
      const max = limit || 1000;
      if (seek.max !== String(max)) seek.max = String(max);
      seek.value = String(ticks);
      seek.style.setProperty("--played", (100 * ticks / max) + "%");
      const time = (ticks / hz).toFixed(2);
      const duration = (limit / hz).toFixed(2) + (openEnded ? "+" : "");
      readout.textContent = limit ? time + " / " + duration + " 秒" : "拖动预览";
      seek.setAttribute("aria-valuetext", limit ? time + " 秒，共 " + duration + " 秒" : "拖动预览");
    }

    function refresh() {
      toggle.disabled = (mode === "ready" || mode === "ended") && !canStart();
      seek.disabled = mode === "ready" && !canStart();
      describe();
    }

    function change(next) {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      mode = next;
      controls.dataset.mode = mode;
      toggle.textContent = { ready: "开始", playing: "暂停", paused: "继续", ended: "重播" }[mode];
      single.disabled = mode !== "paused";
      dot.classList.toggle("running", mode === "playing");
      dot.classList.toggle("paused", mode === "paused");
      refresh();
      if (mode === "playing") {
        last = performance.now();
        frame = requestAnimationFrame(advance);
      }
    }

    function run(count) {
      for (let i = 0; i < count; i++) {
        if (ticks === limit && openEnded) {
          savePoint();
          measure();
        }
        ticks++;
        if (checkpoints.has(ticks)) {
          restorePoint(ticks);
          continue;
        }
        const outcome = step(1 / hz, ticks);
        if (outcome !== undefined) {
          limit = ticks;
          openEnded = false;
          finish(outcome);
          change("ended");
          return;
        }
      }
      render();
      describe();
    }

    function advance(now) {
      frame = null;
      // Skip long stalls. Never jump over a scene when returning to a tab.
      const elapsed = Math.max(0, Math.min(250, now - last));
      last = Math.max(last, now);
      fraction += elapsed * hz * speed / 1000;
      const count = Math.floor(fraction + 1e-9);
      fraction -= count;
      if (count > 0) run(count);
      if (mode === "playing") frame = requestAnimationFrame(advance);
    }

    function jump(target) {
      change("paused");
      fraction = 0;
      let from = 0;
      for (const t of checkpoints.keys()) if (t <= target && t > from) from = t;
      ticks = from;
      restorePoint(from);
      run(target - from);
    }

    seek.addEventListener("pointerdown", () => {
      if (mode === "playing") change("paused");
    });
    seek.addEventListener("input", () => {
      const ratio = Number(seek.value) / Number(seek.max);
      if (mode === "ready" && canStart()) start();
      if (limit) jump(Math.round(ratio * limit));
    });

    toggle.addEventListener("click", () => {
      if (mode === "playing") change("paused");
      else if (mode === "paused") change("playing");
      else if (mode === "ended") { jump(0); change("playing"); }
      else start();
    });
    single.addEventListener("click", () => {
      if (mode === "paused") run(Math.round(hz / 4));
    });
    for (const button of speeds) {
      button.addEventListener("click", () => {
        speed = Number(button.dataset.rate);
        for (const other of speeds) other.setAttribute("aria-pressed", String(other === button));
      });
    }
    // A mouse/touch speed choice should leave Space available for the rover brake.
    controls.addEventListener("click", e => {
      if (e.detail && e.target.tagName === "BUTTON") e.target.blur();
    });
    controls.addEventListener("keydown", e => {
      if (e.code === "Space") e.stopPropagation();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && mode === "playing") change("paused");
    });
    window.addEventListener("pagehide", () => {
      if (mode === "playing") change("paused");
    });

    change("ready");
    return {
      get mode() { return mode; },
      begin() {
        ticks = fraction = 0;
        checkpoints.clear();
        record();
        change("playing");
        render();
        if (window.innerWidth <= 980 && canvas.getBoundingClientRect().top < 52) {
          canvas.scrollIntoView({block:"start", behavior:"instant"});
        }
      },
      refresh,
      record,
      reset() {
        ticks = fraction = limit = 0;
        checkpoints.clear();
        change("ready");
      }
    };
  }

  global.LabCore = {
    createPlayback,
    EXPERIMENTS,
    getProgress,
    isComplete,
    markComplete,
    resetProgress,
    getNextExperiment,
    getPrevExperiment,
    renderTopbar,
    nextLinkHtml,
    bindHiDPICanvas,
    makeStarfield,
    drawStarfield
  };
})(window);
