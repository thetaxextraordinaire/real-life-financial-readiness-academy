/* Episode 008 screens. The tool works. The certificate follows the records. */
(function () {
"use strict";
const R = window.RLRA, A = R.architect;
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
  if (b.k === "try") return !!T.tried;
  if (b.k === "pay") return !!T.fixed;
  if (b.k === "checks") return T.seen && b.items.every(function (_, i) { return T.seen[b.prefix + i]; });
  if (b.k === "rubric") return T.seen && A.RUBRIC.every(function (_, i) { return T.seen["R" + i]; });
  if (b.k === "lane" || b.k === "finale") return !!T.lane;
  return true;
}
function view(id, api) {
  if (id === "mastery") return mastery(api);
  const ch = A.chapters[id];
  if (!ch) return { html: "<p>Missing.</p>", main: { label: "Next", fn: api.next } };
  const T = api.T;
  if (!T.seen) T.seen = {};
  if (!T.demo) T.demo = { hours: 20, rate: 15 };
  if (!T.pay) T.pay = { hours: 10, rate: 15.5, ded: 0 };
  if (!T.blue) T.blue = Object.assign({}, A.BLUE);
  if (!T.even) T.even = Object.assign({}, A.BE);
  if (!T.fun) T.fun = Object.assign({}, A.FUN);
  const i = Math.min(T.step || 0, ch.beats.length - 1), beat = ch.beats[i], last = i === ch.beats.length - 1, ok = ready(beat, T);
  if (beat.k === "kind" || beat.k === "ready") return R.storyTeach(beat, i, ch, api);
  return {
    kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0"),
    html: api.pic("lexi", "sm") + "<h1>" + api.esc(ch.title) + "</h1>" + htmlBeat(beat, api) + '<p class="instr">' + (ok ? "Tap Next." : "Answer, then the button turns on.") + "</p><p class=\"note\">Practice build. Not a promise of sales. Not a filed document.</p>",
    main: { label: label(beat, T), disabled: disabled(beat, T, ok), fn: function () { advance(beat, T, last, api); } },
    bind: function (root) { bind(root, beat, api); }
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
  if (b.k === "story") return b.html;
  if (b.k === "pick") return pickHtml(b, api);
  if (b.k === "quiz") return quizHtml(b, api);
  if (b.k === "try") return tryHtml(api.T);
  if (b.k === "mission") return missionHtml(api);
  if (b.k === "pay") return payHtml(api.T);
  if (b.k === "checks") return checksHtml(b, api.T);
  if (b.k === "blue") return blueHtml(api.T);
  if (b.k === "even") return evenHtml(api.T);
  if (b.k === "funnel") return funnelHtml(api.T);
  if (b.k === "pitch") return pitchHtml(api);
  if (b.k === "growth") return growthHtml(api);
  if (b.k === "lane") return laneHtml(api.T);
  if (b.k === "plan") return planHtml(api);
  if (b.k === "rubric") return checksHtml({ items: A.RUBRIC, prefix: "R" }, api.T);
  if (b.k === "badges") return badgesHtml(api);
  if (b.k === "cert") return certHtml();
  if (b.k === "lab") return labHtml();
  if (b.k === "finale") return finaleHtml(api);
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
function tryHtml(T) {
  const gross = A.cents(T.demo.hours * T.demo.rate);
  return num("hours", "Hours", T.demo.hours) + num("rate", "Hourly rate", T.demo.rate) +
    '<button type="button" class="opt" data-try="1">Calculate</button>' +
    (T.tried ? '<div class="res">Gross pay ' + money(gross) + (gross === 300 ? ". That is the intended result." : ".") + "</div>" : "<p>Tap Calculate. A picture is not enough.</p>");
}
function payHtml(T) {
  const gross = A.cents(T.pay.hours * T.pay.rate), net = A.cents(gross - T.pay.ded);
  return '<article class="phone-doc"><header class="phone-doc-h"><b>Grand River Paycheck Translator</b><span>Version 0.2 · Cents kept</span></header><p class="phone-note">Gross = hours × rate. The cents stay.</p></article>' +
    num("ph", "Hours", T.pay.hours) + num("pr", "Hourly rate", T.pay.rate) + num("pd", "Deductions", T.pay.ded) +
    '<div class="res">Gross ' + money(gross) + " · Net " + money(net) + "</div>" +
    '<button type="button" class="opt" data-fixed="1">Check 10 hours at $15.50</button>' +
    (T.fixed ? '<p class="fb-ok">10 × $15.50 = $155.00. The decimal bug is fixed in this version.</p>' : "");
}
function checksHtml(b, T) {
  const n = b.items.filter(function (_, i) { return T.seen && T.seen[b.prefix + i]; }).length;
  return "<p>" + n + " of " + b.items.length + "</p><div class=\"opts\">" + b.items.map(function (t, i) {
    return '<button type="button" class="opt" data-box="' + b.prefix + i + '" aria-pressed="' + !!(T.seen && T.seen[b.prefix + i]) + '">' + t + "</button>";
  }).join("") + "</div>";
}
function blueHtml(T) {
  const b = A.blueprint(T.blue);
  return "<p>Monthly goal $1,000. Revenue, profit, and what remains after a reserve are three definitions.</p>" +
    num("qa", "Product price", T.blue.priceA) + num("na", "Product count", T.blue.qtyA) + num("qb", "Education price", T.blue.priceB) + num("nb", "Education count", T.blue.qtyB) + num("qc", "License price", T.blue.priceC) + num("nc", "License count", T.blue.qtyC) +
    '<div class="res">' + b.sales + " sales · Gross " + money(b.gross) + (b.gross >= 1000 ? " · Goal reached on revenue." : "") + "<br>Costs " + money(b.costs) + " · Pre-tax profit " + money(b.profit) + "<br>Reserve " + money(b.reserve) + " · Remaining " + money(b.left) + "</div>" +
    '<button type="button" class="opt" id="copyBlue">Copy the blueprint</button><button type="button" class="opt" data-reset="blue">Reset</button>';
}
function evenHtml(T) {
  const e = A.breakEven(T.even);
  return num("ep", "Price", T.even.price) + num("ev", "Variable cost", T.even.variable) + num("ef", "Processing percent", T.even.fee) + num("ex", "Monthly fixed cost", T.even.fixed) + num("et", "Target pre-tax profit", T.even.target) +
    '<div class="res">' + (e.contrib <= 0 ? "The price does not cover the variable cost and the fee." : "Processing " + money(e.fee) + " · Contribution " + money(e.contrib) + "<br>Break-even " + e.be + " sales · Sales for the target " + e.need + "<br>Gross at that count " + money(e.gross)) + "</div>";
}
function funnelHtml(T) {
  const f = A.funnel(T.fun);
  return num("fp", "Prospects", T.fun.prospects) + num("fi", "Interested percent", T.fun.interest) + num("ft", "Trial percent", T.fun.trial) + num("fc", "Customer percent", T.fun.close) + num("fo", "Offer price", T.fun.offer) +
    '<div class="res">Interested ' + f.interested + " · Trial " + f.trial + " · Customers " + f.customers + " · Expected gross " + money(f.gross) + "</div><p class=\"note\">A plan is not cash received.</p>";
}
function pitchHtml(api) {
  const t = api.T.pitch || (api.T.pitch = { who: "A teen with a first paycheck", problem: "They cannot see net pay.", built: "Paycheck Translator version 0.2", test: "10 hours at $15.50 shows $155.", limit: "I will not promise income or ask for a real stub.", next: "One trusted person tries it with pretend numbers.", close: "I can. I will. I am victorious." });
  return box("who", "Who", t.who) + box("problem", "Problem", t.problem) + box("built", "What you built", t.built) + box("test", "The test", t.test) + box("limit", "What you will not claim", t.limit) + box("next", "Next step", t.next) + box("close", "Close", t.close) +
    '<button type="button" class="opt" id="copyPitch">Copy my pitch</button>';
}
function growthHtml(api) {
  const pre = api.S.pre && (api.S.pre.score || (api.S.pre.ans && R.score.scoreOf(api.S.pre.ans)));
  const post = api.S.post && api.S.post.done ? (api.S.post.score || (api.S.post.ans && R.score.scoreOf(api.S.post.ans))) : null;
  if (!pre) return "<p>No baseline score is saved on this device. This screen will not invent one.</p>";
  let lane = null, low = 99;
  const source = post || pre;
  A.LANES.forEach(function (pair) {
    const n = source.lanes && source.lanes[pair[0]] != null ? source.lanes[pair[0]] : 99;
    if (n < low) { low = n; lane = pair[1]; }
  });
  let body = "<p>Baseline: " + pre.total + " of 12 · " + api.esc(pre.band || "") + ".</p>";
  if (!post) body += "<p>The graduation 12 questions are still ahead. No final score is shown, because none is saved.</p>";
  else {
    const diff = post.total - pre.total;
    body += "<p>Graduation: " + post.total + " of 12 · " + api.esc(post.band || "") + ". Change: " + (diff > 0 ? "+" + diff : String(diff)) + ".</p>";
  }
  return body + "<p>One lane to keep practicing, from the saved scores: <b>" + api.esc(lane || "Not enough lane detail") + "</b>.</p><p class=\"note\">Individual question results stay off this screen.</p>";
}
function laneHtml(T) {
  return "<p>Pick one lane for the next 30 days.</p><div class=\"opts\">" + A.LANES.map(function (pair) {
    return '<button type="button" class="opt" data-lane="' + pair[0] + '" aria-pressed="' + (T.lane === pair[0]) + '">' + pair[1] + "</button>";
  }).join("") + "</div>";
}
function planHtml(api) {
  const t = api.T.days || (api.T.days = { d30: "One tested improvement to the paycheck tool.", d60: "Show it to one trusted person with pretend numbers.", d90: "Write what I will not claim, including income and tax advice." });
  const lane = (A.LANES.filter(function (p) { return p[0] === api.T.lane; })[0] || ["", "A lane"])[1];
  const note = lane + " | " + t.d30 + " | " + t.d60 + " | " + t.d90;
  if (api.S.notes["My 90-Day Action Plan"] !== note) { api.S.notes["My 90-Day Action Plan"] = note; api.save(); }
  api.addYb("w8");
  return "<p>30-day lane: " + api.esc(lane) + ".</p>" + box("d30", "30 days", t.d30) + box("d60", "60 days", t.d60) + box("d90", "90 days", t.d90) +
    '<button type="button" class="opt" id="copyPlan">Copy my 90-day plan</button>';
}
function badgesHtml(api) {
  const done = function (n) { return !!(api.S.weeks[n] && api.S.weeks[n].done); };
  const lights = [
    ["Money Ready", done(1) && done(2)],
    ["Tax Ready", done(7)],
    ["Systems Ready", done(3) && done(6)],
    ["Protection Ready", done(5)],
    ["Legacy Ready", done(4)],
    ["AI Ready", done(8)]
  ];
  return "<p>A badge lights only when the matching episodes are marked finished on this device.</p><div class=\"opts\">" + lights.map(function (row) {
    return '<p class="opt" aria-pressed="' + row[1] + '"><b>' + row[0] + "</b><br>" + (row[1] ? "Recorded" : "Not recorded yet") + "</p>";
  }).join("") + "</div>";
}
function certHtml() {
  const gaps = (R._certGaps ? R._certGaps() : [{ label: "Completion records could not be read" }]);
  if (gaps.length) return "<p><b>Certificate of Completion: not issued.</b></p><p>Demonstrated readiness is a separate idea. This screen does not award either one while records are open.</p><ul>" + gaps.slice(0, 6).map(function (g) { return "<li>" + g.label + "</li>"; }).join("") + "</ul>";
  return "<p><b>Certificate of Completion.</b> The records on this device show the episodes, the mastery checks, and the graduation questions are finished.</p><p>That certificate is not a claim that a business, a tax return, or a public launch is ready.</p>";
}
function labHtml() {
  const tools = [["e06", "Paycheck Translator v0.2"], ["e10", "First $1,000"], ["e11", "Break-even"], ["e12", "Sales funnel"], ["e13", "Pitch"], ["e16", "Growth report"], ["e17", "90-day plan"], ["e18", "Showcase"], ["mastery", "Final mastery"], ["mission", "Yearbook"]];
  return "<p><b>Grand River Legacy Builder Command Center.</b> One place for the working tool, the plan, and the records.</p><div class=\"opts\">" +
    tools.map(function (t) { return '<button type="button" class="opt" data-gochap="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>" +
    '<button type="button" class="opt" data-lib="1">Open the document library</button>';
}
function missionHtml(api) {
  return laneHtml(api.T) + planHtml(api) + "<p>Chapters 1 through 8 of the yearbook stay on this device with the six lanes.</p>";
}
function finaleHtml(api) { return missionHtml(api); }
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
  root.querySelectorAll("[data-try]").forEach(function (btn) { btn.onclick = function () { T.tried = 1; api.render(); }; });
  root.querySelectorAll("[data-fixed]").forEach(function (btn) { btn.onclick = function () { T.pay.hours = 10; T.pay.rate = 15.5; T.pay.ded = 0; T.fixed = 1; api.render(); }; });
  root.querySelectorAll("[data-box]").forEach(function (btn) { btn.onclick = function () { T.seen[btn.dataset.box] = 1; api.render(); }; });
  root.querySelectorAll("[data-lane]").forEach(function (btn) {
    btn.onclick = function () { T.lane = btn.dataset.lane; api.S.notes["30-day lane"] = btn.textContent; api.save(); api.render(); };
  });
  root.querySelectorAll("[data-gochap]").forEach(function (btn) { btn.onclick = function () { api.goChapter(btn.dataset.gochap, 8); }; });
  root.querySelectorAll("[data-lib]").forEach(function (btn) { btn.onclick = function () { api.go({ v: "docs" }); }; });
  const setDemo = function (id, key) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () { const n = R.score.toNum(el.value); T.demo[key] = n == null ? 0 : n; T.tried = 0; api.render(); };
  };
  if (b.k === "try") { setDemo("hours", "hours"); setDemo("rate", "rate"); }
  if (b.k === "pay") {
    [["ph", "hours"], ["pr", "rate"], ["pd", "ded"]].forEach(function (pair) {
      const el = root.querySelector("#" + pair[0]);
      if (!el) return;
      el.oninput = function () { const n = R.score.toNum(el.value); T.pay[pair[1]] = n == null ? 0 : n; api.render(); };
    });
  }
  if (b.k === "blue") {
    const map = { qa: "priceA", na: "qtyA", qb: "priceB", nb: "qtyB", qc: "priceC", nc: "qtyC" };
    Object.keys(map).forEach(function (id) {
      const el = root.querySelector("#" + id);
      if (!el) return;
      el.oninput = function () { const n = R.score.toNum(el.value); T.blue[map[id]] = n == null ? 0 : n; api.render(); };
    });
  }
  if (b.k === "even") {
    const map = { ep: "price", ev: "variable", ef: "fee", ex: "fixed", et: "target" };
    Object.keys(map).forEach(function (id) {
      const el = root.querySelector("#" + id);
      if (!el) return;
      el.oninput = function () { const n = R.score.toNum(el.value); T.even[map[id]] = n == null ? 0 : n; api.render(); };
    });
  }
  if (b.k === "funnel") {
    const map = { fp: "prospects", fi: "interest", ft: "trial", fc: "close", fo: "offer" };
    Object.keys(map).forEach(function (id) {
      const el = root.querySelector("#" + id);
      if (!el) return;
      el.oninput = function () { const n = R.score.toNum(el.value); T.fun[map[id]] = n == null ? 0 : n; api.render(); };
    });
  }
  if ((b.k === "pitch" || b.k === "plan" || b.k === "finale") && api.T.pitch) {
    ["who", "problem", "built", "test", "limit", "next", "close"].forEach(function (id) {
      const el = root.querySelector("#" + id);
      if (!el) return;
      el.oninput = function () { api.T.pitch[id] = el.value.slice(0, 240); };
    });
  }
  if ((b.k === "plan" || b.k === "finale") && api.T.days) {
    ["d30", "d60", "d90"].forEach(function (id) {
      const el = root.querySelector("#" + id);
      if (!el) return;
      el.oninput = function () { api.T.days[id] = el.value.slice(0, 240); };
    });
  }
  const reset = root.querySelector("[data-reset]");
  if (reset) reset.onclick = function () { T.blue = Object.assign({}, A.BLUE); api.render(); };
  const copyB = root.querySelector("#copyBlue");
  if (copyB) copyB.onclick = function () { const x = A.blueprint(T.blue); api.copyText("Gross " + x.gross + ", profit " + x.profit + ", remaining " + x.left); };
  const copyP = root.querySelector("#copyPitch");
  if (copyP && api.T.pitch) copyP.onclick = function () { api.copyText(Object.keys(api.T.pitch).map(function (k) { return api.T.pitch[k]; }).join(" ")); };
  const copyD = root.querySelector("#copyPlan");
  if (copyD) copyD.onclick = function () { api.copyText(api.S.notes["My 90-Day Action Plan"] || ""); };
}
function mastery(api) {
  const items = A.mastery, T = api.T, esc = api.esc;
  if (!T.qa) T.qa = {};
  if (!T.ord) T.ord = {};
  const k = T.k || 0;
  if (T.done) {
    const g = R.score.grade(items, T.qa), pass = g.pct >= 80;
    api.S.mast[api.key] = { score: g.c, total: g.total, pct: g.pct, pass: pass, date: api.today(), tries: ((api.S.mast[api.key] && api.S.mast[api.key].tries) || 0) + (T.wrote ? 0 : 1) };
    T.wrote = 1; api.save();
    return { kicker: "Final Mastery", html: "<h1>Your mastery result</h1><div class=\"res\"><b>" + g.c + " of 20</b> · " + g.pct + "%</div>" + (pass ? '<p class="fb-ok">80% or more. That is a pass.</p>' : '<p class="fb-no">Not yet 80%. Retake. Answers stay hidden.</p>') + "<table class=\"t\">" + items.map(function (it, j) { return "<tr><td>" + (j + 1) + ". " + esc(it.q) + "</td><td>" + (g.oks[j] ? "Shown" : "Not yet") + "</td></tr>"; }).join("") + "</table>",
      main: { label: pass ? "Next" : "Retake", fn: function () { if (!pass) { T.k = 0; T.qa = {}; T.done = 0; T.wrote = 0; T.ord = {}; api.render(); } else api.next(); } } };
  }
  const it = items[Math.min(k, items.length - 1)], a = T.qa[k];
  let input;
  if (it.type === "num") input = '<label class="f" for="gnum">Your answer</label><input class="txt" id="gnum" inputmode="decimal" value="' + esc(a == null ? "" : a) + '">';
  else {
    if (!T.ord[k]) {
      const arr = it.opts.map(function (_, i) { return i; });
      for (let n = arr.length - 1; n > 0; n--) { const j = (k * 3 + n) % (n + 1); const t = arr[n]; arr[n] = arr[j]; arr[j] = t; }
      T.ord[k] = arr;
    }
    input = '<div class="opts">' + T.ord[k].map(function (oi) { return '<button type="button" class="opt" data-opt="' + oi + '" aria-pressed="' + (a === oi) + '">' + esc(it.opts[oi]) + "</button>"; }).join("") + "</div>";
  }
  return { kicker: "Final mastery · " + (k + 1) + " of 20", html: '<article class="phone-doc"><header class="phone-doc-h"><b>Legacy becomes an entrepreneur</b><span>Unseen case · Fictional · Not a real launch</span></header><p class="phone-note">Gross weekly pay $400. Deductions $60. Card limit $3,000. Balance $900. Equipment cash $500, or 10 payments of $60.<br>Business revenue $1,200. Fixed costs $300. Variable costs $120. Hours 40. Reserve 25%.<br>Rent $850. Utilities and renters insurance $150. Reserves $4,500. Essentials $1,500.<br>Covered loss $2,500. Deductible $500. A $5,000 offer would take the rights and allow unlimited revisions.<br>Simplified federal tax $1,200. Payments $1,000.</p></article><h2>' + esc(it.q) + "</h2>" + input + '<p class="instr">Answer on your own. No hints on this test.</p>',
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
R.architectView = view;
})();
