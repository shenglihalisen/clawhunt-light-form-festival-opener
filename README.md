# 光影建筑节 2027 · 8 秒开场片头

![首屏截图](evidence/shot_1440.png)

![768px](evidence/shot_768.png) · ![390px](evidence/shot_390.png)


给虚构的「光影建筑节 2027」做的一支 8 秒片头，四拍：框线 → 主标题 → 色带与日期 → 落版。整支片子是 `drawFrame(t)` 在 1280×720 画布上逐帧算出来的，同一毫秒永远同一帧，随时能定格看。

## 怎么播

双击 `solution/index.html`，或者 `cd solution && python -m http.server 8000`。

- `?t=2700`：定格到 2.7 秒
- `?clean=1`：只留 1280×720 画面
- `?diag=1`：页脚诊断 JSON

## 里面有什么

- `task/brief.md` —— 需求书（三轮）
- `inputs/tokens.json` —— 颜色、4 拍区间、5 个分镜采样点、缓动、排版文案
- `inputs/design/spec.md` —— 每拍的动画参数；`reference.png` 是 1440×900 整页截图
- `inputs/storyboard/s1..s5.png` —— 5 张分镜帧
- `solution/` —— `index.html` + `styles.css` + `film.js`
- `rubric.md`、`tools/verify.py`

## 四拍

| # | 时间 | 内容 |
|---|---|---|
| 1 | 0–1.6 s | 四角 L 形框线滑入，引题「2027 · 光影建筑节」，主色横线展开 |
| 2 | 1.6–3.6 s | 「光 影 建 筑 节」五个 132 px 大字逐字上浮，英文副标 `LIGHT & FORM · 2027` |
| 3 | 3.6–5.6 s | 300 px 斜纹主色色带横扫；`09.18 — 09.26` 与地点出现 |
| 4 | 5.6–8 s | 方块 + 中英文落版 + 「以光塑形 · SHAPE WITH LIGHT」，末尾淡回背景 |

## 实测

| 项 | 结果 |
|---|---|
| `python tools/verify.py` | 83/83 |
| 5 张分镜帧 vs `?clean=1&t=` 实拍 | 全部 1.0000 |
| `sceneIndexAt` Python 复算 | 9 个边界时刻一致；缓动差 < 1e-9 |
| `?clean=1&t=2700` 两次加载 | 截图 SHA 一致（08357265d76dc73e…） |
| 390 / 768 / 1440 视口 | 无横向滚动 |
| 文档与成片文案一致 | 四拍口径均为「光影建筑节 2027 / LIGHT & FORM · 2027」，无「城市设计周 / 2026」残留 |

## 几个取舍

- 四拍区间写在 `tokens.json`，`drawFrame(t)` 只依赖 `t`；五张分镜帧分别取「框线 / 主标题 / 色带横扫 / 日期地点 / 落版」，方便逐拍核对。
- 建筑立面剪影、光影扫描条与落版光晕都放在确定性美术层 `polish(idx,t)`，不改变章节时间轴与缓动，所有画面可逐像素复现。
- 活动名、日期与场馆（上海 · 西岸艺术中心）均为虚构示例，不对应真实日程。

## 说明

- 四拍由 `tokens.json` 的区间决定，`sceneIndexAt(t)` 取首个 `t < end` 的那拍，`t ≥ 8000` 停末拍。
- 淡入 260 ms，淡出 240 ms（背景色遮罩）。
- 缓动只有 `easeOutCubic` 和 `easeInOutCubic` 两条。
- 全部文案见 `tokens.json` 的 `typography` 字段。

> 逐条验收自查：[ACCEPTANCE.md](ACCEPTANCE.md)

## 已知边界

- 分镜参考帧只取 5 个采样时刻，不是逐帧录像。
- 字体使用系统字体栈，不同系统字形可能略有差异。
- 活动名与文案为虚构示例，不代表真实活动。

## 授权

MIT。活动名、文案、节拍、代码、分镜帧均为原创；活动为虚构示例。详见 `PROVENANCE.md`。

---

**English.** An 8-second, four-beat title opener for the fictional Light & Form Architecture Festival 2027, drawn on a 1280×720 Canvas 2D by a pure `drawFrame(t)`: corner brackets, a staggered five-character Chinese title, a diagonal-striped accent band sweeping across with dates, and an end lockup. Five storyboard frames are checked pixel-wise by `python tools/verify.py` (81/81). MIT.
