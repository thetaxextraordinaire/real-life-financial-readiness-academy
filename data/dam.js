/* Episode 007 — What Happens at the Dam? Tax year 2025 teaching figures only. */
(function () {
"use strict";
const R = window.RLRA;
function cents(n) { return Math.round(Number(n) * 100) / 100; }
const BANDS = [[11925, 0.10], [48475, 0.12], [103350, 0.22], [197300, 0.24], [250525, 0.32], [626350, 0.35], [1e15, 0.37]];
function bracketTax(income) {
  let tax = 0, prev = 0, marginal = 0.10;
  for (let i = 0; i < BANDS.length; i++) {
    const cap = BANDS[i][0], rate = BANDS[i][1];
    if (income > prev) marginal = rate;
    const top = Math.min(income, cap);
    if (top > prev) tax += (top - prev) * rate;
    if (income <= cap) break;
    prev = cap;
  }
  return { tax: cents(tax), marginal: Math.round(marginal * 100) };
}
function tableTax(taxable) {
  const mid = Math.floor(Math.max(0, taxable) / 50) * 50 + 25;
  return Math.round(bracketTax(mid).tax);
}
function se(profit, wages) {
  const net = cents(profit * 0.9235);
  const room = Math.max(0, 176100 - (wages || 0));
  const ssBase = Math.min(net, room);
  const ss = cents(ssBase * 0.124);
  const med = cents(net * 0.029);
  const tax = cents(net * 0.153);
  return { net: net, ss: ss, med: med, tax: tax, half: cents(tax / 2) };
}
const DESIGN = { wages: 48000, wh: 3500, ss: 2976, med: 696, miWh: 1900, detWh: 1100, rev: 10000, exp: 3800, profit: 6200, income: 54200, half: 438, agi: 53762, std: 15750, qbi: 1152, taxable: 36860, tax: 4187, seTax: 876, total: 5063, est: 1000, paid: 4500, due: 563 };
const SEd = se(6200, 48000);
if (SEd.net !== 5725.7 || SEd.ss !== 709.99 || SEd.med !== 166.05 || SEd.tax !== 876.03 || SEd.half !== 438.02) throw new Error("EP7 se");
if (tableTax(36860) !== 4187 || DESIGN.income - DESIGN.half !== DESIGN.agi) throw new Error("EP7 design");
if (DESIGN.agi - DESIGN.std - DESIGN.qbi !== DESIGN.taxable || DESIGN.tax + DESIGN.seTax !== DESIGN.total || DESIGN.total - DESIGN.paid !== DESIGN.due) throw new Error("EP7 return");
const stair = bracketTax(60000);
if (stair.tax !== 8114 || stair.marginal !== 22 || Math.round(stair.tax / 60000 * 10000) / 100 !== 13.52) throw new Error("EP7 stair");
if (cents(40000 * 0.0425) !== 1700 || cents(40000 * 0.024) !== 960 || cents(40000 * 0.012) !== 480) throw new Error("EP7 detroit");
if (cents(20 * 19 + 8 * 49 + 249) !== 1021) throw new Error("EP7 gross");
const g1021 = 1021, costs = cents(100 + 29 * 5 + g1021 * 0.03), profit = cents(g1021 - costs), reserve = cents(profit * 0.25);
if (costs !== 275.63 || profit !== 745.37 || reserve !== 186.34 || cents(profit - reserve) !== 559.03) throw new Error("EP7 model");
function legacy() {
  const profit = 6000, half = 424, income = 42000, agi = income - half, std = 15750, qbi = 1115;
  const deductions = std + qbi, taxable = agi - deductions, tax = tableTax(taxable), seTax = 848, total = tax + seTax, paid = 3200;
  return { profit: profit, income: income, agi: agi, deductions: deductions, taxable: taxable, tax: tax, seTax: seTax, total: total, paid: paid, due: total - paid };
}
const L = legacy();
if (L.profit !== 6000 || L.income !== 42000 || L.agi !== 41576 || L.deductions !== 16865 || L.taxable !== 24711 || L.tax !== 2729 || L.total !== 3577 || L.paid !== 3200 || L.due !== 377) throw new Error("EP7 legacy");

function pick(q, opts, ans, hint, ok) { return { k: "pick", q: q, opts: opts, ans: ans, hint: hint, ok: ok }; }
function story(html) { return { k: "story", html: html }; }
const NO = ["Yes", "No"];
const RECAP = [
  { q: "You earn $300 and $45 is deducted. What remains?", opts: ["$255", "$300", "$45"], ans: 0 },
  { q: "A $600 purchase is financed as 12 × $60. What is the extra borrowing cost?", opts: ["$120", "$720", "$60"], ans: 0 },
  { q: "Which paper summarizes revenue, expenses, and business profit?", opts: ["Profit and loss statement", "A W-4 only", "A lease"], ans: 0 },
  { q: "Does the advertised mortgage payment include every ownership cost?", opts: NO, ans: 1 },
  { q: "A covered $6,000 loss has a $1,000 deductible. What does the insurer pay?", opts: ["$5,000", "$6,000", "$1,000"], ans: 0 },
  { q: "A $10,000 business payment has $3,800 of eligible expenses. What is the pre-tax profit?", opts: ["$6,200", "$10,000", "$3,800"], ans: 0 },
  { q: "200 hours produce $6,200 of profit. What is the effective hourly return?", opts: ["$31", "$10,000", "$200"], ans: 0 },
  { q: "Which permission lets someone use the tool without taking ownership?", opts: ["Nonexclusive license", "A full assignment", "A W-2"], ans: 0 },
  { q: "The app's math is wrong. What should you do?", opts: ["Record the defect, correct it, and retest", "Mark it passed", "Hide the screen"], ans: 0 },
  { q: "A business payment had no tax withheld. Does that mean no tax can be due?", opts: NO, ans: 1 }
];
const CLASSIFY = [
  { t: "W-2 wages from a job", mark: 0 },
  { t: "A cash birthday gift", mark: 1 },
  { t: "A $10,000 payment for the tool", mark: 0 },
  { t: "Money borrowed that you must repay", mark: 1 },
  { t: "Bank interest", mark: 0 },
  { t: "A scholarship. The facts are incomplete.", mark: 2 },
  { t: "Cash from a side job with no form", mark: 0 }
];
const EXPENSES = [
  { t: "Hosting used only for the product", mark: 0 },
  { t: "A family dinner", mark: 1 },
  { t: "Software used only for the business", mark: 0 },
  { t: "Personal apartment rent", mark: 1 },
  { t: "A phone used for clients and for home", mark: 2 },
  { t: "Printing for a customer", mark: 0 },
  { t: "A television for the living room", mark: 1 },
  { t: "A room used both as a home and an office", mark: 2 }
];
const W2 = [
  ["yr", "Tax year", "2025 teaching copy"],
  ["emp", "Employer", "Grand River Engineering"],
  ["you", "Employee", "Design River"],
  ["b1", "Box 1 Wages", "$48,000 → Form 1040 line 1a"],
  ["b2", "Box 2 Federal income tax withheld", "$3,500 → line 25a"],
  ["b3", "Box 3 Social Security wages", "$48,000"],
  ["b4", "Box 4 Social Security tax", "$2,976"],
  ["b5", "Box 5 Medicare wages", "$48,000"],
  ["b6", "Box 6 Medicare tax", "$696"],
  ["b12", "Box 12 Codes", "None in this practice copy"],
  ["b15", "Box 15 State", "Some states use this box. This lesson does not teach a state rate."],
  ["b16", "Box 16 State wages", "Filled only if a state wage tax applies."],
  ["b17", "Box 17 State income tax", "Varies by state. Not calculated in this Academy."],
  ["b18", "Box 18 Local wages", "Some cities add a local tax. Not calculated here."],
  ["b19", "Box 19 Local income tax", "Varies by city. This lesson stays federal."],
  ["b20", "Box 20 Locality", "The city name, only if a local tax applies."],
  ["ein", "Employer ID", "Fictional. Not a real EIN."],
  ["ctrl", "Control number", "Practice only"],
  ["copy", "Which copy", "Copy B is a common employee copy"],
  ["stat", "Statutory employee", "Not checked"],
  ["ret", "Retirement plan", "Read the box. This copy is blank."],
  ["note", "What this is", "A 2025 teaching W-2. Not a filed form."]
];
const W4 = [
  ["s1", "Step 1", "Name and filing status. Practice name only."],
  ["s2", "Step 2", "More than one job, or a spouse's job."],
  ["s3", "Step 3", "Claims for dependents, if they apply."],
  ["s4", "Step 4", "Other income, deductions, or extra withholding."],
  ["s5", "Step 5", "Sign. An unsigned W-4 is not finished."]
];
const P1 = [
  ["l1a", "Line 1a", "W-2 wages $48,000"],
  ["l8", "Line 8", "Schedule 1 business profit $6,200"],
  ["l9", "Line 9", "Total income $54,200"],
  ["l10", "Line 10", "Adjustments $438"],
  ["l11", "Line 11a", "AGI $53,762"],
  ["dig", "Digital asset question", "The IRS asks about certain property such as cryptocurrency. The Academy's digital product is not automatically that."]
];
const P2 = [
  ["std", "Standard deduction", "$15,750 single, 2025"],
  ["qbi", "Qualified business income", "$1,152"],
  ["taxable", "Taxable income", "$36,860"],
  ["tax", "Tax from the 2025 table", "$4,187"],
  ["se", "Schedule SE tax", "$876"],
  ["tot", "Total tax", "$5,063"],
  ["wh", "Withholding", "$3,500"],
  ["est", "Estimated payments", "$1,000"],
  ["pay", "Total payments", "$4,500"],
  ["due", "Balance due", "$563"]
];
const ORG = ["W-2", "W-4 copy", "W-9", "1099-NEC", "1099-K", "Expense list", "Schedule C draft", "Schedule SE draft", "Estimated payment notes", "Form 1040 draft", "Federal tax folder", "A note if your state has its own return"];
const SCORE = ["Income list", "W-2 boxes", "Withholding", "Business profit", "Self-employment tax", "Filing status", "Brackets", "Deduction versus credit", "Form 1040 story", "Federal forms"];
const mastery = [
  { q: "What is the main skill of this episode?", type: "one", opts: ["Account for taxes when preparing a financial plan", "Ignore any payment without a form", "Spend the gross amount"], ans: 0 },
  { q: "Which W-2 box shows federal taxable wages?", type: "one", opts: ["Box 1", "Box 2", "Box 17"], ans: 0 },
  { q: "Which W-2 box shows federal income tax withheld?", type: "one", opts: ["Box 2", "Box 1", "Box 4"], ans: 0 },
  { q: "What is Legacy's net business profit?", type: "num", ans: 6000 },
  { q: "Which form reports a sole proprietor's profit?", type: "one", opts: ["Schedule C", "Only a W-4", "A library card"], ans: 0 },
  { q: "What is Legacy's combined total income?", type: "num", ans: 42000 },
  { q: "What is Legacy's adjusted gross income?", type: "num", ans: 41576 },
  { q: "Where do 2025 W-2 Box 1 wages go on Form 1040?", type: "one", opts: ["Line 1a", "Line 25a", "The signature only"], ans: 0 },
  { q: "What is Legacy's taxable income?", type: "num", ans: 24711 },
  { q: "What is Legacy's total federal tax?", type: "one", opts: ["$3,577", "$2,729", "$848"], ans: 0 },
  { q: "How much has already been paid toward her federal tax?", type: "num", ans: 3200 },
  { q: "What is her modeled federal result?", type: "one", opts: ["$377 owed", "$0", "$377 refund"], ans: 0 },
  { q: "What is the main job of Form W-4?", type: "one", opts: ["Communicate federal withholding information to an employer", "File the finished return", "Replace Schedule C"], ans: 0 },
  { q: "If no 1099 arrives, can reportable income be ignored?", type: "one", opts: ["Yes", "No"], ans: 1 },
  { q: "Which form calculates self-employment tax?", type: "one", opts: ["Schedule SE", "Form W-4", "A pay stub only"], ans: 0 },
  { q: "What does a tax deduction generally do?", type: "one", opts: ["Reduces income used in an applicable tax calculation", "Always refunds the same number of dollars", "Erases the whole tax"], ans: 0 },
  { q: "If you enter the 22% bracket, is all ordinary income taxed at 22%?", type: "one", opts: ["Yes", "No"], ans: 1 },
  { q: "Is a dependent teen automatically exempt from filing?", type: "one", opts: ["Yes", "No"], ans: 1 },
  { q: "Does setting aside $500 in personal savings count as tax already paid?", type: "one", opts: ["Yes", "No"], ans: 1 },
  { q: "Besides the federal return, what can also apply?", type: "one", opts: ["A state income tax, if your state has one", "The same rate in every state", "Nothing else, ever"], ans: 0 }
];
const chapters = {
  e01: { no: 1, act: "Account", title: "Previously on Grand River", beats: [
    story("<p>Tax year 2025 is the fixed teaching year in this episode. It is an adult-life practice story, not a filed return.</p><p>A different hypothetical license paid $10,000. Legacy asked whether any of it was set aside for taxes. Weeks 1 through 6 still matter: what was kept, what borrowing cost, what the business earned, what a house really costs, what a storm did not pay, and what an offer was worth after the fine print.</p>"),
    { k: "quiz", items: RECAP }
  ] },
  e02: { no: 2, act: "Account", title: "Why Is There a Dam?", beats: [
    story("<p>Federal income tax, Social Security, and Medicare are the paycheck taxes in this Academy. A business can add more federal tax. Some states also collect state income tax, which varies by where you live.</p><p>A dam does not take the whole river. It directs part of the flow. Here we master the federal forms every American uses.</p>"),
    pick("Is every dollar you receive taxed in the same way?", NO, 1, "Wages, gifts, loans, and business profit follow different rules.", "Yes. The label on the money matters.")
  ] },
  e03: { no: 3, act: "Account", title: "Not All Money Is Taxed the Same Way", beats: [
    story("<p>Sort each line. Some money is generally reportable. Some is generally not new taxable income. Some needs more facts.</p>"),
    { k: "sort", items: CLASSIFY, labels: ["Generally reportable income or revenue", "Generally not new taxable income", "Additional information required"] }
  ] },
  e04: { no: 4, act: "Account", title: "Your Paycheck Revisited", beats: [
    { k: "w2" },
    pick("Does Box 1 and Box 2 show the same kind of number?", NO, 1, "Box 1 is wages. Box 2 is tax already withheld.", "Yes. Wages and withholding are different boxes.")
  ] },
  e05: { no: 5, act: "Account", title: "Direct Your Withholding", beats: [
    { k: "w4" },
    story("<p><b>Why.</b> Withholding is tax paid during the year, not a surprise in April.</p><p><b>How.</b> Extra withholding each paycheck times the number of paychecks is the extra for the year.</p><p><b>Try.</b> This is practice math, not advice about how much you should claim. The IRS withholding estimator is at <a href='https://www.irs.gov/individuals/tax-withholding-estimator'>irs.gov</a>.</p>"),
    { k: "hold" },
    pick("Does a bigger paycheck today always mean a smaller tax bill later?", NO, 1, "Less withheld now can mean more due later. More withheld now can mean a smaller bill or a refund.", "Yes. Timing changes the bill you see in April.")
  ] },
  e06: { no: 6, act: "Account", title: "When You Work for Yourself", beats: [
    story("<p>A job often uses a W-4 and later a W-2. Self-employment often uses a W-9 and may produce a 1099-NEC, 1099-K, or 1099-MISC. Interest and dividends can arrive on a 1099-INT or 1099-DIV. No form does not erase reportable income.</p>"),
    { k: "forms" },
    story("<p><b>Find the leak.</b> The same $10,000 was written once as a 1099-NEC and again as a 1099-K. Counting it twice would pretend the business earned $20,000.</p>"),
    pick("Should that $10,000 be added twice?", NO, 1, "One payment is one amount of income, even if two forms mention it. Reconcile them.", "Yes. Reconcile the forms. Do not double-count.")
  ] },
  e07: { no: 7, act: "Account", title: "Revenue Is Not Taxable Profit", beats: [
    story("<p>Design's practice profit and loss: $10,000 of revenue minus $3,800 of expenses is $6,200 of profit. An LLC does not turn personal costs into deductions. A deduction is not a dollar-for-dollar refund. Keep the records.</p>"),
    { k: "sort", items: EXPENSES, labels: ["Potential business deduction", "Generally not a business deduction", "Allocation or additional review required"] },
    pick("Does a $100 business deduction automatically refund $100?", NO, 1, "A deduction can lower the income used to figure tax. The dollars saved depend on the rate.", "Yes. A deduction and a refund are different.")
  ] },
  e08: { no: 8, act: "Account", title: "The Business Behind Your Business", beats: [
    { k: "schc" },
    story("<p><b>Why.</b> Tax looks at profit, not every dollar that came in.</p><p><b>How.</b> Profit = revenue − expenses. A reserve is a percent of profit set aside. It is not tax already paid.</p><p><b>Try.</b></p>"),
    { k: "reserve" }
  ] },
  e09: { no: 9, act: "Account", title: "Who Pays Social Security and Medicare?", beats: [
    story("<p>An employee often pays 6.2% for Social Security and 1.45% for Medicare, or 7.65%, and the employer pays the other half. A self-employed person figures both halves, 15.3%, on 92.35% of net profit, once net earnings reach $400. The 2025 Social Security wage base in this lesson is $176,100.</p>"),
    { k: "se" },
    pick("Does the employee rate of 7.65% already include both halves?", NO, 1, "The employee half is 7.65%. Self-employment tax figures both halves.", "Yes. Schedule SE is where the self-employed person figures it.")
  ] },
  e10: { no: 10, act: "Account", title: "Your Tax Identity", beats: [
    story("<p>Five federal filing statuses: single, married filing jointly, married filing separately, head of household, and qualifying surviving spouse. The right one depends on the facts at year-end.</p><p>Being a minor or a dependent does not automatically mean you never file. Five practice cases: a teen with only a small gift, a teen with a W-2, a dependent with a side gig, a student with a scholarship, and an adult who supports a home. Each one needs its own facts.</p><p>Read the current rules at <a href='https://www.irs.gov'>IRS.gov</a>.</p>"),
    pick("Is a dependent teen automatically exempt from filing?", NO, 1, "A dependent can still have a filing duty when income is high enough or is the self-employment kind.", "Yes. Age and dependent status do not erase every duty.")
  ] },
  e11: { no: 11, act: "Account", title: "The Tax Staircase", beats: [
    story("<p>2025 single ordinary brackets in this lesson: 10% up to $11,925, 12% up to $48,475, 22% up to $103,350, 24% up to $197,300, 32% up to $250,525, 35% up to $626,350, and 37% above that.</p><p>Only the slice inside a step uses that step's rate. The IRS tax table, for income under $100,000, uses the middle of a $50 range and rounds to the nearest dollar.</p>"),
    { k: "stair" },
    pick("If your top slice is taxed at 22%, is every earlier dollar also taxed at 22%?", NO, 1, "Earlier slices keep the lower rates. That is why the effective rate is lower than the marginal rate.", "Yes. The staircase taxes slices, not the whole pile at the top rate.")
  ] },
  e12: { no: 12, act: "Account", title: "What Reduces Your Tax Bill?", beats: [
    story("<p>The path is income, then adjustments, then AGI, then deductions, then tax, then credits. The 2025 standard deduction in this lesson is $15,750 single, $31,500 married filing jointly, and $23,625 head of household. A qualified business income deduction can be up to 20% of the qualified profit after allowed reductions.</p>"),
    { k: "credit" },
    pick("Is a $1,000 deduction always worth the same as a $1,000 credit?", NO, 1, "At 22%, this lesson's $1,000 deduction changes tax by $220. A $1,000 credit changes it by $1,000, if it applies.", "Yes. A credit and a deduction do different jobs.")
  ] },
  e13: { no: 13, act: "Account", title: "Form 1040, Page 1", beats: [
    { k: "p1" }
  ] },
  e14: { no: 14, act: "Account", title: "Form 1040, Page 2", beats: [
    { k: "p2" },
    { k: "due" },
    story("<div class=\"cmp\"><p><b>Three people, $5,000 of tax</b><br>Paid $4,000: owes $1,000.<br>Paid $5,000: $0.<br>Paid $6,000: $1,000 overpayment.</p></div><p>The whole-dollar Design return uses SE tax of $876 and a $438 adjustment so the balance due is $563. The Schedule SE screen shows the cent-level $876.03.</p>")
  ] },
  e15: { no: 15, act: "Account", title: "Federal Forms Everywhere", beats: [
    story("<p>Some states also collect state income tax, which varies by where you live. Here we master the federal forms every American uses: the W-2, the W-4, the 1099, and Form 1040.</p><p>Design and Legacy still live near Grand River in Detroit. The hometown stays. The tax math in this lesson stays federal.</p><p>Free preparation for people who qualify is described at the IRS VITA page. This Academy lesson is education. It does not prepare a return.</p><p><a href='https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers'>IRS VITA</a></p>"),
    { k: "city" },
    pick("Does this Academy calculate one state's income-tax rate?", NO, 1, "State income tax varies by where you live. This lesson stays on the federal forms.", "Yes. Every state uses the same rate.")
  ] },
  e16: { no: 16, act: "Account", title: "Tax Readiness Is a Year-Round System", beats: [
    story("<p>Pay as you go. This lesson uses a $1,000 estimated-tax illustration, not a promise that $1,000 is your number. Tools: withholding, a reserve, estimated payments, filing, and an extension. An extension is more time to file, not more time to pay.</p>"),
    { k: "plan" },
    { k: "org" },
    pick("Does an extension give more time to pay the tax?", NO, 1, "It can give more time to file. Payment timing is a separate rule.", "Yes. File and pay are different clocks.")
  ] },
  e17: { no: 17, act: "Account", title: "Improve What You Built", beats: [
    story("<p>Week 6's build dropped the cents on a wage. 10 hours at $15.50 must show $155. Fix that, then retest. A reserve inside the app is still not tax paid to the IRS.</p>"),
    { k: "model" },
    { k: "prompt" }
  ] },
  e18: { no: 18, act: "Account", title: "Prove It and the Cliffhanger", beats: [
    story("<p>Design's 2025 teaching story: $48,000 of wages, $6,200 of business profit, AGI $53,762, taxable income $36,860, total federal tax $5,063, payments $4,500, balance due $563.</p><p><b>Become the Architect of Your River.</b> Paycheck Translator version 0.2 can become a digital product, a class, or a license.</p><p>Three questions: What problem will you solve? Who will you help? What will you build?</p>")
  ] },
  lab: { no: 12, act: "Tools", title: "Tax Readiness Lab", beats: [{ k: "lab" }] },
  mission: { no: 18, act: "Yearbook", title: "My Tax Readiness Plan", beats: [{ k: "mission" }] }
};
const w7 = R.weeks[6];
Object.assign(w7, {
  ep: "Episode 007", title: "What Happens at the Dam?", so: "So You Know What You Can Keep",
  topic: "Taxes, Recordkeeping and Financial Responsibility", env: "dam", deliverable: "My Tax Readiness Plan",
  power: "How much of what I earn can I actually keep?", belief: "Understanding My Taxes Empowers Me to Keep More of What I Legally Earn.",
  analogy: "A dam does not drink the river. It sends part of the water where the rules require.",
  problem: "People spend the gross amount, skip the forms, and meet the tax bill with no cash set aside.",
  lanes: "Tax · Money · Systems", comps: "T02, T05, T07",
  before: [["Gross pay is spendable", "I can separate withholding from wages"], ["No form means no tax", "I can still account for the income"], ["A deduction refunds the same dollars", "I can tell a deduction from a credit"]],
  opening: [["LEXI", "The $10,000 arrived. Legacy asks about taxes."], ["LEXI", "Tax year 2025 is our teaching year. These are practice numbers, not a filed return."]],
  daily: ["Why Is There a Dam?", "Your Paycheck Revisited", "When You Work for Yourself", "The Tax Staircase", "The Story of Your Money", "Improve What You Built", "You vs You"],
  playbook: [["01", "W-2", [4]], ["02", "Schedule C", [8]], ["03", "Form 1040", [13, 14]], ["04", "Detroit", [15]], ["05", "Tax readiness plan", [18]]],
  cliff: [["LEXI", "The return is a story of the year, not the end of the river."], ["LEXI", "Next, the tool you fixed can become a product, a class, or a license."]],
  trailer: ["Next time…", "Become the Architect of Your River.", "Three doors.", "What will you build?"]
});
w7.snips = [];
["e01", "e02", "e03", "e04", "e05", "e06", "e07", "e08", "e09", "e10", "e11", "e12", "e13", "e14", "e15", "e16", "e17", "e18"].forEach(function (id) {
  w7.snips.push({ no: chapters[id].no, title: chapters[id].title, t: "dam", id: id });
});
w7.snips.push({ no: 12, title: "Tax Readiness Lab", t: "dam", id: "lab" });
w7.snips.push({ no: 17, title: "Week 7 Mastery", t: "mastery", id: "mastery" });
w7.snips.push({ no: 18, title: "My Tax Readiness Plan", t: "dam", id: "mission" });
const PROMPT = "WEEK 7: IMPROVE MY DIGITAL ASSET\nFix the Paycheck Translator so 10 hours × $15.50 shows $155 gross, not $150.\nRetest 20 × $15 − $45 = $255 net.\nAdd a practice business screen: revenue minus expenses, then a tax reserve that is labeled as a reserve, not as tax paid.\nPretend numbers only. No real Social Security number and no real return.";
function walk(id, T) {
  T = T || {};
  if (id === "mastery") {
    if (T.done) return null;
    const it = mastery[T.k || 0];
    if (!it) return null;
    const a = (T.qa || {})[T.k || 0];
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
    const i = T.qi || 0, it = b.items[i];
    if (!it || (T.qa2 || {})[i] === it.ans) return null;
    return { sel: "[data-opt='" + it.ans + "']" };
  }
  if (b.k === "pick") { if (T.pick === b.ans) return null; return { sel: "[data-opt='" + b.ans + "']" }; }
  if (b.k === "sort") {
    const i = b.items.findIndex(function (it, n) { return !T.marks || T.marks[n] !== it.mark; });
    return i < 0 ? null : { sel: "[data-item='" + i + "'][data-mark='" + b.items[i].mark + "']" };
  }
  if (b.k === "w2" || b.k === "w4" || b.k === "p1" || b.k === "p2") {
    const rows = b.k === "w2" ? W2 : b.k === "w4" ? W4 : b.k === "p1" ? P1 : P2;
    const left = rows.map(function (r) { return r[0]; }).filter(function (x) { return !(T.seen && T.seen[x]); })[0];
    return left ? { sel: "[data-line='" + left + "']" } : null;
  }
  if (b.k === "org" || b.k === "mission") {
    const rows = b.k === "org" ? ORG : SCORE;
    const key = b.k === "org" ? "o" : "c";
    const i = rows.findIndex(function (_, n) { return !T.marks || T.marks[key + n] == null; });
    return i < 0 ? null : { sel: "[data-" + key + "='" + i + "'][data-st='0']" };
  }
  if (b.k === "forms") {
    const left = ["w9", "nec", "k"].filter(function (x) { return !(T.seen && T.seen[x]); })[0];
    return left ? { sel: "[data-form='" + left + "']" } : null;
  }
  return null;
}
R.dam = { chapters: chapters, mastery: mastery, DESIGN: DESIGN, se: se, bracketTax: bracketTax, tableTax: tableTax, cents: cents, W2: W2, W4: W4, P1: P1, P2: P2, CLASSIFY: CLASSIFY, EXPENSES: EXPENSES, ORG: ORG, SCORE: SCORE, PROMPT: PROMPT, legacy: legacy, walk: walk };
})();
