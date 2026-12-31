# 第二轮打磨记录 / Round-2 improvement log

- 无障碍：`solution/styles.css` 追加 `:focus-visible` 焦点框与 `prefers-reduced-motion` 降级规则。
- 文档：README 顶部加首屏截图，新增「已知边界」一节。
- 验证：`tools/verify.py` 追加 6 条通用断言（focus-visible、reduced-motion、可聚焦控件、README 截图、README 已知边界）+ 本包边界断言；总数 68 → 75，`python tools/verify.py` 全过（75/75）。
- 未改动页面默认视觉与 `reference.png`（焦点样式只在聚焦时生效）；参考图未重拍。

## Round 3

- 校验增强：`<html lang>` + viewport meta 存在、无内联 `onclick`、所有可交互控件 `tabIndex >= 0`（仍在 Tab 序列里）；本包数值稳定性扫描（见 verify.py 的 `stability:` 断言）。
- 复验总数 75 → 79，`python tools/verify.py` 全过（79/79）。

## Round 4

- 新增 `ACCEPTANCE.md`：五条验收标准逐条对照 + 一键复验命令 + 内容深度事实表。
- README 追加 768 / 390 两档截图与 ACCEPTANCE 链接。

## Round 5 · 画面打磨（Art pass）

- 在 `drawFrame` 的纯函数帧里追加了一层确定性美术层（只依赖 `t`）：全片电影暗角、顶部片名/底部时间码、各镜头的装饰元素（产品机身高光与丝印、激光光源同心环与放射光线、对焦框与准星、价格胶囊/「新品首发」徽标、片头裁切角标/主标题角标/副标红点/日期两侧引导线与刻度点阵）。
- 重拍 5 张分镜参考帧与 reference.png；`verify.py` 重跑通过（79/79）；确定性截图 SHA 更新为 `04c20ca4bc2a03bb…`。

## Round 6

- 地点文案改为「上海 · 西岸艺术中心」（原带用户城市名），tokens/film/brief/spec 同步；重拍分镜与参考图，verify 79/79，确定性 SHA → `04c20ca4bc2a03bb`…。

## Round 2 · 美术与边界

- s1 加建筑立面剪影、s2 加细网格与光影扫描条、s3 加建筑轮廓线、s4 加落版中心光晕；统一冷灰点阵配色。
- verify 追加 2 条边界/导出断言（79 → 81）；重拍 5 帧分镜与参考图并复验通过。

## Round 3 · 文案与实测一致性审计

- 修复文档与成片口径漂移：README 四拍表与英文段、`task/brief.md` R4/R5/R7、`inputs/design/spec.md` s1/s2/s4、`tokens.json` 的 `typography.title_en` 统一为「光影建筑节 2027 / LIGHT & FORM · 2027」，清除历史「城市设计周 / 2026」残留。
- `ACCEPTANCE.md` 实测数 79/79 → 81/81，场景难度由「中等」改为平台实际的「专家（#03498）」；README 确定性截图 SHA 更新为 `08357265d76dc73e…`。
- verify 追加 2 条回归断言（文档/tokens 文案年份一致、四拍区间无缝衔接且 5 个分镜采样点均落在节拍内），81 → 83，全过。
