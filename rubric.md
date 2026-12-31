# 验收 Rubric · 光影建筑节 2027 开场片头（代码生成视频）

> 每项均为可判定「是 / 否」的达标条件；复验命令 `python tools/verify.py`。

## 视觉 V1–V5

| ID | 判定条件 | 验证位置 |
|---|---|---|
| V1 | 画布后备缓冲恒为 1280×720；默认 `t=0` 暂停 | `verify.py` canvas / default state checks |
| V2 | 五张分镜参考帧（`inputs/storyboard/s1..s5.png`）与 `?clean=1&t=<storyboard.t>` 实拍 1280×720 截图相似度 ≥ 0.995，且 5 张截图互不相同 | `verify.py` storyboard checks |
| V3 | `?clean=1` 隐藏页头 / 控件 / 侧栏 / 页脚，画布以 1280×720 铺满视口 | `verify.py` clean-mode check |
| V4 | 1440×900 整页截图（`?t=2700`）与 `inputs/design/reference.png` 相似度 ≥ 0.99；390 / 768 / 1440 三档视口无横向溢出 | `verify.py` reference / viewport checks |
| V5 | 主题色层次符合 tokens：背景 `#0b0d0c`、纸白 `#f2f5ee`、主色 `#c8ff3d`、次强调 `#7ce0b0` | `inputs/tokens.json`、`evidence/shot_1440.png` 目检 |

## 功能 F1–F6

| ID | 判定条件 | 验证位置 |
|---|---|---|
| F1 | 点击播放后 0.6 s 内 `playing=true` 且 `t > 150`；按钮文案变「暂停」；再点后 `t` 停止增长 | `verify.py` play / pause checks |
| F2 | `#btn-reset` 回 `t=0` 并暂停；`#scrub` 设 4000 → `t=4000` 暂停；`#nowScene` 显示 `S3 · 色带横扫与日期`；时间码 `4.00 / 8.00 s`；第 3 个节拍按钮 active | `verify.py` scrub / label checks |
| F3 | 节拍按钮 `data-start="5600"` 点击后 `t=5600`；速度按钮设 2×；`←` 键步进 −250 ms；`Space` 开关播放 | `verify.py` chapter / speed / keyboard checks |
| F4 | 「导出当前帧 PNG」生成 `data:image/png` data URL（> 20k 字符），写入 `__app.lastExport`，`#status` 含「已导出帧」 | `verify.py` export check |
| F5 | 控制台错误 0；资源全部来自 `127.0.0.1`；无 `package.json` / `node_modules` / 外部资源目录 | `verify.py` console / resource / offline checks |
| F6 | `?t=8000` 停在末帧、`?t=99999` 截断到 8000、`?diag=1` 输出可解析 JSON（`t, playing, speed, scene, sceneId, clean, scrollWidth, innerWidth, errors`） | `verify.py` clamp / diag checks |

## 定量 Q1–Q6

| ID | 判定条件 | 验证位置 |
|---|---|---|
| Q1 | `window.__app.chapters()` 与 `inputs/tokens.json` 的 `chapters` 深度相等；4 拍连续、0→8000 无空隙 | `verify.py` chapters check |
| Q2 | `sceneIndexAt(t)` 与 Python 独立复算在 9 个边界/采样时刻（0, 1599, 1600, …, 7999, 8000）完全一致 | `verify.py` sceneIndexAt check |
| Q3 | `easeOutCubic` / `easeInOutCubic` 在 7 个采样点与 Python 复算差 < 1e-9 | `verify.py` easing check |
| Q4 | 确定性：`?clean=1&t=2700` 两次独立加载的截图 SHA-256 相同；5 张分镜截图互不相同 | `verify.py` determinism checks |
| Q5 | 时长与边界：`DURATION = 8000`，`t=8000` 归属第 4 拍（下标 3） | `verify.py` boundary checks |
| Q6 | `python tools/verify.py` 末行 `ALL CHECKS PASSED (n/n)` | `verification-evidence.json` |

## 反向检查

- 若任一帧使用随机数、`Date.now()`、CSS 动画或非确定性字体回退导致两次渲染不一致，判否。
- 若节拍区间与 `inputs/tokens.json` 不一致或存在空隙/重叠，判否。
- 若页面依赖外链字体、CDN、图片或视频素材，判否。
- 若分镜参考帧与参考成品截图不一致，或复验脚本以硬编码假断言代替真实渲染比对，判否。
