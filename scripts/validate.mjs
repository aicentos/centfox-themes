import { readdirSync, readFileSync, existsSync } from "node:fs";
// Full token set used by upstream externals theme packs (classic/editor/seasons-color-themes).
const TOKENS = ["background","foreground","card","cardForeground","popover","popoverForeground","primary","primaryForeground","secondary","secondaryForeground","muted","mutedForeground","panel","accent","accentForeground","destructive","destructiveForeground","border","input","inputBarBg","ring","chart1","chart2","chart3","chart4","chart5"];
const COLOR = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$|^rgba?\([\d.,\s%]+\)$/;
let fail = 0, count = 0;
for (const pack of readdirSync("themes", { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)) {
  const manifest = JSON.parse(readFileSync(`themes/${pack}/plugin.json`, "utf8"));
  if (manifest.id !== pack) { console.error(`${pack}: manifest id != dir`); fail++; }
  if (!/^\^2\./.test(manifest.pluginApiVersion ?? "")) { console.error(`${pack}: pluginApiVersion must allow 2.x declarative themes`); fail++; }
  const seen = new Set();
  for (const t of manifest.themes ?? []) {
    count++;
    if (seen.has(t.id)) { console.error(`${pack}/${t.id}: duplicate theme id`); fail++; }
    seen.add(t.id);
    const theme = JSON.parse(readFileSync(`themes/${pack}/${t.path}`, "utf8"));
    if (!theme.light && !theme.dark) { console.error(`${pack}/${t.id}: no light/dark`); fail++; }
    for (const side of ["light", "dark"]) if (theme[side]) {
      for (const k of TOKENS) if (!(k in theme[side])) { console.error(`${pack}/${t.id} ${side}: missing token ${k}`); fail++; }
      for (const [k, v] of Object.entries(theme[side])) {
        if (!TOKENS.includes(k) && !["radius"].includes(k) && !k.startsWith("shadow")) { console.error(`${pack}/${t.id} ${side}: unknown token ${k}`); fail++; }
        else if (TOKENS.includes(k) && !COLOR.test(v)) { console.error(`${pack}/${t.id} ${side}.${k}: unsupported color ${v} (hex or rgb()/rgba() only)`); fail++; }
      }
    }
  }
  for (const b of manifest.backgrounds ?? []) for (const side of ["light", "dark"])
    if (b.image?.[side] && !existsSync(`themes/${pack}/${b.image[side]}`)) { console.error(`${pack}: missing background ${b.image[side]}`); fail++; }
  for (const o of manifest.ornaments ?? [])
    if (!existsSync(`themes/${pack}/${o.image}`)) { console.error(`${pack}: missing ornament ${o.image}`); fail++; }
}
if (fail) process.exit(1);
console.log(`themes ok (${count})`);
