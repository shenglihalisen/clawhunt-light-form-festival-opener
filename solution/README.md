# 参考成品实现对照 / Reference Implementation Map

| 原始需求 | 实现位置 |
|---|---|
| R1 1280×720 / 8 s / 四拍节拍 | `index.html` `<canvas id="cv" width="1280" height="720">`；`film.js` `W/H/DUR`、`CHAPTERS` |
| R2 纯函数渲染 `drawFrame(t)` 与 `sceneIndexAt(t)` | `film.js` `drawFrame()`、`sceneIndexAt()`、`drawS1..drawS4()` |
| R3 分镜淡入 / 淡出 | `drawFrame()` 中 `fin`（260 ms）与 `tail`（240 ms 背景遮罩） |
| R4 开场框线（四角 L 形线、引题、横线） | `drawS1()` |
| R5 主标题（五字逐字上浮、英文副标、细线） | `drawS2()` |
| R6 色带横扫与日期（斜纹色带、日期、地点） | `drawS3()` |
| R7 落版（方块、中英文标题、横线、标语、底注） | `drawS4()` |
| R8/R9 控件、时间轴、节拍面板、键盘、导出、URL 参数 | `#btn-play` `#btn-reset` `#scrub` `#speedRow` `#chapterList` `#btn-export`、`keydown`、`URLSearchParams`、`window.__app` |
| R10 交付结构 / 授权 | 仓库根 `README.md`、`rubric.md`、`PROVENANCE.md`、`LICENSE`、`tools/`、`evidence/` |

## 运行

直接双击打开 `index.html`，或在 `solution/` 目录执行 `python -m http.server 8000` 后访问 `http://127.0.0.1:8000/`。
另附 URL：`?t=4000` 定格、`?clean=1` 纯净 1280×720 帧、`?diag=1` 诊断。
