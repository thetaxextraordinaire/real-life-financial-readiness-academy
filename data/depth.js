/* Episode 004 — What Lies Beneath the Surface. Fictional adult housing numbers only. */
(function () {
"use strict";
const R = window.RLRA;
function cents(n) { return Math.round(Number(n) * 100) / 100; }
function whole(n) { return Math.round(Number(n)); }
const DEFAULTS = {
  price: 160000, down: 10000, rate: 5.5, years: 30,
  taxMo: 250, hoi: 100, mi: 80, utilOwn: 150, maint: 150,
  rent: 900, utilRent: 120, rentIns: 20, deposit: 900, moving: 500,
  earnest: 1000, seller: 0, close: 5000, moveBuy: 1000,
  savings: 22000, emergencyGoal: 8000,
  gross: 4200, net: 3200, nonhouse: 1550, autoDebt: 250, otherDebt: 100,
  cash: 22000, vehicle: 12000, homeVal: 0, autoLoan: 7000, otherLiab: 2000, mortgageBal: 0,
  taxable: 80000, mills: 37.5, assessments: 0, year: 5,
  carPay: 299, carIns: 175, miles: 800, mpg: 25, gas: 3.5, carMaint: 75, carFees: 25, parking: 0, carValue: 8000, carLoan: 10000,
  drop: 10, extra: 100, repair: 2000
};
function payment(principal, aprPct, years) {
  const n = years * 12, r = (aprPct / 100) / 12;
  if (!(principal > 0) || !(n > 0)) return 0;
  if (r === 0) return principal / n;
  const pow = Math.pow(1 + r, n);
  return principal * (r * pow) / (pow - 1);
}
function amortAt(principal, aprPct, years, atYear) {
  const m = payment(principal, aprPct, years);
  const r = (aprPct / 100) / 12;
  const months = Math.max(0, Math.min(years * 12, Math.round(atYear) * 12));
  let bal = principal, prin = 0, interest = 0;
  for (let i = 0; i < months; i++) {
    const int = bal * r, p = m - int;
    interest += int; prin += p; bal -= p;
  }
  return { paid: m * months, principal: prin, interest: interest, balance: Math.max(0, bal), payment: m };
}
function model(raw) {
  const s = Object.assign({}, DEFAULTS, raw || {});
  const loan = Math.max(0, s.price - s.down);
  const piRaw = payment(loan, s.rate, s.years);
  const pi = cents(piRaw);
  const taxYear = cents(s.taxable / 1000 * s.mills + s.assessments);
  const taxMo = cents(taxYear / 12);
  const servicer = cents(pi + taxMo + s.hoi + s.mi);
  const ownMo = cents(servicer + s.utilOwn + s.maint);
  const rentMo = cents(s.rent + s.utilRent + s.rentIns);
  const rentUp = cents(s.rent + s.deposit + s.moving);
  const cashClose = cents(s.down + s.close - s.earnest - s.seller);
  const buyUp = cents(cashClose + s.earnest + s.moveBuy);
  const room = cents(s.net - s.nonhouse);
  const flexRent = cents(room - rentMo);
  const flexBuy = cents(room - ownMo);
  const debts = cents(servicer + s.autoDebt + s.otherDebt);
  const dti = s.gross ? Math.round(debts / s.gross * 1000) / 10 : 0;
  const assets = cents(s.cash + s.vehicle + s.homeVal);
  const liab = cents(s.autoLoan + s.otherLiab + s.mortgageBal);
  const fuel = s.mpg > 0 ? cents(s.miles / s.mpg * s.gas) : 0;
  const carMo = cents(s.carPay + s.carIns + fuel + s.carMaint + s.carFees + s.parking);
  const net2 = cents(s.net * (1 - s.drop / 100));
  const lost = cents(s.net - net2);
  const y = amortAt(loan, s.rate, s.years, s.year);
  const totalPi = piRaw * s.years * 12;
  return {
    s: s, loan: loan, pi: pi, piRaw: piRaw, taxYear: taxYear, taxMo: taxMo, servicer: servicer, ownMo: ownMo,
    rentMo: rentMo, rentUp: rentUp, cashClose: cashClose, buyUp: buyUp, room: room, flexRent: flexRent, flexBuy: flexBuy,
    debts: debts, dti: dti, assets: assets, liab: liab, worth: cents(assets - liab),
    vehEq: cents(s.vehicle - s.autoLoan), homeEq: cents(s.homeVal - s.mortgageBal),
    leftRent: cents(s.savings - rentUp), leftBuy: cents(s.savings - buyUp), gap: cents(ownMo - rentMo),
    fuel: fuel, carMo: carMo, carYear: cents(carMo * 12), carShare: carMo ? Math.round(s.carPay / carMo * 1000) / 10 : 0,
    negEq: cents(Math.max(0, s.carLoan - s.carValue)),
    net2: net2, flexRent2: cents(flexRent - lost - s.extra), flexBuy2: cents(flexBuy - lost - s.extra),
    reserveRent: cents(s.savings - rentUp), reserveBuy: cents(s.savings - buyUp - s.repair),
    yPaid: whole(y.paid), yPrin: whole(y.principal), yInt: whole(y.interest), yBal: whole(y.balance),
    totalPi: whole(totalPi), totalInt: whole(totalPi - loan)
  };
}
function legacy() {
  const rentMo = 1100 + 25 + 125, buyMo = 1050 + 300 + 125 + 75 + 175 + 200, servicer = 1050 + 300 + 125 + 75;
  const rentUp = 1100 + 1100 + 800, buyUp = 15000 + 5000 + 1000;
  const net = 4000, non = 2000, save = 25000, gross = 5000, debt = 350;
  const flexBuy = net - non - buyMo;
  return { rentMo: rentMo, buyMo: buyMo, more: buyMo - rentMo, rentUp: rentUp, buyUp: buyUp, left: save - buyUp, flexRent: net - non - rentMo, flexBuy: flexBuy, dti: (servicer + debt) / gross * 100, short: 400 - flexBuy, equity: 180000 - 140000, car: 300 + 150 + 100 + 50 };
}
const base = model({});
if (base.pi !== 851.68 || base.totalPi !== 306606 || base.totalInt !== 156606) throw new Error("EP4 mortgage");
if (base.servicer !== 1281.68 || base.ownMo !== 1581.68 || base.rentMo !== 1040 || base.rentUp !== 2300) throw new Error("EP4 housing");
if (base.cashClose !== 14000 || base.buyUp !== 16000 || base.leftBuy !== 6000 || base.leftRent !== 19700) throw new Error("EP4 cash");
if (base.room !== 1650 || base.flexRent !== 610 || base.flexBuy !== 68.32 || base.gap !== 541.68) throw new Error("EP4 flex");
if (base.dti !== 38.8 || base.worth !== 25000 || base.vehEq !== 5000 || base.taxYear !== 3000 || base.taxMo !== 250) throw new Error("EP4 dti");
if (base.yPaid !== 51101 || base.yPrin !== 11309 || base.yInt !== 39792 || base.yBal !== 138691) throw new Error("EP4 year5");
if (base.carMo !== 686 || base.carYear !== 8232 || base.carShare !== 43.6 || base.negEq !== 2000) throw new Error("EP4 car");
if (base.flexRent2 !== 190 || base.flexBuy2 !== -351.68 || base.reserveBuy !== 4000) throw new Error("EP4 stress");
const L = legacy();
if (L.rentMo !== 1250 || L.buyMo !== 1925 || L.more !== 675 || L.rentUp !== 3000 || L.buyUp !== 21000 || L.left !== 4000) throw new Error("EP4 legacy money");
if (L.flexRent !== 750 || L.flexBuy !== 75 || L.dti !== 38 || L.short !== 325 || L.equity !== 40000 || L.car !== 600) throw new Error("EP4 legacy check");

function pick(q, opts, ans, hint, ok) { return { k: "pick", q: q, opts: opts, ans: ans, hint: hint, ok: ok }; }
function story(html) { return { k: "story", html: html }; }
const NO = ["Yes", "No"];
const RECAP = [
  { q: "20 hours × $15. What is gross pay?", opts: ["$255", "$300", "$45"], ans: 1 },
  { q: "$300 minus $45 deductions. What is net pay?", opts: ["$255", "$300", "$345"], ans: 0 },
  { q: "A $600 item financed as 12 × $60. What is the extra cost?", opts: ["$60", "$120", "$720"], ans: 1 },
  { q: "A $2,000 limit and a $600 balance. What is the utilization?", opts: ["20%", "30%", "60%"], ans: 1 },
  { q: "An unfamiliar collection account shows up. What should you do?", opts: ["Ignore it", "Verify and investigate it", "Pay it before you read it"], ans: 1 },
  { q: "10 digital products at $15. What is the revenue?", opts: ["$15", "$150", "$1,500"], ans: 1 },
  { q: "$150 revenue minus $40 expenses. What is the pre-tax profit?", opts: ["$110", "$150", "$190"], ans: 0 },
  { q: "8 of 10 customers paid ($120) and $40 of expenses were paid. What is net operating cash flow?", opts: ["$40", "$80", "$120"], ans: 1 },
  { q: "Which document shows revenue, expenses, and profit?", opts: ["A pay stub only", "A profit and loss statement", "A library card"], ans: 1 },
  { q: "Does the lowest monthly payment automatically mean the lowest total cost?", opts: NO, ans: 1 }
];
const OWN5 = [
  { q: "The sign says $850 a month. Is that the full cost of the home?", opts: NO, ans: 1 },
  { q: "A lender approved the loan. Does that mean Design can afford the life?", opts: NO, ans: 1 },
  { q: "Is renting automatically a waste of money?", opts: NO, ans: 1 },
  { q: "After a qualifying sale, can a Michigan property-tax bill change?", opts: NO, ans: 0 },
  { q: "Is the car payment the full cost of the car?", opts: NO, ans: 1 }
];
const mastery = [
  { q: "What is the central skill of this episode?", type: "one", opts: ["Calculate the true cost of a major financial commitment", "Pick the lowest monthly ad", "Buy as soon as a lender says yes"], ans: 0 },
  { q: "What is Legacy's total monthly rental allocation?", type: "num", ans: 1250 },
  { q: "What is her total monthly homeownership allocation?", type: "num", ans: 1925 },
  { q: "How much more does buying require each month?", type: "num", ans: 675 },
  { q: "What cash does she need up front to rent?", type: "num", ans: 3000 },
  { q: "What cash does she need up front to buy?", type: "num", ans: 21000 },
  { q: "What savings remain after buying?", type: "num", ans: 4000 },
  { q: "What is her monthly flexibility if she rents?", type: "num", ans: 750 },
  { q: "What is her monthly flexibility if she buys?", type: "num", ans: 75 },
  { q: "What does PITI stand for?", type: "one", opts: ["Principal, interest, taxes, and insurance", "Price, income, tax, and interest", "Payment, invoice, title, and insurance"], ans: 0 },
  { q: "What is the principal portion of a mortgage payment?", type: "one", opts: ["Repayment of borrowed money", "The lender's fee for waiting", "The property tax"], ans: 0 },
  { q: "What is the purpose of escrow here?", type: "one", opts: ["Collect funds for certain future bills, such as property taxes and insurance", "Raise the sale price", "Replace homeowners insurance"], ans: 0 },
  { q: "A home is worth $180,000 and the loan is $140,000. What is the gross equity?", type: "num", ans: 40000 },
  { q: "What is the personal net-worth formula?", type: "one", opts: ["Assets minus liabilities", "Income minus rent", "Price minus the payment"], ans: 0 },
  { q: "Which income does a lender usually use for DTI?", type: "one", opts: ["Gross monthly qualifying income", "Only the cash in savings", "The monthly payment"], ans: 0 },
  { q: "Servicer housing debt is $1,550 and other debt is $350. Gross income is $5,000. What is the DTI percent?", type: "num", ans: 38 },
  { q: "Can Michigan property taxes change after a qualifying transfer?", type: "one", opts: ["Yes", "No"], ans: 0 },
  { q: "Which document shows the final mortgage and closing figures?", type: "one", opts: ["Closing Disclosure", "A rental ad", "A W-4"], ans: 0 },
  { q: "A car costs $300 + $150 + $100 + $50 a month. What is the total?", type: "num", ans: 600 },
  { q: "Buying flexibility is $75. Take-home pay then drops $400. What is the monthly shortfall?", type: "num", ans: 325 }
];
const LEASE = [
  ["parties", "Parties", "Grand River Apartments and adult Design River"],
  ["property", "Property", "A fictional Rosedale Park apartment"],
  ["term", "Term", "12 months"],
  ["rent", "Rent", "$900 a month"],
  ["due", "Due date", "The 1st of the month"],
  ["deposit", "Deposit", "$900"],
  ["utilities", "Utilities", "Tenant pays $120"],
  ["insurance", "Renters insurance", "Modeled at $20 a month"],
  ["maint", "Maintenance", "The lease says who fixes what"],
  ["late", "Late fees", "Read the fee before you agree"],
  ["renew", "Renewal and ending", "How the lease continues or ends"],
  ["occupy", "Occupancy", "Who may live there"],
  ["inspect", "Move-in inspection", "Write down the condition on day one"],
  ["sign", "Signatures", "Sign to finish"]
];
const chapters = {
  e01: { no: 1, act: "Compare", title: "Previously on Grand River", beats: [
    story("<p>Several years later. This is an adult-life simulation, in the same years as the 2032 credit file. Design is no longer 16 here.</p><p>Episode 001: $300 gross, $45 deductions, $255 net. Episode 002: $600 cash or $720 financed, $120 extra. Episode 003: $150 sales, $40 expenses, $110 profit, and $80 of operating cash.</p><p>He walks through Rosedale Park. A fictional apartment is $900 a month. A fictional home advertises about $850 a month. These prices are teaching examples, not current Detroit listings.</p>"),
    { k: "quiz", items: RECAP }
  ] },
  e02: { no: 2, act: "Compare", title: "The Price Is Not the Cost", beats: [
    story("<p>Three different numbers get mixed up: the purchase price, the monthly payment, and the total cost of keeping the place.</p><div class=\"cmp\"><p><b>Under the surface</b><br>Property taxes, homeowners insurance, maintenance, utilities, closing costs, transportation, and emergencies.</p></div><p>The advertised payment is the part you can see. The riverbed is the rest.</p>"),
    pick("Is the price on the sign the full cost of owning?", NO, 1, "The sign is one number. Taxes, insurance, upkeep, and surprises sit underneath.", "Yes. Price, payment, and total cost are three different ideas.")
  ] },
  e03: { no: 3, act: "Compare", title: "What Do You Actually Own?", beats: [
    story("<p>An asset is something you own. A liability is something you owe. Equity is the part you own after the debt. Net worth is assets minus liabilities. Liquidity is how fast it can become cash. A home may rise or fall in value. A car usually falls.</p>"),
    { k: "worth" }
  ] },
  e04: { no: 4, act: "Compare", title: "The Cost of Being Independent", beats: [
    { k: "budget" },
    pick("Should the housing plan start from gross pay or take-home pay?", ["Gross pay", "Take-home pay"], 1, "A lender may look at gross pay. The money you can spend is what arrives.", "Yes. Budget the housing from take-home pay.")
  ] },
  e05: { no: 5, act: "Compare", title: "Renting: Read Before You Sign", beats: [
    { k: "lease" },
    { k: "rentcost" },
    pick("Should the first month's rent be counted twice in the move-in total?", NO, 1, "Count the first month once, then the deposit and moving costs.", "Yes. Do not count the same rent dollar twice.")
  ] },
  e06: { no: 6, act: "Compare", title: "The Road to Homeownership", beats: [
    story("<p>Nine steps, in plain order: 1. Know your numbers. 2. Check your credit file. 3. Save the cash. 4. Get a preapproval. 5. Shop the home. 6. Make an offer. 7. Inspect it. 8. Read the Loan Estimate and Closing Disclosure. 9. Close, then keep the home.</p><div class=\"cmp\"><p><b>Not the same job</b><br>A lender lends. An agent helps the sale. An inspector looks for problems. An appraiser estimates value for the lender. Insurance covers certain losses. Title and settlement handle the ownership papers.</p></div><p>An inspector and an appraiser are not interchangeable.</p>"),
    pick("Can an appraiser replace a home inspector?", NO, 1, "An appraisal is a value estimate. An inspection looks for what is wrong.", "Yes. They do different jobs.")
  ] },
  e07: { no: 7, act: "Compare", title: "The Anatomy of a Mortgage", beats: [
    story("<p>A fixed rate stays the same. An adjustable rate can change. Amortization is the schedule of principal and interest. Foreclosure is the lender's right to take the home if the loan is not paid as agreed.</p><p><b>Why.</b> The payment depends on the loan, the rate, and the years.</p><p><b>How.</b> Monthly payment = loan × monthly rate × (1 + monthly rate)^months ÷ ((1 + monthly rate)^months − 1).</p><p><b>Try.</b> These rates and prices are fictional.</p>"),
    { k: "mort" }
  ] },
  e08: { no: 8, act: "Compare", title: "What Is in Your Mortgage Payment?", beats: [
    { k: "piti" },
    pick("If the rate is fixed, can the total housing cost still rise?", ["No. A fixed rate freezes every housing cost.", "Yes. Taxes, insurance, and upkeep can still change."], 1, "A fixed rate freezes the interest rate, not the tax bill or a repair.", "Yes. Principal and interest can stay fixed while other costs move.")
  ] },
  e09: { no: 9, act: "Compare", title: "Loan Estimate, Page 1", beats: [
    { k: "le", page: 1 },
    pick("Is the estimated payment on page 1 a promise that nothing else will be due?", NO, 1, "Page 1 is an estimate. The Closing Disclosure comes later with the final figures.", "Yes. Read it as an estimate, then compare the final papers.")
  ] },
  e10: { no: 10, act: "Compare", title: "Loan Estimate, Page 2", beats: [
    { k: "cash" },
    pick("After the modeled purchase, is Design still at his $8,000 emergency goal?", NO, 1, "The practice path leaves $6,000. That is under the $8,000 goal.", "Yes. $6,000 left is below the $8,000 reserve he wanted.")
  ] },
  e11: { no: 11, act: "Compare", title: "Loan Estimate, Page 3", beats: [
    { k: "amort" },
    story("<div class=\"cmp\"><p><b>Loan Estimate</b><br>An early estimate of the loan and the closing cash.</p><p><b>Closing Disclosure</b><br>The final figures before you sign.</p><p><b>Mortgage statement</b><br>The monthly record after you own the loan.</p></div><p>Official reading, not a filing desk: <a href='https://www.consumerfinance.gov/owning-a-home/loan-estimate/'>CFPB Loan Estimate</a> and <a href='https://www.consumerfinance.gov/owning-a-home/closing-disclosure/'>Closing Disclosure</a>.</p>")
  ] },
  e12: { no: 12, act: "Compare", title: "The Detroit Difference", beats: [
    story("<p>Michigan looks at market value, assessed value, state equalized value, and taxable value. A mill is $1 of tax per $1,000 of taxable value. A principal residence exemption, special assessments, and a taxable-value uncapping after some sales can change the bill.</p><p>The seller's tax bill is not automatically your future tax bill. Read more at the <a href='https://www.michigan.gov/taxes/property'>Michigan Treasury property-tax pages</a>.</p>"),
    { k: "tax" },
    pick("Does the seller's property-tax bill always stay the same for the next owner?", NO, 1, "A qualifying transfer can uncap taxable value. The next bill can be different.", "Yes. Do not assume the seller's tax is your tax.")
  ] },
  e13: { no: 13, act: "Compare", title: "Approved Does Not Mean Affordable", beats: [
    story("<p>Debt-to-income = monthly debt ÷ gross monthly income × 100. A lender uses this to qualify a loan. Your own plan still has to fit take-home pay, savings, and the life you want.</p>"),
    { k: "dti" },
    pick("If the lender says yes, have you finished the affordability question?", NO, 1, "Approval is the lender's rule. Affordability is your full monthly life.", "Yes. Qualified and comfortable are not the same word.")
  ] },
  e14: { no: 14, act: "Compare", title: "Rent or Buy?", beats: [
    { k: "compare" },
    pick("Is renting automatically a waste of money?", NO, 1, "Rent buys a place to live and can leave more cash and more flexibility.", "Yes. Renting can be the stronger plan.")
  ] },
  e15: { no: 15, act: "Compare", title: "The True Cost of Your First Car", beats: [
    { k: "car" },
    pick("Is the advertised car payment the full monthly cost?", NO, 1, "Insurance, fuel, upkeep, and fees sit beside the payment.", "Yes. The payment is one piece.")
  ] },
  e16: { no: 16, act: "Compare", title: "What Happens If Life Changes?", beats: [
    { k: "stress" }
  ] },
  e17: { no: 17, act: "Compare", title: "Design Before You Build", beats: [
    story("<p>Pick one helper for a first version: a checklist, a calculator, or a short guide. The practice build is the Grand River Paycheck Translator. It carries the Week 1 problem, the Week 2 audience, and the Week 3 offer.</p>"),
    { k: "wire" },
    { k: "plan" }
  ] },
  e18: { no: 18, act: "Compare", title: "Prove It and the Cliffhanger", beats: [
    { k: "quiz", items: OWN5 },
    { k: "end" },
    story("<p><b>When the Storm Comes.</b> The river rises. Thunder rolls. Three signs appear: Home repair. Vehicle damaged. Unable to work.</p><p>The next papers use these words: deductible, premium, coverage limit, exclusion, and beneficiary.</p><p>Next time: When the Storm Comes.</p>")
  ] },
  lab: { no: 12, act: "Tools", title: "Ownership and Affordability Lab", beats: [{ k: "lab" }] },
  mission: { no: 18, act: "Yearbook", title: "My True Cost of Living and Ownership Plan", beats: [{ k: "mission" }] }
};
const w4 = R.weeks[3];
Object.assign(w4, {
  ep: "Episode 004", title: "What Lies Beneath the Surface", so: "So You Calculate the True Cost Before You Commit",
  topic: "Housing, Assets, Liabilities and Ownership", env: "levee", deliverable: "My True Cost of Living and Ownership Plan",
  power: "Can I actually afford this?", belief: "Before I Own It, I Must Understand What It Truly Costs To Maintain It.",
  analogy: "Grand River and Avon, several years later. The payment you can see is not the cost under the surface.",
  problem: "People compare housing by the advertised monthly payment and treat a loan approval as a personal yes.",
  lanes: "Money · Systems · Protection", comps: "M04, M05, M07",
  before: [["The payment is the cost", "I can add the costs under the surface"], ["Approved means affordable", "I can test the plan against take-home pay"], ["Buying is always better", "I can compare renting and buying"]],
  opening: [["LEXI", "Several years later, adult Design walks through Rosedale Park."], ["LEXI", "One fictional sign says $900 rent. Another advertises about $850 a month. Neither sign is the whole cost."]],
  daily: ["Beneath the Surface", "Know What You Own", "Read Before You Sign", "Understand Your Mortgage", "Rent or Buy?", "Design Before You Build", "You vs You"],
  playbook: [["01", "Net Worth", [3]], ["02", "Lease", [5]], ["03", "Loan Estimate", [9, 10, 11]], ["04", "Rent or Buy", [14]], ["05", "True Cost Plan", [18]]],
  cliff: [["LEXI", "The river rises over Rosedale Park."], ["LEXI", "A home repair, a damaged vehicle, and a lost week of work all arrive in the same storm."], ["LEXI", "The next words are deductible, premium, coverage limit, exclusion, and beneficiary."]],
  trailer: ["Next time…", "When the Storm Comes.", "The river rises.", "Protection is built before the storm."]
});
w4.snips = [];
["e01", "e02", "e03", "e04", "e05", "e06", "e07", "e08", "e09", "e10", "e11", "e12", "e13", "e14", "e15", "e16", "e17", "e18"].forEach(function (id) {
  const c = chapters[id];
  w4.snips.push({ no: c.no, title: c.title, t: "dep", id: id });
});
w4.snips.push({ no: 12, title: "Ownership and Affordability Lab", t: "dep", id: "lab" });
w4.snips.push({ no: 17, title: "Week 4 Mastery", t: "mastery", id: "mastery" });
w4.snips.push({ no: 18, title: "My True Cost of Living and Ownership Plan", t: "dep", id: "mission" });

function walk(id, T) {
  T = T || {};
  if (id === "mastery") {
    if (T.done) return null;
    const k = T.k || 0, it = mastery[k];
    if (!it) return null;
    const a = (T.qa || {})[k];
    if (it.type === "num") { if (Number(a) === it.ans) return null; return { fill: "#gnum", value: String(it.ans) }; }
    if (a === it.ans) return null;
    return { sel: "[data-opt='" + it.ans + "']" };
  }
  const ch = chapters[id];
  if (!ch) return null;
  const b = ch.beats[Math.min(T.step || 0, ch.beats.length - 1)];
  if (!b) return null;
  if (b.k === "quiz") {
    if (T.qpass || (T.qdone && !T.qpass)) return null;
    const i = T.qi || 0, it = b.items[i], a = (T.qa2 || {})[i];
    if (!it) return null;
    if (a === it.ans) return null;
    return { sel: "[data-opt='" + it.ans + "']" };
  }
  if (b.k === "pick") { if (T.pick === b.ans) return null; return { sel: "[data-opt='" + b.ans + "']" }; }
  if (b.k === "end") { if (T.pick != null) return null; return { sel: "[data-opt='0']" }; }
  if (b.k === "lease") {
    const left = LEASE.map(function (row) { return row[0]; }).filter(function (x) { return !(T.seen && T.seen[x]); })[0];
    return left ? { sel: "[data-line='" + left + "']" } : null;
  }
  if (b.k === "le") {
    const need = ["sale", "loan", "rate", "pi", "total", "cash"];
    const left = need.filter(function (x) { return !(T.seen && T.seen[x]); })[0];
    return left ? { sel: "[data-line='" + left + "']" } : null;
  }
  return null;
}
R.depth = { chapters: chapters, mastery: mastery, LEASE: LEASE, model: model, legacy: legacy, cents: cents, whole: whole, DEFAULTS: DEFAULTS, walk: walk };
})();
