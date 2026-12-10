/* RLRA tryout: motion. Living river background, before/after wipes, count-ups, character reactions and soft scene changes.
   Animates transform and opacity only. Reduced motion (device setting or Settings > Reduce motion) gives a calm, still version. */
(function () {
"use strict";
const R = window.RLRA;
const reduced = () => document.documentElement.classList.contains("rm") || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

/* ---------- the river world (static scenery; the water layers on top move) ---------- */
const SKY = { river: ["#f9d9a6", "#8cc8e0"], boat: ["#cfe4ee", "#7fb7cf"], dam: ["#9fb3c2", "#5e7a8e"], channels: ["#d8ecd9", "#86c0b4"], levee: ["#e7dcc2", "#94b7c4"],
  bridge: ["#fbe3b0", "#e7a96b"], engine: ["#1a1f2b", "#2f3a4f"], storm: ["#3d4752", "#1f262e"], nav: ["#0f2a3d", "#24506b"], fog: ["#a7b0b8", "#6f7a84"], gold: ["#fff1c9", "#9fd3e3"], night: ["#07121c", "#0e2536"] };
function bg(env, opts = {}) {
  const s = SKY[env] || SKY.river, dark = ["engine", "storm", "nav", "night"].includes(env);
  const water = dark ? "#1d4a63" : "#3b8db3", water2 = dark ? "#2b6a8a" : "#6fb8d6";
  let land = "";
  if (env === "dam") land = '<g' + (opts.lowerDam ? ' transform="translate(0 250)"' : "") + '><rect x="480" y="330" width="260" height="210" fill="#8d99a3"/><g stroke="#6c7780" stroke-width="6">' + [0,1,2,3,4].map((i) => '<line x1="' + (505 + i * 50) + '" y1="345" x2="' + (505 + i * 50) + '" y2="530"/>').join("") + '</g><rect x="470" y="318" width="280" height="18" fill="#6c7780"/></g>';
  if (env === "bridge") land = '<path d="M250 420 Q600 220 950 420" stroke="#5a4630" stroke-width="18" fill="none"/><g stroke="#5a4630" stroke-width="6">' + [0,1,2,3,4,5,6].map((i) => { const x = 330 + i * 90; return '<line x1="' + x + '" y1="' + (420 - Math.round(200 * Math.sin(Math.PI * (x - 250) / 700) * 0.8)) + '" x2="' + x + '" y2="430"/>'; }).join("") + '</g><rect x="230" y="420" width="740" height="16" fill="#5a4630"/>';
  if (env === "levee") land = '<path d="M0 470 L380 430 L420 560 L0 600Z" fill="#8a7a55"/><path d="M1200 470 L820 430 L780 560 L1200 600Z" fill="#8a7a55"/><path d="M0 460 L380 422" stroke="#B69A45" stroke-width="6"/><path d="M1200 460 L820 422" stroke="#B69A45" stroke-width="6"/>';
  if (env === "channels") land = '<path d="M600 520 C 450 470, 300 470, 120 430" stroke="' + water2 + '" stroke-width="40" fill="none"/><path d="M600 520 C 760 470, 900 450, 1100 420" stroke="' + water2 + '" stroke-width="34" fill="none"/>';
  if (env === "engine") land = '<g fill="none" stroke="#B69A45" stroke-width="10" class="shimmer"><circle cx="420" cy="380" r="70"/><circle cx="560" cy="330" r="45"/><circle cx="760" cy="400" r="90"/></g><g fill="#B69A45">' + [0,1,2,3,4,5,6,7].map((i) => '<rect x="' + (412) + '" y="296" width="16" height="22" transform="rotate(' + i * 45 + ' 420 380)"/>').join("") + '</g>';
  if (env === "storm") land = '<g fill="#59636d"><ellipse cx="300" cy="140" rx="230" ry="70"/><ellipse cx="560" cy="110" rx="260" ry="80"/><ellipse cx="900" cy="150" rx="260" ry="70"/></g><g stroke="#9fb2c2" stroke-width="3" opacity=".6" class="wave2">' + Array.from({ length: 26 }, (_, i) => '<line x1="' + (i * 48) + '" y1="200" x2="' + (i * 48 - 30) + '" y2="320"/>').join("") + '</g>';
  if (env === "nav") land = '<g stroke="#B69A45" stroke-width="3" fill="none" opacity=".8"><circle cx="600" cy="300" r="140"/><circle cx="600" cy="300" r="95"/><path d="M600 140 L620 300 L600 460 L580 300Z" fill="#B69A45"/><path d="M440 300 L600 285 L760 300 L600 315Z"/></g><g stroke="#2c5e7c" stroke-width="1">' + Array.from({ length: 13 }, (_, i) => '<line x1="' + i * 100 + '" y1="0" x2="' + i * 100 + '" y2="800"/>').join("") + '</g>';
  if (env === "fog") land = '<g fill="#ffffff" opacity=".45" class="wave2"><ellipse cx="300" cy="420" rx="400" ry="60"/><ellipse cx="900" cy="460" rx="420" ry="70"/></g>';
  const boat = opts.boat || env === "boat" || env === "fog" || env === "gold" ? '<g transform="translate(560 520)"><g class="bob"><path d="M-90 0 L90 0 L60 40 L-60 40Z" fill="#6b4a2b"/><rect x="-4" y="-90" width="8" height="90" fill="#3e2a18"/><path d="M4 -86 L70 -20 L4 -20Z" fill="#fff"/>' + (opts.leak ? '<g fill="#7fc4e8" class="shimmer"><circle cx="-30" cy="48" r="6"/><circle cx="-18" cy="60" r="4"/><circle cx="10" cy="54" r="5"/></g>' : "") + '</g></g>' : "";
  const route = opts.gold || env === "gold" ? '<path d="M80 760 C 300 640, 420 600, 600 560 S 1000 470, 1180 430" stroke="#B69A45" stroke-width="8" stroke-dasharray="18 14" fill="none" class="shimmer"/>' : "";
  return '<div class="bg' + (opts.redirect ? " redirect" : "") + '" aria-hidden="true"><svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s[0] + '"/><stop offset="1" stop-color="' + s[1] + '"/></linearGradient></defs>' +
    '<rect width="1200" height="800" fill="url(#sk)"/>' + (env === "river" || env === "bridge" || env === "gold" ? '<circle cx="900" cy="220" r="70" fill="#fff3c4" opacity=".9"/>' : "") +
    '<g class="pan"><path d="M-100 430 Q 200 360 450 420 T 1000 400 T 1500 420 L1500 800 L-100 800Z" fill="' + (dark ? "#16323f" : "#7a9a6a") + '"/>' +
    '<path d="M-100 800 C 200 650, 380 560, 600 520 S 1100 430, 1500 410 L1500 800Z" fill="' + water + '"/>' +
    '<g class="wave" stroke="' + water2 + '" stroke-width="5" fill="none" opacity=".8"><path d="M-50 720 q 60 -20 120 0 t 120 0 t 120 0 t 120 0"/><path d="M300 620 q 60 -18 120 0 t 120 0 t 120 0"/><path d="M700 520 q 50 -14 100 0 t 100 0 t 100 0 t 100 0"/></g>' +
    '<g class="wave2" stroke="#ffffff" stroke-width="3" fill="none" opacity=".35"><path d="M100 680 q 50 -14 100 0 t 100 0"/><path d="M820 480 q 40 -10 80 0 t 80 0"/></g></g>' + land + route + boat + '</svg></div>';
}


const MOODS = {
  calm:   { speeds: [48, 34, 24], amp: [8, 11, 14], bob: 7 },
  choppy: { speeds: [15, 10, 7], amp: [18, 24, 30], bob: 3.2 },
  storm:  { speeds: [11, 7.5, 5], amp: [26, 32, 40], bob: 2.4 }
};
const WATER = { light: ["#6fb8d6", "#3b8db3", "#2a7aa3"], dark: ["#2b6a8a", "#1d4a63", "#143a4f"], storm: ["#59656f", "#3c4a55", "#27323b"] };
function waveSvg(color, amp, op) {
  const y = 50, d = "M0 " + y + " Q 150 " + (y - amp) + " 300 " + y + " T 600 " + y + " T 900 " + y + " T 1200 " + y + " V140 H0Z";
  const one = '<svg viewBox="0 0 1200 140" preserveAspectRatio="none" focusable="false"><path d="' + d + '" fill="' + color + '" opacity="' + op + '"/></svg>';
  return one + one;
}
function moodOf(env, opts) { if (opts.mood) return opts.mood; if (env === "storm") return "storm"; if (opts.leak) return "choppy"; return "calm"; }
function layer(env, opts) {
  const mood = moodOf(env, opts), M = MOODS[mood], dark = ["engine", "storm", "nav", "night"].includes(env);
  const pal = mood === "storm" ? WATER.storm : dark ? WATER.dark : WATER.light;
  const waves = [0, 1, 2].map((j) => '<div class="wb wb' + j + '" style="animation-duration:' + (M.bob + j * 1.3) + 's"><div class="wl" style="animation-duration:' + M.speeds[j] + 's">' + waveSvg(pal[j], M.amp[j], [0.55, 0.75, 0.92][j]) + "</div></div>").join("");
  const glints = mood === "storm" ? "" : '<div class="glints">' + [[12, 70], [30, 80], [52, 74], [68, 86], [84, 72], [42, 90], [92, 84]].map(([x, y], j) => '<i style="left:' + x + "%;top:" + y + "%;animation-delay:" + (j * 0.9).toFixed(1) + "s;animation-duration:" + (mood === "choppy" ? 2.2 : 4.5) + 's"></i>').join("") + "</div>";
  const rain = mood === "storm" ? '<div class="rain"><i></i></div>' : "";
  return '<div class="bgl mood-' + mood + (dark ? " dark" : "") + '">' + bg(env, opts) + '<div class="waves">' + waves + "</div>" + glints + rain + "</div>";
}
let bgKey = "";
/** Show the river for this screen. Same scene: nothing changes. New scene: soft cross-fade (about 0.9 s). */
function setScene(env, opts) {
  const root = document.getElementById("bgroot"); if (!root) return;
  opts = opts || {};
  const key = env + "|" + moodOf(env, opts) + "|" + JSON.stringify(opts);
  if (key === bgKey) return; bgKey = key;
  root.dataset.env = env; root.dataset.mood = moodOf(env, opts);
  const tmp = document.createElement("div"); tmp.innerHTML = layer(env, opts); const el = tmp.firstChild;
  const old = [].slice.call(root.children);
  if (reduced() || !old.length) { old.forEach((o) => o.remove()); el.classList.add("in"); root.appendChild(el); return; }
  root.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in")));
  setTimeout(() => old.forEach((o) => o.remove()), 1000);
}

/* ---------- before/after: stormy gray "before", then a gold wipe reveals the bright "after" ---------- */
/** @param {string} beforeHtml @param {string} afterHtml @param {string} id unique per screen so it plays once @param {{beforeLine?:string, label?:string}} o */
function ba(beforeHtml, afterHtml, id, o) {
  o = o || {};
  return '<div class="ba" data-ba="' + id + '" role="group" aria-label="' + (o.label || "Before and after") + '">' +
    '<div class="ba-pane ba-after">' + (o.beforeLine ? '<p class="ba-was">' + o.beforeLine + "</p>" : "") + afterHtml + "</div>" +
    '<div class="ba-cover" aria-hidden="true"><div class="ba-in"><div class="ba-pane ba-before"><div class="storm-water"></div>' + beforeHtml + '</div></div><i class="ba-edge"></i></div></div>';
}
/** Count-up number. Shows the final value in markup (no-JS, reduced motion, screen readers). */
const cu = (to, opts) => { opts = opts || {}; return '<span class="cu" data-to="' + to + '" data-from="' + (opts.from || 0) + '"' + (opts.suffix ? ' data-suffix="' + opts.suffix + '"' : "") + ">" + to + (opts.suffix || "") + "</span>"; };

const played = new Set(); let timers = [], rafs = [];
function cancelAll() { timers.forEach(clearTimeout); rafs.forEach(cancelAnimationFrame); timers = []; rafs = []; }
function countUp(el, delay) {
  const to = +el.dataset.to, from = +el.dataset.from || 0, suf = el.dataset.suffix || "", dur = 1200;
  if (!Number.isFinite(to)) return;
  el.textContent = from + suf;
  timers.push(setTimeout(() => {
    const t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(from + (to - from) * e) + suf; if (p < 1) rafs.push(requestAnimationFrame(step)); };
    rafs.push(requestAnimationFrame(step));
  }, delay));
}
const HOLD = 1300, WIPE = 1400;
let lastReact = "";
/** Runs after every render. routeKey identifies the screen; animations replay only on a new screen. */
function afterRender(root, routeChanged, routeKey) {
  if (routeChanged) { cancelAll(); lastReact = ""; }
  const rm = reduced();
  root.querySelectorAll(".ba[data-ba]").forEach((b) => {
    const id = routeKey + "#" + b.dataset.ba, cus = b.querySelectorAll(".cu");
    if (rm || played.has(id)) { b.classList.add("done"); return; }
    played.add(id);
    timers.push(setTimeout(() => b.classList.add("go"), HOLD));
    timers.push(setTimeout(() => b.classList.add("done"), HOLD + WIPE + 200));
    cus.forEach((c) => countUp(c, HOLD + 400));
  });
  root.querySelectorAll(".cu").forEach((c) => {
    if (c.closest(".ba")) return;
    const id = routeKey + "#cu" + c.dataset.to + (c.id || "");
    if (rm || played.has(id)) return; played.add(id); countUp(c, 250);
  });
  // character reactions to right and wrong answers
  const ok = root.querySelector(".card .fb-ok"), no = root.querySelector(".card .fb-no"), sig = routeKey + (ok ? "ok" + ok.textContent : no ? "no" + no.textContent : "");
  if ((ok || no) && sig !== lastReact && !rm) { root.querySelectorAll(".card .pic").forEach((p) => p.classList.add(ok ? "happy" : "nope")); }
  lastReact = sig;
}
/** Soft change between screens: the old card fades out on top while the new one fades in. */
function leave(app) {
  const g = document.getElementById("ghost"), card = app.querySelector(".card");
  if (!g || !card || reduced()) return;
  const r = card.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
  const c = card.cloneNode(true); [c].concat([].slice.call(c.querySelectorAll("*"))).forEach((e) => [].slice.call(e.attributes).forEach((at) => { if (at.name === "id" || at.name.indexOf("data-") === 0 || at.name === "for" || at.name === "tabindex") e.removeAttribute(at.name); }));
  c.classList.remove("enter"); c.classList.add("ghostcard"); c.setAttribute("inert", ""); c.style.cssText = "position:fixed;margin:0;left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px";
  g.innerHTML = ""; g.appendChild(c);
  requestAnimationFrame(() => c.classList.add("out"));
  setTimeout(() => { if (c.parentNode) c.remove(); }, 450);
}
R.motion = { setScene, ba, cu, afterRender, leave, reduced, bg };
})();
