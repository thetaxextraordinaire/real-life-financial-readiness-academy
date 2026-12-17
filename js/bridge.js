/* Episode 006 screens. Fictional offers. Not for signature. */
(function () {
"use strict";
const R = window.RLRA, B = R.bridge;
function money(n) { const v = Number(n); return (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function cards(opts, picked) {
  return '<div class="opts">' + opts.map(function (o, i) {
    return '<button type="button" class="opt" data-opt="' + i + '" aria-pressed="' + (picked === i) + '">' + o + "</button>";
  }).join("") + "</div>";
}
function load(api) {
  let o;
  try { o = JSON.parse(api.S.notes["GRM offer"] || ""); } catch (e) { o = null; }
  if (!o || typeof o.comp !== "number") o = Object.assign({}, B.DEFAULTS);
  return o;
}
function saveO(api, o) { api.S.notes["GRM offer"] = JSON.stringify(o); api.save(); }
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
  if (b.k === "end") return T.pick != null;
  if (b.k === "doc") return seenRows(T, B.PARTS[b.part]);
  if (b.k === "job") return seenRows(T, B.JOB);
  if (b.k === "nil") return seenRows(T, B.NILF);
  if (b.k === "verify") return T.seen && B.VERIFY.every(function (_, i) { return T.seen["V" + i]; });
  if (b.k === "flags") return T.flags && B.FLAGS.every(function (f, i) { return T.flags[i] === f.mark; });
  if (b.k === "score") return T.marks && B.AREAS.every(function (_, i) { return T.marks[i] != null; });
  if (b.k === "qa") return !!T.ran;
  if (b.k === "qarep") return T.qaMark && T.qaMark[0] === 1 && T.qaMark[1] === 0 && T.qaMark[2] === 0 && T.qaMark[3] === 0;
  if (b.k === "rights") return T.right != null;
  return true;
}
function seenRows(T, rows) { return T.seen && rows.every(function (r) { return T.seen[r[0]]; }); }
function view(id, api) {
  if (id === "mastery") return mastery(api);
  const ch = B.chapters[id];
  if (!ch) return { html: "<p>Missing.</p>", main: { label: "Next", fn: api.next } };
  const T = api.T;
  if (!T.seen) T.seen = {};
  if (!T.flags) T.flags = {};
  if (!T.marks) T.marks = {};
  if (!T.qaMark) T.qaMark = {};
  const i = Math.min(T.step || 0, ch.beats.length - 1), b = ch.beats[i], last = i === ch.beats.length - 1, ok = ready(b, T);
  if (b.k === "kind" || b.k === "ready") return R.storyTeach(b, i, ch, api);
  return {
    kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0"),
    html: api.pic("lexi", "sm") + "<h1>" + api.esc(ch.title) + "</h1>" + htmlBeat(b, api) + '<p class="instr">' + (ok ? "Tap Next." : "Answer, then the button turns on.") + "</p><p class=\"note\">Fictional offer. Not for signature. Not legal advice.</p>",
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
  const s = load(api), T = api.T, o = B.offer(s);
  if (b.k === "story") return b.html;
  if (b.k === "pick") return pickHtml(b, api);
  if (b.k === "quiz") return quizHtml(b, api);
  if (b.k === "verify") return listBtns(B.VERIFY, "ver", T, "V");
  if (b.k === "doc") return docHtml(b.part, T, api);
  if (b.k === "value") return valueHtml(s, o);
  if (b.k === "cash") return cashHtml(s, o);
  if (b.k === "job") return docRows("Employment offer", "Grand River Engineering · Fictional", B.JOB, T, api);
  if (b.k === "work") return workHtml(s);
  if (b.k === "nil") return docRows("Sponsorship agreement", "Grand River Athletic Apparel · Fictional", B.NILF, T, api);
  if (b.k === "nilcalc") return nilHtml(s);
  if (b.k === "rights") return rightsHtml(T);
  if (b.k === "lic") return licHtml(s);
  if (b.k === "flags") return flagsHtml(T);
  if (b.k === "sheet") return sheetHtml(api);
  if (b.k === "score") return scoreHtml(T);
  if (b.k === "end") return endHtml(T, api);
  if (b.k === "qa") return qaHtml(T);
  if (b.k === "qarep") return qaRep(T);
  if (b.k === "prompt") return promptHtml(api);
  if (b.k === "lab") return labHtml(o);
  if (b.k === "mission") return missionHtml(api);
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
function listBtns(items, key, T, prefix) {
  const n = items.filter(function (_, i) { return T.seen && T.seen[prefix + i]; }).length;
  return "<p>" + n + " of " + items.length + "</p><div class=\"opts\">" + items.map(function (t, i) {
    return '<button type="button" class="opt" data-' + key + '="' + i + '" aria-pressed="' + !!(T.seen && T.seen[prefix + i]) + '">' + t + "</button>";
  }).join("") + "</div>";
}
function docHtml(part, T, api) {
  const rows = B.PARTS[part];
  const n = rows.filter(function (r) { return T.seen && T.seen[r[0]]; }).length;
  const tabs = '<div class="opts"><button type="button" class="opt" data-gochap="e05">Part I</button><button type="button" class="opt" data-gochap="e06">Part II</button><button type="button" class="opt" data-gochap="e07">Part III</button></div>';
  return tabs + '<article class="phone-doc" aria-label="Proposed agreement"><header class="phone-doc-h"><b>Technology Acquisition and Services Agreement</b><span>Grand River Solutions LLC · NOT FOR SIGNATURE</span></header>' +
    rows.map(function (r) { return '<button type="button" class="phone-line' + (T.seen && T.seen[r[0]] ? " seen" : "") + '" data-line="' + r[0] + '" data-mean="' + api.esc(r[2]) + '"><span>' + r[1] + "</span><b>Read</b></button>"; }).join("") +
    "</article><p class=\"note\">Tap a clause. " + n + " of " + rows.length + " clauses opened.</p>" +
    '<div class="opts"><button type="button" class="opt" data-nav="-1">Previous</button><button type="button" class="opt" data-nav="1">Next clause</button></div>';
}
function docRows(title, sub, rows, T, api) {
  const n = rows.filter(function (r) { return T.seen && T.seen[r[0]]; }).length;
  return '<article class="phone-doc"><header class="phone-doc-h"><b>' + title + "</b><span>" + sub + "</span></header>" +
    rows.map(function (r) { return '<button type="button" class="phone-line' + (T.seen && T.seen[r[0]] ? " seen" : "") + '" data-line="' + r[0] + '"><span>' + r[1] + "</span><b>" + r[2] + "</b></button>"; }).join("") +
    "</article><p class=\"note\">Tap a line. " + n + " of " + rows.length + " lines opened.</p>";
}
function valueHtml(s, o) {
  return num("comp", "Maximum pay", s.comp) + num("expCustom", "Customization", s.expCustom) + num("expHost", "Hosting and AI", s.expHost) + num("expTools", "Support tools", s.expTools) + num("expLegal", "Legal and admin", s.expLegal) + num("hours", "Labor hours", s.hours) + num("taxPct", "Illustrative reserve percent", s.taxPct) +
    '<div class="res">Costs ' + money(o.exp) + " · Pre-tax profit " + money(o.profit) + " · " + money(o.hour) + " an hour<br>Reserve " + money(o.reserve) + " · After the reserve " + money(o.after) + "</div><button type=\"button\" class=\"opt\" data-reset=\"1\">Reset</button>";
}
function cashHtml(s, o) {
  return num("signPct", "Signing percent", s.signPct) + num("acceptPct", "Acceptance percent", s.acceptPct) + num("finalPct", "Final percent", s.finalPct) + num("preExp", "Costs before acceptance", s.preExp) + num("supportExp", "Support costs", s.supportExp) + num("bizCash", "Business cash on hand", s.bizCash) +
    '<div class="res">Signing ' + money(o.sign) + " · Acceptance " + money(o.accept) + " · Final " + money(o.fin) + "<br>Cash position before acceptance " + money(o.position) + "<br>More funding needed " + money(o.need) + "<br>Pre-tax profit on the full deal " + money(o.profit) + "</div>";
}
function workHtml(s) {
  const w = B.work(s);
  return num("empRate", "Employee hourly rate", s.empRate) + num("conRate", "Contractor hourly rate", s.conRate) + num("conBill", "Billable hours a week", s.conBill) + num("conExtra", "Unpaid hours a week", s.conExtra) + num("conExp", "Contractor expenses", s.conExp) +
    '<div class="res">Employee wages ' + money(w.wages) + "<br>Contractor revenue " + money(w.rev) + " · Pre-tax profit " + money(w.profit) + "<br>" + w.hrs + " hours · " + money(w.hour) + " an hour</div>";
}
function nilHtml(s) {
  const n = B.nil(s);
  return num("nilGross", "Gross pay", s.nilGross) + num("nilAgent", "Agent percent", s.nilAgent) + num("nilExp", "Expenses", s.nilExp) + num("nilTax", "Reserve percent", s.nilTax) + num("nilHours", "Hours", s.nilHours) +
    '<div class="res">Agent ' + money(n.agent) + " · Pre-tax " + money(n.pre) + " · Reserve " + money(n.tax) + " · Left " + money(n.left) + " · " + money(n.hour) + " an hour</div>";
}
function rightsHtml(T) {
  return "<p>Tap the kind of permission. These are teaching labels, not a filing.</p>" +
    '<div class="opts"><button type="button" class="opt" data-right="0" aria-pressed="' + (T.right === 0) + '">Assignment · ownership moves</button><button type="button" class="opt" data-right="1" aria-pressed="' + (T.right === 1) + '">Exclusive license · 2 years, you block others</button><button type="button" class="opt" data-right="2" aria-pressed="' + (T.right === 2) + '">Nonexclusive license · 1 year, you can still license others</button></div>' +
    (T.right === 2 ? '<p class="fb-ok">A nonexclusive license can share use and leave ownership with you.</p>' : T.right != null ? '<p class="note">Read whether ownership moves or only use is granted.</p>' : "");
}
function licHtml(s) {
  const g = B.lic(s);
  return '<div class="stepper"><button type="button" data-cust="-1" aria-label="Fewer customers">−</button><b>' + s.customers + ' customers</b><button type="button" data-cust="1" aria-label="More customers">+</button></div>' +
    '<div class="res">License profit ' + money(g.profit) + " · One customer " + money(g.one) + "<br>Acquisition profit " + money(g.acq) + " · Difference " + money(g.diff) + "</div>";
}
function flagsHtml(T) {
  const words = ["Positive sign", "Review", "Stop"];
  return B.FLAGS.map(function (f, i) {
    return "<p>" + f.t + "</p><div class=\"opts\">" + words.map(function (w, k) {
      return '<button type="button" class="opt" data-flag="' + i + '" data-mark="' + k + '" aria-pressed="' + (T.flags && T.flags[i] === k) + '">' + w + "</button>";
    }).join("") + "</div>";
  }).join("") + (T.flagBad ? '<p class="note">Look again. The right label stays hidden until it matches.</p>' : "");
}
function sheetHtml(api) {
  const t = api.T.sheet || (api.T.sheet = { ask: "Can the revisions be capped?", give: "I would keep ownership until the last payment.", walk: "I can decline and keep the tool." });
  return "<p>Eight questions, shortened to the three that decide this offer. Edit them.</p>" + box("ask", "What will I ask?", t.ask) + box("give", "What am I giving?", t.give) + box("walk", "When would I walk away?", t.walk) +
    '<div class="res"><b>A professional note</b><p>Thank you for the offer. I need time to read the payment schedule, the ownership clause, and the exclusivity. I am not signing today.</p></div><button type="button" class="opt" id="copyMail">Copy the note</button>';
}
function scoreHtml(T) {
  const words = ["Acceptable", "Review", "Risk"];
  const tally = [0, 1, 2].map(function (k) { return B.AREAS.filter(function (_, i) { return T.marks && T.marks[i] === k; }).length; });
  return "<p>Acceptable " + tally[0] + " · Review " + tally[1] + " · Risk " + tally[2] + ". One critical risk can outweigh the count.</p>" +
    B.AREAS.map(function (name, i) {
      return "<p><b>" + name + "</b></p><div class=\"opts\">" + words.map(function (w, k) {
        return '<button type="button" class="opt" data-area="' + i + '" data-mark="' + k + '" aria-pressed="' + (T.marks && T.marks[i] === k) + '">' + w + "</button>";
      }).join("") + "</div>";
    }).join("");
}
function endHtml(T, api) {
  const d = api.T.defense || (api.T.defense = "I will not sign until ownership and payment are both clear.");
  return "<p>You direct the ending.</p>" + cards(["Accept", "Negotiate", "Delay", "Decline"], T.pick) + box("defense", "What you will say", d) + '<button type="button" class="opt" id="copyEnd">Copy my decision</button>';
}
function qaHtml(T) {
  const rows = T.ran ? B.TESTS.map(function (t) {
    const got = B.buggyGross(t.hours, t.rate);
    const ok = got === t.expect;
    return "<tr><td>" + t.name + "</td><td>" + money(got) + "</td><td>" + (ok ? "Pass" : "Fail") + "</td></tr>";
  }).join("") : "";
  return "<p>This training build drops the cents on an hourly rate. 10 × $15.50 should be $155. The build may show $150.</p>" +
    '<button type="button" class="opt" data-run="1">Run test suite</button>' +
    (T.ran ? '<table class="t"><tr><th>Test</th><th>Build showed</th><th>Result</th></tr>' + rows + "</table><p class=\"fb-no\">The decimal wage test failed. Record it. Do not mark it passed.</p>" : "");
}
function qaRep(T) {
  const rows = ["Decimal hourly wage", "Whole-dollar gross pay", "Net pay after deductions", "Every dollar assigned"];
  const words = ["Passed", "Failed", "Not tested"];
  return rows.map(function (name, i) {
    return "<p><b>" + name + "</b></p><div class=\"opts\">" + words.map(function (w, k) {
      return '<button type="button" class="opt" data-qa="' + i + '" data-st="' + k + '" aria-pressed="' + (T.qaMark && T.qaMark[i] === k) + '">' + w + "</button>";
    }).join("") + "</div>";
  }).join("") + '<button type="button" class="opt" id="copyQa">Copy the QA report</button>';
}
function promptHtml(api) {
  remember(api, "Week 6 test prompt", B.PROMPT);
  return '<div class="res"><b>WEEK 6: TEST MY DIGITAL ASSET</b><p>' + api.esc(B.PROMPT).replace(/\n/g, "<br>") + "</p></div><button type=\"button\" class=\"opt\" id=\"copyPrompt\">Copy the test prompt</button>";
}
function labHtml(o) {
  const tools = [["e04", "Verification"], ["e05", "Contract"], ["e08", "Value"], ["e09", "Payments"], ["e10", "Job offer"], ["e11", "Employee or contractor"], ["e12", "NIL"], ["e13", "Ownership"], ["e14", "Licensing"], ["e15", "Red flags"], ["e16", "Scorecard"], ["e17", "QA lab"], ["mastery", "Mastery exam"], ["mission", "Decision report"]];
  return "<p>One offer ledger feeds the value, the cash timing, and the license comparison. Profit on the default deal is " + money(o.profit) + ".</p>" +
    '<div class="opts">' + tools.map(function (t) { return '<button type="button" class="opt" data-gochap="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>" +
    '<button type="button" class="opt" data-lib="1">Open the document library</button>';
}
function missionHtml(api) {
  const t = api.T.rep || (api.T.rep = { comp: 12000, dev: 2000, host: 1200, support: 1000, legal: 800, hours: 240, sign: 2000, pre: 3000, cash: 500, leak: "Unlimited revisions and ownership move before the last payment.", door: "Negotiate", legacy: "Keep a written test that catches a decimal wage." });
  const exp = B.cents(Number(t.dev) + Number(t.host) + Number(t.support) + Number(t.legal));
  const profit = B.cents(Number(t.comp) - exp);
  const hour = Number(t.hours) > 0 ? B.cents(profit / Number(t.hours)) : 0;
  const gap = B.cents(Number(t.pre) - Number(t.sign));
  const need = B.cents(Math.max(0, gap - Number(t.cash)));
  remember(api, "My Opportunity Decision Report", [t.leak, profit, hour, need, t.door, t.legacy].join(" | "));
  api.addYb("w6");
  return "<p><b>Find the Leak</b></p>" + box("leak", "The leak", t.leak) + "<p><b>Fix the Plan</b></p>" +
    num("comp", "Maximum pay", t.comp) + num("dev", "Development", t.dev) + num("host", "Hosting", t.host) + num("support", "Support", t.support) + num("legal", "Legal and admin", t.legal) + num("hours", "Hours", t.hours) +
    num("sign", "Cash before acceptance", t.sign) + num("pre", "Costs before acceptance", t.pre) + num("cash", "Business cash", t.cash) +
    '<div class="res">Pre-tax profit ' + money(profit) + " · " + money(hour) + " an hour · Funding still needed " + money(need) + "</div>" +
    "<p><b>Build the Legacy</b></p>" + cards(["Accept", "Negotiate", "Delay", "Decline"], ["Accept", "Negotiate", "Delay", "Decline"].indexOf(t.door)) +
    box("legacy", "What you will keep", t.legacy) + '<button type="button" class="opt" id="copyRep">Copy my report</button>';
}
function remember(api, key, value) {
  if (api.S.notes[key] === value) return;
  api.S.notes[key] = value;
  api.save();
}
function bind(root, b, api) {
  const T = api.T;
  root.querySelectorAll("[data-opt]").forEach(function (btn) {
    btn.onclick = function () {
      const j = +btn.dataset.opt;
      if (b.k === "quiz") { if (!T.qa2) T.qa2 = {}; T.qa2[T.qi || 0] = j; }
      else if (b.k === "end") { T.pick = j; api.S.notes["Episode 006 choice"] = btn.textContent; api.save(); }
      else if (b.k === "mission") { api.T.rep.door = btn.textContent; }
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
      T.mean = btn.getAttribute("data-mean") || "Read the duty and the pay before you agree.";
      api.render();
      if (window.RLRA.openPart) window.RLRA.openPart(T.mean, id);
    };
  });
  root.querySelectorAll("[data-ver]").forEach(function (btn) { btn.onclick = function () { T.seen["V" + btn.dataset.ver] = 1; api.render(); }; });
  root.querySelectorAll("[data-flag]").forEach(function (btn) {
    btn.onclick = function () {
      const i = +btn.dataset.flag, k = +btn.dataset.mark;
      T.flags[i] = k;
      T.flagBad = k !== B.FLAGS[i].mark;
      api.render();
    };
  });
  root.querySelectorAll("[data-area]").forEach(function (btn) { btn.onclick = function () { T.marks[btn.dataset.area] = +btn.dataset.mark; api.render(); }; });
  root.querySelectorAll("[data-right]").forEach(function (btn) { btn.onclick = function () { T.right = +btn.dataset.right; api.render(); }; });
  root.querySelectorAll("[data-run]").forEach(function (btn) { btn.onclick = function () { T.ran = 1; api.render(); }; });
  root.querySelectorAll("[data-qa]").forEach(function (btn) { btn.onclick = function () { T.qaMark[btn.dataset.qa] = +btn.dataset.st; api.render(); }; });
  root.querySelectorAll("[data-nav]").forEach(function (btn) {
    btn.onclick = function () {
      const rows = B.PARTS[b.part];
      let i = rows.findIndex(function (r) { return r[0] === T.clause; });
      if (i < 0) i = 0;
      i = Math.max(0, Math.min(rows.length - 1, i + (+btn.dataset.nav)));
      T.clause = rows[i][0];
      T.seen[T.clause] = 1;
      T.hot = T.clause;
      T.mean = rows[i][2];
      api.render();
      if (window.RLRA.openPart) window.RLRA.openPart(T.mean, T.clause);
    };
  });
  root.querySelectorAll("[data-cust]").forEach(function (btn) {
    btn.onclick = function () { const o = load(api); o.customers = Math.max(0, Math.min(12, o.customers + (+btn.dataset.cust))); saveO(api, o); api.render(); };
  });
  root.querySelectorAll("[data-gochap]").forEach(function (btn) { btn.onclick = function () { api.goChapter(btn.dataset.gochap, 6); }; });
  root.querySelectorAll("[data-lib]").forEach(function (btn) { btn.onclick = function () { api.go({ v: "docs" }); }; });
  ["comp", "expCustom", "expHost", "expTools", "expLegal", "hours", "taxPct", "signPct", "acceptPct", "finalPct", "preExp", "supportExp", "bizCash", "empRate", "conRate", "conBill", "conExtra", "conExp", "nilGross", "nilAgent", "nilExp", "nilTax", "nilHours"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el || b.k === "mission") return;
    el.oninput = function () { const o = load(api), n = R.score.toNum(el.value); o[id] = n == null ? 0 : n; saveO(api, o); api.render(); };
  });
  if (b.k === "mission" && api.T.rep) {
    ["comp", "dev", "host", "support", "legal", "hours", "sign", "pre", "cash", "leak", "legacy"].forEach(function (id) {
      const el = root.querySelector("#" + id);
      if (!el) return;
      el.oninput = function () { api.T.rep[id] = el.value.slice(0, 240); api.render(); };
    });
  }
  if (b.k === "sheet" && api.T.sheet) ["ask", "give", "walk"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () { api.T.sheet[id] = el.value.slice(0, 240); };
  });
  if (b.k === "end") {
    const el = root.querySelector("#defense");
    if (el) el.oninput = function () { api.T.defense = el.value.slice(0, 240); };
  }
  const reset = root.querySelector("[data-reset]");
  if (reset) reset.onclick = function () { saveO(api, Object.assign({}, B.DEFAULTS)); api.render(); };
  const mail = root.querySelector("#copyMail");
  if (mail) mail.onclick = function () { api.copyText("Thank you for the offer. I need time to read the payment schedule, the ownership clause, and the exclusivity. I am not signing today."); };
  const end = root.querySelector("#copyEnd");
  if (end) end.onclick = function () { api.copyText((api.S.notes["Episode 006 choice"] || "") + " " + (api.T.defense || "")); };
  const qa = root.querySelector("#copyQa");
  if (qa) qa.onclick = function () { api.copyText("Decimal wage: Failed. Whole-dollar tests: Passed. Unrun tests are not passes."); };
  const pr = root.querySelector("#copyPrompt");
  if (pr) pr.onclick = function () { api.copyText(B.PROMPT); };
  const rep = root.querySelector("#copyRep");
  if (rep) rep.onclick = function () { api.copyText(api.S.notes["My Opportunity Decision Report"] || ""); };
}
function mastery(api) {
  const items = B.mastery, T = api.T, esc = api.esc;
  if (!T.qa) T.qa = {};
  if (!T.ord) T.ord = {};
  const k = T.k || 0;
  if (T.done) {
    const g = R.score.grade(items, T.qa), pass = g.pct >= 80;
    api.S.mast[api.key] = { score: g.c, total: g.total, pct: g.pct, pass: pass, date: api.today(), tries: ((api.S.mast[api.key] && api.S.mast[api.key].tries) || 0) + (T.wrote ? 0 : 1) };
    T.wrote = 1; api.save();
    return { kicker: "Week 6 Mastery", html: "<h1>Your mastery result</h1><div class=\"res\"><b>" + g.c + " of 20</b> · " + g.pct + "%</div>" + (pass ? '<p class="fb-ok">80% or more. That is a pass.</p>' : '<p class="fb-no">Not yet 80%. Retake. Answers stay hidden.</p>') + "<table class=\"t\">" + items.map(function (it, j) { return "<tr><td>" + (j + 1) + ". " + esc(it.q) + "</td><td>" + (g.oks[j] ? "Shown" : "Not yet") + "</td></tr>"; }).join("") + "</table>",
      main: { label: pass ? "Next" : "Retake", fn: function () { if (!pass) { T.k = 0; T.qa = {}; T.done = 0; T.wrote = 0; T.ord = {}; api.render(); } else api.next(); } } };
  }
  const it = items[Math.min(k, items.length - 1)], a = T.qa[k];
  let input;
  if (it.type === "num") input = '<label class="f" for="gnum">Your answer</label><input class="txt" id="gnum" inputmode="decimal" value="' + esc(a == null ? "" : a) + '">';
  else {
    if (!T.ord[k]) {
      const arr = it.opts.map(function (_, i) { return i; });
      for (let n = arr.length - 1; n > 0; n--) { const j = (k * 4 + n * 5) % (n + 1); const t = arr[n]; arr[n] = arr[j]; arr[j] = t; }
      T.ord[k] = arr;
    }
    input = '<div class="opts">' + T.ord[k].map(function (oi) { return '<button type="button" class="opt" data-opt="' + oi + '" aria-pressed="' + (a === oi) + '">' + esc(it.opts[oi]) + "</button>"; }).join("") + "</div>";
  }
  return { kicker: "Mastery · " + (k + 1) + " of 20", html: '<article class="phone-doc"><header class="phone-doc-h"><b>Legacy\'s Digital Athletic Training Planner</b><span>Unseen offer · Fictional · Not for signature</span></header><p class="phone-note">Maximum $12,000 · 12 months · 240 hours · $500 business cash.<br>Milestones: $2,000 at the start, $4,000 at acceptance, $6,000 at the end.<br>Expenses $5,000: development $2,000, hosting $1,200, support $1,000, legal and admin $800. Costs before acceptance $3,000. Support costs $2,000.<br>Ownership transfers at signing. Exclusivity lasts 24 months. Revisions are unlimited. Pay after termination is unclear.</p></article><h2>' + esc(it.q) + "</h2>" + input + '<p class="instr">Answer on your own. No hints on this test.</p>',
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
R.bridgeView = view;
})();
