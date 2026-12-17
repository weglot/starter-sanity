// Runs before `npm run dev` and `npm run build`.
// If your Weglot key is missing or wrong:
// - `npm run dev` opens a setup page on http://localhost:3000 where you paste your key,
//   then starts the site as soon as the key works.
// - `npm run build` (and Vercel) stops with a clear message.
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const SIGNUP = "https://auth.weglot.com/register/react?utm_source=sanity_starter&utm_medium=referral&utm_campaign=sanity_starter";
const isBuild = process.argv.includes("--build") || process.env.CI || process.env.VERCEL;

function readEnv(file) {
  if (!existsSync(file)) return {};
  const out = {};
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

const currentKey = () => process.env.WEGLOT_API_KEY || readEnv(".env.local").WEGLOT_API_KEY || readEnv(".env").WEGLOT_API_KEY || "";

async function check(key) {
  if (!/^pk_[A-Za-z0-9]{8,}$/.test(key)) return { ok: false, reason: "A Weglot project key starts with pk_." };
  try {
    const res = await fetch(`https://api.weglot.com/project-settings?api_key=${encodeURIComponent(key)}`);
    if (!res.ok) return { ok: false, reason: "Weglot does not know this key. Copy it again from your project." };
    const data = await res.json();
    const targets = (data.languages || []).filter((l) => l.enabled !== false).map((l) => l.language_to);
    if (!targets.length) return { ok: false, reason: "Your Weglot project has no translation language yet. Add one in Weglot, then try again." };
    return { ok: true, source: data.language_from, targets };
  } catch {
    return { ok: false, reason: "Could not reach Weglot. Check your internet connection." };
  }
}

// Writes the key into .env (created from .env.example if needed)
function saveKey(key) {
  let text = existsSync(".env") ? readFileSync(".env", "utf8") : existsSync(".env.example") ? readFileSync(".env.example", "utf8") : "";
  text = /^WEGLOT_API_KEY=.*$/m.test(text) ? text.replace(/^WEGLOT_API_KEY=.*$/m, `WEGLOT_API_KEY=${key}`) : `${text.trimEnd()}\nWEGLOT_API_KEY=${key}\n`;
  writeFileSync(".env", text);
}

const first = await check(currentKey());
if (first.ok) process.exit(0);

if (isBuild) {
  console.error(`
  ----------------------------------------------------------------
   Weglot key needed
  ----------------------------------------------------------------
   ${currentKey() ? first.reason : "WEGLOT_API_KEY is not set."}

   1. Create a free Weglot account (2 minutes):
      ${SIGNUP}
   2. Create a project and copy its key (it starts with pk_).
   3. Set WEGLOT_API_KEY in .env, or in your host's environment
      variables (Vercel: Settings > Environment Variables).
  ----------------------------------------------------------------
`);
  process.exit(1);
}

const page = () => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Connect Weglot | Sanity + Weglot starter</title>
<style>
*{box-sizing:border-box;margin:0}body{font-family:Inter,system-ui,sans-serif;background:#07070c;color:#f4f4f8;min-height:100vh;display:grid;place-items:center;padding:24px;
background-image:radial-gradient(600px 380px at 50% 0%,rgba(139,92,246,.35),transparent 70%)}
.card{max-width:560px;width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:24px;padding:36px}
h1{font-size:28px;letter-spacing:-.02em;margin-bottom:8px}p{color:#9a9ab0;line-height:1.6}
ol{margin:24px 0;padding-left:20px;display:grid;gap:14px;color:#d6d6e6;line-height:1.5}
a{color:#c4b5fd}.btn{display:inline-block;background:#fff;color:#0b0b12;border-radius:12px;padding:12px 18px;font-weight:600;text-decoration:none}
form{display:flex;gap:8px;margin-top:8px}input{flex:1;background:#0b0b13;border:1px solid rgba(255,255,255,.15);border-radius:12px;padding:12px 14px;color:#fff;font:14px ui-monospace,monospace}
button{background:linear-gradient(135deg,#8b5cf6,#22d3ee);border:0;border-radius:12px;padding:12px 18px;color:#fff;font-weight:700;cursor:pointer}
.msg{margin-top:14px;font-size:14px;min-height:20px}.err{color:#fda4af}.ok{color:#a3e635}small{color:#6d6d85;display:block;margin-top:22px}
</style></head><body><div class="card">
<h1>One step left: connect Weglot</h1>
<p>This starter translates your Sanity site with Weglot. It needs your Weglot project key to know which languages to serve.</p>
<ol>
<li><a class="btn" href="${SIGNUP}" target="_blank" rel="noopener">Create a free Weglot account</a><br><span style="color:#9a9ab0;font-size:14px">Already have one? Open your project instead.</span></li>
<li>Create a project, pick your languages, and copy the project key. It starts with <code>pk_</code>.</li>
<li>Paste it here. It is saved in your <code>.env</code> file, and your site starts right away.</li>
</ol>
<form id="f"><input id="k" placeholder="pk_..." autocomplete="off" spellcheck="false" required><button>Connect</button></form>
<div class="msg" id="m"></div>
<small>You can also add WEGLOT_API_KEY to .env yourself and run npm run dev again.</small>
</div><script>
document.getElementById("f").onsubmit=async e=>{e.preventDefault();const m=document.getElementById("m");m.className="msg";m.textContent="Checking your key...";
const r=await fetch("/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:document.getElementById("k").value.trim()})}).then(r=>r.json());
if(r.ok){m.className="msg ok";m.textContent="Connected: "+r.source+" to "+r.targets.join(", ")+". Starting your site...";setTimeout(function w(){fetch("/").then(x=>x.ok&&location.reload()).catch(()=>setTimeout(w,1500))},6000)}
else{m.className="msg err";m.textContent=r.reason}};
</script></body></html>`;

const port = Number(process.env.PORT) || 3000;
const server = createServer(async (req, res) => {
  // Only this setup page may save a key: reject other hosts (DNS rebinding) and
  // cross-site form posts (a JSON content type forces a CORS preflight this server never allows).
  if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || "")) {
    res.writeHead(403);
    res.end();
    return;
  }
  if (req.method === "POST" && req.url === "/save") {
    if (!String(req.headers["content-type"] || "").startsWith("application/json")) {
      res.writeHead(415);
      res.end();
      return;
    }
    let body = "";
    for await (const chunk of req) body += chunk;
    let key = "";
    try { key = String(JSON.parse(body).key || "").trim(); } catch {}
    const result = await check(key);
    if (result.ok) saveKey(key);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(result));
    if (result.ok) {
      process.env.WEGLOT_API_KEY = key;
      setTimeout(() => server.close(() => process.exit(0)), 300);
    }
    return;
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(page());
});
// Only reachable from this computer
server.listen(port, "127.0.0.1", () => {
  console.log(`\n  Weglot key missing. Open http://localhost:${port} to connect Weglot (2 minutes).\n`);
});
