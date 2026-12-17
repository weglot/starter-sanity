// Opens every page of the site in every language, so Weglot translates new
// Sanity content before visitors (and Google) see it.
// Run it after publishing in Sanity:  npm run warm
// or against your live site:          SITE_URL=https://your-site.com npm run warm
import { readFileSync, existsSync } from "node:fs";

if (existsSync(".env")) {
  for (const line of readFileSync(".env", "utf8").split("\n")) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
  }
}

const site = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const rounds = 3; // new content can need a few seconds to be translated
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

const sitemap = await fetch(`${site}/sitemap.xml`).then((r) => {
  if (!r.ok) throw new Error(`Could not read ${site}/sitemap.xml (${r.status})`);
  return r.text();
});
// Only open pages of this site, whatever the sitemap says
const urls = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))].filter((u) => {
  try { return new URL(u).origin === new URL(site).origin; } catch { return false; }
});
console.log(`Warming ${urls.length} pages on ${site}`);

for (let round = 1; round <= rounds; round++) {
  let ok = 0;
  for (const url of urls) {
    const res = await fetch(url).catch(() => null);
    if (res?.ok) ok++;
    else console.warn(`  ${res ? res.status : "failed"} ${url}`);
  }
  console.log(`Round ${round}/${rounds}: ${ok}/${urls.length} pages opened`);
  if (round < rounds) await pause(5000);
}
console.log("Done. New content is now translated in every language.");
