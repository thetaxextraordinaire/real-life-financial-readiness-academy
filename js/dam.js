/* Episode 007 screens. Tax year 2025 teaching figures. Not a filed return. */
(function () {
"use strict";
const R = window.RLRA, D = R.dam;
function money(n) { const v = Number(n); return (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function cards(opts, picked) {
  return '<div class="opts">' + opts.map(function (o, i) {
    return '<button type="button" class="opt" data-opt="' + i + '" aria-pressed="' + (picked === i) + '">' + o + "</button>";
  }).join("") + "</div>";
}
function num(id, label, val) {
  return '<label class="f" for="' + id + '">' + label + '</label><input class="txt" id="' + id + '" inputmode="decimal" value="' + val + '">';
}
function box(id, label, val) {
  return '<label class="f" for="' + id + '">' + label + '</label><input class="txt" id="' + id + '" maxlength="240" value="' + String(val == null ? "" : val).replace(/"/g, "&quot;") + '">';
}
function ready(b, T) {
  if (!b) return true;
  if (b.k === "pick") return T.pick === b.ans;
  if (b.k === "quiz") return !!T.qpass;
  if (b.k === "sort") return T.marks && b.items.every(function (it, i) { return T.marks[i] === it.mark; });
  if (b.k === "w2") return seen(T, D.W2);
  if (b.k === "w4") return seen(T, D.W4);
  if (b.k === "p1") return seen(T, D.P1);
  if (b.k === "p2") return seen(T, D.P2);
  if (b.k === "forms") return T.seen && T.seen.w9 && T.seen.nec && T.seen.k;
  if (b.k === "org") return T.marks && D.ORG.every(function (_, i) { return T.marks["o" + i] != null; });
  if (b.k === "mission") return T.marks && D.SCORE.every(function (_, i) { return T.marks["c" + i] != null; });
  return true;
}
function seen(T, rows) { return T.seen && rows.every(function (r) { return T.seen[r[0]]; }); }
function view(id, api) {
  if (id === "mastery") return mastery(api);
  const ch = D.chapters[id];
  if (!ch) return { html: "<p>Missing.</p>", main: { label: "Next", fn: api.next } };
  const T = api.T;
  if (!T.seen) T.seen = {};
  if (!T.marks) T.marks = {};
  if (!T.hold) T.hold = { pay: 1500, per: 26, extra: 25 };
  if (T.taxable == null) T.taxable = 60000;
  if (T.dedRate == null) T.dedRate = 22;
  if (T.city == null) T.city = 1;
  if (T.cityInc == null) T.cityInc = 40000;
  const i = Math.min(T.step || 0, ch.beats.length - 1), b = ch.beats[i], last = i === ch.beats.length - 1, ok = ready(b, T);
  if (b.k === "kind" || b.k === "ready") return R.storyTeach(b, i, ch, api);
  return {
    kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0"),
    html: api.pic("lexi", "sm") + "<h1>" + api.esc(ch.title) + "</h1>" + htmlBeat(b, api) + '<p class="instr">' + (ok ? "Tap Next." : "Answer, then the button turns on.") + "</p><p class=\"note\">Tax year 2025 teaching figures. Not a filed return and not tax advice.</p>",
    main: { label: label(b, T), disabled: disabled(b, T, ok), fn: function () { advance(b, T, last, api); } },
    bind: function (root) { bind(root, b, api); }
  };
}
function label(b, T) {
  if (b.k === "quiz" && T.qdone && !T.qpass) return "Retake";
  if (b.k === "quiz" && !T.qpass) return (T.qi || 0) >= b.items.length - 1 && (T.qa2 || {})[T.qi || 0] != null ? "Submit" : "Next";
  return "Next";
}
function disabled(b, T, ok) {
  if (b.k === "quiz") { if (T.qpass || (T.qdone && !T.qpass)) return false; return (T.qa2 || {})[T.qi || 0] == null; }
  return !ok;
}
function advance(b, T, last, api) {
  if (b.k === "quiz" && !T.qpass) {
    if (T.qdone) { T.qi = 0; T.qa2 = {}; T.qdone = 0; api.render(); return; }
    const i = T.qi || 0;
    if ((T.qa2 || {})[i] == null) return;
    if (i < b.items.length - 1) { T.qi = i + 1; api.render(); return; }
    const n = b.items.filter(function (it, j) { return T.qa2[j] === it.ans; }).length;
    T.qdone = 1; T.qpass = n === b.items.length; T.qscore = n; api.render(); return;
  }
  if (!ready(b, T)) return;
  T.pick = null; T.bad = "";
  if (!last) { T.step = (T.step || 0) + 1; api.render(); } else api.next();
}
function htmlBeat(b, api) {
  const T = api.T;
  if (b.k === "story") return b.html;
  if (b.k === "pick") return pickHtml(b, api);
  if (b.k === "quiz") return quizHtml(b, api);
  if (b.k === "sort") return sortHtml(b, T);
  if (b.k === "w2") return lines("Form W-2", "2025 · Grand River Engineering · Teaching copy", D.W2, T, api);
  if (b.k === "w4") return lines("Form W-4", "Withholding certificate · Practice", D.W4, T, api);
  if (b.k === "hold") return holdHtml(T);
  if (b.k === "forms") return formsHtml(T, api);
  if (b.k === "schc") return schcHtml();
  if (b.k === "reserve") return reserveHtml(T);
  if (b.k === "se") return seHtml(T);
  if (b.k === "stair") return stairHtml(T);
  if (b.k === "credit") return creditHtml(T);
  if (b.k === "p1") return pageTabs() + lines("Form 1040 · Page 1", "2025 · Income · Teaching copy", D.P1, T, api);
  if (b.k === "p2") return pageTabs() + lines("Form 1040 · Page 2", "2025 · Tax · Teaching copy", D.P2, T, api);
  if (b.k === "due") return dueHtml(T);
  if (b.k === "city") return cityHtml(T);
  if (b.k === "plan") return planHtml();
  if (b.k === "org") return pills(D.ORG, "o", ["Ready", "Missing", "N/A"], T);
  if (b.k === "model") return modelHtml();
  if (b.k === "prompt") return promptHtml(api);
  if (b.k === "lab") return labHtml();
  if (b.k === "mission") return missionHtml(api, T);
  return "";
}
function pickHtml(b, api) {
  const T = api.T;
  let h = api.say("LEXI", "\"" + api.esc(b.q) + "\"") + cards(b.opts, T.pick);
  if (T.pick === b.ans) h += api.say("LEXI", "\"" + api.esc(b.ok) + "\"");
  else if (T.bad) h += api.say("LEXI", "\"" + api.esc(T.bad) + "\"");
  return h;
}
function quizHtml(b, api) {
  const T = api.T;
  if (T.qdone) return '<div class="res"><b>' + T.qscore + " of " + b.items.length + "</b></div>" + (T.qpass ? '<p class="fb-ok">Complete. The answer key stays off this screen.</p>' : '<p class="fb-no">Not all yet. Retake. The right answers stay hidden.</p>');
  const i = Math.min(T.qi || 0, b.items.length - 1), it = b.items[i];
  if (!it || !it.opts) return "<p>This question needs choices.</p>";
  return "<p>" + (i + 1) + " of " + b.items.length + ". No hints.</p><h2>" + api.esc(it.q) + "</h2>" + cards(it.opts, (T.qa2 || {})[i]);
}
function sortHtml(b, T) {
  return b.items.map(function (it, i) {
    return "<p>" + it.t + "</p><div class=\"opts\">" + b.labels.map(function (lab, k) {
      return '<button type="button" class="opt" data-item="' + i + '" data-mark="' + k + '" aria-pressed="' + (T.marks && T.marks[i] === k) + '">' + lab + "</button>";
    }).join("") + "</div>";
  }).join("") + (T.sortBad ? '<p class="note">Look again. The matching label stays hidden until it fits.</p>' : "");
}
function lines(title, sub, rows, T, api) {
  const n = rows.filter(function (r) { return T.seen && T.seen[r[0]]; }).length;
  return '<article class="phone-doc"><header class="phone-doc-h"><b>' + title + "</b><span>" + sub + "</span></header>" +
    rows.map(function (r) { return '<button type="button" class="phone-line' + (T.seen && T.seen[r[0]] ? " seen" : "") + '" data-line="' + r[0] + '"><span>' + r[1] + "</span><b>" + r[2] + "</b></button>"; }).join("") +
    "</article><p class=\"note\">Tap a line. " + n + " of " + rows.length + " lines opened.</p>";
}
function holdHtml(T) {
  const h = T.hold, annual = D.cents(h.extra * h.per), home = D.cents(h.pay - h.extra);
  const freqs = [[52, "Weekly"], [26, "Biweekly"], [24, "Semimonthly"], [12, "Monthly"]];
  return num("pay", "Paycheck before this extra withholding", h.pay) + num("extra", "Extra federal withholding", h.extra) +
    '<div class="opts">' + freqs.map(function (f) { return '<button type="button" class="opt" data-per="' + f[0] + '" aria-pressed="' + (h.per === f[0]) + '">' + f[1] + "</button>"; }).join("") + "</div>" +
    '<div class="res">Take-home after the extra amount ' + money(home) + " · Extra for the year " + money(annual) + "</div>";
}
function formsHtml(T, api) {
  const tab = T.form || "w9";
  const body = tab === "nec" ? "1099-NEC reports nonemployee compensation in this lesson. One form does not mean you add the same payment again if a 1099-K also lists it." : tab === "k" ? "1099-K can report payment-card or third-party network payments. Reconcile it with your own books." : "Form W-9 gives a payer the name and taxpayer details they ask for. Do not type a real Social Security number here.";
  return '<div class="opts"><button type="button" class="opt" data-form="w9">W-9</button><button type="button" class="opt" data-form="nec">1099-NEC</button><button type="button" class="opt" data-form="k">1099-K</button></div><div class="res">' + body + "</div>" + api.say("LEXI", "\"Open each form. They are teaching copies.\"");
}
function schcHtml() {
  return '<article class="phone-doc"><header class="phone-doc-h"><b>Schedule C</b><span>Grand River Digital Solutions · 2025 teaching copy</span></header><p class="phone-note">Part I gross receipts $10,000<br>Part II expenses $3,800<br>Line 31 net profit $6,200</p></article>';
}
function reserveHtml(T) {
  if (!T.res) T.res = { rev: 10000, exp: 3800, pct: 25 };
  const profit = D.cents(T.res.rev - T.res.exp), reserve = D.cents(profit * T.res.pct / 100);
  return num("rev", "Revenue", T.res.rev) + num("exp", "Expenses", T.res.exp) + num("pct", "Reserve percent", T.res.pct) +
    '<div class="res">Profit ' + money(profit) + " · Reserve " + money(reserve) + " · Remaining " + money(D.cents(profit - reserve)) + "</div><p class=\"note\">A reserve is not tax paid.</p><button type=\"button\" class=\"opt\" data-reset=\"res\">Reset</button>";
}
function seHtml(T) {
  if (T.seProfit == null) T.seProfit = 6200;
  if (T.seWages == null) T.seWages = 48000;
  const s = D.se(T.seProfit, T.seWages);
  return num("seProfit", "Net profit", T.seProfit) + num("seWages", "Other Social Security wages", T.seWages) +
    '<div class="res">Net earnings ' + money(s.net) + "<br>Social Security " + money(s.ss) + " · Medicare " + money(s.med) + "<br>SE tax " + money(s.tax) + " · Half " + money(s.half) + "</div>";
}
function stairHtml(T) {
  const b = D.bracketTax(Number(T.taxable) || 0);
  const eff = T.taxable > 0 ? Math.round(b.tax / T.taxable * 10000) / 100 : 0;
  return num("taxable", "Taxable income", T.taxable) +
    '<div class="res">Tax ' + money(b.tax) + " · Marginal " + b.marginal + "% · Effective " + eff + "%</div>";
}
function creditHtml(T) {
  const rates = [10, 12, 22, 24];
  const saved = D.cents(1000 * T.dedRate / 100);
  return "<p>A $1,000 deduction and a $1,000 credit.</p><div class=\"opts\">" + rates.map(function (r) {
    return '<button type="button" class="opt" data-rate="' + r + '" aria-pressed="' + (T.dedRate === r) + '">' + r + "%</button>";
  }).join("") + "</div><div class=\"res\">Deduction changes tax by about " + money(saved) + " · Credit changes tax by $1,000.00, if it applies.</div>";
}
function pageTabs() {
  return '<div class="opts"><button type="button" class="opt" data-gochap="e13">Page 1</button><button type="button" class="opt" data-gochap="e14">Page 2</button></div>';
}
function dueHtml(T) {
  if (T.liability == null) T.liability = 5063;
  if (T.payments == null) T.payments = 4500;
  const gap = D.cents(T.liability - T.payments);
  return num("liability", "Total federal tax", T.liability) + num("payments", "Payments already made", T.payments) +
    '<div class="res">' + (gap > 0 ? "Balance due " + money(gap) : gap < 0 ? "Overpayment " + money(-gap) : "Even. $0.00") + "</div><button type=\"button\" class=\"opt\" data-reset=\"due\">Reset</button>";
}
function cityHtml(T) {
  return "<p>Some states also collect state income tax, which varies by where you live. Here we master the federal forms every American uses.</p>" +
    '<div class="opts"><button type="button" class="opt" data-city="1" aria-pressed="' + (T.city ? "true" : "false") + '">My state may have an income tax</button><button type="button" class="opt" data-city="0" aria-pressed="' + (T.city ? "false" : "true") + '">My state may not</button></div>' +
    '<div class="res">This lesson does not calculate a state rate. Federal income tax, Social Security, and Medicare stay the practice.</div>';
}
function planHtml() {
  const unpaid = D.cents(5063 - 3500 - 1000), more = D.cents(unpaid - 550);
  return '<div class="res">Tax $5,063.00 − withholding $3,500.00 − estimated $1,000.00 = unpaid ' + money(unpaid) + "<br>Reserve already saved $550.00 · Additional cash " + money(more) + "</div><p>A year-round calendar: save records each month, check withholding once, set a reserve when business money arrives, and file when the return is due.</p>";
}
function pills(items, key, words, T) {
  return items.map(function (name, i) {
    return "<p><b>" + name + "</b></p><div class=\"opts\">" + words.map(function (w, k) {
      return '<button type="button" class="opt" data-' + key + '="' + i + '" data-st="' + k + '" aria-pressed="' + (T.marks && T.marks[key + i] === k) + '">' + w + "</button>";
    }).join("") + "</div>";
  }).join("") + (key === "o" ? '<button type="button" class="opt" id="copyOrg">Copy the organizer</button>' : "");
}
function modelHtml() {
  const gross = D.cents(20 * 19 + 8 * 49 + 249), costs = D.cents(100 + 29 * 5 + gross * 0.03), profit = D.cents(gross - costs), reserve = D.cents(profit * 0.25);
  return '<div class="res">Digital product 20 × $19 = $380.00<br>Workshop 8 × $49 = $392.00<br>Organization license 1 × $249 = $249.00<br>Gross ' + money(gross) + "<br>Costs " + money(costs) + " · Pre-tax profit " + money(profit) + "<br>25% reserve " + money(reserve) + " · Remaining " + money(D.cents(profit - reserve)) + "</div><p class=\"note\">The reserve is a plan. It is not tax paid.</p>";
}
function promptHtml(api) {
  if (api.S.notes["Week 7 build prompt"] !== D.PROMPT) { api.S.notes["Week 7 build prompt"] = D.PROMPT; api.save(); }
  return '<div class="res"><b>WEEK 7: IMPROVE MY DIGITAL ASSET</b><p>' + api.esc(D.PROMPT).replace(/\n/g, "<br>") + "</p></div><button type=\"button\" class=\"opt\" id=\"copyPrompt\">Copy the prompt</button>";
}
function labHtml() {
  const tools = [["e04", "W-2"], ["e05", "W-4"], ["e06", "W-9 and 1099"], ["e08", "Schedule C"], ["e09", "Schedule SE"], ["e11", "Tax staircase"], ["e12", "Deduction or credit"], ["e13", "Form 1040"], ["e14", "Balance due"], ["e15", "Federal forms"], ["e16", "Payment plan"], ["e17", "First $1,000"], ["mastery", "Mastery exam"], ["mission", "Tax plan"]];
  return "<p>The 2025 teaching return connects the W-2, the Schedule C profit, the self-employment tax, and the Form 1040 balance due.</p><div class=\"opts\">" +
    tools.map(function (t) { return '<button type="button" class="opt" data-gochap="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>" +
    '<button type="button" class="opt" data-lib="1">Open the document library</button>';
}
function missionHtml(api, T) {
  const t = api.T.tax || (api.T.tax = { profit: 6000, income: 42000, agi: 41576, ded: 16865, taxable: 24711, total: 3577, paid: 3200, due: 377, leak: "Business cash arrived with nothing withheld.", plan: "Keep a federal reserve. State tax, if any, depends on where you live." });
  const L = D.legacy();
  const keys = ["profit", "income", "agi", "ded", "taxable", "total", "paid", "due"];
  const vals = [L.profit, L.income, L.agi, L.deductions, L.taxable, L.total, L.paid, L.due];
  const ok = keys.every(function (k, i) { return Number(t[k]) === vals[i]; });
  const note = [t.leak, t.plan].concat(keys.map(function (k) { return t[k]; })).join(" | ");
  if (api.S.notes["My Tax Readiness Plan"] !== note) { api.S.notes["My Tax Readiness Plan"] = note; api.save(); }
  api.addYb("w7");
  return "<p><b>Find the Leak</b></p>" + box("leak", "The leak", t.leak) + "<p><b>Fix the Plan</b></p><p>Legacy's corrected 2025 case. Type the figures. A match is confirmed. A miss stays unlabeled.</p>" +
    num("profit", "Net profit", t.profit) + num("income", "Total income", t.income) + num("agi", "AGI", t.agi) + num("ded", "Deductions", t.ded) + num("taxable", "Taxable income", t.taxable) + num("total", "Total federal tax", t.total) + num("paid", "Payments", t.paid) + num("due", "Balance due", t.due) +
    (ok ? '<p class="fb-ok">These eight figures match the corrected practice case.</p>' : '<p class="fb-no">Check the math again. The right figures stay hidden.</p>') +
    "<p><b>Build the Legacy</b></p>" + box("plan", "What you will do", t.plan) + pills(D.SCORE, "c", ["Ready", "Practice", "Help"], T) +
    '<button type="button" class="opt" id="copyPlan">Copy my plan</button>';
}
function bind(root, b, api) {
  const T = api.T;
  root.querySelectorAll("[data-opt]").forEach(function (btn) {
    btn.onclick = function () {
      const j = +btn.dataset.opt;
      if (b.k === "quiz") { if (!T.qa2) T.qa2 = {}; T.qa2[T.qi || 0] = j; }
      else { T.pick = j; T.bad = j === b.ans ? "" : b.hint; }
      api.render();
    };
  });
  root.querySelectorAll("[data-item]").forEach(function (btn) {
    btn.onclick = function () {
      const i = +btn.dataset.item, k = +btn.dataset.mark;
      T.marks[i] = k;
      T.sortBad = k !== b.items[i].mark;
      api.render();
    };
  });
  root.querySelectorAll("[data-line]").forEach(function (btn) {
    btn.onclick = function (e) {
      e.stopPropagation();
      const id = btn.getAttribute("data-line");
      T.seen[id] = 1;
      T.hot = id;
      T.mean = btn.getAttribute("data-mean") || "This line has a job on the return. Read where it goes.";
      api.render();
      if (window.RLRA.openPart) window.RLRA.openPart(T.mean, id);
    };
  });
  root.querySelectorAll("[data-form]").forEach(function (btn) { btn.onclick = function () { T.form = btn.dataset.form; T.seen[btn.dataset.form] = 1; api.render(); }; });
  root.querySelectorAll("[data-per]").forEach(function (btn) { btn.onclick = function () { T.hold.per = +btn.dataset.per; api.render(); }; });
  root.querySelectorAll("[data-rate]").forEach(function (btn) { btn.onclick = function () { T.dedRate = +btn.dataset.rate; api.render(); }; });
  root.querySelectorAll("[data-city]").forEach(function (btn) { btn.onclick = function () { T.city = +btn.dataset.city; api.render(); }; });
  root.querySelectorAll("[data-o],[data-c]").forEach(function (btn) {
    btn.onclick = function () {
      const key = btn.hasAttribute("data-o") ? "o" + btn.dataset.o : "c" + btn.dataset.c;
      T.marks[key] = +btn.dataset.st;
      api.render();
    };
  });
  root.querySelectorAll("[data-gochap]").forEach(function (btn) { btn.onclick = function () { api.goChapter(btn.dataset.gochap, 7); }; });
  root.querySelectorAll("[data-lib]").forEach(function (btn) { btn.onclick = function () { api.go({ v: "docs" }); }; });
  ["pay", "extra"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el || !T.hold) return;
    el.oninput = function () { const n = R.score.toNum(el.value); T.hold[id] = n == null ? 0 : n; api.render(); };
  });
  const bindNum = function (id, set) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () { const n = R.score.toNum(el.value); set(n == null ? 0 : n); api.render(); };
  };
  if (T.res) { bindNum("rev", function (n) { T.res.rev = n; }); bindNum("exp", function (n) { T.res.exp = n; }); bindNum("pct", function (n) { T.res.pct = n; }); }
  bindNum("seProfit", function (n) { T.seProfit = n; });
  bindNum("seWages", function (n) { T.seWages = n; });
  bindNum("taxable", function (n) { T.taxable = n; });
  bindNum("liability", function (n) { T.liability = n; });
  bindNum("payments", function (n) { T.payments = n; });
  bindNum("cityInc", function (n) { T.cityInc = n; });
  if (b.k === "mission" && api.T.tax) {
    ["profit", "income", "agi", "ded", "taxable", "total", "paid", "due", "leak", "plan"].forEach(function (id) {
      const el = root.querySelector("#" + id);
      if (!el) return;
      el.oninput = function () { api.T.tax[id] = el.value.slice(0, 240); api.render(); };
    });
  }
  const reset = root.querySelector("[data-reset]");
  if (reset) reset.onclick = function () {
    if (reset.dataset.reset === "res") T.res = { rev: 10000, exp: 3800, pct: 25 };
    if (reset.dataset.reset === "due") { T.liability = 5063; T.payments = 4500; }
    api.render();
  };
  const copy = root.querySelector("#copyOrg");
  if (copy) copy.onclick = function () { api.copyText(D.ORG.map(function (n, i) { return n + ": " + ((T.marks && T.marks["o" + i] != null) ? ["Ready", "Missing", "N/A"][T.marks["o" + i]] : "Not marked"); }).join("\n")); };
  const plan = root.querySelector("#copyPlan");
  if (plan) plan.onclick = function () { api.copyText(api.S.notes["My Tax Readiness Plan"] || ""); };
  const pr = root.querySelector("#copyPrompt");
  if (pr) pr.onclick = function () { api.copyText(D.PROMPT); };
}
function mastery(api) {
  const items = D.mastery, T = api.T, esc = api.esc;
  if (!T.qa) T.qa = {};
  if (!T.ord) T.ord = {};
  const k = T.k || 0;
  if (T.done) {
    const g = R.score.grade(items, T.qa), pass = g.pct >= 80;
    api.S.mast[api.key] = { score: g.c, total: g.total, pct: g.pct, pass: pass, date: api.today(), tries: ((api.S.mast[api.key] && api.S.mast[api.key].tries) || 0) + (T.wrote ? 0 : 1) };
    T.wrote = 1; api.save();
    return { kicker: "Week 7 Mastery", html: "<h1>Your mastery result</h1><div class=\"res\"><b>" + g.c + " of 20</b> · " + g.pct + "%</div>" + (pass ? '<p class="fb-ok">80% or more. That is a pass.</p>' : '<p class="fb-no">Not yet 80%. Retake. Answers stay hidden.</p>') + "<table class=\"t\">" + items.map(function (it, j) { return "<tr><td>" + (j + 1) + ". " + esc(it.q) + "</td><td>" + (g.oks[j] ? "Shown" : "Not yet") + "</td></tr>"; }).join("") + "</table>",
      main: { label: pass ? "Next" : "Retake", fn: function () { if (!pass) { T.k = 0; T.qa = {}; T.done = 0; T.wrote = 0; T.ord = {}; api.render(); } else api.next(); } } };
  }
  const it = items[Math.min(k, items.length - 1)], a = T.qa[k];
  let input;
  if (it.type === "num") input = '<label class="f" for="gnum">Your answer</label><input class="txt" id="gnum" inputmode="decimal" value="' + esc(a == null ? "" : a) + '">';
  else {
    if (!T.ord[k]) {
      const arr = it.opts.map(function (_, i) { return i; });
      for (let n = arr.length - 1; n > 0; n--) { const j = (k * 3 + n * 2) % (n + 1); const t = arr[n]; arr[n] = arr[j]; arr[j] = t; }
      T.ord[k] = arr;
    }
    input = '<div class="opts">' + T.ord[k].map(function (oi) { return '<button type="button" class="opt" data-opt="' + oi + '" aria-pressed="' + (a === oi) + '">' + esc(it.opts[oi]) + "</button>"; }).join("") + "</div>";
  }
  return { kicker: "Mastery · " + (k + 1) + " of 20", html: '<article class="phone-doc"><header class="phone-doc-h"><b>Legacy\'s digital basketball business</b><span>2025 · Single · Age 30 · Not a dependent · Teaching case</span></header><p class="phone-note">W-2 wages $36,000. Business revenue $8,000. Qualifying expenses $2,000. Half of the self-employment tax deducted here is $424. Standard deduction $15,750. Qualified business income deduction $1,115. Federal withholding $2,400. Estimated payments $800.<br>Use the 2025 tax table for the income tax, then add self-employment tax of $848.</p></article><h2>' + esc(it.q) + "</h2>" + input + '<p class="instr">Answer on your own. No hints on this test.</p>',
    main: { label: k === 19 ? "Submit" : "Next", disabled: a == null || a === "", fn: function () {
      if (it.type === "num") { const el = document.getElementById("gnum"); if (el && String(el.value).trim()) T.qa[k] = el.value; }
      if (T.qa[k] == null || T.qa[k] === "") return;
      if (k < 19) { T.k = k + 1; api.render(); } else { T.done = 1; api.render(); }
    } },
    bind: function (root) {
      if (it.type === "num") { const el = root.querySelector("#gnum"); el.oninput = function () { T.qa[k] = el.value; api.enableMain(!!String(el.value).trim()); }; }
      else root.querySelectorAll("[data-opt]").forEach(function (btn) { btn.onclick = function () { T.qa[k] = +btn.dataset.opt; api.render(); }; });
    } };
}
R.damView = view;
})();
