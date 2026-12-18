# Centfox Themes

Centfox 主题包仓库。每个主题包一个目录，含 `plugin.json`（声明式主题，Plugin API ^2.20.0，无代码、无权限）与 `themes/*.json` 配色；可选 `backgrounds` 背景图与 `ornaments` 装饰件，字段说明见主仓库 `docs/plugin/themes.md`。

文档：https://centfox.aicentos.com/docs/ecosystem/centfox-themes/

> 主仓库 `packages/plugins/externals/` 已有 classic / editor / seasons 三个上游主题包（Nord、Dracula、Sakura 等 16 个主题），本仓库只放 Centfox 原创主题，不重复收录。

## 主题一览

| 包 | 主题 | 明暗 | 背景 |
| --- | --- | --- | --- |
| `fox-dusk` | Dusk（暖暮）、Dawn（晨光） | light + dark | Dusk Hills（light/dark SVG） |

每个主题写满上游主题包的 26 个颜色 token（含 `panel`、`inputBarBg`、`chart1`–`chart5`），颜色只用十六进制（宿主不接受 `oklch()` / `hsl()` / 颜色名）。

## 结构

```
themes/<pack-id>/plugin.json
themes/<pack-id>/themes/<theme-id>.json   # { light: {...26 tokens}, dark: {...} }
themes/<pack-id>/images/                  # backgrounds / ornaments 引用的图片
scripts/validate.mjs                      # token 完整性、颜色格式、引用文件存在性
```

贡献新主题后运行 `node scripts/validate.mjs`。主题 `id` 发布后不要改：用户选择按 `<插件 id>/<主题 id>` 记录。
