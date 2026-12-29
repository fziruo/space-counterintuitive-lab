/* 航天反直觉实验室 · 统一导航与进度核心 */
(function (global) {
  const STORAGE_KEY = "space_counterintuitive_lab_v1";

  const EXPERIMENTS = [
    {
      id: "01",
      zone: "展区一 · 怎么在太空「动」",
      zoneKey: "motion",
      title: "垂直上天，垂直摔死",
      shortTitle: "01 垂直上天垂直摔死",
      trap: "直觉觉得去 400 km 高空，垂直往上飞最近最省油。",
      concept: "入轨与横向高速自由落体",
      file: "01_orbit_launch.html"
    },
    {
      id: "02",
      zone: "展区一 · 怎么在太空「动」",
      zoneKey: "motion",
      title: "想追上前车，必须先踩刹车",
      shortTitle: "02 追前车先踩刹车",
      trap: "直觉觉得同轨追前车，当然要猛踩油门加速。",
      concept: "轨道交会与高度-周期耦合",
      file: "02_rendezvous.html"
    },
    {
      id: "03",
      zone: "展区二 · 怎么在太空「去」",
      zoneKey: "energy",
      title: "把垃圾扔进太阳，比飞出太阳系还难",
      shortTitle: "03 扔垃圾进太阳",
      trap: "直觉觉得太阳引力巨大，瞄准它推一把就会掉进去。",
      concept: "公转角动量与行星际逃逸",
      file: "03_sun_trash.html"
    },
    {
      id: "04",
      zone: "展区二 · 怎么在太空「去」",
      zoneKey: "energy",
      title: "油箱越加满，越飞不出去",
      shortTitle: "04 油箱越加越飞不动",
      trap: "直觉觉得推力不够就把油箱做大一倍、加满燃料。",
      concept: "齐奥尔科夫斯基方程与分级",
      file: "04_rocket_equation.html"
    },
    {
      id: "05",
      zone: "展区三 · 怎么在太空「活」",
      zoneKey: "survive",
      title: "零下 270℃ 的太空，芯片却中暑了",
      shortTitle: "05 太空芯片中暑",
      trap: "直觉觉得冰冷太空里开风扇随便一吹就能散热。",
      concept: "真空绝热与热辐射散热",
      file: "05_thermal_vacuum.html"
    },
    {
      id: "06",
      zone: "展区三 · 怎么在太空「活」",
      zoneKey: "survive",
      title: "发电比用电多，卫星却黑屏了",
      shortTitle: "06 发电多却黑屏",
      trap: "直觉觉得一圈总发电大于总耗电，绝不会断电。",
      concept: "日照地影周期与电池上限",
      file: "06_power_eclipse.html"
    },
    {
      id: "07",
      zone: "展区四 · 怎么在太空「连与算」",
      zoneKey: "comms",
      title: "按了刹车，月球车却冲进了坑里",
      shortTitle: "07 月球车刹车时延",
      trap: "直觉觉得光速无线电几乎无延迟，看到再按来得及。",
      concept: "地月双程时延与星上自主",
      file: "07_moon_delay.html"
    },
    {
      id: "08",
      zone: "展区四 · 怎么在太空「连与算」",
      zoneKey: "comms",
      title: "离你越近，信号反而越留不住",
      shortTitle: "08 低轨信号留不住",
      trap: "直觉觉得卫星离地面越近，信号越强也越稳越久。",
      concept: "低轨过境窗口与星座接力",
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
      return `<a class="next-cta" href="../index.html">已全部完成 · 返回首页查看进度 →</a>`;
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

  global.LabCore = {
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
