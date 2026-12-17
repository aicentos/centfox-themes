import { readdirSync, readFileSync } from "node:fs";
let fail = 0;
for (const pack of readdirSync("themes")) {
  const manifest = JSON.parse(readFileSync(`themes/${pack}/plugin.json`, "utf8"));
  for (const t of manifest.themes ?? []) {
    const theme = JSON.parse(readFileSync(`themes/${pack}/${t.path}`, "utf8"));
    if (!theme.light && !theme.dark) { console.error(`${pack}/${t.id}: no light/dark`); fail++; }
  }
}
if (fail) process.exit(1);
console.log("themes ok");
