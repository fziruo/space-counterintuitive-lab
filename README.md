# 航天反直觉实验室（Space Counterintuitive Lab）

用 8 个 15 秒上手的极简物理互动小游戏，撞碎地面常识，亲手建立太空直觉。

纯原生 HTML5 Canvas + JavaScript 构建，**零外部依赖、零构建步骤**，解压后双击 `index.html` 即可离线运行，上传到 GitHub 仓库开启 GitHub Pages 即可在线分享。

## 包含的 8 个反直觉实验

### 展区一 · 怎么在太空「动」
1. **垂直上天，垂直摔死**（`experiments/01_orbit_launch.html`）— 入轨靠横向速度而非高度，空间站失重本质是高速自由落体。
2. **想追上前车，必须先踩刹车**（`experiments/02_rendezvous.html`）— 轨道高度与周期的强耦合，减速降轨抄内道反而更快追上前星。

### 展区二 · 怎么在太空「去」
3. **把垃圾扔进太阳，比飞出太阳系还难**（`experiments/03_sun_trash.html`）— 地球 29.8 km/s 公转角动量与行星际逃逸代价。
4. **油箱越加满，越飞不出去**（`experiments/04_rocket_equation.html`）— 齐奥尔科夫斯基火箭方程指数死墙与多级抛壳原理。

### 展区三 · 怎么在太空「活」
5. **零下 270℃ 的太空，芯片却中暑了**（`experiments/05_thermal_vacuum.html`）— 真空绝热导致风扇失效，星上算力芯片必须靠辐射散热与姿态控温。
6. **发电比用电多，卫星却黑屏了**（`experiments/06_power_eclipse.html`）— 日照地影周期、电池容量天花板与星上任务瞬时功耗排班。

### 展区四 · 怎么在太空「连与算」
7. **按了刹车，月球车却冲进了坑里**（`experiments/07_moon_delay.html`）— 地月 1.28 s 单程光速时延、双程 2.56 s 滞后与星上自主决策。
8. **离你越近，信号反而越留不住**（`experiments/08_leo_handover.html`）— 低轨过境可视窗口、传输速率与时延权衡以及巨型星座接力切换。

## 3 步部署到 GitHub Pages

1. 在 GitHub 新建一个公开仓库（例如 `space-counterintuitive-lab`）。
2. 将本目录中的全部文件（`index.html`、`shared.css`、`shared.js`、`experiments/` 文件夹与 `README.md`）直接上传到仓库根目录并提交。
3. 进入仓库 **Settings → Pages**，在 **Build and deployment** 中选择 `main` 分支和 `/ (root)` 目录并保存，等待 1–2 分钟即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问。
