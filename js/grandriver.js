/* Grand River Method screens. Numbers come from data/grandriver.js. */
(function () {
"use strict";
const R = window.RLRA, G = R.grand;
function money(n) { return "$" + Number(n).toFixed(2); }
function stubHtml(model, hot, opts) {
  opts = opts || {};
  const row = function (id, label, value) {
    const cls = "phone-line" + (hot === id ? " hot" : "") + (opts.seen && opts.seen[id] ? " seen" : "");
    return '<button type="button" class="' + cls + '" data-line="' + id + '"><span>' + label + '</span><b>' + value + '</b></button>';
  };
  const gross = model.gross;
  let rows = model.rows.map(function (r) { return row(r[0], r[1], money(r[2])); }).join("");
  const dedShow = model.hideDed ? "?" : money(model.ded);
  const netShow = model.hideNet ? "?" : money(model.net);
  return '<article class="phone-doc' + (opts.zoom ? " big" : "") + '" aria-label="' + model.employer + ' pay stub for ' + model.employee + '">' +
    '<header class="phone-doc-h"><b>' + model.employer + '</b><span>' + model.place + '</span></header>' +
    row("who", model.employee + " · ID " + model.empId, model.employer.split(" ")[0]) +
    row("period", "Pay period", model.period) +
    row("date", "Pay date", model.date) +
    row("hours", "Regular hours", String(model.regH)) +
    row("rate", "Hourly rate", money(model.regR)) +
    row("gross", "Gross earnings", money(gross)) +
    rows +
    row("ded", "Total deductions", dedShow) +
    row("net", "Net pay", netShow) +
    row("ytd", "YTD gross / YTD net", (model.ytdG != null ? money(model.ytdG) : money(gross)) + " / " + (model.ytdN != null ? money(model.ytdN) : netShow)) +
    row("method", model.freq + " · " + model.method, "Pay method") +
    '<p class="phone-note">' + G.DISC + '</p></article>' +
    '<button type="button" class="phone-zoom" data-zoom="1">Zoom</button>';
}
function cards(opts, picked) {
  return '<div class="opts">' + opts.map(function (o, i) {
    return '<button type="button" class="opt" data-opt="' + i + '" aria-pressed="' + (picked === i) + '">' + o + '</button>';
  }).join("") + '</div>';
}
function readyBeat(b, T) {
  if (!b || b.k === "story" || b.k === "kind" || b.k === "ready" || b.k === "fica" || b.k === "plan" || b.k === "journal" || b.k === "reflect" || b.k === "lab") return true;
  if (b.k === "cliff") return T.pick === 0 || T.pick === 1 || T.pick === 2;
  if (b.k === "pick") return T.pick === b.ans;
  if (b.k === "explore") return G.SECTIONS.every(function (s) { return T.seen && T.seen[s[0]]; });
  if (b.k === "paper") { const form = G.PAPERS[b.form]; return !!(form && form.parts.every(function (p) { return T.seen && T.seen[p[0]]; })); }
  if (b.k === "taps") return b.items.every(function (it) { return T.seen && T.seen[it[0]]; });
  if (b.k === "extra") return true;
  if (b.k === "ytd") return (T.checks || 1) >= 1;
  if (b.k === "mission") return T.missionOk !== false;
  return true;
}
function kindIcon(id, motif) {
  const person = '<circle cx="28" cy="16" r="8" fill="none" stroke="#111" stroke-width="2.5"/><path d="M28 24 v18 M28 30 h-12 M28 30 h12 M28 42 l-8 16 M28 42 l8 16" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>';
  const extra = {
    job: '<path d="M58 22 h36 v28 h-36 z" fill="none" stroke="#B69A45" stroke-width="2.5"/><path d="M58 30 h36" stroke="#B69A45" stroke-width="2.5"/>',
    self: '<circle cx="78" cy="48" r="8" fill="none" stroke="#B69A45" stroke-width="2.5"/><path d="M70 40 h16 M86 28 v14" fill="none" stroke="#B69A45" stroke-width="2.5" stroke-linecap="round"/>',
    biz: '<path d="M62 28 h28 l-4 22 h-20 z" fill="none" stroke="#B69A45" stroke-width="2.5"/><path d="M70 28 v-6 h12 v6" fill="none" stroke="#B69A45" stroke-width="2.5"/>',
    gift: '<rect x="60" y="28" width="28" height="22" rx="2" fill="none" stroke="#B69A45" stroke-width="2.5"/><path d="M60 36 h28 M74 28 v22 M68 28 q6 8 6 0 M80 28 q-6 8 -6 0" fill="none" stroke="#B69A45" stroke-width="2.5"/>',
    stream: '<circle cx="78" cy="40" r="8" fill="#B69A45"/>',
    leak: '<path d="M70 28 v16" stroke="#9bb7c9" stroke-width="3" class="drip"/><circle cx="70" cy="50" r="3" fill="#9bb7c9"/>',
    current: '<path d="M62 40 H96" stroke="#9bb7c9" stroke-width="3"/><path d="M70 34 L62 40 L70 46" fill="none" stroke="#9bb7c9" stroke-width="3"/>',
    bridge: '<path d="M58 44 H98" stroke="#B69A45" stroke-width="3"/><path d="M66 44 v10 M90 44 v10" stroke="#111" stroke-width="2.5"/>',
    dam: '<rect x="70" y="24" width="10" height="28" fill="#111"/><path d="M58 36 H70" stroke="#9bb7c9" stroke-width="3"/>',
    shield: '<path d="M78 22 l12 5 v10 c0 8 -12 12 -12 12 s-12 -4 -12 -12 v-10 z" fill="none" stroke="#B69A45" stroke-width="2.5"/>',
    paper: '<rect x="58" y="24" width="28" height="22" fill="none" stroke="#B69A45" stroke-width="2.5"/>',
    house: '<path d="M60 40 L78 26 L96 40 V54 H60 Z" fill="none" stroke="#B69A45" stroke-width="2.5"/>',
    steer: '<path d="M62 48 Q78 28 96 48" fill="none" stroke="#B69A45" stroke-width="2.5"/>'
  };
  return '<svg class="kind-bob" viewBox="0 0 110 70" aria-hidden="true">' + person + (extra[id] || extra[motif] || extra.stream) + "</svg>";
}
function riverBand(motif) {
  const mark = motif === "leak" ? '<g class="drip"><circle cx="168" cy="46" r="3" fill="#9bb7c9"/></g>'
    : motif === "bridge" ? '<path class="draw" d="M36 30 H284" stroke="#B69A45" stroke-width="4" fill="none"/><path d="M70 30 v14 M250 30 v14" stroke="#111" stroke-width="3"/>'
    : motif === "dam" ? '<rect x="230" y="12" width="14" height="28" fill="#111"/>'
    : motif === "shield" ? '<path d="M250 10 l14 5 v10 c0 8 -14 14 -14 14 s-14 -6 -14 -14 v-10 z" fill="none" stroke="#B69A45" stroke-width="2.5"/>'
    : motif === "current" ? '<path class="flow back" d="M300 22 H24" stroke="#9bb7c9" stroke-width="3" fill="none"/>'
    : "";
  return '<svg class="river-band" viewBox="0 0 320 52" aria-hidden="true"><path class="flow" d="M0 24 Q40 14 80 24 T160 24 T240 24 T320 24" fill="none" stroke="#9bb7c9" stroke-width="3"/><path class="flow slow" d="M0 36 Q50 46 100 36 T200 36 T320 36" fill="none" stroke="#B69A45" stroke-width="2"/><circle class="coin" cx="18" cy="24" r="5" fill="#B69A45"/>' + mark + "</svg>";
}
function kindView(b, i, ch, api) {
  const T = api.T, esc = api.esc;
  const go = function () {
    if (!readyBeat(b, T)) return;
    T.flip = ""; T.pick = null; T.bad = ""; T.mean = "";
    const last = i === ch.beats.length - 1;
    if (!last) { T.step = i + 1; api.render(); } else api.next();
  };
  if (b.k === "ready") {
    const cards = ch.beats.filter(function (x) { return x.k === "kind"; });
    const icons = cards.map(function (card) {
      return '<div class="kind-mini">' + kindIcon(card.icon || card.id, card.motif) + "<b>" + esc(card.label) + "</b></div>";
    }).join("");
    return {
      fit: true, cardClass: "kindcard",
      kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0") + " · Teaching",
      html: riverBand("stream") + "<h1>" + esc(b.title || "On the river") + "</h1><div class=\"kind-row\">" + icons + "</div>" + api.say("LEXI", "\"" + esc(b.say) + "\"") +
        '<button type="button" class="kind-back" data-back="1">Back</button>',
      main: { label: b.btn || "Ready to try?", fn: go },
      bind: function (root) { bindStory(root, b, api); }
    };
  }
  const open = T.flip === b.id;
  const total = b.of || ch.beats.filter(function (x) { return x.k === "kind"; }).length || 4;
  const dots = [];
  for (let n = 1; n <= total; n++) dots.push('<i class="' + (n === b.n ? "on" : "") + '"></i>');
  return {
    fit: true, cardClass: "kindcard",
    kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0") + " · Teaching",
    html: riverBand(b.motif) + "<h1>" + esc(b.day) + "</h1><p>" + esc(b.story) + "</p>" +
      '<button type="button" class="kind-flip' + (open ? " is-on" : "") + '" data-flip="1" aria-pressed="' + open + '" aria-label="Tap the picture to name this part of the river">' + kindIcon(b.icon || b.id, b.motif) + "</button>" +
      (open ? '<p class="kind-label">' + esc(b.label) + "</p><p><b>" + esc(b.clueLabel || "How you can tell") + ":</b> " + esc(b.clue) + "</p>" + api.say("LEXI", "\"" + esc(b.say) + "\"") : '<p class="note">Tap the picture.</p>') +
      '<p class="ovdots" aria-hidden="true">' + dots.join("") + '</p><p class="note">' + b.n + " of " + total + "</p>" +
      '<button type="button" class="kind-back" data-back="1">Back</button>',
    main: { label: "Next", fn: go },
    bind: function (root) { bindStory(root, b, api); }
  };
}
function bindStory(root, b, api) {
  const T = api.T;
  const flip = root.querySelector("[data-flip]");
  if (flip) flip.onclick = function () { T.flip = T.flip === b.id ? "" : b.id; api.render(); };
  const back = root.querySelector("[data-back]");
  if (back) back.onclick = function () {
    T.flip = ""; T.pick = null; T.bad = "";
    const step = T.step || 0;
    if (step > 0) { T.step = step - 1; api.render(); }
  };
}
function view(id, api) {
  const T = api.T, esc = api.esc;
  if (id === "mastery") return mastery(api);
  const ch = G.chapters[id];
  if (!ch) return { html: "<p>This chapter is missing.</p>", main: { label: "Next", fn: api.next } };
  if (T.seen == null) T.seen = {};
  if (T.checks == null) T.checks = 1;
  if (T.extra == null) T.extra = 0;
  const i = Math.min(T.step || 0, ch.beats.length - 1);
  const b = ch.beats[i];
  const last = i === ch.beats.length - 1;
  const ok = readyBeat(b, T);
  if (b.k === "kind" || b.k === "ready") return kindView(b, i, ch, api);
  if (b.k === "paper") return paperView(b, i, ch, api);
  let body = "";
  if (b.before === "stub" || b.k === "explore") body += stubHtml(G.DESIGN, T.hot, { seen: T.seen, zoom: T.zoom });
  if (b.k === "story") body += b.html;
  if (b.k === "pick") {
    if (b.before && b.before !== "stub") body += b.before;
    body += api.say("LEXI", "\"" + esc(b.q) + "\"") + cards(b.opts, T.pick);
    if (T.pick === b.ans) body += api.say("LEXI", "\"" + esc(b.ok) + "\"");
    else if (T.bad) body += api.say("LEXI", "\"" + esc(T.bad) + "\"");
  }
  if (b.k === "explore") {
    const n = G.SECTIONS.filter(function (s) { return T.seen[s[0]]; }).length;
    body += '<p class="note">Tap each part. ' + n + " of 10 parts opened.</p>";
  }
  if (b.k === "fica") {
    const f = G.fica(b.gross);
    body += stubHtml(G.DESIGN, "ss", { zoom: T.zoom }) + '<div class="res"><b>FICA on ' + money(b.gross) + '</b><p>Social Security 6.2% = ' + money(f.ss) + '<br>Medicare 1.45% = ' + money(f.med) + '<br>Together = ' + money(f.total) + '</p></div>' + api.say("LEXI", "\"FICA is Social Security plus Medicare. This calculator uses those two rates only.\"");
  }
  if (b.k === "extra") {
    const net = G.cents(255 - T.extra), year = G.cents(T.extra * 52);
    body += stubHtml(G.DESIGN, "fed", { zoom: T.zoom }) +
      '<p><b>Extra federal withholding this paycheck</b></p><div class="stepper"><button type="button" data-step="-5" aria-label="Less">−</button><b>' + money(T.extra) + '</b><button type="button" data-step="5" aria-label="More">+</button></div>' +
      '<div class="res">New net pay ' + money(net) + '<br>Extra over 52 weeks ' + money(year) + '</div>' +
      api.say("LEXI", "\"Move the amount. The new net pay is $255 minus the extra dollars. This is practice math, not tax advice.\"");
  }
  if (b.k === "ytd") {
    const y = G.ytd(T.checks);
    body += '<p><b>Paychecks received</b></p><div class="stepper"><button type="button" data-step="-1" aria-label="Fewer">−</button><b>' + y.n + '</b><button type="button" data-step="1" aria-label="More">+</button></div>' +
      '<div class="res">YTD gross ' + money(y.gross) + '<br>YTD deductions ' + money(y.ded) + '<br>YTD net ' + money(y.net) + '</div>' +
      api.say("LEXI", "\"Each practice paycheck is $300 gross, $45 deducted, and $255 net. Slide the count.\"");
  }
  if (b.k === "error") {
    body += '<div class="cmp"><p><b>Time record</b><br>20 hours × $15 = $300</p><p><b>Stub as printed</b><br>18 hours × $15 = $270</p></div>' + api.say("LEXI", "\"The stub is short $30. Trust, but verify.\"");
  }
  if (b.k === "taps") {
    const n = b.items.filter(function (it) { return T.seen[it[0]]; }).length;
    body += '<div class="opts">' + b.items.map(function (it) {
      return '<button type="button" class="opt" data-line="' + it[0] + '" aria-pressed="' + !!T.seen[it[0]] + '">' + (T.seen[it[0]] ? "✔ " : "") + it[1] + '</button>';
    }).join("") + '</div><p class="note">' + n + " of " + b.items.length + " checked.</p>";
  }
  if (b.k === "plan") body += planHtml(api);
  if (b.k === "journal") body += journalHtml(api);
  if (b.k === "reflect") body += reflectHtml(api);
  if (b.k === "cliff") body += cliffHtml(api);
  if (b.k === "lab") body += labHtml(api);
  if (b.k === "mission") body += missionHtml(api);
  const instr = ok ? (last ? "Tap Next." : "Tap Next.") : "Answer, then the button turns on.";
  return {
    kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0"),
    html: api.pic("lexi", "sm") + "<h1>" + esc(ch.title) + "</h1>" + body + '<p class="instr">' + instr + "</p>",
    main: { label: last ? "Next" : "Next", disabled: !ok, fn: function () {
      if (!readyBeat(b, T)) return;
      T.pick = null; T.bad = ""; T.mean = "";
      if (!last) { T.step = i + 1; api.render(); } else api.next();
    } },
    bind: function (root) { bind(root, b, api); }
  };
}
function bind(root, b, api) {
  const T = api.T;
  const z = root.querySelector("[data-zoom]");
  if (z) z.onclick = function () { T.zoom = !T.zoom; api.render(); };
  root.querySelectorAll("[data-opt]").forEach(function (btn) {
    btn.onclick = function () {
      const j = +btn.dataset.opt;
      T.pick = j;
      T.bad = (b.ans != null && j !== b.ans) ? b.hint : "";
      if (b.k === "cliff") saveCliff(j, api);
      api.render();
    };
  });
  root.querySelectorAll("[data-pstep]").forEach(function (btn) {
    btn.onclick = function () { stepPaper(root, api, +btn.dataset.pstep); };
  });
  root.querySelectorAll("[data-line]").forEach(function (btn) {
    btn.onclick = function (e) {
      e.stopPropagation();
      const id = btn.getAttribute("data-line");
      T.seen[id] = 1;
      T.hot = id;
      const text = btn.getAttribute("data-mean") || G.MEANS[id] || "";
      if (text) T.mean = text;
      api.render();
      if (text && window.RLRA.openPart) window.RLRA.openPart(text, id);
    };
  });
  const flip = root.querySelector("[data-flip]");
  if (flip) flip.onclick = function () { T.flip = T.flip === b.id ? "" : b.id; api.render(); };
  const back = root.querySelector("[data-back]");
  if (back) back.onclick = function () {
    T.flip = ""; T.pick = null; T.bad = "";
    const step = api.T.step || 0;
    if (step > 0) { api.T.step = step - 1; api.render(); }
  };
  root.querySelectorAll("[data-step]").forEach(function (btn) {
    btn.onclick = function () {
      const d = +btn.dataset.step;
      if (b.k === "extra") T.extra = Math.max(0, Math.min(40, (T.extra || 0) + d));
      if (b.k === "ytd") T.checks = Math.max(1, Math.min(12, (T.checks || 1) + d));
      api.render();
    };
  });
  if (b.k === "plan") bindPlan(root, api);
  if (b.k === "journal") bindFields(root, api, "journal", ["problem", "who", "idea"]);
  if (b.k === "reflect") bindFields(root, api, "reflect", ["r1", "r2", "r3", "r4", "r5"]);
  if (b.k === "mission") bindMission(root, api);
  if (b.k === "lab") root.querySelectorAll("[data-gochap]").forEach(function (btn) {
    btn.onclick = function () { api.goChapter(btn.dataset.gochap); };
  });
}
function planHtml(api) {
  const p = planState(api);
  const sum = G.cents(p.needs + p.personal + p.save);
  const left = G.cents(255 - sum);
  return stubHtml(G.DESIGN, "net") + '<p>Zero-based plan: net pay − your plan = $0.</p>' +
    field("needs", "Needs", p.needs) + field("personal", "Personal", p.personal) + field("save", "Savings and goals", p.save) +
    '<div class="res" id="planLeft">Planned ' + money(sum) + ' · Left ' + money(left) + (left === 0 ? " · Every dollar has a job." : "") + '</div>' +
    api.say("LEXI", "\"The example starts at $150 needs, $60 personal, and $45 savings. That is $255. If the next check were only $200, you would shrink a want before a need. You can edit the boxes.\"");
}
function planState(api) {
  const saved = api.S.notes["Design paycheck plan"];
  if (!api.T.plan) api.T.plan = saved && typeof saved === "object" ? saved : { needs: 150, personal: 60, save: 45 };
  return api.T.plan;
}
function field(id, label, val, num) {
  return '<label class="f" for="' + id + '">' + label + '</label><input class="txt" id="' + id + '"' + (num ? ' inputmode="decimal"' : "") + ' value="' + String(val == null ? "" : val).replace(/"/g, "&quot;") + '">';
}
function bindPlan(root, api) {
  ["needs", "personal", "save"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () {
      const n = R.score.toNum(el.value);
      api.T.plan[id] = n == null || n < 0 ? 0 : n;
      api.S.notes["Design paycheck plan"] = api.T.plan;
      api.save();
      const p = api.T.plan, sum = G.cents(p.needs + p.personal + p.save), left = G.cents(255 - sum);
      const box = root.querySelector("#planLeft");
      if (box) box.textContent = "Planned $" + sum.toFixed(2) + ". Left $" + left.toFixed(2) + ".";
      api.enableMain(left === 0);
    };
  });
}
function journalHtml(api) {
  const j = noteObj(api, "journal", { problem: "A teen can't tell gross pay from net pay.", who: "Design, age 16, at a first job.", idea: "A tiny paycheck explainer that adds hours × rate and subtracts the practice deductions." });
  return '<p><b>AI Builder Journal · Step 1 · My First Digital Asset Idea</b></p>' +
    field("problem", "What problem?", j.problem) + field("who", "Who has it?", j.who) + field("idea", "What could you build?", j.idea) +
    api.say("LEXI", "\"This example is pretend. Change it to yours. I saved it on this device.\"");
}
function reflectHtml(api) {
  const ex = {
    r1: "Employment income is pay from an employer.",
    r2: "Gross pay is hours times rate.",
    r3: "Net pay is what remains after deductions.",
    r4: "I would check hours before I spend the deposit.",
    r5: "I would give every net dollar a job."
  };
  const v = noteObj(api, "reflect", ex);
  return ["r1", "r2", "r3", "r4", "r5"].map(function (id, n) {
    return field(id, (n + 1) + ". " + ["What is employment income?", "How do you get gross pay?", "What is net pay?", "What will you verify on a stub?", "What will you do with what remains?"][n], v[id]);
  }).join("") + api.say("LEXI", "\"These starters are editable. They are your words for the yearbook.\"");
}
function cliffHtml(api) {
  const opts = ["Delay and save", "Pay cash", "Finance at $60 a month"];
  return '<p>On Grand River Avenue, a tech item costs $600. The salesperson says, "You only need $60 a month." Legacy asks, "Sixty dollars a month for how long?"</p>' +
    api.say("LEXI", "\"What would you do? Episode 002 will remember this choice.\"") + cards(opts, api.T.pick);
}
function saveCliff(j, api) {
  const labels = ["Delay and save", "Pay cash", "Finance at $60 a month"];
  const row = { key: "grm-cliff", id: "ep2-finance", week: 1, pick: j, label: labels[j], tag: j === 2 ? "trade" : "strong" };
  api.S.choices = (api.S.choices || []).filter(function (c) { return c.id !== "ep2-finance"; });
  api.S.choices.push(row);
  api.S.notes["Episode 002 choice"] = labels[j];
  api.save();
}
function labHtml(api) {
  const tools = [["c03", "Pay Stub Explorer"], ["c04", "Gross Pay Calculator"], ["c06", "Tax and Deduction Explorer"], ["c10", "W-4 Simulator"], ["c13", "Payroll Error Detective"], ["c16", "Paycheck Allocation Tool"], ["c17", "Savings Goal Simulator"], ["c17", "AI Builder Journal"]];
  return '<div class="opts">' + tools.map(function (t) {
    return '<button type="button" class="opt" data-gochap="' + t[0] + '">' + t[1] + '</button>';
  }).join("") + '</div>' + api.say("LEXI", "\"Tap a tool to open it. The math is fixed. I do not guess the numbers.\"");
}
function missionHtml(api) {
  const m = noteObj(api, "mission", { needs: 180, personal: 80, emergency: 40, goal: 40, why: "Needs first, then a little for me, a cushion, and a goal. If the next check is smaller, I shrink the personal box." });
  const sum = G.cents(Number(m.needs) + Number(m.personal) + Number(m.emergency) + Number(m.goal));
  const left = G.cents(340 - sum);
  api.T.missionOk = left === 0;
  return stubHtml(G.LEGACY, "net", {}) +
    '<p>Legacy\'s net pay is $340. Essential obligations start at $180. Give every other dollar a job. Left must be $0.00.</p>' +
    field("needs", "Essential obligations", m.needs) + field("personal", "Personal spending", m.personal) + field("emergency", "Emergency savings", m.emergency) + field("goal", "Future goal", m.goal) +
    field("why", "Why this split? What changes if the next check is smaller?", m.why) +
    '<div class="res" id="missionLeft">Allocated ' + money(sum) + ' · Unallocated ' + money(left) + '</div>';
}
function bindMission(root, api) {
  ["needs", "personal", "emergency", "goal", "why"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () {
      const m = api.T.mission;
      if (id === "why") m.why = el.value.slice(0, 240);
      else { const n = R.score.toNum(el.value); m[id] = n == null || n < 0 ? 0 : n; }
      const sum = G.cents(Number(m.needs) + Number(m.personal) + Number(m.emergency) + Number(m.goal));
      const left = G.cents(340 - sum);
      api.T.missionOk = left === 0 && String(m.why || "").trim().length > 0;
      api.S.notes["My First Paycheck Plan"] = "Needs $" + Number(m.needs).toFixed(2) + " · Personal $" + Number(m.personal).toFixed(2) + " · Emergency $" + Number(m.emergency).toFixed(2) + " · Goal $" + Number(m.goal).toFixed(2) + " · " + m.why;
      api.save();
      const box = root.querySelector("#missionLeft");
      if (box) box.textContent = "Allocated $" + sum.toFixed(2) + ". Unallocated $" + left.toFixed(2) + ".";
      api.enableMain(api.T.missionOk);
      if (api.T.missionOk) api.addYb("w1");
    };
  });
}
function noteObj(api, key, ex) {
  if (!api.T[key]) {
    const saved = api.S.notes[key];
    api.T[key] = saved && typeof saved === "object" ? saved : Object.assign({}, ex);
  }
  return api.T[key];
}
function bindFields(root, api, key, ids) {
  ids.forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () {
      api.T[key][id] = el.value.slice(0, 240);
      api.S.notes[key] = api.T[key];
      api.save();
    };
  });
}
function mastery(api) {
  const items = G.mastery, T = api.T, esc = api.esc;
  if (!T.qa) T.qa = {};
  const k = T.k || 0;
  if (T.done) {
    const g = R.score.grade(items, T.qa);
    const pass = g.pct >= 80;
    api.S.mast[api.key] = { score: g.c, total: g.total, pct: g.pct, pass: pass, date: api.today(), tries: ((api.S.mast[api.key] && api.S.mast[api.key].tries) || 0) + (T.wrote ? 0 : 1) };
    T.wrote = 1;
    api.save();
    const rows = items.map(function (it, j) { return "<tr><td>" + (j + 1) + ". " + esc(it.q) + "</td><td>" + (g.oks[j] ? "Shown" : "Not yet") + "</td></tr>"; }).join("");
    return { kicker: "Week 1 Mastery", html: api.pic("lexi", "sm") + "<h1>Your mastery result</h1><div class=\"res\"><b>" + g.c + " of 20</b> · " + g.pct + "%</div>" + (pass ? '<p class="fb-ok">80% or more. That is a pass.</p>' : '<p class="fb-no">Not yet 80%. You can retake. The answers stay hidden.</p>') + '<table class="t">' + rows + '</table><p class="note">This table does not show the right answers.</p>',
      main: { label: pass ? "Next" : "Retake", fn: function () { if (!pass) { T.k = 0; T.qa = {}; T.done = 0; T.wrote = 0; api.render(); } else api.next(); } } };
  }
  const it = items[Math.min(k, items.length - 1)];
  const a = T.qa[k];
  const input = it.type === "num" ? '<label class="f" for="gnum">Your answer</label><input class="txt" id="gnum" inputmode="decimal" value="' + esc(a == null ? "" : a) + '">' : cards(it.opts, a);
  return { kicker: "Mastery · " + (k + 1) + " of 20", html: "<h1>Legacy's paycheck</h1>" + stubHtml(G.LEGACY, null) + "<h2>" + esc(it.q) + "</h2>" + input + '<p class="instr">Answer on your own. No hints on this test.</p>',
    main: { label: k === 19 ? "Submit" : "Next", disabled: a == null || a === "", fn: function () {
      if (T.qa[k] == null || T.qa[k] === "") return;
      if (k < 19) { T.k = k + 1; api.render(); } else { T.done = 1; api.render(); }
    } },
    bind: function (root) {
      if (it.type === "num") {
        const el = root.querySelector("#gnum");
        el.oninput = function () { T.qa[k] = el.value; api.enableMain(!!el.value); };
      } else root.querySelectorAll("[data-opt]").forEach(function (btn) {
        btn.onclick = function () { T.qa[k] = +btn.dataset.opt; api.render(); };
      });
    } };
}
function paperHtml(formId, T) {
  const form = G.PAPERS[formId];
  if (!form) return "";
  if (!T.seen) T.seen = {};
  const ids = form.parts.map(function (p) { return p[0]; });
  if (ids.indexOf(T.hot) < 0) T.hot = ids[0];
  T.seen[T.hot] = 1;
  const seen = T.seen;
  const hot = T.hot;
  const idx = ids.indexOf(hot);
  const n = form.parts.filter(function (p) { return seen[p[0]]; }).length;
  const rows = form.parts.map(function (p) {
    const cls = "phone-line" + (hot === p[0] ? " hot" : "") + (seen[p[0]] ? " seen" : "");
    return '<button type="button" class="' + cls + '" data-line="' + p[0] + '" data-mean="' + String(p[3]).replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '"><span>' + p[1] + "</span><b>" + p[2] + "</b></button>";
  }).join("");
  const full = form.parts.map(function (p) { return "<p><b>" + p[1] + "</b><br>" + p[2] + "</p>"; }).join("");
  const zoom = T && T.zoom;
  return '<p class="paper-banner">' + G.BANNER + "</p>" +
    '<div class="part-nav"><button type="button" data-pstep="-1"' + (idx <= 0 ? " disabled" : "") + ">Previous part</button><button type=\"button\" data-pstep=\"1\"" + (idx >= ids.length - 1 ? " disabled" : "") + ">Next part</button></div>" +
    '<article class="phone-doc" data-form="' + formId + '" aria-label="' + form.title + '"><header class="phone-doc-h"><b>' + form.title + "</b><span>" + form.sub + "</span></header>" + rows + "</article>" +
    '<p class="note">' + n + " of " + form.parts.length + " parts opened.</p>" +
    '<button type="button" class="phone-zoom" data-zoom="1">' + (zoom ? "Hide the full form" : "See the full form") + "</button>" +
    (zoom ? '<div class="pay-full"><article class="phone-doc">' + full + "</article></div>" : "");
}
function revealPaper(api) {
  const hot = api.T.hot;
  const ids = Object.keys(G.PAPERS);
  let part = null;
  for (let i = 0; i < ids.length; i++) {
    part = G.PAPERS[ids[i]].parts.filter(function (p) { return p[0] === hot; })[0] || part;
  }
  if (part && window.RLRA.openPart) window.RLRA.openPart(part[3], part[0]);
}
function stepPaper(root, api, dir) {
  const box = root.querySelector("[data-form]");
  const form = box && G.PAPERS[box.getAttribute("data-form")];
  if (!form) return;
  const ids = form.parts.map(function (p) { return p[0]; });
  let i = ids.indexOf(api.T.hot);
  if (i < 0) i = 0;
  i = Math.max(0, Math.min(ids.length - 1, i + dir));
  if (!api.T.seen) api.T.seen = {};
  api.T.seen[ids[i]] = 1;
  api.T.hot = ids[i];
  api.render();
}
function paperView(b, i, ch, api) {
  const T = api.T;
  const form = G.PAPERS[b.form];
  return {
    fit: true,
    kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0"),
    html: (b.form === "i9" ? "<p>Design accepts a job at a store on Grand River. The offer names the work and the pay. It does not hold tax back.</p>" : "") + "<h1>" + (form ? form.title : "Form") + "</h1><p>Tap each part. A short explanation opens on this screen.</p>" + paperHtml(b.form, T),
    main: { label: "Next", disabled: !readyBeat(b, T), fn: function () {
      if (!readyBeat(b, T)) return;
      T.pick = null; T.bad = ""; T.mean = ""; T.zoom = false; T.hot = "";
      const last = i === ch.beats.length - 1;
      if (!last) { T.step = i + 1; api.render(); } else api.next();
    } },
    bind: function (root) { bind(root, b, api); revealPaper(api); }
  };
}
R.paperHtml = paperHtml;
R.revealPaper = revealPaper;
R.stepPaper = stepPaper;
R.grmView = view;
R.storyTeach = kindView;
})();
