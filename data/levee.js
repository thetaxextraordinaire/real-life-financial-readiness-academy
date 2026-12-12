/* Episode 005 — When the Storm Comes. Fictional protection numbers only. */
(function () {
"use strict";
const R = window.RLRA;
function cents(n) { return Math.round(Number(n) * 100) / 100; }
function pay(loss, ded, limit, covered) {
  const l = cents(loss);
  if (!covered) return { paid: 0, you: l };
  const paid = cents(Math.min(Math.max(0, limit), Math.max(0, l - ded)));
  return { paid: paid, you: cents(l - paid) };
}
const DEFAULTS = {
  savings: 6000, essential: 2600, replace: 0, months: 3,
  covered: 1, loss: 6000, ded: 1000, limit: 200000,
  item: 2000, depPct: 40, itemDed: 250,
  net: 3200, benefit: 1800, wait: 1, offMonths: 3,
  debt: 15000, incomeYr: 30000, yearsInc: 5, mortgage: 150000, edu: 40000, finalCost: 10000, resources: 25000,
  benefitAmt: 250000, pctA: 60,
  roof: 6000, roofDed: 1000, vehicle: 3000, vehDed: 500, flood: 4000, floodOn: 0, floodDed: 1000,
  allowed: 1200, hDed: 500, coins: 20, oop: 3000,
  hours: 20, rate: 15, deductions: 45, needs: 150, personal: 60, saveBox: 45,
  kind: "Homeowners"
};
function model(raw) {
  const s = Object.assign({}, DEFAULTS, raw || {});
  s.pctA = Math.max(0, Math.min(100, Math.round(s.pctA)));
  const monthlyGap = cents(Math.max(0, s.essential - s.replace));
  const target = cents(s.months * s.essential);
  const runway = s.essential > 0 ? Math.round((s.savings + s.replace) / s.essential * 10) / 10 : 0;
  const needed = cents(Math.max(0, target - s.savings - s.replace));
  const claim = pay(s.loss, s.ded, s.limit, !!s.covered);
  const acv = cents(s.item * (1 - s.depPct / 100));
  const rcPay = cents(Math.max(0, s.item - s.itemDed));
  const acvPay = cents(Math.max(0, acv - s.itemDed));
  const afterDed = cents(Math.max(0, s.allowed - s.hDed));
  const coinsAmt = cents(afterDed * s.coins / 100);
  let patient = cents(Math.min(s.oop, s.hDed + coinsAmt));
  if (s.allowed < s.hDed) patient = cents(Math.min(s.oop, s.allowed));
  const planPay = cents(Math.max(0, s.allowed - patient));
  let living = 0, benefits = 0;
  const rows = [];
  for (let m = 1; m <= s.offMonths; m++) {
    const got = m > s.wait ? cents(s.benefit) : 0;
    const gap = cents(Math.max(0, s.essential - got));
    living = cents(living + gap);
    benefits = cents(benefits + got);
    rows.push({ m: m, got: got, gap: gap });
  }
  const needs = cents(s.debt + s.incomeYr * s.yearsInc + s.mortgage + s.edu + s.finalCost);
  const dime = cents(needs - s.resources);
  const roof = pay(s.roof, s.roofDed, 200000, true);
  const veh = pay(s.vehicle, s.vehDed, 1000000, true);
  const flood = pay(s.flood, s.floodDed, 250000, !!s.floodOn);
  const damage = cents(s.roof + s.vehicle + s.flood);
  const reimbursed = cents(roof.paid + veh.paid + flood.paid);
  const unreimbursed = cents(roof.you + veh.you + flood.you);
  const cashLeft = cents(s.savings - unreimbursed);
  const shortfall = cents(living - cashLeft);
  return {
    s: s, monthlyGap: monthlyGap, target: target, runway: runway, needed: needed, claim: claim,
    acv: acv, rcPay: rcPay, acvPay: acvPay, patient: patient, planPay: planPay, coinsAmt: coinsAmt,
    living: living, benefits: benefits, rows: rows, normal: cents(s.offMonths * s.net),
    needs: needs, dime: dime, aAmt: cents(s.benefitAmt * s.pctA / 100), bAmt: cents(s.benefitAmt * (100 - s.pctA) / 100),
    roof: roof, veh: veh, flood: flood, damage: damage, reimbursed: reimbursed, unreimbursed: unreimbursed,
    cashLeft: cashLeft, shortfall: shortfall,
    gross: cents(s.hours * s.rate), netPay: cents(s.hours * s.rate - s.deductions),
    unallocated: cents(s.hours * s.rate - s.deductions - s.needs - s.personal - s.saveBox)
  };
}
function legacy() {
  const roof = pay(8000, 1500, 250000, true);
  const veh = pay(4000, 750, 1000000, true);
  const flood = pay(2000, 0, 0, false);
  const you = cents(roof.you + veh.you + flood.you);
  const cash = cents(9000 - you);
  const gap = 3000 + 1000 + 1000;
  return { roof: roof.paid, veh: veh.paid, flood: flood.paid, you: you, cash: cash, m1: 3000, later: 1000, gap: gap, short: gap - cash, a: 150000 };
}
const base = model({});
if (base.monthlyGap !== 2600 || base.target !== 7800 || base.runway !== 2.3 || base.needed !== 1800) throw new Error("EP5 fund");
if (base.claim.paid !== 5000 || base.claim.you !== 1000) throw new Error("EP5 claim");
if (base.rcPay !== 1750 || base.acvPay !== 950) throw new Error("EP5 acv");
if (base.patient !== 640 || base.planPay !== 560) throw new Error("EP5 health");
if (base.normal !== 9600 || base.benefits !== 3600 || base.living !== 4200 || base.rows[0].gap !== 2600 || base.rows[1].gap !== 800) throw new Error("EP5 income");
if (base.needs !== 365000 || base.dime !== 340000) throw new Error("EP5 dime");
if (base.aAmt !== 150000 || base.bAmt !== 100000) throw new Error("EP5 bene");
if (base.damage !== 13000 || base.reimbursed !== 7500 || base.unreimbursed !== 5500 || base.cashLeft !== 500 || base.shortfall !== 3700) throw new Error("EP5 storm");
if (base.gross !== 300 || base.netPay !== 255 || base.unallocated !== 0) throw new Error("EP5 mvp");
const L = legacy();
if (L.roof !== 6500 || L.veh !== 3250 || L.flood !== 0 || L.you !== 4250 || L.cash !== 4750 || L.gap !== 5000 || L.short !== 250 || L.a !== 150000) throw new Error("EP5 legacy");

function pick(q, opts, ans, hint, ok) { return { k: "pick", q: q, opts: opts, ans: ans, hint: hint, ok: ok }; }
function story(html) { return { k: "story", html: html }; }
const NO = ["Yes", "No"];
const RECAP = [
  { q: "You earn $300 and $45 is deducted. What remains?", opts: ["$300", "$255", "$45"], ans: 1 },
  { q: "A $600 purchase is financed as 12 payments of $60. What is the total paid?", opts: ["$600", "$720", "$120"], ans: 1 },
  { q: "Revenue is $150 and expenses are $40. What is the pre-tax profit?", opts: ["$110", "$150", "$190"], ans: 0 },
  { q: "What does PITI stand for?", opts: ["Principal, interest, taxes, and insurance", "Price, income, tax, and interest", "Payment, invoice, title, and insurance"], ans: 0 },
  { q: "The ad says about $850. The full modeled housing allocation is which number?", opts: ["$850", "$1,581.68", "$851.68"], ans: 1 },
  { q: "Which document estimates mortgage terms and closing costs?", opts: ["Loan Estimate", "A lease only", "A W-4"], ans: 0 },
  { q: "A $160,000 home has a $150,000 mortgage. What is the gross equity?", opts: ["$10,000", "$160,000", "$310,000"], ans: 0 },
  { q: "Assets are $34,000 and liabilities are $9,000. What is the net worth?", opts: ["$25,000", "$43,000", "$9,000"], ans: 0 },
  { q: "Does qualifying for a mortgage automatically mean you can afford the life?", opts: NO, ans: 1 },
  { q: "Why keep emergency reserves?", opts: ["To prepare for unexpected expenses and interrupted income", "To raise a credit score by a set number", "To replace insurance"], ans: 0 }
];
const DUTY = [
  { q: "Who can handle money and papers while you are alive but cannot do it yourself?", opts: ["Financial power of attorney", "A will", "The insurer"], ans: 0, hint: "A will speaks after death. Money help while you are alive is a different paper.", ok: "Yes. A financial power of attorney works while you are alive. It ends at death." },
  { q: "Who can speak about health care in Michigan if you cannot?", opts: ["A patient advocate designation", "Only a car policy", "A credit report"], ans: 0, hint: "Health choices need a health paper, not an auto policy.", ok: "Yes. Michigan calls that a patient advocate designation." },
  { q: "Who receives a life insurance payout?", opts: ["The person named as beneficiary", "Whoever finds the policy", "The neighbor"], ans: 0, hint: "The form names the person. A will does not automatically replace that name.", ok: "Yes. The beneficiary form controls that payout." },
  { q: "Who is responsible for property that has no beneficiary named?", opts: ["The instructions in a will, then the court process", "The cheapest policy", "No one, ever"], ans: 0, hint: "Property without a beneficiary may go through probate. A will gives instructions.", ok: "Yes. A will gives instructions. It is not the same as a beneficiary form." }
];
const mastery = [
  { q: "What is the central skill of this episode?", type: "one", opts: ["Build a plan to protect against financial loss", "Buy the cheapest premium", "Skip the emergency fund"], ans: 0 },
  { q: "How many months of essential expenses do $9,000 of reserves cover when essentials are $3,000?", type: "one", opts: ["One month", "Three months", "Nine months"], ans: 1 },
  { q: "What is an insurance premium?", type: "one", opts: ["The charge for maintaining insurance coverage", "The amount you pay after a loss", "The most the policy will pay"], ans: 0 },
  { q: "A covered roof loss is $8,000. The deductible is $1,500. What does the insurer pay?", type: "num", ans: 6500 },
  { q: "A covered vehicle loss is $4,000. The deductible is $750. What does the insurer pay?", type: "num", ans: 3250 },
  { q: "What does the homeowners policy pay for the excluded flood?", type: "num", ans: 0 },
  { q: "Roof unreimbursed $1,500, vehicle unreimbursed $750, and flood $2,000. What is the combined unreimbursed property loss?", type: "num", ans: 4250 },
  { q: "Reserves were $9,000. After that property loss, how much emergency cash remains?", type: "num", ans: 4750 },
  { q: "What does a policy exclusion do?", type: "one", opts: ["Identify losses or circumstances that are not covered under specified terms", "Guarantee every storm is paid", "Lower the premium to zero"], ans: 0 },
  { q: "Hail damages Legacy's own vehicle. Which coverage could respond?", type: "one", opts: ["Comprehensive auto insurance", "Only a renters policy", "A will"], ans: 0 },
  { q: "What is an Explanation of Benefits?", type: "one", opts: ["A statement explaining how a health insurance claim was processed", "A bill you must pay today", "A life insurance application"], ans: 0 },
  { q: "She cannot work in month 1 and no benefit is paid yet. Essentials are $3,000. What is the month 1 funding gap?", type: "num", ans: 3000 },
  { q: "In months 2 and 3 the net benefit is $2,000 and essentials are $3,000. What is each month's funding gap?", type: "num", ans: 1000 },
  { q: "What is the total 3-month income funding gap?", type: "num", ans: 5000 },
  { q: "Cash left is $4,750 and the income gap is $5,000. What is the shortfall?", type: "num", ans: 250 },
  { q: "Primary beneficiary A is entitled to 75% of a $200,000 benefit. How much is that?", type: "num", ans: 150000 },
  { q: "Which paper gives lifetime financial authority while you are alive?", type: "one", opts: ["Financial power of attorney", "A death certificate", "An Explanation of Benefits"], ans: 0 },
  { q: "Which Michigan paper names someone for health care choices?", type: "one", opts: ["Patient advocate designation", "A homeowners deductible", "A pay stub"], ans: 0 },
  { q: "Does a will automatically override a beneficiary designation?", type: "one", opts: ["Yes", "No"], ans: 1 },
  { q: "Which is appropriate digital-asset protection?", type: "one", opts: ["Use multifactor authentication and recoverable backups", "One device and no backup", "Share every login code"], ans: 0 }
];
const HO = [
  ["insurer", "Insurer", "Grand River Mutual"],
  ["pol", "Policy number", "GR-HO-0001"],
  ["named", "Named insured", "Design River"],
  ["property", "Property", "Fictional Rosedale Park home"],
  ["period", "Policy period", "One practice year"],
  ["mortgagee", "Mortgagee", "The lender, if a loan exists"],
  ["a", "Coverage A · Dwelling", "$200,000"],
  ["b", "Coverage B · Other structures", "$20,000"],
  ["c", "Coverage C · Personal property", "$100,000"],
  ["d", "Coverage D · Loss of use", "$40,000"],
  ["e", "Coverage E · Personal liability", "$300,000"],
  ["f", "Coverage F · Medical payments", "$5,000"],
  ["ded", "Property deductible", "$1,000"],
  ["prem", "Annual premium", "$1,200"],
  ["endorse", "Endorsements", "Read each added or limited coverage"],
  ["settle", "Settlement basis", "Replacement cost or actual cash value"],
  ["exclude", "Exclusions", "Flood from outside is excluded here"],
  ["claims", "Claims contact", "The number printed on the policy"]
];
const AUTO = [
  ["bi", "Bodily injury", "250/500"],
  ["rpd", "Residual property damage", "$100,000"],
  ["pip", "PIP selected limit", "$250,000"],
  ["ppi", "Property protection", "$1,000,000"],
  ["coll", "Collision deductible", "$500"],
  ["comp", "Comprehensive deductible", "$500"],
  ["um", "Uninsured / underinsured", "100/300"],
  ["rental", "Rental", "$40 a day, $1,200 max"],
  ["road", "Roadside", "Listed"],
  ["aprem", "Annual premium", "$1,800"]
];
const EOB = [
  ["notbill", "What this paper is", "THIS IS NOT A BILL"],
  ["member", "Member", "Design River"],
  ["provider", "Provider", "Grand River Clinic"],
  ["date", "Date of service", "A practice date"],
  ["billed", "Amount billed", "$2,000"],
  ["allowed", "Plan-allowed amount", "$1,200"],
  ["adjust", "Contractual adjustment", "$800"],
  ["hded", "Deductible applied", "$500"],
  ["coins", "Coinsurance", "$140"],
  ["plan", "Plan payment", "$560"],
  ["patient", "Patient responsibility", "$640"],
  ["oop", "Out-of-pocket note", "$3,000 still available in this model"]
];
const DOCS = [
  ["will", "Will", "Instructions for property that does not pass another way"],
  ["trust", "Revocable living trust", "A container you can change while you are alive"],
  ["fpoa", "Financial power of attorney", "Money help while you are alive. It ends at death."],
  ["pad", "Patient advocate designation", "Michigan health care choices if you cannot speak"],
  ["bene", "Beneficiary designation", "Names who receives that account or policy"],
  ["inv", "Asset and liability inventory", "A list. A list is not a will."],
  ["digital", "Digital asset inventory", "Accounts and how a trusted person can reach them"],
  ["letter", "Letter of instruction", "Wishes in plain words. It may not be the legal will."]
];
const LEVEE = ["Income", "Home or rent", "Vehicle", "Health", "Family", "Instructions", "Digital life"];
const AREAS = ["Emergency fund", "Home or renters", "Flood", "Auto", "Health", "Income", "Life", "Beneficiaries", "Financial power of attorney", "Patient advocate", "Will or trust", "Digital backup"];
const CHECKS = ["Photos of the damage", "A police or weather note if one is needed", "Receipts", "The declarations page", "A list of damaged items", "Names of people you spoke with"];
const chapters = {
  e01: { no: 1, act: "Protect", title: "Previously on Grand River", beats: [
    story("<p>A possible future. An adult-life simulation. This storm does not assume Design bought the Week 4 house. He may still rent.</p><p>Episode 001 left $255. Episode 002 showed a $720 financed total. Episode 003 left $110 of profit. Episode 004 showed a payment is not the whole cost.</p><div class=\"cmp\"><p><b>What he is protecting</b><br>Income, a place to live, a way to get around, health, people he loves, instructions, digital access, cash reserves, and any small business.</p></div>"),
    { k: "quiz", items: RECAP }
  ] },
  e02: { no: 2, act: "Protect", title: "Every River Needs a Levee", beats: [
    story("<p>Four moves: avoid the risk, reduce it, keep some of it, or transfer some of it with a contract.</p><p>Design's practice list: a lost paycheck, a damaged roof, a flood, a car crash, a medical bill, an illness that stops work, a death in the family, no instructions, and a phone with no backup.</p><p>The four-part plan is: prevent the loss, absorb the loss, transfer some of the risk, and prepare for continuity.</p>"),
    pick("Can insurance prevent every accident and every emergency?", NO, 1, "A policy can pay for some losses. It does not stop the storm.", "Yes. Insurance transfers some cost. It does not prevent every event.")
  ] },
  e03: { no: 3, act: "Protect", title: "How Long Could You Survive?", beats: [
    story("<p><b>Why.</b> Cash on hand is the first levee. It covers time before any benefit arrives.</p><p><b>How.</b> Target = months × essential costs. Runway = savings ÷ essential costs. Needed = target − savings.</p><p><b>Try.</b> A 2025 Federal Reserve national snapshot said about 55% of U.S. adults could cover three months of expenses. That is a national picture, not a rule for one house.</p>"),
    { k: "fund" }
  ] },
  e04: { no: 4, act: "Protect", title: "Insurance Is a Contract, Not a Promise", beats: [
    story("<p>Words on the paper: insurer, policyholder, insured, premium, deductible, coverage limit, peril, exclusion, endorsement, claim, beneficiary, policy period, underwriting, and lapse.</p><p>The premium is the charge to keep the policy. The deductible is what you pay on a covered loss. The limit is a ceiling. An exclusion is a loss the contract does not take.</p>"),
    pick("Do two policies with the same premium always give the same protection?", NO, 1, "The deductible, the limit, and the exclusions can differ.", "Yes. Read the protection, not only the price.")
  ] },
  e05: { no: 5, act: "Protect", title: "Read Before You Rely on It", beats: [
    { k: "ho" },
    story("<p>Four parts of a policy: the declarations page, the insuring agreement, the exclusions, and the conditions.</p><p>This page is a teaching reconstruction. It is not Design's real policy, and it does not mean he bought the house.</p>"),
    pick("If flood is listed as an exclusion, will this homeowners policy pay that flood?", NO, 1, "An exclusion is a no, unless a separate policy or endorsement says otherwise.", "Yes. Read the exclusion before you count on the payment.")
  ] },
  e06: { no: 6, act: "Protect", title: "Who Pays When Something Happens?", beats: [
    story("<p><b>Why.</b> A covered loss is not a check for the whole bill.</p><p><b>How.</b> Insurer payment = the loss minus the deductible, and never more than the limit. If the loss is excluded, the insurer pays $0.</p><p><b>Try.</b></p>"),
    { k: "claim" },
    story("<div class=\"cmp\"><p><b>Policy A</b><br>Premium $1,200. Deductible $1,000. In a claim year that is $2,200 before other costs.</p><p><b>Policy B</b><br>Premium $900. Deductible $2,500. In a claim year that is $3,400 before other costs.</p></div>"),
    pick("Does the lowest premium automatically mean the lowest cost when something goes wrong?", NO, 1, "A lower premium can come with a higher deductible or a narrower contract.", "Yes. Price the whole year, including a possible loss.")
  ] },
  e07: { no: 7, act: "Protect", title: "Protect the Place You Call Home", beats: [
    story("<p>Homeowners insurance, renters insurance, and flood insurance do different jobs. A standard homeowners policy generally does not cover flood from outside. A separate flood policy, such as one through the National Flood Insurance Program, is a different contract. Learn more at <a href='https://www.floodsmart.gov'>FloodSmart.gov</a>.</p><p>Market value $160,000, mortgage $150,000, and rebuild cost $200,000 are three different numbers. The landlord's policy does not insure the tenant's belongings.</p>"),
    { k: "replace" },
    story("<p>A practice storm: $6,000 of wind damage to a roof may be covered, while $4,000 of flood from outside is excluded. Same house. Different cause. Different answer.</p>"),
    pick("Does the landlord's policy protect the tenant's furniture and clothes?", NO, 1, "The tenant usually needs renters insurance for their own things.", "Yes. The landlord's policy and the tenant's belongings are different.")
  ] },
  e08: { no: 8, act: "Protect", title: "Protect Your Transportation", beats: [
    { k: "auto" },
    pick("Hail dents Design's parked car. Which coverage could respond?", ["Bodily injury liability", "Collision", "Comprehensive"], 2, "Hail is not a crash with another car. Comprehensive is the coverage that can respond to hail.", "Yes. Comprehensive can respond to hail. Collision is for a crash."),
    story("<p>Design's practice vehicle claim: a $3,000 covered loss minus a $500 deductible. The insurer pays $2,500. Design pays $500.</p><p>Michigan details change. Read them at <a href='https://www.michigan.gov/difs/consumers/auto-insurance'>Michigan DIFS auto insurance</a>. This page is practice, not a policy.</p>"),
    pick("Does a Michigan auto policy automatically include every coverage you might want?", NO, 1, "Some coverages are chosen. Read the declarations page.", "Yes. The page lists what was selected.")
  ] },
  e09: { no: 9, act: "Protect", title: "Protect Your Health", beats: [
    story("<p>Premium, deductible, copay, coinsurance, allowed amount, and out-of-pocket maximum are different words. An Explanation of Benefits explains a claim. It is not a bill.</p>"),
    { k: "eob" },
    story("<p><b>Why.</b> The billed amount is not what the plan allowed.</p><p><b>How.</b> Patient share = deductible plus coinsurance on the rest, up to the out-of-pocket room left. Plan payment = allowed amount minus the patient share.</p><p><b>Try.</b></p>"),
    { k: "health" },
    pick("Is an Explanation of Benefits the same as a bill?", NO, 1, "It explains the claim. A bill, if one is owed, comes separately.", "Yes. Read the badge. This one says it is not a bill.")
  ] },
  e10: { no: 10, act: "Protect", title: "What If Your Paycheck Stops?", beats: [
    story("<p>If work stops, the tools can include sick time, an emergency fund, and disability insurance. A disability benefit often waits before the first payment. Life insurance is a different job. It pays after a death. This is education, not a product pitch.</p>"),
    { k: "income" }
  ] },
  e11: { no: 11, act: "Protect", title: "What Happens to Your Family?", beats: [
    story("<p>Term life insurance lasts for a set number of years. Permanent life insurance can last longer and costs more. Neither is a recommendation to buy. The DIME list is an educational inventory: debts, income, mortgage, education, and end-of-life costs, minus resources you already have.</p>"),
    { k: "dime" },
    pick("Is this calculator telling Design to buy a specific life insurance policy?", NO, 1, "It is an inventory of needs. A real choice belongs with a qualified person and the family.", "Yes. The gap is a teaching number, not a sales order.")
  ] },
  e12: { no: 12, act: "Protect", title: "Who Receives What You Leave Behind?", beats: [
    story("<p>A primary beneficiary is first. A contingent beneficiary receives the benefit if the primary cannot. A revocable choice can be changed. An irrevocable choice is much harder to change.</p><p>A will does not automatically override a beneficiary form. Some assets pass by the form and skip probate.</p>"),
    { k: "bene" },
    pick("Does a will automatically replace the name on a beneficiary form?", NO, 1, "The form usually controls that account. Review it after life changes.", "Yes. Check the form. Do not assume the will wins.")
  ] },
  e13: { no: 13, act: "Protect", title: "When You Cannot Speak for Yourself", beats: [
    story("<p>A financial power of attorney lets someone handle money while you are alive. It ends at death. A Michigan patient advocate designation is about health care. These are different papers. This lesson is not legal advice. Read more at <a href='https://michiganlegalhelp.org'>Michigan Legal Help</a> and the <a href='https://www.michbar.org'>State Bar of Michigan</a>.</p>"),
    { k: "duty", items: DUTY }
  ] },
  e14: { no: 14, act: "Protect", title: "Your Legacy Needs Instructions", beats: [
    { k: "estate" },
    story("<p>A will and a trust are different. Probate is the court path for some property. Nonprobate paths include beneficiary forms. Money legacy and personal legacy are both real. A full estate plan lives in the Estate Planning bonus. You do not complete that bonus to finish this episode.</p>"),
    pick("Is a written inventory the same as an enforceable will?", NO, 1, "A list helps. A will is a legal document with rules.", "Yes. Keep the list, and do not confuse it with a will.")
  ] },
  e15: { no: 15, act: "Protect", title: "When the Storm Actually Comes", beats: [
    story("<p>Eight steps: 1. Make sure people are safe. 2. Take photos. 3. Read the policy. 4. Contact the insurer. 5. Keep the claim number. 6. Track what you send. 7. Compare the offer with the contract. 8. Watch for disaster scams.</p><p>After a storm, do not trust a stranger who demands cash up front. Read <a href='https://www.michigan.gov/difs'>Michigan DIFS</a> before you treat a flyer as official.</p>"),
    { k: "track" },
    { k: "storm" }
  ] },
  e16: { no: 16, act: "Protect", title: "Protect Your Digital Life and Business", beats: [
    story("<p>A homeowners policy usually does not cover a home business. Business tools can include general liability, professional liability, commercial property, business interruption, cyber coverage, a continuity plan, and care for ideas you create. Naming them is not a recommendation to buy each one.</p>"),
    { k: "digital" },
    pick("One device and no backup. Is the digital life prepared?", NO, 1, "A backup you can recover, plus a second lock on the account, is the practice standard here.", "Yes. One copy is not a backup.")
  ] },
  e17: { no: 17, act: "Protect", title: "Build and Protect Your First MVP", beats: [
    story("<p>An MVP is the smallest version that does one job. This one calculates a pretend paycheck and gives every dollar a job. It does not file taxes or sign a contract.</p>"),
    { k: "mvp" },
    { k: "prompt" }
  ] },
  e18: { no: 18, act: "Protect", title: "Prove It and the Cliffhanger", beats: [
    { k: "levee" },
    { k: "score" },
    story("<p><b>The Bridge to Opportunity.</b> Design's Paycheck Translator draws a fictional offer: $10,000 for a business partnership.</p><p>The fine print names exclusive ownership rights, ongoing service duties, performance rules, how it can end, a payment schedule, and who owns the idea.</p><p>A finger hovers over Sign. The question is not the $10,000. The question is what the signature gives away.</p>"),
    { k: "end" }
  ] },
  lab: { no: 12, act: "Tools", title: "Protection and Legacy Lab", beats: [{ k: "storm" }, { k: "lab" }] },
  mission: { no: 18, act: "Yearbook", title: "My Protection and Legacy Playbook", beats: [{ k: "mission" }] }
};
const w5 = R.weeks[4];
Object.assign(w5, {
  ep: "Episode 005", title: "When the Storm Comes", so: "So You Protect What You Build",
  topic: "Insurance, Protection, Estate Planning and Legacy", env: "storm", deliverable: "My Protection and Legacy Playbook",
  power: "What happens if something goes wrong?", belief: "Protecting What I Build Today Preserves The Opportunities I Can Pass On Tomorrow.",
  analogy: "A levee does not stop the rain. It gives the river a place to rise without taking the house.",
  problem: "People buy a low premium, skip the exclusions, and find out during the storm.",
  lanes: "Protection · Money · Legacy", comps: "P02, P03, P04",
  before: [["Insurance covers everything", "I can name what is excluded"], ["The premium is the whole cost", "I can add the deductible"], ["A will controls every account", "I can check beneficiary forms"]],
  opening: [["LEXI", "A possible future. The sky over Rosedale Park turns dark."], ["LEXI", "This story does not assume Design bought the house. The question is the same either way. What happens if something goes wrong?"]],
  daily: ["Every River Needs a Levee", "How Long Could You Survive?", "Read Before You Rely on It", "Who Pays?", "Protect Your Family", "Protect What You Build", "You vs You"],
  playbook: [["01", "Emergency fund", [3]], ["02", "Declarations page", [5]], ["03", "Storm plan", [15]], ["04", "Beneficiaries", [12]], ["05", "Protection playbook", [18]]],
  cliff: [["LEXI", "The storm passes. A new envelope arrives."], ["LEXI", "It offers $10,000 for the Paycheck Translator."], ["LEXI", "The signature line is waiting. The fine print is the real current."]],
  trailer: ["Next time…", "The Bridge to Opportunity.", "A $10,000 offer.", "Would you sign?"]
});
w5.snips = [];
["e01", "e02", "e03", "e04", "e05", "e06", "e07", "e08", "e09", "e10", "e11", "e12", "e13", "e14", "e15", "e16", "e17", "e18"].forEach(function (id) {
  const c = chapters[id];
  w5.snips.push({ no: c.no, title: c.title, t: "lev", id: id });
});
w5.snips.push({ no: 12, title: "Protection and Legacy Lab", t: "lev", id: "lab" });
w5.snips.push({ no: 17, title: "Week 5 Mastery", t: "mastery", id: "mastery" });
w5.snips.push({ no: 18, title: "My Protection and Legacy Playbook", t: "lev", id: "mission" });
const PROMPT = "WEEK 5: BUILD MY FIRST MVP\nBuild a small Paycheck Translator.\nInputs: hours, hourly rate, and total deductions.\nOutputs: gross pay, net pay, and three boxes (needs, personal, savings) that must add up to net pay.\nTest: 20 hours × $15 = $300 gross, minus $45 deductions = $255 net. Boxes $150, $60, and $45 leave $0 unallocated.\nSafety: pretend numbers only. No real pay stub, no account numbers, no contract.\nDo not claim the tool gives insurance, legal, or tax advice.";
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
    const i = T.qi || 0, it = b.items[i];
    if (!it) return null;
    if ((T.qa2 || {})[i] === it.ans) return null;
    return { sel: "[data-opt='" + it.ans + "']" };
  }
  if (b.k === "pick") { if (T.pick === b.ans) return null; return { sel: "[data-opt='" + b.ans + "']" }; }
  if (b.k === "end") { if (T.pick != null) return null; return { sel: "[data-opt='0']" }; }
  if (b.k === "duty") {
    const i = T.di || 0;
    if (i >= b.items.length) return null;
    return { sel: "[data-opt='" + b.items[i].ans + "']" };
  }
  if (b.k === "ho" || b.k === "auto" || b.k === "eob" || b.k === "estate") {
    const rows = b.k === "ho" ? HO : b.k === "auto" ? AUTO : b.k === "eob" ? EOB : DOCS;
    const left = rows.map(function (row) { return row[0]; }).filter(function (x) { return !(T.seen && T.seen[x]); })[0];
    return left ? { sel: "[data-line='" + left + "']" } : null;
  }
  if (b.k === "levee") {
    const left = LEVEE.map(function (_, i) { return i; }).filter(function (i) { return !(T.seen && T.seen["L" + i]); })[0];
    return left == null ? null : { sel: "[data-levee='" + left + "']" };
  }
  if (b.k === "score") {
    const marks = T.marks || {};
    const left = AREAS.map(function (_, i) { return i; }).filter(function (i) { return marks[i] == null; })[0];
    return left == null ? null : { sel: "[data-area='" + left + "'][data-mark='0']" };
  }
  return null;
}
R.levee = { chapters: chapters, mastery: mastery, model: model, legacy: legacy, cents: cents, HO: HO, AUTO: AUTO, EOB: EOB, DOCS: DOCS, LEVEE: LEVEE, AREAS: AREAS, CHECKS: CHECKS, PROMPT: PROMPT, DEFAULTS: DEFAULTS, walk: walk };
})();
