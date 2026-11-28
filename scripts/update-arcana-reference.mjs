import { writeFile } from "node:fs/promises";

// Manual snapshot refresh; the application never contacts these services.
const dataUrl = "https://cielui.com/api/ranking-stats";
const nameUrls = ["https://aion.xtopolis.com/meta/pve/", "https://aion.xtopolis.com/meta/pvp/"];
async function get(url, json = false) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return json ? response.json() : response.text();
}
const [data, ...pages] = await Promise.all([get(dataUrl, true), ...nameUrls.map((url) => get(url))]);
if (!data.ready || !data.updatedAt) throw new Error("Aggregate data is unavailable.");
const names = new Map();
for (const page of pages) {
  for (const match of page.matchAll(/src="\/icons\/skills\/([^"/]+)\.webp"[^>]*>\s*([^<]+)<\/span>/g)) {
    names.set(match[1].toLowerCase(), match[2].trim().replaceAll("&#39;", "'").replaceAll("&amp;", "&"));
  }
}
if (names.size < 50) throw new Error("Skill name catalog changed; inspect before updating.");
const jobs = { gladiator: "검성", templar: "수호성", assassin: "살성", ranger: "궁성", sorcerer: "마도성", spiritmaster: "정령성", cleric: "치유성", chanter: "호법성", fighter: "권성" };
const classes = {};
let translated = 0;
let total = 0;
for (const [key, job] of Object.entries(jobs)) {
  classes[key] = {};
  for (const mode of ["pve", "pvp"]) {
    const row = data.adoption[job]?.modes?.[mode];
    if (!row || !Number.isInteger(row.sampleCount) || row.sampleCount <= 0) throw new Error(`Missing ${key}/${mode}`);
    const rows = [...(row.skillBreaks?.active?.[20] ?? []), ...(row.stigma20 ?? []).filter((skill) => /_Passive_/i.test(skill.icon))];
    const seen = new Set();
    const skills = rows.flatMap((skill) => {
      const iconKey = /\/([^/]+)\.png$/i.exec(skill.icon)?.[1]?.toLowerCase();
      if (!iconKey || seen.has(iconKey)) return [];
      seen.add(iconKey);
      if (!Number.isInteger(skill.count) || skill.count <= 0 || skill.count > row.sampleCount) throw new Error(`Invalid count: ${key}/${mode}/${skill.name}`);
      const name = names.get(iconKey) ?? skill.name;
      total++;
      if (name !== skill.name) translated++;
      return [{ name, sourceName: skill.name, iconKey, count: skill.count }];
    }).sort((a, b) => b.count - a.count);
    if (skills.length < 4) throw new Error(`Insufficient skills: ${key}/${mode}`);
    classes[key][mode] = { sampleSize: row.sampleCount, skills };
  }
}
const snapshot = { sourceUrl: "https://cielui.com/stats/stigma", dataUrl, nameUrls, updatedAt: data.updatedAt, checkedDate: process.argv[2] ?? new Date().toISOString().slice(0, 10), metric: "active skills at level 20 and passive skills in stigma20; count / mode sampleCount", classes };
await writeFile(new URL("../domains/character/data/arcana-reference.json", import.meta.url), `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`Arcana reference: ${total} skills, ${translated} with Global names, ${Object.keys(classes).length} classes, PvE/PvP.`);
