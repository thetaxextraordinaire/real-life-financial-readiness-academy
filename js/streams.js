/* Episode 003 screens, the document library, the life simulator, and the ownership challenge. */
(function () {
"use strict";
const R = window.RLRA, S3 = R.streams;
function money(n) { return "$" + Number(n).toFixed(2); }
function cards(opts, picked) {
  return '<div class="opts">' + opts.map(function (o, i) {
    return '<button type="button" class="opt" data-opt="' + i + '" aria-pressed="' + (picked === i) + '">' + o + "</button>";
  }).join("") + "</div>";
}
function ledger(api) {
  let o;
  try { o = JSON.parse(api.S.notes["GRM books"] || ""); } catch (e) { o = null; }
  if (!o || typeof o.units !== "number") o = { units: 10, price: 15, variable: 2, fixed: 20, paid: 8, open: 50 };
  return o;
}
function saveLedger(api, o) { api.S.notes["GRM books"] = JSON.stringify(o); api.save(); }
function ready(b, T) {
  if (!b || b.k === "story" || b.k === "kind" || b.k === "ready" || b.k === "skills" || b.k === "offer" || b.k === "cash" || b.k === "balance" || b.k === "even" || b.k === "thou" || b.k === "blue" || b.k === "prd" || b.k === "lab") return true;
  if (b.k === "pick") return T.pick === b.ans;
  if (b.k === "quiz") return !!T.qpass;
  if (b.k === "invoice") return T.seen && T.seen.bill && T.seen.qty && T.seen.price && T.seen.status;
  if (b.k === "pnl") return T.seen && ["gross", "returns", "net", "direct", "gp", "soft", "ads", "opex", "profit", "margin"].every(function (id) { return T.seen[id]; });
  return true;
}
function view(id, api) {
  if (id === "mastery") return mastery(api);
  const ch = S3.chapters[id];
  if (!ch) return { html: "<p>Missing.</p>", main: { label: "Next", fn: api.next } };
  const T = api.T;
  if (!T.seen) T.seen = {};
  const i = Math.min(T.step || 0, ch.beats.length - 1), b = ch.beats[i], last = i === ch.beats.length - 1, ok = ready(b, T);
  if (b.k === "kind" || b.k === "ready") return R.storyTeach(b, i, ch, api);
  return {
    kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0"),
    html: api.pic("lexi", "sm") + "<h1>" + api.esc(ch.title) + "</h1>" + htmlBeat(b, api) + '<p class="instr">' + (ok ? "Tap Next." : "Answer, then the button turns on.") + "</p>",
    main: { label: label(b, T), disabled: disabled(b, T, ok), fn: function () { advance(b, T, last, api); } },
    bind: function (root) { bind(root, b, api); }
  };
}
function label(b, T) {
  if (b.k === "quiz" && T.qdone && !T.qpass) return "Retake";
  if (b.k === "quiz" && !T.qpass) {
    const items = b.items, i = T.qi || 0;
    return i >= items.length - 1 && (T.qa2 || {})[i] != null ? "Submit" : "Next";
  }
  return "Next";
}
function disabled(b, T, ok) {
  if (b.k === "quiz") {
    if (T.qpass || (T.qdone && !T.qpass)) return false;
    return (T.qa2 || {})[T.qi || 0] == null;
  }
  return !ok;
}
function advance(b, T, last, api) {
  if (b.k === "quiz" && !T.qpass) {
    if (T.qdone) { T.qi = 0; T.qa2 = {}; T.qdone = 0; api.render(); return; }
    const i = T.qi || 0, items = b.items;
    if ((T.qa2 || {})[i] == null) return;
    if (i < items.length - 1) { T.qi = i + 1; api.render(); return; }
    const n = items.filter(function (it, j) { return T.qa2[j] === it.ans; }).length;
    T.qdone = 1; T.qpass = n === items.length; T.qscore = n; api.render(); return;
  }
  if (!ready(b, T)) return;
  T.pick = null; T.bad = "";
  if (!last) { T.step = (T.step || 0) + 1; api.render(); } else api.next();
}
function htmlBeat(b, api) {
  const T = api.T, esc = api.esc;
  if (b.k === "story") return b.html;
  if (b.k === "pick") {
    let h = api.say("LEXI", "\"" + esc(b.q) + "\"") + cards(b.opts, T.pick);
    if (T.pick === b.ans) h += api.say("LEXI", "\"" + esc(b.ok) + "\"");
    else if (T.bad) h += api.say("LEXI", "\"" + esc(T.bad) + "\"");
    return h;
  }
  if (b.k === "quiz") return quizHtml(b, api);
  if (b.k === "skills") return skillsHtml(api);
  if (b.k === "offer") return offerHtml(api);
  if (b.k === "invoice") return invoiceHtml(api);
  if (b.k === "pnl") return pnlHtml(api);
  if (b.k === "cash") return cashHtml(api);
  if (b.k === "balance") return balHtml(api);
  if (b.k === "even") return evenHtml(api);
  if (b.k === "thou") return thouHtml(api);
  if (b.k === "blue") return blueHtml(api);
  if (b.k === "prd") return prdHtml(api);
  if (b.k === "lab") return labHtml(api);
  return "";
}
function quizHtml(b, api) {
  const T = api.T;
  if (T.qdone) return '<div class="res"><b>' + T.qscore + " of " + b.items.length + "</b></div>" + (T.qpass ? '<p class="fb-ok">Complete. The answer key stays off this screen.</p>' : '<p class="fb-no">Not all yet. Retake. The right answers stay hidden.</p>');
  const i = Math.min(T.qi || 0, b.items.length - 1), it = b.items[i];
  if (!it || !it.opts) return "<p>This question needs choices.</p>";
  return "<p>" + (i + 1) + " of " + b.items.length + ". No hints.</p><h2>" + api.esc(it.q) + "</h2>" + cards(it.opts, (T.qa2 || {})[i]);
}
function skillsHtml(api) {
  const s = api.T.skills || (api.T.skills = { a: "Reading a pay stub", b: "Adding and subtracting money", c: "Explaining an idea simply", joy: "Helping a friend understand a first job", ask: "People ask me what net pay means", tools: "A phone and a notebook" });
  remember(api, "Skill inventory", [s.a, s.b, s.c, s.joy, s.ask, s.tools].join(" | "));
  return "<p>This inventory is prefilled. Change it to yours. It is saved on this device.</p>" +
    box("a", "Skill 1", s.a) + box("b", "Skill 2", s.b) + box("c", "Skill 3", s.c) + box("joy", "What I enjoy", s.joy) + box("ask", "What people ask me for", s.ask) + box("tools", "Tools I already have", s.tools);
}
function offerHtml(api) {
  const s = api.T.offer || (api.T.offer = { who: "teens with a first paycheck", problem: "they cannot tell gross pay from net pay", offer: "a $15 starter kit" });
  remember(api, "First offer", "I help " + s.who + " solve " + s.problem + " by providing " + s.offer + ".");
  return "<p>I help " + api.esc(s.who) + " solve " + api.esc(s.problem) + " by providing " + api.esc(s.offer) + ".</p>" +
    box("who", "I help", s.who) + box("problem", "solve", s.problem) + box("offer", "by providing", s.offer);
}
function invoiceHtml(api) {
  const T = api.T;
  const line = function (id, label, value) {
    return '<button type="button" class="phone-line' + (T.seen[id] ? " seen" : "") + '" data-line="' + id + '"><span>' + label + "</span><b>" + value + "</b></button>";
  };
  return '<article class="phone-doc" aria-label="Invoice GR-0001"><header class="phone-doc-h"><b>Grand River Digital Studio</b><span>Invoice GR-0001 · Jan. 25, 2027 · Educational simulation</span></header>' +
    line("bill", "Bill to", "Practice Customer") + line("qty", "Quantity", "1") + line("price", "Price", "$15.00") + line("status", "Status", "Unpaid") +
    '<p class="phone-note">Amount due $15.00. Unpaid means the cash is not here yet.</p></article><p class="note">Tap each line.</p>';
}
function lineBtn(T, id, label, value) {
  return '<button type="button" class="phone-line' + (T.seen[id] ? " seen" : "") + '" data-line="' + id + '"><span>' + label + "</span><b>" + value + "</b></button>";
}
function pnlHtml(api) {
  const b = S3.books(ledger(api)), T = api.T;
  const soft = b.fixed ? S3.cents(b.fixed * 0.6) : 0, ads = S3.cents(b.fixed - soft);
  const need = ["gross", "returns", "net", "direct", "gp", "soft", "ads", "opex", "profit", "margin"];
  const n = need.filter(function (id) { return T.seen[id]; }).length;
  return '<article class="phone-doc" aria-label="Profit and loss"><header class="phone-doc-h"><b>Grand River Digital Studio</b><span>Profit and loss · January 2027 · Simplified accrual practice</span></header>' +
    lineBtn(T, "gross", "Gross sales", money(b.gross)) + lineBtn(T, "returns", "Returns and discounts", "$0.00") + lineBtn(T, "net", "Net sales", money(b.gross)) +
    lineBtn(T, "direct", "Direct costs", money(b.direct)) + lineBtn(T, "gp", "Gross profit", money(b.gp) + " · " + b.gpPct + "%") +
    lineBtn(T, "soft", "Software", money(soft)) + lineBtn(T, "ads", "Advertising", money(ads)) + lineBtn(T, "opex", "Operating expenses", money(b.fixed)) +
    lineBtn(T, "profit", "Pre-tax net profit", money(b.profit)) + lineBtn(T, "margin", "Pre-tax margin", b.npPct + "%") +
    "</article><p class=\"note\">" + n + " of 10 lines opened. Software and advertising add up to the operating expenses.</p>" +
    '<div class="bar" aria-hidden="true"><i style="width:' + Math.max(0, Math.min(100, b.npPct)) + '%"></i></div>';
}
function cashHtml(api) {
  const b = S3.books(ledger(api));
  return '<article class="phone-doc" aria-label="Cash flow statement"><header class="phone-doc-h"><b>Grand River Digital Studio</b><span>Cash flow · January 2027 · ' + b.paid + " of " + b.units + " customers paid</span></header>" +
    '<p class="phone-note">Collected ' + money(b.collected) + " · Accounts receivable " + money(b.ar) + " · Expenses paid " + money(b.expensesPaid) + " · Net operating cash flow " + money(b.nocf) + " · Ending cash " + money(b.ending) + "</p></article>" +
    '<div class="stepper"><button type="button" data-step="-1" aria-label="Fewer customers paid">−</button><b id="paidN">' + b.paid + " paid</b><button type=\"button\" data-step=\"1\" aria-label=\"More customers paid\">+</button></div>" +
    api.say("LEXI", "\"Accounts receivable is money customers still owe. Accounts payable is money the business still owes. Working capital is the cash cushion for both. Profit can be " + money(b.profit) + " while net operating cash flow is " + money(b.nocf) + ".\"");
}
function balHtml(api) {
  const b = S3.books(ledger(api));
  return '<article class="phone-doc" aria-label="Balance sheet"><header class="phone-doc-h"><b>Grand River Digital Studio</b><span>Balance sheet · January 31, 2027</span></header>' +
    '<p class="phone-note">Cash ' + money(b.ending) + " + accounts receivable " + money(b.ar) + " = assets " + money(b.assets) + "<br>Liabilities $0.00<br>Equity " + money(b.open) + " owner contribution + " + money(b.profit) + " earnings = " + money(b.equity) + "<br>" + money(b.assets) + " = $0.00 + " + money(b.equity) + "</p></article>" +
    '<div class="stepper"><button type="button" data-step="-10" aria-label="Less opening cash">−</button><b>Opening ' + money(b.open) + '</b><button type="button" data-step="10" aria-label="More opening cash">+</button></div>' +
    api.say("LEXI", "\"Assets equal liabilities plus equity. The owner contribution is not a sale.\"");
}
function evenHtml(api) {
  const b = S3.books(ledger(api));
  return "<p><b>Why.</b> You need to know how many sales cover the fixed costs.</p><p><b>How.</b> Break-even units = fixed costs ÷ (price − variable cost), rounded up.</p><p><b>Try.</b></p>" +
    num("price", "Price", b.price) + num("variable", "Variable cost", b.variable) + num("fixed", "Fixed costs", b.fixed) + num("units", "Units", b.units) +
    '<div class="res" id="evenOut">' + (b.warn ? "Price is not above the variable cost. Each sale loses money." : "Revenue " + money(b.gross) + " · Expenses " + money(b.expensesPaid) + " · Profit " + money(b.profit) + " · Break-even " + b.be + " units") + "</div>" +
    '<button type="button" class="opt" data-reset="1">Reset</button>';
}
function thouHtml(api) {
  return '<div class="res"><b>Illustrative plan only. Not guaranteed income.</b><p>20 × $15 = $300<br>4 × $50 = $200<br>2 × $250 = $500<br>Gross sales $1,000<br>Expenses $100<br>Pre-tax profit $900</p></div>';
}
function blueHtml(api) {
  const b = S3.books(ledger(api));
  const t = api.T.blue || (api.T.blue = { leak: "Teens cannot tell gross pay from net pay.", plan: "A $15 kit. Revenue " + money(b.gross) + ", expenses " + money(b.expensesPaid) + ", profit " + money(b.profit) + ", break-even " + b.be + " units.", legacy: "One guide they can reuse." });
  remember(api, "My Income Opportunity Blueprint", t.leak + " | " + t.plan + " | " + t.legacy);
  api.addYb("w3");
  return "<p><b>Find the Leak</b></p>" + box("leak", "The problem", t.leak) + "<p><b>Fix the Plan</b></p>" + box("plan", "The numbers", t.plan) + "<p><b>Build the Legacy</b></p>" + box("legacy", "What you own", t.legacy) +
    '<button type="button" class="opt" id="copyBlue">Copy my blueprint</button>';
}
function prdHtml(api) {
  const w1 = api.S.notes.journal, w2 = api.S.notes["Week 2 audience"];
  const problem = (w1 && w1.problem) || "Teens cannot tell gross pay from net pay.";
  const who = (typeof w2 === "string" && w2) || (w1 && w1.who) || "A teen with a first paycheck.";
  const t = api.T.prd || (api.T.prd = { name: "Grand River Paycheck Translator", problem: problem, who: who, features: "Shows gross, deductions, and net.", inputs: "Hours, rate, and deduction lines.", outputs: "Net pay and a short checklist.", test: "20 × $15 with $45 deductions shows $255.", privacy: "Pretend numbers only. No real paycheck photo.", money: "A $15 kit, or free with a tip jar. Not a promise of sales." });
  remember(api, "Week 3 PRD", [t.name, t.problem, t.who, t.features, t.inputs, t.outputs, t.test, t.privacy, t.money].join(" | "));
  return "<p><b>AI Builder Blueprint · Week 3 · PRD</b></p><p>Week 1 problem and Week 2 audience are carried in when you saved them. You can edit every box.</p>" +
    box("name", "Name", t.name) + box("problem", "Problem", t.problem) + box("who", "Audience", t.who) + box("features", "Essential features", t.features) + box("inputs", "Inputs", t.inputs) + box("outputs", "Outputs", t.outputs) + box("test", "Test case", t.test) + box("privacy", "Privacy and safety", t.privacy) + box("money", "Monetization ideas", t.money) +
    '<button type="button" class="opt" id="copyPrd">Copy my PRD</button>';
}
function labHtml(api) {
  const b = S3.books(ledger(api));
  const tools = [["e05", "Skill Inventory"], ["e07", "Customer Discovery"], ["e08", "First Offer"], ["e10", "Invoice"], ["e11", "Profit and Loss"], ["e12", "Cash Flow"], ["e13", "Balance Sheet"], ["e14", "Break-even"], ["e15", "Document Kit"], ["e17", "First $1,000"], ["e18", "Blueprint and PRD"], ["mastery", "Mastery Exam"]];
  return "<p>One ledger feeds the invoice, the profit and loss, the cash flow, and the balance sheet.</p>" +
    '<div class="res">Sales ' + money(b.gross) + " · Profit " + money(b.profit) + " · Cash flow " + money(b.nocf) + " · Assets " + money(b.assets) + "</div>" +
    num("units", "Units", b.units) + num("paid", "Customers who paid", b.paid) + num("fixed", "Operating expenses", b.fixed) +
    '<div class="opts">' + tools.map(function (t) { return '<button type="button" class="opt" data-gochap="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>" +
    '<button type="button" class="opt" data-lib="1">Open the document library</button>';
}
function remember(api, key, value) {
  if (api.S.notes[key] === value) return;
  api.S.notes[key] = value;
  api.save();
}
function box(id, label, val) {
  return '<label class="f" for="' + id + '">' + label + '</label><input class="txt" id="' + id + '" maxlength="240" value="' + String(val == null ? "" : val).replace(/"/g, "&quot;") + '">';
}
function num(id, label, val) {
  return '<label class="f" for="' + id + '">' + label + '</label><input class="txt" id="' + id + '" inputmode="decimal" value="' + val + '">';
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
  root.querySelectorAll("[data-line]").forEach(function (btn) {
    btn.onclick = function (e) {
      e.stopPropagation();
      const id = btn.getAttribute("data-line");
      T.seen[id] = 1;
      T.hot = id;
      const says = { bill: "Who is asked to pay.", qty: "How many units.", price: "The price of one unit.", status: "Unpaid means cash has not arrived.", gross: "Gross sales are units times price.", returns: "Returns and discounts come off gross sales. Here they are $0.", net: "Net sales here match gross sales because returns are $0.", direct: "Direct costs rise with each unit.", gp: "Gross profit is net sales minus direct costs.", soft: "Software is a fixed operating cost.", ads: "Advertising is a fixed operating cost.", opex: "Operating expenses are the fixed costs.", profit: "Pre-tax profit is gross profit minus operating expenses.", margin: "Margin is profit divided by net sales." };
      T.mean = says[id] || "";
      api.render();
      if (T.mean && window.RLRA.openPart) window.RLRA.openPart(T.mean, id);
    };
  });
  root.querySelectorAll("[data-step]").forEach(function (btn) {
    btn.onclick = function () {
      const o = ledger(api), d = +btn.dataset.step;
      if (b.k === "cash") o.paid = Math.max(0, Math.min(o.units, o.paid + d));
      if (b.k === "balance") o.open = Math.max(0, o.open + d);
      saveLedger(api, o); api.render();
    };
  });
  ["units", "paid", "price", "variable", "fixed"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () {
      const o = ledger(api), n = R.score.toNum(el.value);
      o[id] = n == null || n < 0 ? 0 : n;
      if (id === "paid") o.paid = Math.min(o.units, o.paid);
      saveLedger(api, o);
      if (b.k === "even") paintEven(root, api);
      if (b.k === "lab") api.render();
    };
  });
  const reset = root.querySelector("[data-reset]");
  if (reset) reset.onclick = function () { saveLedger(api, { units: 10, price: 15, variable: 2, fixed: 20, paid: 8, open: 50 }); api.render(); };
  saveText(root, api, "skills", ["a", "b", "c", "joy", "ask", "tools"], "Skill inventory");
  saveText(root, api, "offer", ["who", "problem", "offer"], "First offer");
  saveText(root, api, "blue", ["leak", "plan", "legacy"], "My Income Opportunity Blueprint");
  saveText(root, api, "prd", ["name", "problem", "who", "features", "inputs", "outputs", "test", "privacy", "money"], "Week 3 PRD");
  const copyB = root.querySelector("#copyBlue"), copyP = root.querySelector("#copyPrd");
  if (copyB) copyB.onclick = function () { api.copyText(api.S.notes["My Income Opportunity Blueprint"] || ""); };
  if (copyP) copyP.onclick = function () { api.copyText(api.S.notes["Week 3 PRD"] || ""); };
  root.querySelectorAll("[data-gochap]").forEach(function (btn) { btn.onclick = function () { api.goChapter(btn.dataset.gochap, 3); }; });
  root.querySelectorAll("[data-lib]").forEach(function (btn) { btn.onclick = function () { api.go({ v: "docs" }); }; });
}
function paintEven(root, api) {
  const b = S3.books(ledger(api)), box = root.querySelector("#evenOut");
  if (box) box.textContent = b.warn ? "Price is not above the variable cost." : "Profit $" + b.profit.toFixed(2) + ". Break-even " + b.be + " units.";
}
function saveText(root, api, key, ids, noteKey) {
  if (!api.T[key]) return;
  ids.forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () {
      api.T[key][id] = el.value.slice(0, 240);
      api.S.notes[noteKey] = ids.map(function (k) { return api.T[key][k]; }).join(" | ");
      api.save();
      if (noteKey.indexOf("Blueprint") >= 0) api.addYb("w3");
    };
  });
}
function mastery(api) {
  const items = S3.mastery, T = api.T, esc = api.esc;
  if (!T.qa) T.qa = {};
  if (!T.ord) T.ord = {};
  const k = T.k || 0;
  if (T.done) {
    const g = R.score.grade(items, T.qa), pass = g.pct >= 80;
    api.S.mast[api.key] = { score: g.c, total: g.total, pct: g.pct, pass: pass, date: api.today(), tries: ((api.S.mast[api.key] && api.S.mast[api.key].tries) || 0) + (T.wrote ? 0 : 1) };
    T.wrote = 1; api.save();
    return { kicker: "Week 3 Mastery", html: api.pic("lexi", "sm") + "<h1>Your mastery result</h1><div class=\"res\"><b>" + g.c + " of 20</b> · " + g.pct + "%</div>" + (pass ? '<p class="fb-ok">80% or more. That is a pass.</p>' : '<p class="fb-no">Not yet 80%. Retake. Answers stay hidden.</p>') + "<table class=\"t\">" + items.map(function (it, j) { return "<tr><td>" + (j + 1) + ". " + esc(it.q) + "</td><td>" + (g.oks[j] ? "Shown" : "Not yet") + "</td></tr>"; }).join("") + "</table>",
      main: { label: pass ? "Next" : "Retake", fn: function () { if (!pass) { T.k = 0; T.qa = {}; T.done = 0; T.wrote = 0; T.ord = {}; api.render(); } else api.next(); } } };
  }
  const it = items[Math.min(k, items.length - 1)], a = T.qa[k];
  let input;
  if (it.type === "num") input = '<label class="f" for="gnum">Your answer</label><input class="txt" id="gnum" inputmode="decimal" value="' + esc(a == null ? "" : a) + '">';
  else {
    if (!T.ord[k]) {
      const arr = it.opts.map(function (_, i) { return i; });
      for (let n = arr.length - 1; n > 0; n--) { const j = (k * 5 + n * 3) % (n + 1); const t = arr[n]; arr[n] = arr[j]; arr[j] = t; }
      T.ord[k] = arr;
    }
    input = '<div class="opts">' + T.ord[k].map(function (oi) { return '<button type="button" class="opt" data-opt="' + oi + '" aria-pressed="' + (a === oi) + '">' + esc(it.opts[oi]) + "</button>"; }).join("") + "</div>";
  }
  const leg = S3.books({ units: 25, price: 20, variable: 4, fixed: 80, paid: 20, open: 100 });
  return { kicker: "Mastery · " + (k + 1) + " of 20", html: '<article class="phone-doc"><header class="phone-doc-h"><b>Legacy\'s Basketball Training Planner</b><span>Unseen practice case · Not a real business</span></header><p class="phone-note">Price $20 · 25 sold · $4 variable each · Software $30 · Ads $50 · 20 of 25 customers paid · Opening cash $100.</p></article><h2>' + esc(it.q) + "</h2>" + input + '<p class="instr">Answer on your own. No hints on this test.</p>',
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
function screen(kind, api) {
  if (kind === "docs") return docs(api);
  if (kind === "sim") return sim(api);
  return own(api);
}
function docArticle(title, sub, note) {
  const rows = String(note).split(/\s*·\s*/).filter(Boolean).map(function (bit) {
    return '<p class="phone-line static"><span>' + bit + "</span></p>";
  }).join("");
  return '<article class="phone-doc"><header class="phone-doc-h"><b>' + title + "</b><span>" + sub + "</span></header>" + rows + "</article>";
}
function docs(api) {
  const b = S3.books(ledger(api));
  const cards = {
    w1: docArticle("Grand River Market · Pay stub", "Jan. 4–10, 2027 · Employee", "Gross $300.00 · Deductions $45.00 · Net $255.00. A W-4 sets withholding. A W-2 reports the year. Direct deposit sends the net pay. This is practice, not a real stub.") +
      docArticle("Awareness", "W-4 · W-2 · Direct deposit", "The W-4 is filled before pay starts. The W-2 arrives after the year. Direct deposit is the path of the $255, not extra pay."),
    w2: docArticle("Adult Design River · Credit report", "Dec. 11, 2032 · Years after the January 2027 paycheck", "Eleven sections in the Week 2 lesson. This file is an adult-life simulation, not the 16-year-old's report. Bureaus: Equifax, Experian, TransUnion.") +
      docArticle("Card statement", "Practice", "Balance and limit are not the same. Utilization is balance divided by limit.") +
      docArticle("Loan comparison", "Cash $600 · Financed $720", "Extra borrowing cost on the practice offer: $120. A lower monthly bill is not automatically a lower total.") +
      docArticle("Dispute example", "September 2032 late mark", "A dispute asks for an investigation. Do not dispute a line that is accurate."),
    w3: docArticle("Invoice GR-0001", "Jan. 25, 2027 · Unpaid sample", "Grand River Digital Studio · Qty 1 × $15.00 = $15.00. Unpaid is not cash.") +
      docArticle("Profit and loss", "January 2027", "Gross sales " + money(b.gross) + " · Direct costs " + money(b.direct) + " · Gross profit " + money(b.gp) + " · Operating expenses " + money(b.fixed) + " · Pre-tax profit " + money(b.profit) + ".") +
      docArticle("Cash flow", "January 2027", "Collected " + money(b.collected) + " · Receivable " + money(b.ar) + " · Expenses paid " + money(b.expensesPaid) + " · Net operating cash flow " + money(b.nocf) + " · Ending cash " + money(b.ending) + ".") +
      docArticle("Balance sheet", "January 31, 2027", "Assets " + money(b.assets) + " = Liabilities $0.00 + Equity " + money(b.equity) + ".") +
      docArticle("Ledger", "Practice", "Cash in and cash out. An owner contribution is not a sale.") +
      docArticle("Product requirements", "Grand River Paycheck Translator", "Problem, audience, features, inputs, outputs, a test case, privacy, and a monetization idea. Not a promise of sales."),
    w4: docArticle("Personal net worth", "Adult Design · Fictional", "Cash $22,000 + vehicle $12,000 + home $0 = assets $34,000. Auto loan $7,000 + other debt $2,000 = liabilities $9,000. Net worth $25,000. Vehicle equity $5,000. Home equity $0.") +
      docArticle("Residential lease", "Grand River Apartments · Fictional", "12 months · rent $900 due on the 1st · deposit $900. Utilities and renters insurance are extra. Read every section before signing. Not a real lease.") +
      docArticle("Mortgage Loan Estimate", "Page 1–3 · Educational reconstruction", "Sale price $160,000 · loan $150,000 · 5.50% fixed · 30 years · principal and interest $851.68 · estimated total monthly payment $1,281.68 · estimated cash to close $14,000.") +
      docArticle("Closing Disclosure", "Awareness", "The Closing Disclosure shows the final loan and cash figures. It is not the same paper as the Loan Estimate or the monthly mortgage statement.") +
      docArticle("Property tax statement", "Michigan practice", "Taxable value $80,000 × 37.5 mills = $3,000 a year, or $250 a month. A qualifying transfer can change the taxable value. The seller's bill is not automatically yours.") +
      docArticle("Vehicle financing disclosure", "Fictional", "Payment $299 is 43.6% of the $686 monthly ownership cost. A $10,000 loan on an $8,000 vehicle is $2,000 of negative equity."),
    w5: docArticle("Insurance declarations", "GR-HO-0001 · Fictional", "Dwelling $200,000 · other structures $20,000 · personal property $100,000 · loss of use $40,000 · liability $300,000 · medical payments $5,000 · deductible $1,000 · premium $1,200. Flood from outside is excluded.") +
      docArticle("Auto insurance summary", "Michigan practice", "Bodily injury 250/500 · residual property damage $100,000 · PIP $250,000 · property protection $1,000,000 · collision and comprehensive deductibles $500 · uninsured 100/300 · premium $1,800.") +
      docArticle("Explanation of Benefits", "GR-MED-001 · This is not a bill", "Billed $2,000 · allowed $1,200 · adjustment $800 · deductible $500 · coinsurance $140 · plan pays $560 · patient responsibility $640.") +
      docArticle("Insurance claim record", "Practice only", "A covered $6,000 loss with a $1,000 deductible pays $5,000. Keep photos, receipts, the declarations page, and the names of people you spoke with.") +
      docArticle("Disability and life summaries", "Educational inventory", "Three months off work, with a one-month wait and an $1,800 benefit, leaves a $4,200 essential gap. A DIME inventory can show a $340,000 teaching gap. Not a product offer.") +
      docArticle("Beneficiary designation", "GR-LIFE-0001", "A $250,000 practice benefit split 60% and 40% is $150,000 and $100,000. A will does not automatically replace this form.") +
      docArticle("Financial power of attorney", "While you are alive", "Someone can handle money if you cannot. This authority ends at death. It is not the health care paper.") +
      docArticle("Patient advocate designation", "Michigan health care", "Names who can speak about care if you cannot. It is not a financial power of attorney.") +
      docArticle("Will and trust awareness", "Not a filed document", "A will gives instructions. A trust is a different container. An inventory is not an enforceable will. The full lesson is the Estate Planning bonus.") +
      docArticle("Digital asset inventory", "Practice checklist", "Multifactor authentication and a backup you can recover. One device with no backup is not a plan."),
    w6: docArticle("Technology agreement", "NOT FOR SIGNATURE", "Grand River Solutions LLC. Maximum $10,000: $1,000 at signing, $4,000 at acceptance, $5,000 after 12 months. Ownership can move at signing. Revisions are unlimited. Exclusivity is 24 months.") +
      docArticle("Employment offer", "Grand River Engineering · Fictional", "$52,000 a year, paid biweekly, up to $5,000 bonus, 15 PTO days, Detroit, an IP clause, and a 5-day deadline. Up to is not a promise.") +
      docArticle("Employee or contractor", "Awareness", "Employee example: $25 × 40 × 52 = $52,000. Contractor example: $57,600 revenue − $10,000 costs = $47,600, about $24.79 an hour. No 1099 does not erase reportable income.") +
      docArticle("NIL and sponsorship", "Fictional student-athlete", "$5,000 gross − $500 agent − $600 costs = $3,900 before a reserve. No school logos. No pay tied to points. Disclose a paid post. Check MHSAA and NCAA before a real deal.") +
      docArticle("IP assignment and license", "Teaching labels", "An assignment transfers rights. An exclusive license blocks others for a time. A nonexclusive license can leave ownership with the maker.") +
      docArticle("Confidentiality", "Clause 19", "Private information stays private. A hallway promise may not change the written deal.") +
      docArticle("Opportunity decision", "Practice report", "Profit is pay minus costs. $10,000 − $3,800 = $6,200, or $31 an hour at 200 hours. Cash can be short before the big payment.") +
      docArticle("Digital asset QA", "Training build", "10 × $15.50 should be $155. A build that shows $150 failed. An unrun test is not a pass."),
    w7: docArticle("Form W-2", "2025 teaching copy", "Box 1 wages $48,000. Box 2 federal withholding $3,500. Social Security tax $2,976. Medicare tax $696. Michigan $1,900. Detroit $1,100.") +
      docArticle("Form W-4", "Practice steps", "Steps 1 through 5 tell an employer about withholding. Extra withholding of $25 on 26 paychecks is $650 for the year. This is not advice about what you should claim.") +
      docArticle("Form W-9, 1099-NEC, and 1099-K", "Do not double-count", "A W-9 gives a payer the details they ask for. A 1099-NEC and a 1099-K can mention the same $10,000. Count that payment once.") +
      docArticle("Schedule C", "Grand River Digital Solutions", "Gross receipts $10,000. Expenses $3,800. Line 31 net profit $6,200.") +
      docArticle("Schedule SE", "2025 regular method", "92.35% of $6,200 is $5,725.70. Social Security $709.99. Medicare $166.05. Self-employment tax $876.03. Half is $438.02. The Form 1040 in this lesson uses whole dollars: $876 and $438.") +
      docArticle("Schedules 1, 2, and A, and Form 8995", "Awareness", "Schedule 1 can carry the business profit and the half of self-employment tax. Schedule 2 can carry the self-employment tax. Schedule A is itemized deductions. Form 8995 is one place a qualified business income deduction can show up. This lesson uses the standard deduction, not Schedule A.") +
      docArticle("Form 1040", "2025 · Two pages", "Total income $54,200. AGI $53,762. Taxable income $36,860. Income tax from the table $4,187. Total tax $5,063. Payments $4,500. Balance due $563. An IRS digital-asset question is not the same as this Academy's digital product.") +
      docArticle("Form 1040-ES", "Pay as you go", "Estimated payments in this story are $1,000. A $1,000 illustration is not your personal required payment.") +
      docArticle("Michigan MI-1040 and Detroit Form 5118", "Practice rates", "4.25% of $40,000 is $1,700 for Michigan. A Detroit resident at 2.4% is $960. A nonresident at 1.2% is $480. Check the live forms before a real return."),
    w8: docArticle("Functional digital asset", "Paycheck Translator version 0.2", "Gross pay keeps the cents. 10 hours at $15.50 is $155. 20 hours at $15 minus $45 is $255. A picture of the tool is not the tool.") +
      docArticle("Quality assurance report", "Retest after the fix", "An unrun test is not a pass. A failed decimal test stays failed until the result matches and the test is run again.") +
      docArticle("Revenue blueprint", "A plan, not cash received", "20 × $19 + 8 × $49 + 1 × $249 = $1,021 gross. Costs $275.63. Pre-tax profit $745.37. A 25% reserve leaves $559.03. Graduation does not require a real sale.") +
      docArticle("Personal Legacy Yearbook and graduation portfolio", "Eight chapters", "The yearbook holds the plans from each episode. A Certificate of Completion follows the records. It is not a claim that a public launch is ready.")
  };
  const hireIds = [["i9", "Form I-9"], ["w4", "2026 Form W-4"], ["mi", "Michigan MI-W4"], ["dw", "Detroit DW-4"]];
  const hireOn = api.T.paper || "i9";
  cards.hire = hireIds.map(function (x) {
    return '<button type="button" class="opt" data-paper="' + x[0] + '" aria-pressed="' + (hireOn === x[0]) + '">' + x[1] + "</button>";
  }).join("") + (window.RLRA.paperHtml ? window.RLRA.paperHtml(hireOn, api.T) : "");
  const order = [["hire", "Hiring papers · I-9 and withholding"], ["w1", "Week 1 · Employee"], ["w2", "Week 2 · Borrower"], ["w3", "Week 3 · Business owner"], ["w4", "Week 4 · Owner and resident"], ["w5", "Week 5 · Protection"], ["w6", "Week 6 · The offer"], ["w7", "Week 7 · Taxes"], ["w8", "Week 8 · The build"]];
  const open = api.T.doc || "w3";
  const body = order.map(function (c) {
    return '<button type="button" class="opt" data-doc="' + c[0] + '" aria-pressed="' + (open === c[0]) + '"><b>' + c[1] + "</b></button>" + (open === c[0] ? cards[c[0]] : "");
  }).join("");
  return { title: "Financial Document Library", kicker: "Employee · Borrower · Owner", html: api.pic("lexi", "sm") + "<h1>Financial Document Library</h1><p>Three identities, one river: employee, borrower, and business owner. Tap a card. The documents sit on this screen.</p>" + body,
    main: { label: "Back to Home", fn: function () { api.go({ v: "home" }); } },
    bind: function (root) {
      root.querySelectorAll("[data-doc]").forEach(function (btn) { btn.onclick = function () { api.T.doc = btn.dataset.doc; api.render(); }; });
      root.querySelectorAll("[data-paper]").forEach(function (btn) { btn.onclick = function () { api.T.paper = btn.dataset.paper; api.T.zoom = false; api.render(); }; });
      root.querySelectorAll("[data-zoom]").forEach(function (btn) { btn.onclick = function () { api.T.zoom = !api.T.zoom; api.render(); }; });
      root.querySelectorAll("[data-pstep]").forEach(function (btn) {
        btn.onclick = function () { if (window.RLRA.stepPaper) window.RLRA.stepPaper(root, api, +btn.dataset.pstep); };
      });
      root.querySelectorAll("[data-line]").forEach(function (btn) {
        btn.onclick = function (e) {
          e.stopPropagation();
          const id = btn.getAttribute("data-line");
          if (!api.T.seen) api.T.seen = {};
          api.T.seen[id] = 1;
          api.T.hot = id;
          api.render();
        };
      });
      if (api.T.doc === "hire" && window.RLRA.revealPaper) window.RLRA.revealPaper(api);
    } };
}
function sim(api) {
  const t = api.T.sim || (api.T.sim = { weeks: 8, save: 25, units: 10, paid: 8, price: 15, variable: 2, fixed: 20, reserve: 20 });
  const purchase = S3.cents(t.weeks * t.save);
  const b = S3.books({ units: t.units, price: t.price, variable: t.variable, fixed: t.fixed, paid: Math.min(t.paid, t.units), open: 0 });
  const tax = S3.cents(b.profit * t.reserve / 100);
  const biz = S3.cents(b.nocf - tax);
  const toward = S3.cents(purchase + biz);
  const left = S3.cents(600 - toward);
  const pct = Math.round(toward / 600 * 1000) / 10;
  return { title: "Grand River Life Simulator", kicker: "Separate buckets", html: api.pic("lexi", "sm") + "<h1>How Design reaches $600</h1>" +
    "<p>Emergency fund: $45 a week. That bucket stays put. It is not added to the purchase.</p>" +
    "<p><b>Week 1 · Direct.</b> " + t.weeks + " weeks × $" + t.save + " from the $60 personal box = " + money(purchase) + ".</p>" +
    stepper("weeks", t.weeks + " weeks") + stepper("save", "$" + t.save + " a week") +
    "<p><b>Week 2 · Calculate.</b> Cash price $600. Financed $720. Extra cost avoided $120.</p>" +
    "<p><b>Week 3 · Create.</b> Revenue " + money(b.gross) + ". Expenses " + money(b.expensesPaid) + ". Profit " + money(b.profit) + ". Net operating cash " + money(b.nocf) + ". Illustrative reserve " + t.reserve + "% of profit = " + money(tax) + ". Business cash left " + money(biz) + ".</p>" +
    stepper("units", t.units + " products") + stepper("paid", t.paid + " paid") + stepper("reserve", t.reserve + "% reserve") +
    '<div class="res">Potential cash toward the $600 goal ' + money(toward) + " (" + pct + "%). Remaining " + money(left) + ".</div>" +
    '<p class="note">The reserve percent is a practice knob, not a real tax bill.</p><button type="button" class="opt" data-reset="sim">Reset</button>',
    main: { label: "Back to Home", fn: function () { api.go({ v: "home" }); } },
    bind: function (root) {
      root.querySelectorAll("[data-sim]").forEach(function (btn) {
        btn.onclick = function () {
          const k = btn.dataset.sim, d = +btn.dataset.step;
          if (k === "weeks") t.weeks = Math.max(0, Math.min(52, t.weeks + d));
          if (k === "save") t.save = Math.max(0, Math.min(60, t.save + d));
          if (k === "units") { t.units = Math.max(0, Math.min(30, t.units + d)); t.paid = Math.min(t.paid, t.units); }
          if (k === "paid") t.paid = Math.max(0, Math.min(t.units, t.paid + d));
          if (k === "reserve") t.reserve = Math.max(0, Math.min(40, t.reserve + d * 5));
          api.render();
        };
      });
      const r = root.querySelector("[data-reset]");
      if (r) r.onclick = function () { api.T.sim = { weeks: 8, save: 25, units: 10, paid: 8, price: 15, variable: 2, fixed: 20, reserve: 20 }; api.render(); };
    } };
}
function stepper(key, label) {
  return '<div class="stepper"><button type="button" data-sim="' + key + '" data-step="-1" aria-label="Less ' + key + '">−</button><b>' + label + '</b><button type="button" data-sim="' + key + '" data-step="1" aria-label="More ' + key + '">+</button></div>';
}
function own(api) {
  const T = api.T;
  if (T.ownDone) {
    const pass = T.ownPass;
    return { title: "Are You Ready for Ownership?", kicker: "Weeks 1–3", html: "<h1>Challenge result</h1><div class=\"res\"><b>" + T.ownScore + " of 10</b></div>" + (pass ? '<p class="fb-ok">80% or more on the calculations.</p>' : '<p class="fb-no">Not yet 80%. Retake. The right numbers stay hidden.</p>') + "<p>Your three written answers are saved.</p>",
      main: { label: pass ? "Back to Home" : "Retake", fn: function () { if (!pass) { T.ownDone = 0; api.render(); } else api.go({ v: "home" }); } } };
  }
  const fields = S3.challenge.map(function (q) {
    return '<label class="f" for="' + q.id + '">' + api.esc(q.q) + '</label><input class="txt" id="' + q.id + '" inputmode="decimal" value="' + api.esc((T.own && T.own[q.id]) || "") + '">';
  }).join("");
  return { title: "Are You Ready for Ownership?", kicker: "Weeks 1–3", html: api.pic("lexi", "sm") + "<h1>Are You Ready for Ownership?</h1><p>Type the numbers. No choices. No hints.</p>" + fields +
    box("p1", "Two hours are missing on a paycheck. What do you do?", (T.own && T.own.p1) || "") +
    box("p2", "A collection account is not yours. What do you do?", (T.own && T.own.p2) || "") +
    box("p3", "Profit is $300 and operating cash flow is $175. What does that mean?", (T.own && T.own.p3) || ""),
    main: { label: "Submit", fn: function () { gradeOwn(api); } },
    bind: function (root) {
      if (!T.own) T.own = {};
      root.querySelectorAll("input").forEach(function (el) { el.oninput = function () { T.own[el.id] = el.value.slice(0, 240); }; });
    } };
}
function gradeOwn(api) {
  const T = api.T;
  if (!T.own) T.own = {};
  const o = T.own;
  ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "c10", "p1", "p2", "p3"].forEach(function (id) {
    const el = document.getElementById(id);
    if (el && String(el.value).trim()) o[id] = el.value.slice(0, 240);
  });
  let n = 0;
  S3.challenge.forEach(function (q) { if (Number(o[q.id]) === q.ans) n++; });
  T.ownScore = n; T.ownPass = n >= 8; T.ownDone = 1;
  api.S.notes["Ownership challenge"] = n + " of 10. " + (o.p1 || "") + " | " + (o.p2 || "") + " | " + (o.p3 || "");
  api.S.mast["w3-own"] = { score: n, total: 10, pct: n * 10, pass: T.ownPass, date: api.today(), tries: 1 };
  api.save();
  if (T.ownPass) api.addYb("w3");
  api.render();
}
R.streamsView = view;
R.streamsScreen = screen;
})();
