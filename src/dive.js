const $ = (s) => document.querySelector(s), root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const BOTTOM = 40; // metres, from the surface to the seabed

// Addresses from the old site still work.
const old = { "#/guides": "#guides", "#/projects": "#log", "#/": "#top" }[location.hash];
if (old) location.replace(old);

/* Depth: how far down the page you are */
let top = 0, end = 1, was = scrollY, metres = 0;
const measure = () => {
  const s = $(".surface").getBoundingClientRect();
  top = s.top + scrollY + 60; end = $(".bed").getBoundingClientRect().bottom + scrollY - 60;
  $("#line").style.top = `${top}px`; $("#line").style.height = `${end - top}px`;
  $("#tags").innerHTML = Array.from({ length: BOTTOM / 5 }, (_, i) => `<b style="top:${((i + 1) * 5 / BOTTOM) * 100}%">${(i + 1) * 5}</b>`).join("");
  move();
};
const move = () => {
  const reach = document.documentElement.scrollHeight - innerHeight, start = Math.max(0, top - innerHeight * .44);
  const part = Math.max(0, Math.min(1, (scrollY - start) / (reach - start)));
  metres = part * BOTTOM;
  // The diver starts in the middle of the screen and sinks a little on the way, so that he meets every tag and lands on the bottom.
  $("#line").style.setProperty("--y", `${top + part * (end - top) - scrollY}px`);
  $("#depth").textContent = `${Math.round(metres)} m`;
  root.classList.toggle("dry", scrollY < start);
  if (Math.abs(scrollY - was) > 6) { root.classList.toggle("up", scrollY < was); was = scrollY; }
  glow();
};
addEventListener("scroll", move, { passive: true });
new ResizeObserver(measure).observe(document.body);

/* Release: the same path a dive takes */
const box = $(".dive"), { steps, abort } = JSON.parse(box.dataset.release), scrub = $("#scrub"), wrong = $("#abort");
let failed = false;
const show = (i) => {
  const s = failed && i >= 5 ? abort : steps[i];
  $(".here").style.left = `${s.x}%`; $(".here").style.top = `${s.y}%`;
  $(".step .dives").textContent = s.dive; $(".step h3").textContent = s.ship; $(".what").textContent = s.text;
  scrub.value = i; scrub.setAttribute("aria-valuetext", s.ship);
  box.querySelectorAll("button").forEach((b, n) => b.setAttribute("aria-current", n === i ? "step" : "false"));
};
const fail = (f) => { failed = f; box.classList.toggle("failed", f); wrong.setAttribute("aria-pressed", f); wrong.textContent = f ? "Back to a good day" : "What if it goes wrong?"; };
scrub.oninput = () => { if (failed && +scrub.value < 5) fail(false); show(+scrub.value); };
box.onclick = (e) => { const i = e.target.dataset?.step; if (i) { fail(false); show(+i); } };
wrong.onclick = () => { fail(!failed); show(failed ? 5 : 3); };
show(3);

/* In the dark, plankton lights up around the pointer, as it does in the sea at night */
const c = $("#plankton"), g = c.getContext("2d");
let dots = [], at = { x: -999, y: -999 }, running = false;
function glow() { if (!running && !calm.matches && !document.hidden && metres > 22) { running = true; requestAnimationFrame(draw); } }
addEventListener("pointermove", (e) => { at = { x: e.clientX, y: e.clientY }; }, { passive: true });
document.addEventListener("visibilitychange", glow);
function draw(t) {
  if (metres <= 22 || document.hidden || calm.matches) { g.clearRect(0, 0, c.width, c.height); running = false; return; }
  if (c.width !== innerWidth || c.height !== innerHeight) { c.width = innerWidth; c.height = innerHeight; dots = Array.from({ length: Math.min(90, innerWidth / 14) }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: .8 + Math.random() * 1.6, l: 0, p: Math.random() * 6 })); }
  g.clearRect(0, 0, c.width, c.height); const dark = Math.min(1, (metres - 22) / 10);
  for (const d of dots) {
    d.y += .12; if (d.y > c.height) d.y = 0;
    const x = d.x + Math.sin(t / 2600 + d.p) * 14, near = Math.hypot(x - at.x, d.y - at.y) < 130;
    d.l += ((near ? 1 : 0) - d.l) * (near ? .2 : .02);
    g.globalAlpha = dark * (.16 + d.l * .84); g.fillStyle = "#9ffbe6"; g.shadowColor = "#4ff5d0"; g.shadowBlur = d.l > .05 ? 16 * d.l : 0;
    g.beginPath(); g.arc(x, d.y, d.r * (1 + d.l), 0, 7); g.fill();
  }
  requestAnimationFrame(draw);
}
measure();
