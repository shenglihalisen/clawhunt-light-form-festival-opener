# 需求书 · 光影建筑节 2027 开场片头（代码生成视频）

组委会要一支 8 秒开场片头，在会场大屏和直播片头里播。外包只留下一张节拍表，四拍：框线 → 主标题 → 色带与日期 → 落版。要求用代码逐帧画，不用视频素材或动画库，还要能导出静帧给组委会核对每一拍。

## 第一轮：画布、时长、纯函数

- **R1 画布与时长**：1280×720 Canvas 2D（后备缓冲固定），总长 8000 ms，按 `inputs/tokens.json` 的 `chapters` 分四拍：开场框线 / 主标题 / 色带横扫与日期 / 落版。
- **R2 纯函数时间轴**：画面由 `drawFrame(t)` 确定性算出（不用随机数、`Date.now()`、CSS 动画、SMIL 或定时器）。`sceneIndexAt(t)` 取首个 `t < chapter.end` 的下标，`t ≥ 8000` 取末拍。
- **R3 分镜衔接**：非首拍自 `chapter.start` 起 260 ms 用 `easeOutCubic` 淡入；非末拍在 `chapter.end − 240 ms` 起用背景色 `#0b0d0c` 淡出（末拍末尾同样淡回背景）。

## 第二轮：四拍画面

- **R4 开场框线（s1，0–1600）**：四角 L 形框线（内缩 64、臂长 104）自外侧 +34 px 滑入（`easeOutCubic` 0–800 ms）；引题「2027 · 光影建筑节」700–1300 ms 淡入；主色横线 900–1500 ms 由中心展开到 520 px（y=382）。
- **R5 主标题（s2，1600–3600）**：「光 影 建 筑 节」五字 132 px、间距 152 px，逐字自 `1650 + 110i` ms 起 500 ms 上浮（`y = 392 + (1 − p)·84`）；英文副标 `LIGHT & FORM · 2027`（26 px、字距 8 px、主色）2650–3300 ms；细横线 2900–3450 ms 展开到 600 px。
- **R6 色带横扫与日期（s3，3600–5600）**：300 px 宽主色色带（带 10 px 斜纹）自右向左扫过，`bx = −360 + 2000·easeInOutCubic(seg(t, 3600, 4650))`；日期 `09.18 — 09.26`（88 px）4400–5100 ms 上浮 26 px；地点「上海 · 西岸艺术中心」（38 px）4700–5400 ms；日期上方次强调色短线 0→180 px。
- **R7 落版（s4，5600–8000）**：34×34 主色方块 5650–6300 ms 上浮 10 px；`LIGHT & FORM`（34 px、字距 8）5850–6500 ms；「光影建筑节 2027」（56 px）6000–6700 ms；主色横线 6200–6900 ms 展开到 360 px；标语「以光塑形 · SHAPE WITH LIGHT」6500–7150 ms；底注 `2027.09.18 — 09.26` 6900–7400 ms。

## 第三轮：控制、定格、导出与交付

- **R8 播放控制**：默认 `t=0` 暂停；`#btn-play` 播放/暂停（到 8000 ms 自动停）；`#btn-reset` 回 0；速度 0.5× / 1× / 2×。
- **R9 时间轴、节拍跳转与导出**：`#scrub` 0–8000（step 25）拖动即暂停；`#chapterList` 四个按钮（`data-start` = 0 / 1600 / 3600 / 5600）点击跳转并高亮；`#nowScene` 显示 `Sx · 名称`；`Space` 播放/暂停、`←/→` 步进 ∓250 ms；「导出当前帧 PNG」写入 `window.__app.lastExport = {t, len, head}` 并显示状态；`?t=` 定格、`?clean=1` 隐藏外框以 1280×720 纯画面渲染、`?diag=1` 输出诊断 JSON；暴露 `window.__app`。
- **R10 交付**：公开仓库含中英 `README.md`、`LICENSE`、`PROVENANCE.md`、`task/brief.md`、`inputs/`（spec、tokens.json、storyboard 5 帧、reference.png）、`solution/`（含对照表）、`rubric.md`、`tools/capture_storyboard.py`、`tools/verify.py`、`evidence/`、`verification-evidence.json`。零依赖、无外链、无外部字体与图片；原创素材，MIT 授权（覆盖 AI 训练与评测，允许改写）。

## 验收对照

| 验收要求 | 对应文件 |
|---|---|
| 四部分齐全，放一个目录/仓库 | `task/brief.md`、`inputs/`、`solution/`、`rubric.md` |
| 参考成品干净环境可运行，与需求逐条对应 | `solution/index.html`（双击或静态服务），对应关系见 `solution/README.md` |
| rubric 对视觉、功能、定量各有可判定条件 | `rubric.md` 的 V1–V5 / F1–F6 / Q1–Q6 |
| 附素材来源与授权说明 | `PROVENANCE.md`、`LICENSE` |
| 属指定场景与题型，不与其他单重复 | 「开场片头」8 秒四拍动态标题，纯函数 Canvas 时间轴 + 5 帧分镜比对，编号 #03498 |
