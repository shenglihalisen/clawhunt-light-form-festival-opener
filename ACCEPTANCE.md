# 验收自查 / Acceptance checklist · 光影建筑节 2027 · 8 秒开场片头

场景：代码生成视频 · 开场片头 · 专家（#03498） · 题包目录：本仓库根 · 参考成品入口：`solution/index.html`

## 五条验收标准逐条对照

| 验收标准 | 对应物 | 自检方式 |
|---|---|---|
| 1. 四部分齐全，放一个目录/仓库 | `task/brief.md` · `inputs/` · `solution/` · `rubric.md` | 见 README 的结构说明 |
| 2. 参考成品干净环境可运行、与需求逐条对应 | `solution/index.html`（零依赖、无外链、无外部字体/图片） | 双击 `solution/index.html`；`?t=2700` 定格，`?clean=1` 纯净画面 |
| 3. rubric 视觉/功能/定量各有可判定条件 | `rubric.md` 的 V1–V5 / F1–F6 / Q1–Q6 + 反向检查 | 每条都有断言名 |
| 4. 素材来源与授权（覆盖训练、允许改写） | `PROVENANCE.md` · `LICENSE`（MIT） | 无外部素材 |
| 5. 属指定场景与题型、不与其他单重复 | `task/brief.md` 首段写明场景与编号 | 与前次/同批题材不重 |

## 一键复验

```bash
python tools/verify.py    # 末行 ALL CHECKS PASSED (81/81)
# 末行必须是 ALL CHECKS PASSED (81/81)
```

当前实测：**83/83** 条断言全部通过（详见 `verification-evidence.json`）。

## 内容深度（可核对的事实）

- 1280×720 Canvas 2D，8 000 ms，4 拍（框线/主标题/色带日期/落版）
- 纯函数 `drawFrame(t)`：同一毫秒同一帧，无随机数与定时器
- 5 张分镜参考帧与 `?clean=1&t=` 实拍逐帧相似度 1.0000
- 节拍区间、缓动、切镜逻辑由 Python 独立复算；导出 PNG 帧

## 已知边界

见 README 的「已知边界」小节；不影响上述验收条款。
