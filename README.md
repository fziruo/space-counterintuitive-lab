# 航天反直觉实验室 · Space Counterintuitive Lab

[**在线玩八个实验**](https://fziruo.github.io/space-counterintuitive-lab/)　·　[下载离线版](https://github.com/fziruo/space-counterintuitive-lab/archive/refs/heads/main.zip)　·　[反馈问题](https://github.com/fziruo/space-counterintuitive-lab/issues)　·　[MIT 许可证](LICENSE)

你在地球上遥控一辆月球车。绿旗在 8 米处，车开始减速后还要走 1 米。屏幕上刚好显示 7 米时，你立刻按下刹车。**这时，真车已经开过绿旗了。**

为什么会这样？在 [月球车实验](https://fziruo.github.io/space-counterintuitive-lab/experiments/07_moon_delay.html) 里，盯住同一把尺子上的两个位置。上面是你在地球收到的画面，下面是模拟器给出的月球实况。试着只改一件事，让车自己判断什么时候刹车。

[![地球屏幕显示 7.00 米时，月球上的真车已经到达 8.28 米。蓝线表示画面回传，橙线表示刹车指令。](docs/moon-delay.png)](https://fziruo.github.io/space-counterintuitive-lab/experiments/07_moon_delay.html)

<details>
<summary>展开看答案 · 多走的 2.56 米发生在什么时候？</summary>

在这个模型里，车每秒走 1 米。画面传回地球花了约 1.28 秒，所以你按键时真车已经在 8.28 米处。指令又花了约 1.28 秒才到月球。真车从 9.56 米开始减速，再走 1 米，停在约 10.56 米。

要在 8 米附近停车，可以试着在屏幕显示 4.4 米时按键。换成车载电脑，车在 7 米处就能直接开始减速。地球仍然晚一点看到结果。

</details>

## 选一个你拿不准的问题

做这个项目，源于一个很普通的困惑。我们可以说出「轨道周期」「通信时延」「电池容量」的定义，碰到具体的操作却未必知道怎么选。这里把每个问题做成一次可以重来的小实验。先预测，跑一次，再只改一个条件。

八关都能单独进入。每关下方的「原理、假设与资料」解释计算方法、适用条件和可查阅的资料。

| 编号 | 打开实验 | 试一次对照 |
| --- | --- | --- |
| 01 | [飞到 600 公里高，为什么还会掉下来？](https://fziruo.github.io/space-counterintuitive-lab/experiments/01_orbit_launch.html) | 把仰角从 90° 调到 5°，比较最高点和能否绕完一圈。 |
| 02 | [追前面的卫星，先加速还是先减速？](https://fziruo.github.io/space-counterintuitive-lab/experiments/02_rendezvous.html) | 分别加速、保持原速、减速，比较自己飞完一圈时两星的间距。 |
| 03 | [朝太阳发射，为什么会擦肩而过？](https://fziruo.github.io/space-counterintuitive-lab/experiments/03_sun_trash.html) | 把同样的速度增量指向太阳、逆公转和顺公转三个方向。 |
| 04 | [推进剂翻倍，速度增量也会翻倍吗？](https://fziruo.github.io/space-counterintuitive-lab/experiments/04_rocket_equation.html) | 把推进剂从 40 吨加到 80 吨，再固定总量试试分级。 |
| 05 | [真空里，为什么风扇救不了芯片？](https://fziruo.github.io/space-counterintuitive-lab/experiments/05_thermal_vacuum.html) | 先开风扇看对流功率，再展开散热板，转动它的朝向。 |
| 06 | [一圈发电够用，卫星还会断电吗？](https://fziruo.github.io/space-counterintuitive-lab/experiments/06_power_eclipse.html) | 把地影里的计算任务移到日照时段，保持总任务数不变。 |
| 07 | [在地球按下刹车，月球车还会走多远？](https://fziruo.github.io/space-counterintuitive-lab/experiments/07_moon_delay.html) | 在地球屏幕显示 7 米时按键，再让车载电脑在 7 米处刹车。 |
| 08 | [卫星离得近，为什么信号很快就断了？](https://fziruo.github.io/space-counterintuitive-lab/experiments/08_leo_handover.html) | 先比较低轨单星和静止轨道单星，再试 18 颗低轨卫星接力。 |

## 回看任意一段

**拖动画面下方的「演示进度」，可以快进或倒回。** 松开后画面会停住，点「继续」就从这里往下看。实验已经结束也能回拖，点「重播」可以完整复看这一轮。进度条按 1× 演示时间计时，热控关的时间轴会随持续运行而延长。

月球车的刹车、风扇开关和散热板调整会随本轮演示一起回放。想试另一种做法，可以退到原操作之前，换个时机再操作一次。后续过程会按新的选择计算。重置、重新开始或离开页面后，本轮回放会清空。

画面下方可以选择 **0.25×、0.5×、1×、2×**。播放中也能切换，不会从头开始。点「暂停」可以停住画面和读数，点「单步」前进约 0.25 秒的演示时间。切换到其他标签页会自动暂停，回来后点「继续」。

**1× 是每关自己的演示速度。** 火箭分级播放 12 秒。供电关每段 2 秒，完整一圈 16 秒，若电量耗尽会提前结束。热控关会等你点击「开始」或操作设备才开始计时。

月球车在 1× 时按真实时间运行。想看清按键和刹车的时间差，可以切到 0.5×。此时信号在画面上走约 2.56 秒，模型中的单程延迟仍然约为 1.28 秒。

## 这些结果怎样理解

- **轨道实验看清比较的时刻。** 前三关用简化的二体引力模型。追赶关比较的是追踪星各自绕行一周后的距离，各方案经历的时间不同。两星相距很近，也可能有很大的相对速度。
- **火箭和热控实验有明确的假设。** 火箭关把理想速度增量作为目标，未计算完整上升轨迹。热控关用一个温度代表整套设备，几秒钟的安全读数不能证明长期热平衡。
- **总量和过程要分开看。** 发电总量足够，电池仍可能在地影里放空。按时下载完文件，链路也可能中断过。通信关的速率曲线用于对照，不能据此估算实际星座的网速或覆盖率。

这些实验适合自学、课堂演示和讨论工程取舍。轨迹图、时间倍率、通关线及设备参数均服务于教学，请勿用于实际飞行或任务设计。

## 离线运行

下载并解压完整仓库，用浏览器打开 `index.html`。保留 `experiments/`、`shared.css` 和 `shared.js` 的相对位置。运行网页无需安装依赖、注册账号或连接服务器。外部参考资料需要联网。

桌面端可用鼠标，手机上可点按和拖动。标有 Space 的按钮支持空格键，R 可重置当前实验。进度保存在浏览器的本地存储中，首页可以清空。直接打开本地文件时，各浏览器共享进度的方式可能不同。

## 修改与验证

- `index.html` 负责首页和进度展示，`shared.js` 保存实验目录、导航和画布工具，`shared.css` 提供共用样式。
- `experiments/*.html` 各自包含一关的界面、模型、动画和原理说明。修改后刷新页面即可。
- `tests/check.cjs` 是可选的离线浏览器回归测试。安装 Node.js 后，在仓库根目录执行下列命令。只有安装测试工具时需要联网。

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/check.cjs
```

测试覆盖时间轴前后拖动、操作回放、变速、暂停、单步、刷新率一致性和八关的关键结果，包括四项计算任务在八个时段中的全部 70 种安排。测试通过说明程序在这些输入下给出了预期结果，教学效果还需要真实试玩来判断。

## 一起改进

欢迎[提交问题](https://github.com/fziruo/space-counterintuitive-lab/issues)或发起 Pull Request。遇到计算问题，请附上实验编号、参数、实际结果和你的推算。遇到看不懂的引导，告诉我们你当时以为会发生什么。提出新实验时，可以先写出一个容易猜错的问题、一个能调的条件和一个能观察的结果。

## 延伸阅读

- [NASA · 轨道与开普勒定律](https://science.nasa.gov/solar-system/orbits-and-keplers-laws/)、[为什么飞向太阳很难](https://science.nasa.gov/svs/its-surprisingly-hard-to-go-to-the-sun/)、[理想火箭方程](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/)
- [NASA 小卫星技术手册 · 热控](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/)、[电源系统](https://www.nasa.gov/smallsat-institute/sst-soa/power-subsystems/)、[通信系统](https://www.nasa.gov/smallsat-institute/sst-soa/soa-communications/)
- [NASA · 月球数据](https://science.nasa.gov/moon/facts/)、[NIST · 米与光速](https://www.nist.gov/si-redefinition/meter)、[ESA · 轨道类型](https://www.esa.int/Enabling_Support/Space_Transportation/Types_of_orbits)

## 许可证

[MIT License](LICENSE) © 2026 fziruo
