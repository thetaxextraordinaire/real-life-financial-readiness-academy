/* Episode 006 — The Bridge to Opportunity. Fictional offers only. Not for signature. */
(function () {
"use strict";
const R = window.RLRA;
function cents(n) { return Math.round(Number(n) * 100) / 100; }
const DEFAULTS = {
  comp: 10000, expCustom: 1200, expHost: 1200, expTools: 600, expLegal: 800, hours: 200, taxPct: 20,
  signPct: 10, acceptPct: 40, finalPct: 50, preExp: 2200, supportExp: 1600, bizCash: 500,
  empRate: 25, empHrs: 40, empWeeks: 52, conRate: 40, conBill: 30, conExtra: 10, conWeeks: 48, conExp: 10000,
  nilGross: 5000, nilAgent: 10, nilExp: 600, nilTax: 20, nilHours: 40,
  customers: 3, licPrice: 6000, licCost: 1500, licShared: 1000
};
function offer(s) {
  const exp = cents(s.expCustom + s.expHost + s.expTools + s.expLegal);
  const profit = cents(s.comp - exp);
  const hour = s.hours > 0 ? cents(profit / s.hours) : 0;
  const reserve = cents(profit * s.taxPct / 100);
  const after = cents(profit - reserve);
  const sign = cents(s.comp * s.signPct / 100);
  const accept = cents(s.comp * s.acceptPct / 100);
  const fin = cents(s.comp * s.finalPct / 100);
  const position = cents(sign - s.preExp);
  const need = cents(Math.max(0, s.preExp - sign - s.bizCash));
  return { exp: exp, profit: profit, hour: hour, reserve: reserve, after: after, sign: sign, accept: accept, fin: fin, position: position, need: need };
}
function work(s) {
  const wages = cents(s.empRate * s.empHrs * s.empWeeks);
  const rev = cents(s.conRate * s.conBill * s.conWeeks);
  const profit = cents(rev - s.conExp);
  const hrs = (s.conBill + s.conExtra) * s.conWeeks;
  return { wages: wages, rev: rev, profit: profit, hrs: hrs, hour: hrs > 0 ? cents(profit / hrs) : 0 };
}
function nil(s) {
  const agent = cents(s.nilGross * s.nilAgent / 100);
  const pre = cents(s.nilGross - agent - s.nilExp);
  const tax = cents(pre * s.nilTax / 100);
  return { agent: agent, pre: pre, tax: tax, left: cents(pre - tax), hour: s.nilHours > 0 ? cents(pre / s.nilHours) : 0 };
}
function lic(s) {
  const profit = cents(s.customers * s.licPrice - s.customers * s.licCost - s.licShared);
  const one = cents(1 * s.licPrice - 1 * s.licCost - s.licShared);
  const acq = offer(s).profit;
  return { profit: profit, one: one, diff: cents(profit - acq), acq: acq };
}
function legacy() {
  const exp = 2000 + 1200 + 1000 + 800;
  const profit = 12000 - exp;
  const hour = cents(profit / 240);
  const reserve = cents(profit * 0.2);
  const sign = 2000, pre = 3000, cash = 500;
  const gap = pre - sign;
  return { comp: 12000, exp: exp, profit: profit, hour: hour, reserve: reserve, after: cents(profit - reserve), gap: gap, need: gap - cash };
}
function buggyGross(hours, rate) { return cents(hours * Math.trunc(Number(rate))); }
function trueGross(hours, rate) { return cents(hours * Number(rate)); }
const TESTS = [
  { name: "20 hours at $15", hours: 20, rate: 15, expect: 300 },
  { name: "10 hours at $20", hours: 10, rate: 20, expect: 200 },
  { name: "0 hours", hours: 0, rate: 15, expect: 0 },
  { name: "8 hours at $12", hours: 8, rate: 12, expect: 96 },
  { name: "10 hours at $15.50", hours: 10, rate: 15.5, expect: 155 },
  { name: "40 hours at $10", hours: 40, rate: 10, expect: 400 },
  { name: "5 hours at $15", hours: 5, rate: 15, expect: 75 },
  { name: "2 hours at $15.25", hours: 2, rate: 15.25, expect: 30.5 }
];
const base = offer(DEFAULTS);
if (base.exp !== 3800 || base.profit !== 6200 || base.hour !== 31 || base.reserve !== 1240 || base.after !== 4960) throw new Error("EP6 value");
if (cents(6200 / 400) !== 15.5) throw new Error("EP6 hours");
if (base.sign !== 1000 || base.accept !== 4000 || base.fin !== 5000 || base.position !== -1200 || base.need !== 700) throw new Error("EP6 cash");
const W = work(DEFAULTS);
if (W.wages !== 52000 || W.rev !== 57600 || W.profit !== 47600 || W.hrs !== 1920 || W.hour !== 24.79) throw new Error("EP6 work");
const N = nil(DEFAULTS);
if (N.agent !== 500 || N.pre !== 3900 || N.tax !== 780 || N.left !== 3120 || N.hour !== 97.5) throw new Error("EP6 nil");
const G = lic(DEFAULTS);
if (G.profit !== 12500 || G.diff !== 6300 || G.one !== 3500) throw new Error("EP6 lic");
const L = legacy();
if (L.profit !== 7000 || L.hour !== 29.17 || L.reserve !== 1400 || L.after !== 5600 || L.gap !== 1000 || L.need !== 500) throw new Error("EP6 legacy");
if (trueGross(10, 15.5) !== 155 || buggyGross(10, 15.5) !== 150) throw new Error("EP6 bug");
if (TESTS.filter(function (t) { return buggyGross(t.hours, t.rate) !== t.expect; }).length !== 2) throw new Error("EP6 suite");

function pick(q, opts, ans, hint, ok) { return { k: "pick", q: q, opts: opts, ans: ans, hint: hint, ok: ok }; }
function story(html) { return { k: "story", html: html }; }
const NO = ["Yes", "No"];
const RECAP = [
  { q: "You earn $300 and $45 is deducted. What remains?", opts: ["$255", "$300", "$45"], ans: 0 },
  { q: "A $600 purchase is financed as 12 payments of $60. What is the extra cost above $600?", opts: ["$120", "$720", "$60"], ans: 0 },
  { q: "$150 of revenue and $40 of expenses. What is the pre-tax profit?", opts: ["$110", "$150", "$190"], ans: 0 },
  { q: "Which paper summarizes business revenue, expenses, and profit?", opts: ["Profit and loss statement", "A pay stub only", "A lease"], ans: 0 },
  { q: "Does qualifying for a mortgage automatically mean the payment is affordable?", opts: NO, ans: 1 },
  { q: "A covered $6,000 loss has a $1,000 deductible. What does the insurer pay?", opts: ["$5,000", "$6,000", "$1,000"], ans: 0 },
  { q: "$6,000 of reserves and $2,600 of monthly essentials. About how long is the runway?", opts: ["2.3 months", "6 months", "1 month"], ans: 0 },
  { q: "Where do you look to see whether a loss is excluded?", opts: ["The applicable policy and endorsements", "Only the premium", "A credit score"], ans: 0 },
  { q: "What helps protect a digital asset from unwanted access and data loss?", opts: ["Multifactor authentication and recoverable backups", "One device and no backup", "Sharing every code"], ans: 0 },
  { q: "Does a $10,000 offer mean $10,000 of profit?", opts: NO, ans: 1 }
];
const PARTS = [
  [
    ["c1", "1. Parties", "Grand River Solutions LLC and Design River. Fictional names."],
    ["c2", "2. Purpose", "They want the Paycheck Translator and Design's help."],
    ["c3", "3. Effective date", "The day both sides sign. This copy says NOT FOR SIGNATURE."],
    ["c4", "4. Term", "12 months."],
    ["c5", "5. Scope", "The work is described in broad words. Broad can hide extra tasks."],
    ["c6", "6. Deliverables", "A working tool and support. Ask what 'working' means."],
    ["c7", "7. Acceptance", "They decide when the work is accepted. That gate holds back pay."],
    ["c8", "8. Revisions", "Unlimited revisions. More work may not mean more pay."]
  ],
  [
    ["c9", "9. Maximum pay", "$10,000 is the most. It is not a promise you will receive it all on day one."],
    ["c10", "10. Signing payment", "$1,000 when the agreement starts."],
    ["c11", "11. Acceptance payment", "$4,000 after they accept the work."],
    ["c12", "12. Final payment", "$5,000 after 12 months of support."],
    ["c13", "13. Expenses", "Design pays customization, hosting, tools, and admin unless the paper says otherwise."],
    ["c14", "14. Invoices", "He must send a written invoice. No invoice can mean no pay."],
    ["c15", "15. Late pay", "Read what happens if they pay late. This draft is thin."],
    ["c16", "16. Taxes", "The $10,000 is not labeled as wages. A tax reserve is Design's job, not theirs."]
  ],
  [
    ["c17", "17. IP assignment", "Ownership of the tool transfers when he signs, not when the last dollar arrives."],
    ["c18", "18. Exclusivity", "For 24 months he may not offer a similar tool to others."],
    ["c19", "19. Confidentiality", "He must keep their information private."],
    ["c20", "20. Liability", "He may have to cover their losses. Read how wide that promise is."],
    ["c21", "21. Indemnity", "Indemnify means you may pay for their problem."],
    ["c22", "22. Termination", "How either side can end it, and whether unpaid work is still paid."],
    ["c23", "23. Changes", "A change should be in writing. A hallway promise may not count."],
    ["c24", "24. Disputes", "Where a fight is heard, and who pays for that fight."]
  ]
];
const JOB = [
  ["j1", "Employer", "Grand River Engineering"],
  ["j2", "Role", "Junior technician"],
  ["j3", "Pay", "$52,000 a year"],
  ["j4", "Pay cycle", "Biweekly"],
  ["j5", "Bonus", "Up to $5,000. Up to is not a promise."],
  ["j6", "Health", "A plan is offered. Ask the employee cost."],
  ["j7", "Retirement", "A match may be offered. Ask the rules."],
  ["j8", "PTO", "15 days"],
  ["j9", "Place", "Detroit"],
  ["j10", "Hours", "Ask what full time means here"],
  ["j11", "IP", "Work ideas may belong to the employer"],
  ["j12", "Deadline", "5 days to respond"],
  ["j13", "Start", "A future date, not today"],
  ["j14", "Status", "Fictional offer. Not for signature."]
];
const NILF = [
  ["n1", "Brand", "Grand River Athletic Apparel"],
  ["n2", "Athlete", "A fictional student"],
  ["n3", "Pay", "$5,000"],
  ["n4", "Term", "One season"],
  ["n5", "Posts", "A set number. Count them."],
  ["n6", "Likeness", "They want to use the athlete's name and image"],
  ["n7", "School marks", "No school uniform or school logo"],
  ["n8", "Performance pay", "No pay tied to points or wins"],
  ["n9", "Disclosure", "Say when a post is a paid partnership"],
  ["n10", "Exclusivity", "Ask which other brands are blocked"],
  ["n11", "Agent", "A percent can come off the top"],
  ["n12", "School notice", "MHSAA wording on timing should be checked with MHSAA"],
  ["n13", "Status", "Fictional. Not for signature."]
];
const VERIFY = ["Legal name of the business", "An address you can check", "Who is allowed to sign", "The work you must deliver", "When each dollar arrives", "What you give up", "How the deal can end", "A trusted adult has read it"];
const FLAGS = [
  { t: "The most you can be paid is $10,000, but most of it waits.", mark: 1 },
  { t: "Revisions are unlimited and unpaid.", mark: 2 },
  { t: "You assign the idea the moment you sign.", mark: 2 },
  { t: "You may not offer a similar tool for 24 months.", mark: 2 },
  { t: "Either side can end the deal. Unpaid work is unclear.", mark: 1 },
  { t: "The payment dates are written down.", mark: 0 },
  { t: "Sign today or the offer vanishes.", mark: 2 }
];
const AREAS = ["Money", "Time", "Ownership", "Risk", "Alignment", "When cash arrives", "What you give up"];
const mastery = [
  { q: "What is the main skill of this episode?", type: "one", opts: ["Evaluate an offer before accepting it", "Sign the biggest number the same day", "Ignore the fine print"], ans: 0 },
  { q: "What is the maximum contract compensation?", type: "num", ans: 12000 },
  { q: "What are the projected total expenses?", type: "num", ans: 5000 },
  { q: "What is the projected pre-tax profit?", type: "num", ans: 7000 },
  { q: "What is the pre-tax return per hour?", type: "num", ans: 29.17 },
  { q: "What is a 20% reserve on that profit?", type: "num", ans: 1400 },
  { q: "What remains after that modeled tax reserve?", type: "num", ans: 5600 },
  { q: "Cash in before acceptance is $2,000 and costs before acceptance are $3,000. What is the shortfall?", type: "num", ans: 1000 },
  { q: "She has $500 of business cash. How much more funding does that shortfall still need?", type: "num", ans: 500 },
  { q: "What does the scope of work describe?", type: "one", opts: ["Required work and services", "Only the logo", "The tax form"], ans: 0 },
  { q: "Why can unlimited revisions create risk?", type: "one", opts: ["They may increase work without additional compensation", "They always raise the pay", "They cancel the contract"], ans: 0 },
  { q: "What can exclusivity restrict?", type: "one", opts: ["Specified future business opportunities", "The right to read the contract", "A school grade"], ans: 0 },
  { q: "What does an IP assignment do?", type: "one", opts: ["Transfers specified ownership rights", "Keeps every right with the maker", "Files a tax return"], ans: 0 },
  { q: "How is a nonexclusive license different from an assignment?", type: "one", opts: ["It grants specified usage rights without necessarily transferring ownership", "It is the same as a sale", "It deletes the work"], ans: 0 },
  { q: "Which form reports annual employee wages?", type: "one", opts: ["Form W-2", "Only a text message", "A library card"], ans: 0 },
  { q: "If no 1099 arrives, can you ignore reportable business income?", type: "one", opts: ["Yes", "No"], ans: 1 },
  { q: "What should a student-athlete look at before an NIL deal?", type: "one", opts: ["Compensation, rights, obligations, and applicable eligibility requirements", "Only the jersey color", "Only the agent's promise"], ans: 0 },
  { q: "A minor is asked to sign a real commercial agreement. What should happen?", type: "one", opts: ["Involve appropriate trusted adults and qualified professionals", "Sign alone before sunset", "Wire a fee first"], ans: 0 },
  { q: "The calculator shows $250 and the expected result is $255. What should you do?", type: "one", opts: ["Record the defect and investigate it", "Mark the test passed", "Hide the screen"], ans: 0 },
  { q: "A large offer still has unresolved ownership and liability risks. What is the stronger response?", type: "one", opts: ["Investigate, seek appropriate review, and negotiate or decline", "Sign before reading", "Assume the risks are small because the number is large"], ans: 0 }
];
const chapters = {
  e01: { no: 1, act: "Evaluate", title: "Previously on Grand River", beats: [
    story("<p>Downtown Detroit and the river, in a fictional adult story. Design's Paycheck Translator draws a $10,000 partnership offer. They want a signature by the end of the day.</p><p>Weeks 1 through 5 still sit under the offer: $255 left from a paycheck, $120 of extra financing, $110 of profit, a payment that was not the whole housing cost, and a storm that insurance did not fully pay.</p>"),
    pick("What should Design do with a same-day signature demand?", ["Sign fast so the $10,000 does not vanish", "Refuse without reading", "Review, verify, and evaluate first"], 2, "Speed and silence both skip the question. The question is whether the deal is good after you see what you give.", "Yes. Read first. Then decide."),
    { k: "quiz", items: RECAP }
  ] },
  e02: { no: 2, act: "Evaluate", title: "Not Every Bridge Is Your Bridge", beats: [
    story("<p>Five tests: money, time, ownership, risk, and alignment.</p><p>Detroit practice examples, all fictional: a weekend market stall, a repair apprenticeship, a restaurant shift with tips, a campus design job, a waterfront photo permit, and this software partnership.</p>"),
    pick("Is the biggest dollar amount automatically your bridge?", NO, 1, "A big number can cost time, ownership, and future work.", "Yes. Fit matters as much as the headline number.")
  ] },
  e03: { no: 3, act: "Evaluate", title: "A Promise With Responsibilities", beats: [
    story("<p>Before you accept, ask four things: Who is on the other side? What must I do? When am I paid? What do I give up?</p><p>A contract can name parties, dates, scope, pay, the term, duties, acceptance, revisions, expenses, ideas and ownership, exclusivity, secrets, liability, how it ends, changes, disputes, and signatures.</p><p>A minor's real commercial contract needs a parent or guardian and, when it is serious, a qualified professional. These Academy agreements are fictional. Read more at <a href='https://michiganlegalhelp.org'>Michigan Legal Help</a>.</p>"),
    pick("Should a minor sign a real commercial contract alone to finish this lesson?", NO, 1, "This lesson uses pretend paper. A real signature is a different decision.", "Yes. Practice here. Real deals involve a trusted adult.")
  ] },
  e04: { no: 4, act: "Evaluate", title: "Who Are You Doing Business With?", beats: [
    { k: "verify" },
    story("<p>Seven warning lights: a vanishing deadline, a fee before any work, no real name, unlimited free work, ownership that moves on day one, a promise of guaranteed profit, and pressure not to let anyone else read it.</p>"),
    pick("Is a same-day deadline a reason to skip the reading?", NO, 1, "A deadline can be real. It is not a reason to skip the words.", "Yes. Urgency is a flag, not a signature.")
  ] },
  e05: { no: 5, act: "Evaluate", title: "The Contract, Part I", beats: [
    { k: "doc", part: 0 },
    story("<div class=\"cmp\"><p><b>Vague</b><br>\"Help with the app as needed.\"</p><p><b>Clearer</b><br>\"Deliver one paycheck calculator that shows gross, deductions, and net, and fix five named defects.\"</p></div><p>This draft is labeled NOT FOR SIGNATURE.</p>"),
    pick("Does a vague scope protect the person doing the work?", NO, 1, "Vague work can grow. A clear list is easier to price.", "Yes. Name the work.")
  ] },
  e06: { no: 6, act: "Evaluate", title: "The Contract, Part II", beats: [
    { k: "doc", part: 1 },
    pick("Does the $1,000 at signing mean the $10,000 is already in the bank?", NO, 1, "Most of this pay waits for acceptance and for a year of support.", "Yes. Read the schedule, not only the maximum.")
  ] },
  e07: { no: 7, act: "Evaluate", title: "The Contract, Part III", beats: [
    { k: "doc", part: 2 },
    pick("If you assign the idea at signing, do you still own it while you wait to be paid?", NO, 1, "Assignment can move ownership before the last dollar arrives.", "Yes. Ownership and payment are separate sentences.")
  ] },
  e08: { no: 8, act: "Evaluate", title: "What Is the Opportunity Really Worth?", beats: [
    story("<p><b>Why.</b> The headline number is not profit.</p><p><b>How.</b> Profit = pay minus costs. Hourly rate = profit ÷ hours. A tax reserve is a percent of profit, not a filed tax return.</p><p><b>Try.</b></p>"),
    { k: "value" },
    pick("The profit stays $6,200, but the work takes 400 hours. Is the rate still $31 an hour?", ["Yes", "No. It falls to $15.50"], 1, "The same profit spread over more hours is a lower rate.", "Yes. 400 hours changes the rate to $15.50.")
  ] },
  e09: { no: 9, act: "Evaluate", title: "Promised Money Is Not Money Received", beats: [
    story("<p>Promised money and cash in hand are different. Costs can arrive before the big payments.</p>"),
    { k: "cash" }
  ] },
  e10: { no: 10, act: "Evaluate", title: "Your First Employment Offer", beats: [
    { k: "job" },
    story("<div class=\"cmp\"><p><b>Job A</b><br>$52,000 − $3,600 health − $3,000 commute = $45,400.</p><p><b>Job B</b><br>$48,000 − $1,200 health − $600 commute = $46,200, plus a possible $1,920 match and 15 PTO days.</p></div>"),
    pick("Is the higher salary automatically the higher take-home life?", NO, 1, "Health costs, travel, time off, and a match can change the picture.", "Yes. Compare the life, not only the salary line.")
  ] },
  e11: { no: 11, act: "Evaluate", title: "Employee or Independent Contractor?", beats: [
    story("<p>An employee often sees a W-4 and later a W-2. A contractor often sees a W-9 and maybe a 1099. No form does not mean the income is invisible.</p><p>Worker labels can change. A federal classification discussion has pointed at January 22, 2027. Dates move. Check <a href='https://www.irs.gov'>IRS.gov</a> and <a href='https://www.dol.gov'>DOL.gov</a> before you rely on one.</p>"),
    { k: "work" },
    pick("If no 1099 arrives, can reportable contract income be ignored?", NO, 1, "The duty can exist even when a form does not show up.", "Yes. The income can still be reportable.")
  ] },
  e12: { no: 12, act: "Evaluate", title: "Your Name Has Value", beats: [
    story("<p>MHSAA personal branding rules, in plain words: pay should not depend on how you play, school uniforms and logos stay off the ad, and the school is told. MHSAA has used both \"7 days\" and \"7 business days\" in different wording. Verify the current line with <a href='https://www.mhsaa.com'>MHSAA</a>. College athletes also check <a href='https://www.ncaa.org'>NCAA</a> rules. Paid posts should be disclosed. See the <a href='https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking'>FTC endorsement guides</a>.</p>"),
    { k: "nil" },
    { k: "nilcalc" },
    pick("An offer pays $500 per touchdown. Does that fit the MHSAA personal-branding rule described here?", NO, 1, "Pay tied to performance is the conflict this lesson flags. Confirm the live rule with MHSAA.", "Yes. Performance pay is the conflict.")
  ] },
  e13: { no: 13, act: "Evaluate", title: "Who Owns What You Build?", beats: [
    story("<p>One tool can feed three streams: sell it, teach it, or license it. A license can let someone use the work without you giving the work away.</p><p>A transfer of copyright is serious. The U.S. Copyright Office notes that an assignment is a signed writing. This screen is not that writing. Read <a href='https://www.copyright.gov'>copyright.gov</a> when it is real.</p>"),
    { k: "rights" },
    pick("Does a nonexclusive one-year license automatically give away ownership?", NO, 1, "A license can grant use and leave ownership with you. An assignment transfers rights.", "Yes. Read which word the paper uses.")
  ] },
  e14: { no: 14, act: "Evaluate", title: "What Are You Giving Up?", beats: [
    story("<p>Offer A buys the tool for at most $10,000, costs about $3,800, and blocks similar work for 24 months. Offer B is a hypothetical license: $6,000 a customer, $1,500 of cost each, plus $1,000 shared.</p>"),
    { k: "lic" },
    pick("If only one license customer appears, is the paper profit still $12,500?", NO, 1, "One customer is a smaller result. The shared cost still counts.", "Yes. One customer is the $3,500 picture, not the three-customer picture.")
  ] },
  e15: { no: 15, act: "Evaluate", title: "The Art of Asking Better Questions", beats: [
    { k: "flags" },
    { k: "sheet" },
    pick("Does a polite question guarantee they will change the deal?", NO, 1, "They can say yes, no, or offer something else.", "Yes. Asking is not the same as winning.")
  ] },
  e16: { no: 16, act: "Evaluate", title: "Cross, Renegotiate, or Walk Away", beats: [
    story("<p>A.A.V.D.: Ask what the offer claims. Analyze the money, time, and rights. Verify the other side and the math. Decide to accept, negotiate, delay, or decline.</p><p>One critical risk can outweigh a row of green marks.</p>"),
    { k: "score" },
    { k: "end" }
  ] },
  e17: { no: 17, act: "Evaluate", title: "Does Your Technology Actually Work?", beats: [
    story("<p>Seven checks: normal numbers, a zero, a large number, a decimal, a bad input, the net-pay test, and a privacy check. A test you did not run is not a pass.</p>"),
    { k: "qa" },
    { k: "qarep" },
    { k: "prompt" }
  ] },
  e18: { no: 18, act: "Evaluate", title: "Prove It and the Cliffhanger", beats: [
    story("<p>Design's original offer, still fictional: $10,000 maximum, about $3,800 of costs, $6,200 before tax, $31 an hour at 200 hours, and a cash hole before the big payments.</p><p><b>What Happens at the Dam?</b> A different hypothetical arrives: a renegotiated license pays $10,000. Legacy asks, \"Did you put anything aside for taxes?\"</p><p>The next words: W-2, W-9, business expenses, withholding, estimated payments, and Form 1040.</p>")
  ] },
  lab: { no: 12, act: "Tools", title: "Opportunity and Contract Lab", beats: [{ k: "lab" }] },
  mission: { no: 18, act: "Yearbook", title: "My Opportunity Decision Report", beats: [{ k: "mission" }] }
};
const w6 = R.weeks[5];
Object.assign(w6, {
  ep: "Episode 006", title: "The Bridge to Opportunity", so: "So You Evaluate the Deal Before You Cross",
  topic: "Opportunities, Contracts, Negotiation and Ownership", env: "bridge", deliverable: "My Opportunity Decision Report",
  power: "Is this opportunity really a good deal?", belief: "The True Value of an Opportunity Is What I Gain After Understanding What I Give.",
  analogy: "A bridge can carry you. It can also charge a toll you did not see from the shore.",
  problem: "People sign the headline number and discover the costs, the wait, and the rights they gave up.",
  lanes: "Money · Systems · AI", comps: "M03, M09, S07",
  before: [["The biggest number wins", "I can subtract the costs"], ["A deadline means sign now", "I can read before I decide"], ["I built it so I still own it", "I can see what the paper transfers"]],
  opening: [["LEXI", "The offer is $10,000. The signature line is today."], ["LEXI", "The true value is what remains after you understand what you give."]],
  daily: ["Not Every Bridge Is Your Bridge", "Read Before You Sign", "What Is It Really Worth?", "Your Name Has Value", "Protect Your Ownership", "Test What You Build", "You vs You"],
  playbook: [["01", "Verification", [4]], ["02", "Contract", [5, 6, 7]], ["03", "Value", [8]], ["04", "Ownership", [13]], ["05", "Decision report", [18]]],
  cliff: [["LEXI", "A different $10,000 arrives, this time as a license payment."], ["LEXI", "Legacy asks whether any of it was set aside for taxes."]],
  trailer: ["Next time…", "What Happens at the Dam?", "A $10,000 payment.", "Did you set any aside for taxes?"]
});
w6.snips = [];
["e01", "e02", "e03", "e04", "e05", "e06", "e07", "e08", "e09", "e10", "e11", "e12", "e13", "e14", "e15", "e16", "e17", "e18"].forEach(function (id) {
  const c = chapters[id];
  w6.snips.push({ no: c.no, title: c.title, t: "brg", id: id });
});
w6.snips.push({ no: 12, title: "Opportunity and Contract Lab", t: "brg", id: "lab" });
w6.snips.push({ no: 17, title: "Week 6 Mastery", t: "mastery", id: "mastery" });
w6.snips.push({ no: 18, title: "My Opportunity Decision Report", t: "brg", id: "mission" });
const PROMPT = "WEEK 6: TEST MY DIGITAL ASSET\nTest the Paycheck Translator.\nWhole dollars: 20 hours × $15 = $300 gross. Minus $45 = $255 net.\nDecimal: 10 hours × $15.50 must show $155, not $150.\nA failed test stays failed until the math is fixed and the test is run again.\nDo not mark an unrun test as passed.\nPretend numbers only. No real pay stub and no signature.";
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
    if (!it) return null;
    if ((T.qa2 || {})[i] === it.ans) return null;
    return { sel: "[data-opt='" + it.ans + "']" };
  }
  if (b.k === "pick") { if (T.pick === b.ans) return null; return { sel: "[data-opt='" + b.ans + "']" }; }
  if (b.k === "end") { if (T.pick != null) return null; return { sel: "[data-opt='0']" }; }
  if (b.k === "doc") {
    const rows = PARTS[b.part];
    const left = rows.map(function (r) { return r[0]; }).filter(function (x) { return !(T.seen && T.seen[x]); })[0];
    return left ? { sel: "[data-line='" + left + "']" } : null;
  }
  if (b.k === "job" || b.k === "nil") {
    const rows = b.k === "job" ? JOB : NILF;
    const left = rows.map(function (r) { return r[0]; }).filter(function (x) { return !(T.seen && T.seen[x]); })[0];
    return left ? { sel: "[data-line='" + left + "']" } : null;
  }
  if (b.k === "verify") {
    const left = VERIFY.map(function (_, i) { return i; }).filter(function (i) { return !(T.seen && T.seen["V" + i]); })[0];
    return left == null ? null : { sel: "[data-ver='" + left + "']" };
  }
  if (b.k === "flags") {
    const i = FLAGS.findIndex(function (f, n) { return !T.flags || T.flags[n] !== f.mark; });
    return i < 0 ? null : { sel: "[data-flag='" + i + "'][data-mark='" + FLAGS[i].mark + "']" };
  }
  if (b.k === "score") {
    const i = AREAS.findIndex(function (_, n) { return !T.marks || T.marks[n] == null; });
    return i < 0 ? null : { sel: "[data-area='" + i + "'][data-mark='1']" };
  }
  if (b.k === "qa") { if (T.ran) return null; return { sel: "[data-run='1']" }; }
  if (b.k === "qarep") {
    const want = [1, 0, 0, 0];
    const i = want.findIndex(function (w, n) { return !T.qaMark || T.qaMark[n] !== w; });
    return i < 0 ? null : { sel: "[data-qa='" + i + "'][data-st='" + want[i] + "']" };
  }
  if (b.k === "rights") { if (T.right != null) return null; return { sel: "[data-right='2']" }; }
  return null;
}
R.bridge = { chapters: chapters, mastery: mastery, offer: offer, work: work, nil: nil, lic: lic, legacy: legacy, TESTS: TESTS, buggyGross: buggyGross, trueGross: trueGross, PARTS: PARTS, JOB: JOB, NILF: NILF, VERIFY: VERIFY, FLAGS: FLAGS, AREAS: AREAS, PROMPT: PROMPT, DEFAULTS: DEFAULTS, cents: cents, walk: walk };
})();
