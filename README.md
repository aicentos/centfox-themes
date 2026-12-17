# Centfox Themes

Centfox 主题包仓库。每个主题包一个目录，含 `plugin.json`（声明式主题，Plugin API ^2.20.0）与 `themes/*.json` 配色。

文档：https://centfox.aicentos.com/docs/ecosystem/centfox-themes/

## 结构

```
themes/<pack-id>/plugin.json
themes/<pack-id>/themes/<theme-id>.json   # { light: {...}, dark: {...} }
scripts/validate.mjs
```
