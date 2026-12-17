/* Episode 004 screens. Fictional adult housing. Prices are teaching examples. */
(function () {
"use strict";
const R = window.RLRA, D = R.depth;
function money(n) { const v = Number(n); return (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function cards(opts, picked) {
  return '<div class="opts">' + opts.map(function (o, i) {
    return '<button type="button" class="opt" data-opt="' + i + '" aria-pressed="' + (picked === i) + '">' + o + "</button>";
  }).join("") + "</div>";
}
function load(api) {
  let o;
  try { o = JSON.parse(api.S.notes["GRM house"] || ""); } catch (e) { o = null; }
  if (!o || typeof o.price !== "number") o = Object.assign({}, D.DEFAULTS);
  return o;
}
function saveHouse(api, o) { api.S.notes["GRM house"] = JSON.stringify(o); api.save(); }
function box(id, label, val) {
  return '<label class="f" for="' + id + '">' + label + '</label><input class="txt" id="' + id + '" maxlength="240" value="' + String(val == null ? "" : val).replace(/"/g, "&quot;") + '">';
}
function num(id, label, val) {
  return '<label class="f" for="' + id + '">' + label + '</label><input class="txt" id="' + id + '" inputmode="decimal" value="' + val + '">';
}
function ready(b, T) {
  if (!b) return true;
  if (b.k === "pick") return T.pick === b.ans;
  if (b.k === "quiz") return !!T.qpass;
  if (b.k === "end") return T.pick != null;
  if (b.k === "lease") return T.seen && D.LEASE.every(function (row) { return T.seen[row[0]]; });
  if (b.k === "le") return T.seen && ["sale", "loan", "rate", "pi", "total", "cash"].every(function (id) { return T.seen[id]; });
  return true;
}
function view(id, api) {
  if (id === "mastery") return mastery(api);
  const ch = D.chapters[id];
  if (!ch) return { html: "<p>Missing.</p>", main: { label: "Next", fn: api.next } };
  const T = api.T;
  if (!T.seen) T.seen = {};
  const i = Math.min(T.step || 0, ch.beats.length - 1), b = ch.beats[i], last = i === ch.beats.length - 1, ok = ready(b, T);
  if (b.k === "kind" || b.k === "ready") return R.storyTeach(b, i, ch, api);
  return {
    kicker: ch.act + " · Chapter " + String(ch.no).padStart(2, "0"),
    html: api.pic("lexi", "sm") + "<h1>" + api.esc(ch.title) + "</h1>" + htmlBeat(b, api) + '<p class="instr">' + (ok ? "Tap Next." : "Answer, then the button turns on.") + "</p><p class=\"note\">Fictional educational example. Not a current Detroit listing. Not a loan offer.</p>",
    main: { label: label(b, T), disabled: disabled(b, T, ok), fn: function () { advance(b, T, last, api); } },
    bind: function (root) { bind(root, b, api); }
  };
}
function label(b, T) {
  if (b.k === "quiz" && T.qdone && !T.qpass) return "Retake";
  if (b.k === "quiz" && !T.qpass) {
    const i = T.qi || 0;
    return i >= b.items.length - 1 && (T.qa2 || {})[i] != null ? "Submit" : "Next";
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
  const T = api.T, m = D.model(load(api));
  if (b.k === "story") return b.html;
  if (b.k === "pick") return pickHtml(b, api);
  if (b.k === "quiz") return quizHtml(b, api);
  if (b.k === "worth") return worthHtml(m);
  if (b.k === "budget") return budgetHtml(m);
  if (b.k === "lease") return leaseHtml(T, api);
  if (b.k === "rentcost") return rentHtml(m);
  if (b.k === "mort") return mortHtml(m);
  if (b.k === "piti") return pitiHtml(m);
  if (b.k === "le") return leHtml(m, T, api);
  if (b.k === "cash") return cashHtml(m);
  if (b.k === "amort") return amortHtml(m);
  if (b.k === "tax") return taxHtml(m);
  if (b.k === "dti") return dtiHtml(m);
  if (b.k === "compare") return compareHtml(m);
  if (b.k === "car") return carHtml(m);
  if (b.k === "stress") return stressHtml(m);
  if (b.k === "wire") return wireHtml(T);
  if (b.k === "plan") return planHtml(api);
  if (b.k === "end") return endHtml(T);
  if (b.k === "lab") return labHtml(m);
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
function line(T, id, label, value) {
  return '<button type="button" class="phone-line' + (T.seen && T.seen[id] ? " seen" : "") + '" data-line="' + id + '"><span>' + label + "</span><b>" + value + "</b></button>";
}
function worthHtml(m) {
  const s = m.s;
  return "<p>Assets = Liabilities + Net worth. This snapshot is editable.</p>" +
    num("cash", "Cash", s.cash) + num("vehicle", "Vehicle", s.vehicle) + num("homeVal", "Home value", s.homeVal) +
    num("autoLoan", "Auto loan", s.autoLoan) + num("otherLiab", "Other debt", s.otherLiab) + num("mortgageBal", "Mortgage balance", s.mortgageBal) +
    '<div class="res">Assets ' + money(m.assets) + " · Liabilities " + money(m.liab) + " · Net worth " + money(m.worth) + "<br>Vehicle equity " + money(m.vehEq) + " · Home equity " + money(m.homeEq) + "</div>";
}
function budgetHtml(m) {
  return "<p>Adult Design, fictional baseline. Variable business income stays out of this housing test. Plan from take-home pay.</p>" +
    '<article class="phone-doc"><header class="phone-doc-h"><b>Monthly baseline</b><span>Gross ' + money(m.s.gross) + " · Take-home " + money(m.s.net) + "</span></header>" +
    '<p class="phone-note">Transportation $400, including $250 of auto debt. Food and household $400. Other $350, including $100 of debt. Savings and reserves $400. Nonhousing total ' + money(m.s.nonhouse) + ".<br>Left for housing and flexibility: " + money(m.room) + ".</p></article>";
}
function leaseHtml(T, api) {
  const rows = D.LEASE.map(function (row) { return line(T, row[0], row[1], row[2]); }).join("");
  const n = D.LEASE.filter(function (row) { return T.seen[row[0]]; }).length;
  return '<article class="phone-doc" aria-label="Residential lease"><header class="phone-doc-h"><b>Grand River Apartments</b><span>Residential lease · Adult-life simulation · Fictional</span></header>' + rows + "</article><p class=\"note\">Tap a section. " + n + " of 14 sections opened.</p>" +
    "<p><a href='https://www.michigan.gov/ag/consumer-protection'>Michigan Attorney General consumer protection</a></p>";
}
function rentHtml(m) {
  return '<div class="res"><b>True monthly rent</b><p>' + money(m.s.rent) + " rent + " + money(m.s.utilRent) + " utilities + " + money(m.s.rentIns) + " renters insurance = " + money(m.rentMo) + "</p><p>Up front: first month " + money(m.s.rent) + " + deposit " + money(m.s.deposit) + " + moving " + money(m.s.moving) + " = " + money(m.rentUp) + ". The first month is counted once.</p></div>";
}
function mortHtml(m) {
  return num("price", "Price", m.s.price) + num("down", "Down payment", m.s.down) + num("rate", "Rate, percent", m.s.rate) +
    '<div class="opts"><button type="button" class="opt" data-years="15">15 years</button><button type="button" class="opt" data-years="20">20 years</button><button type="button" class="opt" data-years="30">30 years</button></div>' +
    '<div class="res">Loan ' + money(m.loan) + " · " + m.s.years + " years · Principal and interest " + money(m.pi) + "<br>Total of those payments " + money(m.totalPi) + " · Interest " + money(m.totalInt) + "</div>" +
    '<button type="button" class="opt" data-reset="1">Reset</button>';
}
function pitiHtml(m) {
  return '<article class="phone-doc"><header class="phone-doc-h"><b>Watch the payment grow</b><span>Fictional 30-year example</span></header>' +
    '<p class="phone-note">Principal and interest ' + money(m.pi) + "<br>Property taxes " + money(m.taxMo) + "<br>Homeowners insurance " + money(m.s.hoi) + "<br>Mortgage insurance " + money(m.s.mi) + " (this protects the lender, not the owner)<br>Servicer payment " + money(m.servicer) + "<br>Utilities " + money(m.s.utilOwn) + " + maintenance reserve " + money(m.s.maint) + "<br><b>Total modeled housing " + money(m.ownMo) + "</b></p></article>";
}
function leHtml(m, T, api) {
  return tabs() + '<article class="phone-doc" aria-label="Loan Estimate page 1"><header class="phone-doc-h"><b>Loan Estimate · Page 1</b><span>Educational reconstruction · Not a lender form</span></header>' +
    line(T, "sale", "Sale price", money(m.s.price)) + line(T, "loan", "Loan amount", money(m.loan)) + line(T, "rate", "Interest rate", m.s.rate.toFixed(2) + "% fixed") +
    line(T, "pi", "Principal and interest", money(m.pi)) + line(T, "mi", "Mortgage insurance", money(m.s.mi)) + line(T, "escrow", "Estimated escrow", money(D.cents(m.taxMo + m.s.hoi))) +
    line(T, "total", "Estimated total monthly payment", money(m.servicer)) + line(T, "costs", "Closing costs", money(m.s.close)) + line(T, "cash", "Estimated cash to close", money(m.cashClose)) +
    "</article><p class=\"note\">Tap a line.</p>";
}
function cashHtml(m) {
  return tabs() + "<p><b>Why.</b> Cash to close is not the same as the down payment.</p><p><b>How.</b> Down payment + closing costs − deposit already paid − seller credit.</p><p><b>Try.</b></p>" +
    num("down", "Down payment", m.s.down) + num("close", "Closing costs", m.s.close) + num("earnest", "Deposit already paid", m.s.earnest) + num("seller", "Seller credit", m.s.seller) + num("moveBuy", "Moving", m.s.moveBuy) + num("savings", "Savings", m.s.savings) +
    '<div class="res">Cash due at closing ' + money(m.cashClose) + "<br>Total cash, including the deposit already paid and moving: " + money(m.buyUp) + "<br>Savings left " + money(m.leftBuy) + ". Emergency goal " + money(m.s.emergencyGoal) + ".</div>" +
    '<button type="button" class="opt" data-reset="1">Reset</button>';
}
function amortHtml(m) {
  return tabs() + "<p>Page 3 comparisons. Move the year. Year 5 of the fictional loan is the teaching row.</p>" +
    '<div class="stepper"><button type="button" data-step="-1" aria-label="Earlier year">−</button><b>Year ' + m.s.year + '</b><button type="button" data-step="1" aria-label="Later year">+</button></div>' +
    '<div class="res">Principal and interest paid ' + money(m.yPaid) + "<br>Principal repaid " + money(m.yPrin) + "<br>Interest paid " + money(m.yInt) + "<br>Balance left " + money(m.yBal) + "</div>";
}
function taxHtml(m) {
  return num("taxable", "Taxable value", m.s.taxable) + num("mills", "Millage rate", m.s.mills) + num("assessments", "Special assessments", m.s.assessments) +
    '<div class="res">' + m.s.mills + " mills × " + money(m.s.taxable) + " + assessments " + money(m.s.assessments) + " = " + money(m.taxYear) + " a year, or " + money(m.taxMo) + " a month.</div>";
}
function dtiHtml(m) {
  return '<div class="res">Housing payment ' + money(m.servicer) + " + auto debt " + money(m.s.autoDebt) + " + other debt " + money(m.s.otherDebt) + " = " + money(m.debts) + "<br>÷ gross " + money(m.s.gross) + " = " + m.dti + "% debt-to-income.</div>" +
    "<p>The lender's qualification is not the same as your personal affordability test against " + money(m.s.net) + " take-home pay.</p>";
}
function compareHtml(m) {
  return "<p>Connected to take-home " + money(m.s.net) + " and nonhousing " + money(m.s.nonhouse) + ".</p>" +
    '<div class="cmp"><p><b>Renting</b><br>' + money(m.rentMo) + " a month<br>Flexibility " + money(m.flexRent) + "<br>Up front " + money(m.rentUp) + "<br>Savings left " + money(m.leftRent) + "</p><p><b>Buying</b><br>" + money(m.ownMo) + " a month<br>Flexibility " + money(m.flexBuy) + "<br>Up front " + money(m.buyUp) + "<br>Savings left " + money(m.leftBuy) + "</p></div>" +
    '<div class="res">Buying uses ' + money(m.gap) + " more cash each month in this model.</div>" +
    '<button type="button" class="opt" data-reset="1">Reset</button>';
}
function carHtml(m) {
  return num("carPay", "Loan payment", m.s.carPay) + num("carIns", "Insurance", m.s.carIns) + num("miles", "Miles", m.s.miles) + num("mpg", "Miles per gallon", m.s.mpg) + num("gas", "Fuel price", m.s.gas) + num("carMaint", "Maintenance", m.s.carMaint) + num("carFees", "Registration and fees", m.s.carFees) +
    '<div class="res">Fuel ' + money(m.fuel) + " · Monthly total " + money(m.carMo) + " · Year " + money(m.carYear) + "<br>The payment is " + m.carShare + "% of the monthly cost.<br>Value " + money(m.s.carValue) + " and loan " + money(m.s.carLoan) + ". Negative equity " + money(m.negEq) + ".</div>";
}
function stressHtml(m) {
  return "<p>Drop income, add a monthly cost, and pay one repair from savings.</p>" +
    '<div class="stepper"><button type="button" data-sim="drop" data-step="-5" aria-label="Smaller income drop">−</button><b>' + m.s.drop + '% income drop</b><button type="button" data-sim="drop" data-step="5" aria-label="Larger income drop">+</button></div>' +
    '<div class="stepper"><button type="button" data-sim="extra" data-step="-25" aria-label="Smaller extra bill">−</button><b>' + money(m.s.extra) + " extra</b><button type=\"button\" data-sim=\"extra\" data-step=\"25\" aria-label=\"Larger extra bill\">+</button></div>" +
    '<div class="res">Take-home becomes ' + money(m.net2) + ".<br>Renting flexibility " + money(m.flexRent2) + " · reserves " + money(m.reserveRent) + "<br>Buying flexibility " + money(m.flexBuy2) + " · reserves after a " + money(m.s.repair) + " repair: " + money(m.reserveBuy) + ".</div>";
}
function wireHtml(T) {
  const tab = T.wire || "home";
  const body = tab === "calc" ? "<p>Hours × rate, then subtract each deduction. The Week 1 test is 20 × $15 = $300, minus $45 = $255.</p>" : tab === "results" ? "<p>Results show gross, deductions, and net. They do not give loan advice.</p>" : "<p>Home: a teen opens the translator and types pretend paycheck numbers. No real pay stub is uploaded.</p>";
  return '<div class="opts"><button type="button" class="opt" data-wire="home">Home</button><button type="button" class="opt" data-wire="calc">Calculate</button><button type="button" class="opt" data-wire="results">Results</button></div>' + '<div class="res">' + body + "</div>";
}
function planHtml(api) {
  const w1 = api.S.notes.journal, w3 = api.S.notes["Week 3 PRD"] || "";
  const t = api.T.plan || (api.T.plan = { tool: "A calculator", name: "Grand River Paycheck Translator", who: (api.S.notes["Week 2 audience"] || "A teen with a first paycheck"), problem: (w1 && w1.problem) || "Teens cannot tell gross pay from net pay.", carry: w3 ? "Week 3 PRD is saved on this device." : "Week 3 example: a $15 starter kit.", test: "20 × $15 with $45 of deductions shows $255.", safety: "Pretend numbers only. No real contract for a minor." });
  remember(api, "Week 4 Technology Design Plan", [t.tool, t.name, t.who, t.problem, t.carry, t.test, t.safety].join(" | "));
  return box("tool", "AI wingman", t.tool) + box("name", "Tool name", t.name) + box("who", "Who it helps", t.who) + box("problem", "Problem", t.problem) + box("carry", "Carried forward", t.carry) + box("test", "Test case", t.test) + box("safety", "Privacy and safety", t.safety);
}
function endHtml(T) {
  return "<p>You direct the ending. There is no single right door.</p>" + cards(["Keep renting and rebuild the reserve", "Buy only after the reserve and the monthly gap both fit", "Wait, save the gap, and look again"], T.pick);
}
function labHtml(m) {
  const tools = [["e03", "Net worth"], ["e05", "Lease"], ["e09", "Loan Estimate"], ["e07", "Mortgage"], ["e10", "Cash to close"], ["e12", "Property tax"], ["e13", "Debt-to-income"], ["e14", "Rent or buy"], ["e15", "Vehicle"], ["e16", "Stress test"], ["e17", "Design plan"], ["mission", "Yearbook plan"], ["mastery", "Mastery exam"]];
  return "<p>One housing ledger feeds every calculator on this page.</p><div class=\"res\">Rent " + money(m.rentMo) + " · Buy " + money(m.ownMo) + " · Payment " + money(m.pi) + " · Net worth " + money(m.worth) + "</div>" +
    '<div class="opts">' + tools.map(function (t) { return '<button type="button" class="opt" data-gochap="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>" +
    '<button type="button" class="opt" data-lib="1">Open the document library</button>';
}
function missionHtml(api) {
  const L = D.legacy();
  const t = api.T.miss || (api.T.miss = { rent: L.rentMo, buy: L.buyMo, more: L.more, rentUp: L.rentUp, buyUp: L.buyUp, left: L.left, flex: L.flexBuy, door: "Rent for now", why: "Buying leaves $75 of flexibility and $4,000 of savings.", storm: "A $400 pay drop would create a $325 shortfall.", acts: "Read the lease, compare the full monthly cost, and keep an emergency reserve." });
  const ok = numSame(t.rent, L.rentMo) && numSame(t.buy, L.buyMo) && numSame(t.more, L.more) && numSame(t.rentUp, L.rentUp) && numSame(t.buyUp, L.buyUp) && numSame(t.left, L.left) && numSame(t.flex, L.flexBuy);
  remember(api, "My True Cost of Living and Ownership Plan", [t.rent, t.buy, t.more, t.rentUp, t.buyUp, t.left, t.flex, t.door, t.why, t.storm, t.acts].join(" | "));
  api.addYb("w4");
  return "<p>Legacy's unseen case: gross $5,000, take-home $4,000, savings $25,000, nonhousing $2,000. Rent pieces $1,100 + $25 + $125. Buy pieces $1,050 + $300 + $125 + $75 + $175 + $200. Up front rent $1,100 + $1,100 + $800. Up front buy $15,000 + $5,000 + $1,000.</p>" +
    num("rent", "1. Monthly rent", t.rent) + num("buy", "2. Monthly ownership", t.buy) + num("more", "3. Extra per month to buy", t.more) + num("rentUp", "4. Cash to rent", t.rentUp) + num("buyUp", "5. Cash to buy", t.buyUp) + num("left", "6. Savings left after buying", t.left) + num("flex", "7. Monthly flexibility if buying", t.flex) +
    (ok ? '<p class="fb-ok">These seven figures match the practice case.</p>' : '<p class="fb-no">Check the math again. The right figures stay hidden.</p>') +
    cards(["Rent for now", "Buy only if the reserve survives", "Wait and save"], ["Rent for now", "Buy only if the reserve survives", "Wait and save"].indexOf(t.door)) +
    box("why", "Why this door", t.why) + box("storm", "Stress test", t.storm) + box("acts", "Three actions before signing", t.acts) +
    '<button type="button" class="opt" id="copyPlan">Copy my plan</button>';
}
function numSame(a, b) { return Number(a) === Number(b); }
function tabs() {
  return '<div class="opts"><button type="button" class="opt" data-gochap="e09">Page 1</button><button type="button" class="opt" data-gochap="e10">Page 2</button><button type="button" class="opt" data-gochap="e11">Page 3</button></div>';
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
      else if (b.k === "end") { T.pick = j; api.S.notes["Episode 004 choice"] = ["Keep renting and rebuild the reserve", "Buy only after the reserve and the monthly gap both fit", "Wait, save the gap, and look again"][j]; api.save(); }
      else if (b.k === "mission") { api.T.miss.door = btn.textContent; }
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
      const says = { parties: "Name who is promising.", property: "Name the exact place.", term: "How long the promise lasts.", rent: "The monthly rent, not the whole cost.", due: "When the rent is due.", deposit: "Cash paid up front, not extra rent.", utilities: "Who pays the lights and heat.", insurance: "Renters insurance is not the landlord's policy.", maint: "Who calls the repair.", late: "The cost of paying late.", renew: "How you stay or leave.", occupy: "Who is allowed to live there.", inspect: "Write the condition before you move in.", sign: "Unsigned paper is not a finished lease.", sale: "The fictional price.", loan: "Price minus the down payment.", rate: "The fictional fixed rate.", pi: "Principal and interest only.", mi: "Mortgage insurance protects the lender.", escrow: "Money set aside for taxes and insurance.", total: "The estimated payment to the servicer.", costs: "Closing costs are separate from the down payment.", cash: "Estimated cash due at closing." };
      T.mean = says[id] || "Read this line before you agree.";
      api.render();
      if (window.RLRA.openPart) window.RLRA.openPart(T.mean, id);
    };
  });
  root.querySelectorAll("[data-years]").forEach(function (btn) {
    btn.onclick = function () { const o = load(api); o.years = +btn.dataset.years; saveHouse(api, o); api.render(); };
  });
  root.querySelectorAll("[data-step]").forEach(function (btn) {
    btn.onclick = function () { const o = load(api); o.year = Math.max(1, Math.min(o.years, o.year + (+btn.dataset.step))); saveHouse(api, o); api.render(); };
  });
  root.querySelectorAll("[data-sim]").forEach(function (btn) {
    btn.onclick = function () {
      const o = load(api), k = btn.dataset.sim, d = +btn.dataset.step;
      if (k === "drop") o.drop = Math.max(0, Math.min(50, o.drop + d));
      if (k === "extra") o.extra = Math.max(0, o.extra + d);
      saveHouse(api, o); api.render();
    };
  });
  ["cash", "vehicle", "homeVal", "autoLoan", "otherLiab", "mortgageBal", "price", "down", "rate", "close", "earnest", "seller", "moveBuy", "savings", "taxable", "mills", "assessments", "carPay", "carIns", "miles", "mpg", "gas", "carMaint", "carFees"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el || b.k === "mission") return;
    el.oninput = function () {
      const o = load(api), n = R.score.toNum(el.value);
      o[id] = n == null ? 0 : n;
      saveHouse(api, o);
      api.render();
    };
  });
  if (b.k === "mission" && api.T.miss) {
    ["rent", "buy", "more", "rentUp", "buyUp", "left", "flex", "why", "storm", "acts"].forEach(function (id) {
      const el = root.querySelector("#" + id);
      if (!el) return;
      el.oninput = function () { api.T.miss[id] = el.value.slice(0, 240); api.render(); };
    });
  }
  const reset = root.querySelector("[data-reset]");
  if (reset) reset.onclick = function () { saveHouse(api, Object.assign({}, D.DEFAULTS)); api.render(); };
  root.querySelectorAll("[data-wire]").forEach(function (btn) { btn.onclick = function () { T.wire = btn.dataset.wire; api.render(); }; });
  root.querySelectorAll("[data-gochap]").forEach(function (btn) { btn.onclick = function () { api.goChapter(btn.dataset.gochap, 4); }; });
  root.querySelectorAll("[data-lib]").forEach(function (btn) { btn.onclick = function () { api.go({ v: "docs" }); }; });
  const copy = root.querySelector("#copyPlan");
  if (copy) copy.onclick = function () { api.copyText(api.S.notes["My True Cost of Living and Ownership Plan"] || ""); };
  if (b.k === "plan") ["tool", "name", "who", "problem", "carry", "test", "safety"].forEach(function (id) {
    const el = root.querySelector("#" + id);
    if (!el) return;
    el.oninput = function () { api.T.plan[id] = el.value.slice(0, 240); remember(api, "Week 4 Technology Design Plan", Object.keys(api.T.plan).map(function (k) { return api.T.plan[k]; }).join(" | ")); };
  });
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
    return { kicker: "Week 4 Mastery", html: api.pic("lexi", "sm") + "<h1>Your mastery result</h1><div class=\"res\"><b>" + g.c + " of 20</b> · " + g.pct + "%</div>" + (pass ? '<p class="fb-ok">80% or more. That is a pass.</p>' : '<p class="fb-no">Not yet 80%. Retake. Answers stay hidden.</p>') + "<table class=\"t\">" + items.map(function (it, j) { return "<tr><td>" + (j + 1) + ". " + esc(it.q) + "</td><td>" + (g.oks[j] ? "Shown" : "Not yet") + "</td></tr>"; }).join("") + "</table>",
      main: { label: pass ? "Next" : "Retake", fn: function () { if (!pass) { T.k = 0; T.qa = {}; T.done = 0; T.wrote = 0; T.ord = {}; api.render(); } else api.next(); } } };
  }
  const it = items[Math.min(k, items.length - 1)], a = T.qa[k];
  let input;
  if (it.type === "num") input = '<label class="f" for="gnum">Your answer</label><input class="txt" id="gnum" inputmode="decimal" value="' + esc(a == null ? "" : a) + '">';
  else {
    if (!T.ord[k]) {
      const arr = it.opts.map(function (_, i) { return i; });
      for (let n = arr.length - 1; n > 0; n--) { const j = (k * 7 + n * 3) % (n + 1); const t = arr[n]; arr[n] = arr[j]; arr[j] = t; }
      T.ord[k] = arr;
    }
    input = '<div class="opts">' + T.ord[k].map(function (oi) { return '<button type="button" class="opt" data-opt="' + oi + '" aria-pressed="' + (a === oi) + '">' + esc(it.opts[oi]) + "</button>"; }).join("") + "</div>";
  }
  return { kicker: "Mastery · " + (k + 1) + " of 20", html: '<article class="phone-doc"><header class="phone-doc-h"><b>Legacy\'s first apartment or home</b><span>Unseen practice case · Fictional · Not a listing</span></header><p class="phone-note">Gross $5,000 · Take-home $4,000 · Savings $25,000 · Nonhousing $2,000, including $350 of debt and $400 of savings.<br>Rent: $1,100 + $25 insurance + $125 utilities. Up front $1,100 + $1,100 + $800.<br>Buy: $1,050 principal and interest + $300 tax + $125 insurance + $75 mortgage insurance + $175 utilities + $200 maintenance. Up front $15,000 + $5,000 + $1,000.</p></article><h2>' + esc(it.q) + "</h2>" + input + '<p class="instr">Answer on your own. No hints on this test.</p>',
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
R.depthView = view;
})();
