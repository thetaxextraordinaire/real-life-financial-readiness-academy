/* Episode 002 screens. Numbers come from data/current.js. */
(function () {
"use strict";
const R = window.RLRA, C = R.current;
function money(n) { return "$" + Number(n).toFixed(2); }
function cards(opts, picked) {
  return '<div class="opts">' + opts.map(function (o, i) {
    return '<button type="button" class="opt" data-opt="' + i + '" aria-pressed="' + (picked === i) + '">' + o + "</button>";
  }).join("") + "</div>";
}
function ready(b, T) {
  if (!b || b.k === "story" || b.k === "kind" || b.k === "ready" || b.k === "flash" || b.k === "cost" || b.k === "amort" || b.k === "save" || b.k === "util" || b.k === "trade" || b.k === "audience" || b.k === "lab" || b.k === "mission") return true;
  if (b.k === "pick") return T.pick === b.ans;
  if (b.k === "decide") return T.pick === 0 || T.pick === 1 || T.pick === 2 || T.pick === 3;
  if (b.k === "report") return C.REPORT.every(function (s) { return T.seen && T.seen[s[0]]; });
  if (b.k === "recap") return !!T.rpass;
  return true;
}
function choiceLine() {
  try {
    const S = R.grmChoice ? null : null;
  } catch (e) { /* ignore */ }
  return "";
}
function savedChoice(api) {
  const list = api.S.choices || [];
  const row = list.filter(function (c) { return c.id === "ep2-finance"; })[0];
  return row ? row.label : (api.S.notes["Episode 002 choice"] || "");
}
function view(id, api) {
  const T = api.T, esc = api.esc;
  if (id === "mastery") return mastery(api);
  const ch = C.chapters[id];
  if (!ch) return { html: "<p>This chapter is missing.</p>", main: { label: "Next", fn: api.next } };
  if (!T.seen) T.seen = {};
  const i = Math.min(T.step || 0, ch.beats.length - 1);
  const b = ch.beats[i];
  const last = i === ch.beats.length - 1;
  if (b.k === "kind" || b.k === "ready") return R.storyTeach(b, i, ch, api);
  if (b.k === "mission" && !T.mission) T.mission = { a: 1045, b: 1320, avail: 150, pick: 2, concern: "An unfamiliar address and an unknown collection.", how: "Verify them with the bureau and the company before paying.", why: "Saving first avoids the larger total cost. The emergency fund stays separate." };
  if (b.k === "mission") T.missionOk = Number(T.mission.a) === 1045 && Number(T.mission.b) === 1320 && Number(T.mission.avail) === 150 && T.mission.pick != null && String(T.mission.concern).trim() && String(T.mission.how).trim() && String(T.mission.why).trim();
  const ok = ready(b, T);
  let body = beatHtml(b, api);
  const instr = b.k === "recap" ? (T.rpass ? "Tap Next." : "Answer each one. The key stays hidden until you submit.") : (ok ? "Tap Next." : "Answer, then the button turns on.");
  return {
    kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0"),
    html: api.pic("lexi", "sm") + "<h1>" + esc(ch.title) + "</h1>" + body + '<p class="instr">' + instr + "</p>",
    main: { label: mainLabel(b, T, last), disabled: beatDisabled(b, T, ok), fn: function () { advance(b, T, last, api); } },
    bind: function (root) { bind(root, b, api); }
  };
}
function beatDisabled(b, T, ok) {
  if (b.k === "recap") {
    if (T.rpass || (T.rdone && !T.rpass)) return false;
    return (T.ra || {})[T.ri || 0] == null;
  }
  if (b.k === "mission") return !T.missionOk;
  return !ok;
}
function mainLabel(b, T, last) {
  if (b.k === "recap" && T.rdone && !T.rpass) return "Retake";
  if (b.k === "recap" && !T.rpass) return (T.ri || 0) >= C.RECAP.length - 1 && (T.ra || {})[T.ri || 0] != null ? "Submit" : "Next";
  return "Next";
}
function advance(b, T, last, api) {
  if (b.k === "recap" && !T.rpass) {
    if (T.rdone && !T.rpass) { T.ri = 0; T.ra = {}; T.rdone = 0; api.render(); return; }
    const i = T.ri || 0;
    if ((T.ra || {})[i] == null) return;
    if (i < C.RECAP.length - 1) { T.ri = i + 1; api.render(); return; }
    const oks = C.RECAP.filter(function (it, j) { return T.ra[j] === it.ans; }).length;
    T.rdone = 1;
    T.rpass = oks === C.RECAP.length;
    T.rscore = oks;
    api.render();
    return;
  }
  if (!ready(b, T)) return;
  T.pick = null; T.bad = "";
  if (!last) { T.step = (T.step || 0) + 1; api.render(); } else api.next();
}
function beatHtml(b, api) {
  const T = api.T, esc = api.esc;
  if (b.k === "story") return b.html;
  if (b.k === "flash") {
    const prior = savedChoice(api);
    return "<p>Previously: Design's practice paycheck was $300 gross, $45 deducted, and $255 net. He is 16 in that story. This week is practice. It is not an instruction for a minor to borrow.</p>" +
      "<p>On Grand River Avenue, a tech item costs $600. The seller says, \"You only need $60 a month.\"</p>" +
      api.say("LEXI", "\"" + esc(prior ? "Your Episode 001 choice was: " + prior + "." : "You can still choose during this episode if you have not saved one yet.") + "\"");
  }
  if (b.k === "pick") {
    let h = api.say("LEXI", "\"" + esc(b.q) + "\"") + cards(b.opts, T.pick);
    if (T.pick === b.ans) h += api.say("LEXI", "\"" + esc(b.ok) + "\"");
    else if (T.bad) h += api.say("LEXI", "\"" + esc(T.bad) + "\"");
    return h;
  }
  if (b.k === "recap") return recapHtml(api);
  if (b.k === "report") return reportHtml(api);
  if (b.k === "trade") return tradeHtml(api);
  if (b.k === "cost") return costHtml(api);
  if (b.k === "amort") return amortHtml(api);
  if (b.k === "save") return saveHtml(api);
  if (b.k === "util") return utilHtml(api);
  if (b.k === "decide") return decideHtml(api);
  if (b.k === "audience") return audienceHtml(api);
  if (b.k === "lab") return labHtml(api);
  if (b.k === "mission") return missionHtml(api);
  return "";
}
function recapHtml(api) {
  const T = api.T, esc = api.esc;
  if (T.rdone) {
    return '<div class="res"><b>' + T.rscore + " of 7</b></div>" + (T.rpass ? '<p class="fb-ok">You kept Week 1. The answers stay off this screen.</p>' : '<p class="fb-no">Not all 7 yet. Retake. The right answers stay hidden.</p>');
  }
  const i = Math.min(T.ri || 0, C.RECAP.length - 1), it = C.RECAP[i];
  return "<p>Week 1 recap. " + (i + 1) + " of 7. No hints.</p><h2>" + esc(it.q) + "</h2>" + cards(it.opts, (T.ra || {})[i]);
}
function reportHtml(api) {
  const T = api.T, n = C.REPORT.filter(function (s) { return T.seen[s[0]]; }).length;
  return '<article class="phone-doc" aria-label="Practice credit report for Design River"><header class="phone-doc-h"><b>Design River</b><span>Adult-life simulation · Report date Dec. 11, 2032 · Years after the January 2027 age-16 paycheck · Not a real credit file</span></header>' +
    '<p class="phone-note">Adult-life simulation, years after the January 2027 age-16 paycheck. Report date Dec. 11, 2032. Not that teen\'s credit file.</p>' +
    C.REPORT.map(function (s) {
      return '<button type="button" class="phone-line' + (T.seen[s[0]] ? " seen" : "") + '" data-line="' + s[0] + '"><span>' + s[1] + "</span><b>" + (T.seen[s[0]] ? "Open" : "Tap") + "</b></button>";
    }).join("") + '<p class="phone-note">Four groups: personal information, accounts, negative information, and inquiries. Practice file only.</p></article>' +
    '<p class="note">Tap a section. ' + n + " of 11 explored.</p>";
}
function tradeHtml(api) {
  return '<article class="phone-doc" aria-label="Tradeline XXXX-1001"><header class="phone-doc-h"><b>Grand River Credit Card XXXX-1001</b><span>Revolving · Individual · Opened June 2031</span></header>' +
    '<p class="phone-note">Limit $2,000 · Balance $600 · High balance $1,400 · Past due $0 · Status Current</p>' +
    '<p class="phone-note">Payment history, July to December: OK, OK, 30, OK, OK, OK. The September 30-day mark is disputed.</p></article>' +
    api.say("LEXI", "\"Individual means one person is responsible. Joint means more than one. An authorized user may use the card. A cosigner promises to pay if the borrower does not. A $0 balance does not erase the line.\"");
}
function costHtml(api) {
  const t = costState(api), tot = C.cents(t.down + t.fees + t.pay * t.months), extra = C.cents(tot - t.price);
  return '<p><b>True cost of the purchase</b></p>' +
    numField("price", "Cash price", t.price) + numField("pay", "Monthly payment", t.pay) + numField("months", "Number of months", t.months) + numField("down", "Down payment", t.down) + numField("fees", "Upfront fees", t.fees) +
    '<div class="res" id="costOut">Total paid ' + money(tot) + ' · Borrowing cost ' + money(extra) + '</div>' +
    '<button type="button" class="opt" data-reset="cost">Reset</button>' +
    api.say("LEXI", "\"The example is $60 × 12 = $720, which is $120 more than $600. That $120 is not an APR.\"");
}
function costState(api) {
  if (!api.T.cost) api.T.cost = { price: 600, pay: 60, months: 12, down: 0, fees: 0 };
  return api.T.cost;
}
function amortHtml(api) {
  const t = amortState(api), a = C.amortize(t.bal, t.apr, t.pay);
  const b = C.amortize(1000, 0.24, 80);
  const base = C.amortize(1000, 0.24, 40);
  return '<p><b>Credit card repayment</b> · monthly compounding, educational model</p>' +
    numField("bal", "Balance", t.bal) + numField("apr", "APR (example 0.24 means 24%)", t.apr) + numField("pay", "Monthly payment", t.pay) +
    '<div class="res" id="amortOut">' + (a.ok ? a.months + " months · interest " + money(a.interest) + " · total " + money(a.total) : "This payment does not cover the interest.") + "</div>" +
    '<p class="note">At $1,000 and 24%, $40 a month is ' + base.months + " months and " + money(base.interest) + " interest. $80 a month is " + b.months + " months and saves " + (base.months - b.months) + " months and " + money(C.cents(base.interest - b.interest)) + " of interest.</p>" +
    '<button type="button" class="opt" data-reset="amort">Reset</button>' +
    api.say("LEXI", "\"This is practice math. It is not a promise about a real card.\"");
}
function amortState(api) {
  if (!api.T.amort) api.T.amort = { bal: 1000, apr: 0.24, pay: 40 };
  return api.T.amort;
}
function saveHtml(api) {
  const weeks = Math.ceil(600 / 45);
  return '<div class="res"><b>$600 ÷ $45 a week</b><p>' + weeks + " weeks. Round up, because a partial week still has to be saved.</p><p>About $13.85 a week is the $60 monthly bill spread over a year. Do not stack that weekly figure against the $255 paycheck as if they were the same kind of bill.</p></div>" +
    api.say("LEXI", "\"This purchase fund is separate from an emergency fund.\"");
}
function utilHtml(api) {
  const u = utilState(api);
  const a = C.util(u.b1, u.l1), b = C.util(u.b2, u.l2), both = C.util(u.b1 + u.b2, u.l1 + u.l2);
  return '<p><b>Utilization</b> = balance ÷ limit. There is no universal 30% cutoff in this lesson.</p>' +
    numField("b1", "Grand River Card balance", u.b1) + numField("l1", "Grand River Card limit", u.l1) +
    numField("b2", "Metro Retail balance", u.b2) + numField("l2", "Metro Retail limit", u.l2) +
    '<div class="res" id="utilOut">Grand River ' + a.toFixed(1) + '% · Metro ' + b.toFixed(1) + '% · Combined ' + both.toFixed(1) + '%</div>' +
    '<button type="button" class="opt" data-reset="util">Reset</button>' +
    api.say("LEXI", "\"The sample starts at $600 of $2,000, $900 of $1,000, and $1,500 of $3,000.\"");
}
function utilState(api) {
  if (!api.T.util) api.T.util = { b1: 600, l1: 2000, b2: 900, l2: 1000 };
  return api.T.util;
}
function decideHtml(api) {
  const prior = savedChoice(api);
  const opts = ["Delay and save", "Consider financing after verifying the total cost", "Choose a less expensive alternative", "Decide it is not necessary"];
  return "<p>The $600 item is still on Grand River Avenue." + (prior ? " Last time you chose: " + api.esc(prior) + "." : "") + "</p>" +
    api.say("LEXI", "\"Pick again with what you know now. This choice is saved.\"") + cards(opts, api.T.pick) +
    '<label class="f" for="why2">Why?</label><input class="txt" id="why2" maxlength="240" value="' + api.esc(api.T.why2 || "I want to know the total cost before I agree.") + '">';
}
function audienceHtml(api) {
  const j = api.T.aud || (api.T.aud = { who: "A teen seeing a $60 monthly offer.", need: "They need the total cost, not just the monthly bill." });
  return "<p><b>Week 2 AI Builder Journal · Know Your Audience</b></p>" +
    '<label class="f" for="who">Who is this for?</label><input class="txt" id="who" maxlength="240" value="' + api.esc(j.who) + '">' +
    '<label class="f" for="need">What do they need to understand?</label><input class="txt" id="need" maxlength="240" value="' + api.esc(j.need) + '">' +
    api.say("LEXI", "\"This example is editable. I will save it with your yearbook notes.\"");
}
function labHtml(api) {
  const tools = [["d01", "Week 1 Recap"], ["d10", "11-Section Credit Report"], ["d06", "Credit Card Statement"], ["d05", "Loan Comparison"], ["d06", "Minimum Payment Simulator"], ["d07", "Save Before Borrowing"], ["d15", "Utilization Calculator"], ["d16", "Credit Detective"], ["d17", "Credit Protection Center"], ["d18", "Week 2 Builder Journal"], ["mastery", "Mastery Exam"]];
  return '<div class="opts">' + tools.map(function (t) {
    return '<button type="button" class="opt" data-gochap="' + t[0] + '">' + t[1] + "</button>";
  }).join("") + "</div>" + api.say("LEXI", "\"Tap a tool. The math is a fixed formula. I do not guess a score or a cutoff.\"");
}
function missionHtml(api) {
  const m = api.T.mission || (api.T.mission = { a: 1045, b: 1320, avail: 150, pick: 2, concern: "An unfamiliar address and an unknown collection.", how: "Verify them with the bureau and the company before paying.", why: "Offer B costs more in total. Saving first keeps the emergency fund separate." });
  const ok = Number(m.a) === 1045 && Number(m.b) === 1320 && Number(m.avail) === 150 && m.pick != null && String(m.concern).trim() && String(m.how).trim() && String(m.why).trim();
  api.T.missionOk = !!ok;
  return '<article class="phone-doc" aria-label="Legacy River credit file"><header class="phone-doc-h"><b>DETROIT CREDIT FILE · Legacy River</b><span>Educational simulation · Not a real credit file</span></header><p class="phone-note">Detroit, MI, plus an unrecognized out-of-state address. Card A $750 / $3,000. Card B $1,000 / $2,000. Together $1,750 / $5,000. Closed 2024 auto loan $0, paid as agreed. Card B has one disputed 30-day late payment and she has proof. Unknown utility collection $425. No bankruptcy. Inquiries: a recognized auto-loan hard inquiry, an unfamiliar retail hard inquiry, and her own soft check.</p></article>' +
    "<p>Legacy is considering $900 of business equipment. Offer A: $85 a month × 12, plus a $25 fee. Offer B: $55 a month × 24, no fee.</p>" +
    "<p>Her month: $2,000 take-home − $1,600 essential − $150 existing debt − $100 planned savings.</p>" +
    numField("a", "Offer A total dollars", m.a) + numField("b", "Offer B total dollars", m.b) + numField("avail", "Money left for a new payment", m.avail) +
    cards(["Offer A", "Offer B", "Save before buying", "Find another option"], m.pick) +
    '<label class="f" for="concern">One credit-report concern</label><input class="txt" id="concern" maxlength="240" value="' + api.esc(m.concern) + '">' +
    '<label class="f" for="how">How she should investigate it</label><input class="txt" id="how" maxlength="240" value="' + api.esc(m.how) + '">' +
    '<label class="f" for="why">Why this decision</label><input class="txt" id="why" maxlength="240" value="' + api.esc(m.why) + '">' +
    '<div class="res" id="missionFlag">' + (ok ? "The totals match the formulas." : "Check the three dollar totals.") + "</div>";
}
function numField(id, label, val) {
  return '<label class="f" for="' + id + '">' + label + '</label><input class="txt" id="' + id + '" inputmode="decimal" value="' + String(val).replace(/"/g, "") + '">';
}
function bind(root, b, api) {
  const T = api.T;
  root.querySelectorAll("[data-opt]").forEach(function (btn) {
    btn.onclick = function () {
      const j = +btn.dataset.opt;
      if (b.k === "recap") {
        if (!T.ra) T.ra = {};
        T.ra[T.ri || 0] = j;
      } else if (b.k === "mission") {
        T.mission.pick = j;
        saveMission(api);
      } else if (b.k === "decide") {
        T.pick = j;
        const labels = ["Delay and save", "Consider financing after verifying the total cost", "Choose a less expensive alternative", "Decide it is not necessary"];
        api.S.notes["Episode 002 decision"] = labels[j];
        api.S.choices = (api.S.choices || []).filter(function (c) { return c.id !== "ep2-decision"; });
        api.S.choices.push({ key: "ep2-decision", id: "ep2-decision", week: 2, pick: j, label: labels[j], tag: "strong" });
        api.save();
      } else {
        T.pick = j;
        T.bad = j === b.ans ? "" : b.hint;
      }
      api.render();
    };
  });
  root.querySelectorAll("[data-line]").forEach(function (btn) {
    btn.onclick = function (e) {
      e.stopPropagation();
      const id = btn.getAttribute("data-line");
      T.seen[id] = 1;
      T.hot = id;
      T.meanId = id;
      const sec = C.REPORT.filter(function (s) { return s[0] === id; })[0];
      api.render();
      if (sec && window.RLRA.openPart) window.RLRA.openPart(sec[2], id);
    };
  });
  root.querySelectorAll("[data-reset]").forEach(function (btn) {
    btn.onclick = function () {
      if (btn.dataset.reset === "cost") T.cost = { price: 600, pay: 60, months: 12, down: 0, fees: 0 };
      if (btn.dataset.reset === "amort") T.amort = { bal: 1000, apr: 0.24, pay: 40 };
      if (btn.dataset.reset === "util") T.util = { b1: 600, l1: 2000, b2: 900, l2: 1000 };
      api.render();
    };
  });
  ["price", "pay", "months", "down", "fees"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el || b.k !== "cost") return;
    el.oninput = function () { const n = R.score.toNum(el.value); T.cost[id] = n == null || n < 0 ? 0 : n; paintCost(root, api); };
  });
  ["bal", "apr", "pay"].forEach(function (id) {
    const el = root.querySelector("#amort-" + id) || (b.k === "amort" ? root.querySelector("#" + id) : null);
    if (!el || b.k !== "amort") return;
    el.oninput = function () { const n = R.score.toNum(el.value); T.amort[id] = n == null || n < 0 ? 0 : n; paintAmort(root, api); };
  });
  if (b.k === "util") ["b1", "l1", "b2", "l2"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () { const n = R.score.toNum(el.value); T.util[id] = n == null || n < 0 ? 0 : n; paintUtilFrom(root, T.util); };
  });
  if (b.k === "audience") ["who", "need"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () { T.aud[id] = el.value.slice(0, 240); api.S.notes["Week 2 audience"] = T.aud.who + " · " + T.aud.need; api.save(); };
  });
  if (b.k === "decide") {
    const el = root.querySelector("#why2");
    if (el) el.oninput = function () { T.why2 = el.value.slice(0, 240); api.S.notes["Episode 002 why"] = T.why2; api.save(); };
  }
  if (b.k === "mission") bindMission(root, api);
  root.querySelectorAll("[data-gochap]").forEach(function (btn) {
    btn.onclick = function () { api.goChapter(btn.dataset.gochap, 2); };
  });
}
function paintCost(root, api) {
  const t = api.T.cost, tot = C.cents(t.down + t.fees + t.pay * t.months), extra = C.cents(tot - t.price);
  const box = root.querySelector("#costOut");
  if (box) box.textContent = "Total paid $" + tot.toFixed(2) + ". Borrowing cost $" + extra.toFixed(2) + ".";
}
function paintAmort(root, api) {
  const t = api.T.amort, a = C.amortize(t.bal, t.apr, t.pay);
  const box = root.querySelector("#amortOut");
  if (box) box.textContent = a.ok ? a.months + " months. Interest $" + a.interest.toFixed(2) + ". Total $" + a.total.toFixed(2) + "." : "This payment does not cover the interest.";
}
function paintUtilFrom(root, u) {
  const a = C.util(u.b1, u.l1), b = C.util(u.b2, u.l2), both = C.util(u.b1 + u.b2, u.l1 + u.l2);
  const box = root.querySelector("#utilOut");
  if (box) box.textContent = "Grand River " + a.toFixed(1) + "%. Metro " + b.toFixed(1) + "%. Combined " + both.toFixed(1) + "%.";
}
function bindMission(root, api) {
  ["a", "b", "avail", "concern", "how", "why"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () {
      const m = api.T.mission;
      if (id === "concern" || id === "how" || id === "why") m[id] = el.value.slice(0, 240);
      else { const n = R.score.toNum(el.value); m[id] = n == null || n < 0 ? 0 : n; }
      saveMission(api);
      const ok = Number(m.a) === 1045 && Number(m.b) === 1320 && Number(m.avail) === 150 && m.pick != null && String(m.concern).trim() && String(m.how).trim() && String(m.why).trim();
      api.T.missionOk = ok;
      const box = root.querySelector("#missionFlag");
      if (box) box.textContent = ok ? "The totals match the formulas." : "Check the three dollar totals.";
      api.enableMain(ok);
    };
  });
}
function saveMission(api) {
  const m = api.T.mission;
  const names = ["Offer A", "Offer B", "Save before buying", "Find another option"];
  api.S.notes["My Credit and Debt Decision Plan"] = "Offer A $" + Number(m.a).toFixed(2) + " · Offer B $" + Number(m.b).toFixed(2) + " · Available $" + Number(m.avail).toFixed(2) + " · " + (names[m.pick] || "") + " · " + m.concern + " · " + m.how + " · " + m.why;
  api.save();
  if (api.T.missionOk) api.addYb("w2");
}
function mastery(api) {
  const items = C.mastery, T = api.T, esc = api.esc;
  if (!T.qa) T.qa = {};
  const k = T.k || 0;
  if (T.done) {
    const g = R.score.grade(items, T.qa);
    const pass = g.pct >= 80;
    api.S.mast[api.key] = { score: g.c, total: g.total, pct: g.pct, pass: pass, date: api.today(), tries: ((api.S.mast[api.key] && api.S.mast[api.key].tries) || 0) + (T.wrote ? 0 : 1) };
    T.wrote = 1;
    api.save();
    const rows = items.map(function (it, j) { return "<tr><td>" + (j + 1) + ". " + esc(it.q) + "</td><td>" + (g.oks[j] ? "Shown" : "Not yet") + "</td></tr>"; }).join("");
    return { kicker: "Week 2 Mastery", html: api.pic("lexi", "sm") + "<h1>Your mastery result</h1><div class=\"res\"><b>" + g.c + " of 20</b> · " + g.pct + "%</div>" + (pass ? '<p class="fb-ok">80% or more. That is a pass.</p>' : '<p class="fb-no">Not yet 80%. You can retake. The answers stay hidden.</p>') + '<table class="t">' + rows + "</table>",
      main: { label: pass ? "Next" : "Retake", fn: function () { if (!pass) { T.k = 0; T.qa = {}; T.done = 0; T.wrote = 0; api.render(); } else api.next(); } } };
  }
  const it = items[Math.min(k, items.length - 1)], a = T.qa[k];
  const input = it.type === "num" ? '<label class="f" for="gnum">Your answer</label><input class="txt" id="gnum" inputmode="decimal" value="' + esc(a == null ? "" : a) + '">' : cards(it.opts, a);
  return { kicker: "Mastery · " + (k + 1) + " of 20", html: caseFile() + "<h2>" + esc(it.q) + "</h2>" + input + '<p class="instr">Answer on your own. No hints on this test.</p>',
    main: { label: k === 19 ? "Submit" : "Next", disabled: a == null || a === "", fn: function () {
      if (T.qa[k] == null || T.qa[k] === "") return;
      if (k < 19) { T.k = k + 1; api.render(); } else { T.done = 1; api.render(); }
    } },
    bind: function (root) {
      if (it.type === "num") { const el = root.querySelector("#gnum"); el.oninput = function () { T.qa[k] = el.value; api.enableMain(!!String(el.value).trim()); }; }
      else root.querySelectorAll("[data-opt]").forEach(function (btn) { btn.onclick = function () { T.qa[k] = +btn.dataset.opt; api.render(); }; });
    } };
}
function caseFile() {
  return '<article class="phone-doc" aria-label="Legacy River credit file"><header class="phone-doc-h"><b>DETROIT CREDIT FILE · Legacy River</b><span>Educational simulation · Not a real credit file</span></header><p class="phone-note">Detroit, MI, and an unrecognized out-of-state address. Card A $750 of $3,000. Card B $1,000 of $2,000. Together $1,750 of $5,000. Closed 2024 auto loan $0, paid as agreed. Card B: one disputed 30-day late mark, and she has proof. Unknown utility collection $425. No bankruptcy. Inquiries: recognized auto-loan hard inquiry, unfamiliar retail hard inquiry, her own soft check.</p></article>';
}
R.currentView = view;
})();
