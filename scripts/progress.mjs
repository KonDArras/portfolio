// Builds progress.html, the page for people, from PROGRESS.md and YOUR-STEPS.md. Never edit the HTML.
// Stops when the stage table and the step lists disagree, so neither can quietly go missing.
import { readFileSync, writeFileSync } from "node:fs";
import { marked } from "marked";

const root = new URL("../", import.meta.url);
const read = (f) => readFileSync(new URL(f, root), "utf8").replace(/\r\n/g, "\n");
const md = read("PROGRESS.md");
const fail = (m) => { console.error(`PROGRESS.md: ${m}`); process.exit(1); };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const inline = (s) => marked.parseInline(s);

const sections = Object.fromEntries(md.split(/^## /m).slice(1).map((s) => {
  const i = s.indexOf("\n");
  return [s.slice(0, i).trim(), s.slice(i + 1).trim()];
}));
const need = (name) => sections[name] ?? fail(`the section "${name}" is missing`);
const rows = (text) => text.split("\n").filter((l) => l.startsWith("|")).slice(2)
  .map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));

const now = md.match(/^\*\*Now:\*\* ([\s\S]*?)\n\n/m)?.[1] ?? fail('the "**Now:**" paragraph is missing');

const table = rows(need("Steps"));
const stages = Object.entries(sections).flatMap(([name, body]) => {
  const m = name.match(/^(?:Done: s|S)tage (\d+), (.+)$/);
  if (!m) return [];
  const steps = [...body.matchAll(/^- \[([ x])\] (\d+\.\d+) (.*(?:\n {2}.*)*)/gm)]
    .map(([, x, id, text]) => ({ done: x === "x", id, you: text.startsWith("(you)"), text: text.replace(/^\(you\) /, "") }));
  return [{ n: +m[1], title: m[2], steps, done: steps.filter((s) => s.done).length }];
}).sort((a, b) => a.n - b.n);

if (table.length !== stages.length) fail(`the table has ${table.length} stages, the step lists ${stages.length}`);
for (const s of stages) {
  const row = table.find((r) => +r[0] === s.n) ?? fail(`stage ${s.n} isn't in the table`);
  if (!s.steps.length) fail(`stage ${s.n} has no steps`);
  s.builds = row[1].replace(/^\*\*.*?\*\*: /, "");
  s.status = row[2].replace(/^(✅|🟡|⏳)\s*/u, "");
  s.state = row[2].startsWith("✅") ? "done" : row[2].startsWith("🟡") ? "doing" : "todo";
  if ((s.state === "done") !== (s.done === s.steps.length))
    fail(`stage ${s.n} is "${row[2].slice(0, 20)}" in the table, but ${s.done} of ${s.steps.length} steps are ticked`);
}

const guides = Object.fromEntries(read("YOUR-STEPS.md").split(/^## /m).slice(1).flatMap((s) => {
  const m = s.match(/^(\d+)\. (.+)\n([\s\S]*)/);
  return m ? [[m[1], { title: m[2], body: m[3] }]] : [];
}));
const waiting = rows(need("Waiting for the user")).map(([what, blocks, where]) => {
  const g = guides[where.match(/^YOUR-STEPS\.md (\d+)/)?.[1]];
  return `<li><p>${inline(what)}</p><p class="meta">${blocks === "nothing" ? "Holds nothing up" : `Needed for ${inline(blocks)}`}${g ? "" : `. ${inline(where)}`}</p>
${g ? `<details><summary>How to do it</summary><div class="md">${marked.parse(g.body)}</div></details>` : ""}</li>`;
});

const log = need("Log").split(/^(?=- \d{4}-)/m).map((e) => {
  const [, date, title, body] = e.match(/^- (\d{4}-\d\d-\d\d): \*\*(.+?)\*\*\n?([\s\S]*)/) ?? fail(`can't read the log entry "${e.slice(0, 60)}"`);
  return { date, title, body: marked.parse(body.replace(/^ {2}/gm, "")) };
});
const day = (d) => new Date(`${d}T12:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });

const total = stages.reduce((a, s) => a + s.steps.length, 0);
const done = stages.reduce((a, s) => a + s.done, 0);
const next = stages.find((s) => s.state !== "done");
const label = { done: "Done", doing: "In progress", todo: "Not started" };
const icon = read("public/favicon.svg").replace("<svg ", '<svg aria-hidden="true" ');

const html = `<!doctype html>
<!-- Built by scripts/progress.mjs from PROGRESS.md and YOUR-STEPS.md. Don't edit. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Portfolio: progress</title>
<link rel="icon" href="public/favicon.svg">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light dark;--bg:#e4ecfa;--card:#f7faff;--ink:#0a1733;--soft:#46597c;--main:#27509b;--line:#b5c5e2;--accent:#c97a12;--accent-ink:#8a4f00;--empty:#f7faff}
@media(prefers-color-scheme:dark){:root{--bg:#0a1733;--card:#11254d;--ink:#e4ecfa;--soft:#a9bbdc;--main:#8fb4f5;--line:#2d477a;--accent:#ffb454;--accent-ink:#ffb454;--empty:#11254d}}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:1.5rem}
body{margin:0;background:var(--bg);color:var(--ink);font:1rem/1.55 Archivo,system-ui,sans-serif}
.wrap{max-width:74rem;margin:auto;padding:clamp(1.25rem,4vw,3rem)}
a{color:var(--main);text-underline-offset:.2em}
code{font-size:.88em;overflow-wrap:anywhere}
pre{overflow-x:auto;padding:.75rem;border:1px solid var(--line);border-radius:6px}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:4px}
h1,h2,p,ul,ol{margin:0}
h2{font-size:1.5rem;line-height:1.2;letter-spacing:-.015em}
header{display:grid;grid-template-columns:auto 1fr;gap:clamp(1.5rem,5vw,4rem);align-items:end}
.brand{grid-column:1/-1;display:flex;gap:.6rem;align-items:center;font-weight:600}
.brand svg{width:2.4rem;height:2.4rem}
h1{font-size:clamp(5rem,15vw,10rem);font-weight:650;line-height:.8;letter-spacing:-.06em;color:var(--main);font-variant-numeric:tabular-nums}
h1 span{display:block;margin-top:1.1rem;font-size:1.05rem;letter-spacing:0;line-height:1.3;color:var(--ink);font-weight:500}
.now{max-width:62ch;font-size:1.08rem}
.track{display:flex;gap:.7rem;margin:2.75rem 0 3rem}
.track a{flex:var(--n) 1 0;min-width:0;color:inherit;text-decoration:none}
.cells{display:flex;gap:2px;height:3.2rem}
.cells i{flex:1;background:var(--empty);border:1px solid var(--line);border-radius:2px;transition:transform .15s}
.cells i.x{background:var(--main);border-color:var(--main)}
.cells i.next{background:var(--accent);border-color:var(--accent)}
.track a:hover i{transform:scaleY(1.12)}
.track small{display:block;margin-top:.5rem;font-size:.82rem;line-height:1.25;color:var(--soft);hyphens:auto;overflow-wrap:break-word}
.track b{display:block;color:var(--ink);font-size:1rem}
.cols{display:grid;grid-template-columns:minmax(0,1fr) 21rem;gap:clamp(2rem,4vw,3.5rem);align-items:start}
.bar{display:flex;flex-wrap:wrap;gap:.75rem 1.25rem;align-items:center;margin:1rem 0}
input[type=search]{flex:1 1 14rem;min-width:0;font:inherit;color:inherit;background:var(--card);border:1px solid var(--soft);border-radius:6px;padding:.55rem .8rem}
label{display:flex;gap:.45rem;align-items:center;cursor:pointer}
input[type=checkbox]{width:1.1rem;height:1.1rem;accent-color:var(--main)}
.stage{background:var(--card);border-radius:8px;margin-bottom:.5rem}
summary{cursor:pointer}
.stage>summary{display:grid;grid-template-columns:2rem 1fr auto;gap:.1rem .5rem;padding:.9rem 1.1rem;list-style:none}
.stage>summary::-webkit-details-marker{display:none}
.stage .num{font-size:1.25rem;font-weight:650;color:var(--main);line-height:1.3}
.stage strong{font-size:1.12rem;font-weight:600}
.stage .builds{grid-column:2/-1;color:var(--soft);font-size:.94rem}
.state{font-size:.88rem;color:var(--soft);white-space:nowrap;font-variant-numeric:tabular-nums;padding-top:.15rem}
.doing .state,.isnext .state{color:var(--accent-ink);font-weight:600}
.body{padding:0 1.1rem 1.1rem 3.6rem}
.note{font-size:.94rem;margin-bottom:.7rem}
.steps{list-style:none;padding:0}
.steps li{display:grid;grid-template-columns:1.2rem 2.4rem 1fr;gap:.4rem;padding:.45rem 0;border-top:1px solid var(--line)}
.steps svg{width:1.05rem;height:1.05rem;margin-top:.25rem;fill:none;stroke:var(--soft);stroke-width:1.5}
.steps .x svg{stroke:var(--main);stroke-width:2.4}
.steps .id{color:var(--soft);font-variant-numeric:tabular-nums}
.you{color:var(--accent-ink);font-weight:600}
aside{position:sticky;top:1.5rem;max-height:calc(100vh - 3rem);overflow:auto;border-top:4px solid var(--accent);padding-top:1rem}
aside ul{list-style:none;padding:0}
aside>ul>li{padding:.9rem 0;border-bottom:1px solid var(--line);font-size:.96rem;overflow-wrap:break-word}
.meta{color:var(--soft);font-size:.88rem;margin-top:.25rem}
aside summary{color:var(--main);font-weight:600;margin-top:.35rem;font-size:.92rem}
.md{font-size:.93rem}.md>*+*{margin-top:.6rem}.md ul,.md ol{padding-left:1.2rem}.md li+li{margin-top:.35rem}
.log{margin-top:3.5rem;max-width:52rem}
.log .bar{margin-bottom:.5rem}
.entry{border-top:1px solid var(--line)}
.entry>summary{display:grid;grid-template-columns:8.5rem 1fr;padding:.8rem 0;list-style:none}
.entry>summary::-webkit-details-marker{display:none}
.entry time{color:var(--soft)}
.entry b{font-weight:600}
.entry:hover b,.stage:hover strong{text-decoration:underline;text-underline-offset:.2em}
.entry .md{padding:0 0 1.2rem 8.5rem}
button{font:inherit;color:var(--main);background:none;border:1px solid currentColor;border-radius:6px;padding:.3rem .8rem;cursor:pointer}
footer{margin-top:3rem;color:var(--soft);font-size:.94rem}
footer .md{max-width:62ch;margin:.6rem 0 1rem}
[hidden]{display:none!important}
@media(max-width:60rem){.cols{grid-template-columns:minmax(0,1fr)}aside{position:static;max-height:none;grid-row:1}}
@media(max-width:46rem){header{grid-template-columns:1fr}.track{flex-wrap:wrap}.track a{flex:0 0 calc(33.33% - .5rem)}.cells{height:1.8rem}.body{padding-left:1.1rem}.entry>summary{grid-template-columns:1fr}.entry .md{padding-left:0}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
@media print{aside{position:static;max-height:none}.bar{display:none}}
</style>
</head>
<body>
<div class="wrap">
<header>
<div class="brand">${icon}<span>Christos Karagiannis, portfolio</span></div>
<h1>${done}<span>of ${total} steps done</span></h1>
<div class="now">${inline(now)}</div>
</header>
<nav class="track" aria-label="Stages">
${stages.map((s) => `<a href="#stage-${s.n}" style="--n:${s.steps.length}" title="${esc(s.title)}: ${s.done} of ${s.steps.length}"><span class="cells" aria-hidden="true">${s.steps.map((x) => `<i class="${x.done ? "x" : s === next && x === s.steps.find((y) => !y.done) ? "next" : ""}"></i>`).join("")}</span><small><b>${s.n}</b>${esc(s.title)}</small></a>`).join("\n")}
</nav>
<div class="cols">
<main>
<h2>Steps</h2>
<div class="bar"><input type="search" id="q" placeholder="Search steps and log" aria-label="Search steps and log"><label><input type="checkbox" id="left"> Only what's left</label></div>
${stages.map((s) => `<details class="stage ${s.state}${s === next ? " isnext" : ""}" id="stage-${s.n}"${s === next ? " open" : ""}>
<summary><span class="num">${s.n}</span><strong>${esc(s.title)}</strong><span class="state">${s === next && s.state === "todo" ? "Next" : label[s.state]}, ${s.done}/${s.steps.length}</span><span class="builds">${inline(s.builds)}</span></summary>
<div class="body">${s.status ? `<p class="note">${inline(s.status)}</p>` : ""}<ul class="steps">
${s.steps.map((x) => `<li class="${x.done ? "x" : ""}"><svg viewBox="0 0 16 16" role="img" aria-label="${x.done ? "Done" : "To do"}">${x.done ? '<path d="M2 8.5l4 4 8-9"/>' : '<circle cx="8" cy="8" r="6"/>'}</svg><span class="id">${x.id}</span><span>${x.you ? '<span class="you">You:</span> ' : ""}${inline(x.text)}</span></li>`).join("\n")}
</ul></div></details>`).join("\n")}
<p id="none" role="status" hidden>No step or log entry matches.</p>
</main>
<aside aria-label="Waiting for you"><h2>Waiting for you</h2><ul>
${waiting.join("\n") || "<li>Nothing right now.</li>"}
</ul></aside>
</div>
<section class="log"><div class="bar"><h2>Log</h2><button type="button" id="all">Open all</button></div>
${log.map((e, i) => `<details class="entry"${i ? "" : " open"}><summary><time datetime="${e.date}">${day(e.date)}</time><b>${inline(e.title)}</b></summary><div class="md">${e.body}</div></details>`).join("\n")}
</section>
<footer><details><summary>What Claude does when you say "continue"</summary><div class="md">${marked.parse(need('When the user says "continue"'))}</div></details></footer>
</div>
<script>
const $ = (s, r = document) => [...r.querySelectorAll(s)], q = document.getElementById("q"), left = document.getElementById("left"), all = document.getElementById("all");
const plain = (s) => s.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();
const stages = $(".stage"), entries = $(".entry"), before = new Map([...stages, ...entries].map((d) => [d, d.open]));
let filtering = false;
function filter() {
  const t = plain(q.value.trim()), on = !!t || left.checked;
  if (on && !filtering) for (const d of before.keys()) before.set(d, d.open);
  let shown = 0;
  for (const s of stages) {
    const whole = !t || plain(s.querySelector("summary").textContent).includes(t);
    let n = 0;
    for (const li of $(".steps li", s)) {
      li.hidden = (left.checked && li.classList.contains("x")) || !(whole || plain(li.textContent).includes(t));
      if (!li.hidden) n++;
    }
    s.hidden = !n; shown += n; s.open = on ? n > 0 : before.get(s);
  }
  for (const e of entries) {
    e.hidden = !!t && !plain(e.textContent).includes(t);
    if (t && !e.hidden) shown++;
    e.open = t ? !e.hidden : before.get(e);
  }
  filtering = on;
  document.getElementById("none").hidden = shown > 0;
}
q.addEventListener("input", filter);
left.addEventListener("change", filter);
all.addEventListener("click", () => {
  const open = entries.some((e) => !e.open);
  for (const e of entries) e.open = open;
  all.textContent = open ? "Close all" : "Open all";
});
function go(hash) {
  const s = /^#stage-\\d+$/.test(hash) && document.querySelector(hash);
  if (!s) return;
  if (s.hidden) { q.value = ""; left.checked = false; filter(); }
  s.open = true; s.scrollIntoView();
}
for (const a of $(".track a")) a.addEventListener("click", () => go(a.hash));
go(location.hash);
</script>
</body>
</html>
`;
writeFileSync(new URL("progress.html", root), html);
console.log(`progress.html: ${done} of ${total} steps done`);
