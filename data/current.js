/* Episode 002 — The Current That Pulls You Backward.
   Pretend adult-life credit examples. Design in the paycheck story is 16.
   The credit file is a fictional adult, Design River. Not a reason for a minor to borrow. */
(function () {
"use strict";
const R = window.RLRA;
function cents(n) { return Math.round(Number(n) * 100) / 100; }
function amortize(bal, apr, pmt) {
  const r = apr / 12;
  if (!(bal > 0) || !(pmt > 0)) return { ok: false, months: 0, interest: 0, total: bal };
  if (pmt <= bal * r + 0.001) return { ok: false, months: 0, interest: 0, total: bal };
  let b = bal, interest = 0, months = 0;
  while (b > 0.005 && months < 600) {
    const int = b * r;
    if (pmt >= b + int) { interest += int; months++; b = 0; break; }
    b = b + int - pmt;
    interest += int;
    months++;
  }
  return { ok: b <= 0.005, months: months, interest: cents(interest), total: cents(bal + interest) };
}
function util(bal, lim) { return lim > 0 ? Math.round(bal / lim * 1000) / 10 : 0; }
const a40 = amortize(1000, 0.24, 40), a80 = amortize(1000, 0.24, 80);
if (a40.months !== 36 || a40.interest !== 400.11) throw new Error("EP2 amort 40");
if (a80.months !== 15 || cents(a40.interest - a80.interest) !== 237.72 || a40.months - a80.months !== 21) throw new Error("EP2 amort 80");
if (util(600, 2000) !== 30 || util(900, 1000) !== 90 || util(1500, 3000) !== 50) throw new Error("EP2 util design");
if (util(750, 3000) !== 25 || util(1000, 2000) !== 50 || util(1750, 5000) !== 35 || util(2000, 2000) !== 100) throw new Error("EP2 util legacy");
if (cents(60 * 12) !== 720 || cents(720 - 600) !== 120) throw new Error("EP2 offer A");
if (cents(40 * 24) !== 960 || cents(960 - 600) !== 360) throw new Error("EP2 offer B");
if (Math.ceil(600 / 45) !== 14) throw new Error("EP2 weeks");
if (cents(85 * 12 + 25) !== 1045 || cents(55 * 24) !== 1320 || cents(2000 - 1600 - 150 - 100) !== 150) throw new Error("EP2 mission");

const REPORT = [
  ["who", "1. Personal information", "Names: Design River and D. River. The number shown is XXX-XX-0000, a placeholder, not a real Social Security number. Addresses: Grand River Ave, Detroit; Rosedale Park, Detroit; and an unknown address in another state. Employer: Grand River Market. Check that every name and address is really his."],
  ["acct", "2. Account information", "Each account is a tradeline. It can show who owns it, the limit, the balance, and how payments were reported."],
  ["good", "3. Satisfactory accounts", "A closed March 2029 auto loan shows a $0 balance and Paid as agreed. A closed account can stay on the file. That is often normal."],
  ["late", "4. Accounts with adverse information", "Grand River Credit Card XXXX-1001: revolving, individual, opened June 2031, limit $2,000, balance $600, high balance $1,400, past due $0, status Current. July to December: OK, OK, 30, OK, OK, OK. The September 2032 30-day mark is disputed. Metro Retail Card: limit $1,000, balance $900, current."],
  ["col", "5. Collections", "An unknown telecom company shows a $350 balance. If he does not know this debt, he should verify it before paying."],
  ["pub", "6. Public records", "Bankruptcy fields include filing date, court, chapter, status, and disposition date. This practice file has none. A public record is information, not a judgment of someone's character."],
  ["hard", "7. Regular inquiries", "A hard inquiry: Unknown lender, October 2032. A hard inquiry usually happens when someone applies for credit."],
  ["promo", "8. Promotional inquiries", "A soft inquiry: a prescreened credit offer. Soft inquiries do not come from an application he made."],
  ["review", "9. Account review inquiries", "A soft inquiry from a lender he already has, plus his own report check. Checking your own file is a soft inquiry."],
  ["stmt", "10. Consumer statement", "A short note he can ask the bureau to add. It does not erase a line."],
  ["rights", "11. Summary of rights", "He can get free reports at AnnualCreditReport.com, dispute mistakes, and place a freeze. This page is a practice copy of those ideas."]
];
function pick(q, opts, ans, hint, ok) { return { k: "pick", q: q, opts: opts, ans: ans, hint: hint, ok: ok }; }
function story(html) { return { k: "story", html: html }; }
const NO = ["Yes", "No"];

const chapters = {
  d01: { no: 1, act: "Act I", title: "Previously on Grand River", beats: [
    { k: "flash" },
    { k: "recap" }
  ] },
  d02: { no: 2, act: "Act I", title: "Today's Purchase. Tomorrow's Paycheck.", beats: [
    story("<p>Credit is the ability to borrow under agreed rules. Debt is money you still owe. The creditor lends. The borrower owes. Collateral is something the lender can claim. Default means the agreement was not kept.</p><p>Design is 16 in the paycheck story. This chapter is practice. It is not an instruction for a minor to borrow.</p>"),
    pick("You pay for a snack with money already in your pocket. What is that?", ["Spending money you already have", "Borrowing future money"], 0, "The money was already yours. Nothing is left to repay.", "Yes. That spends money you already have."),
    pick("You take the $600 item and agree to pay $60 a month. What is that?", ["Spending money you already have", "Borrowing future money"], 1, "The monthly promise uses pay you have not received yet.", "Yes. That payment is a claim on future pay.")
  ] },
  d03: { no: 3, act: "Act I", title: "Not All Borrowing Is the Same", beats: [
    story("<p>Revolving credit, like a card, can be used again as you pay it down. An installment loan has a set number of payments. Secured borrowing has collateral. Unsecured borrowing does not. Buy now, pay later is still a payment plan. A student loan is borrowing for school and must be repaid.</p><div class=\"cmp\"><p><b>Debit card</b><br>Usually spends money you already have.</p><p><b>Credit card</b><br>Borrows money you pay back later.</p></div>"),
    pick("Does a regular debit-card purchase generally build a credit history?", NO, 1, "A debit card usually spends money already in the account. It is not a loan the bureaus record.", "Yes. A regular debit purchase generally does not build credit history.")
  ] },
  d04: { no: 4, act: "Act I", title: "The Price of Borrowed Money", beats: [
    story("<p>Principal is the amount borrowed. Interest is the charge for borrowing. Fees are extra charges. The finance charge is the cost of borrowing. Total repayment is everything you pay back.</p>"),
    { k: "cost" },
    pick("The practice shows $120 more than the $600 price. Is that $120 the APR?", NO, 1, "$120 is extra dollars paid. An APR is a yearly rate, not that dollar gap.", "Yes. $120 is 20% of the cash price in this example. It is not a 20% APR.")
  ] },
  d05: { no: 5, act: "Act II", title: "What Does APR Really Mean?", beats: [
    story("<p>The interest rate is the charge on the balance. APR is the annual percentage rate, a yearly way to state the cost. The monthly payment is one bill. The term is how long you pay. The total dollar cost is every dollar you pay minus the cash price.</p><p>Truth in Lending disclosures can show the APR, the finance charge, the amount financed, and the total of payments. Read those, not just the monthly bill.</p><div class=\"cmp\"><p><b>Offer A</b><br>$60 a month × 12 = $720. Borrowing cost $120.</p><p><b>Offer B</b><br>$40 a month × 24 = $960. Borrowing cost $360. The bill is $20 less each month, and the total is $240 more.</p></div>"),
    pick("Does the lowest monthly payment automatically mean the lowest borrowing cost?", NO, 1, "A smaller bill can last longer and add up to more.", "Yes. Offer B is $20 less each month and $240 more overall.")
  ] },
  d06: { no: 6, act: "Act II", title: "The Minimum Payment Trap", beats: [
    { k: "amort" },
    story("<article class=\"phone-doc\" aria-label=\"Practice credit card statement\"><header class=\"phone-doc-h\"><b>Grand River Card statement</b><span>Educational simulation · Not a real bill</span></header><p class=\"phone-note\">Statement balance $1,000 · Current balance $1,000 · Minimum payment $40 · Due date the 15th · Credit limit $2,000 · Interest charged this cycle: see the simulator · Minimum-payment warning: paying only the minimum makes the debt last longer · Grace period: new purchases may avoid interest if the full statement balance is paid by the due date.</p></article>"),
    pick("Does paying only the smaller amount usually cost less in the end?", NO, 1, "Look at the interest total, not just this month's bill.", "Yes. The smaller payment can cost more interest and take longer.")
  ] },
  d07: { no: 7, act: "Act II", title: "Can I Actually Afford This?", beats: [
    story("<p>Week 1 plan for the practice paycheck: $255 net, $150 needs, $60 personal, $45 savings.</p><p>$60 a month × 12 = $720 a year. $720 ÷ 52 weeks is about $13.85 a week. Do not compare a weekly paycheck directly to a monthly bill.</p>"),
    { k: "save" },
    pick("Should the $45 a week for this purchase also be the emergency fund?", NO, 1, "One dollar cannot do two jobs. A surprise bill and this purchase are different jobs.", "Yes. Keep the emergency fund separate from this purchase goal.")
  ] },
  d08: { no: 8, act: "Act II", title: "Your Financial Report Card", beats: [
    story("<p>A credit report is the file. A credit score is a number made from a report. Scores often range from 300 to 850, and there is more than one model. A free report usually does not include a score.</p><p>Sort the ideas: the file is the report. The number is the score.</p>"),
    pick("Does having no credit history automatically mean a bad credit score?", NO, 1, "No history means there is little to score. That is not the same as a long file of missed payments.", "Yes. No history is not the same thing as a bad score.")
  ] },
  d09: { no: 9, act: "Act II", title: "Who Keeps Your Financial Records?", beats: [
    story("<p>Three nationwide companies keep these files: Equifax, Experian, and TransUnion. Lenders and others send information in. The files are not always identical.</p>"),
    pick("An account is on the Equifax file but not on TransUnion. Does that automatically mean fraud?", NO, 1, "The companies do not always hold the same list. A missing line can be a timing or reporting difference.", "Yes. Different files are not automatic proof of fraud.")
  ] },
  d10: { no: 10, act: "Act III", title: "Is This Really You?", beats: [
    { k: "report", only: "who" },
    pick("Does living in Detroit, or a ZIP code, directly set a FICO score?", NO, 1, "The score models use the credit file, not your ZIP code as the score itself.", "Yes. A city or ZIP code does not directly set the score.")
  ] },
  d11: { no: 11, act: "Act III", title: "Follow Your Financial History", beats: [
    { k: "trade" },
    pick("Does a $0 balance mean the account automatically disappears?", NO, 1, "A closed or paid account can stay on the file for years.", "Yes. A $0 balance does not erase the tradeline.")
  ] },
  d12: { no: 12, act: "Act III", title: "When the Current Gets Rough", beats: [
    story("<p>Status words: Current, Paid as agreed, Closed, 30, 60, or 90 days late, Collection, Charge-off, Settled, Discharged.</p><p>Many negative items can be reported for about 7 years. Some bankruptcy information can last up to 10 years. Accounts in good standing that are closed can stay up to about 10 years. Hard inquiries can stay up to about 2 years.</p>"),
    pick("A paid-off 2029 auto loan still shows in 2032. Is that automatically a mistake?", NO, 1, "A closed loan that was paid as agreed can remain. Check that the status is right.", "Yes. A closed, paid loan can still be listed.")
  ] },
  d13: { no: 13, act: "Act III", title: "What the Public Record Reveals", beats: [
    story("<p>A bankruptcy line can show the filing date, the court, the chapter, the status, and the disposition date. It is a public record. It is not a grade of someone's worth.</p><p>This practice file has no bankruptcy.</p>"),
    pick("Can some bankruptcy information stay on a report for up to 10 years?", ["Yes", "No"], 0, "The time limit is not the same for every item. Some bankruptcy records last longer than 7 years.", "Yes. Certain bankruptcy information can remain for up to 10 years.")
  ] },
  d14: { no: 14, act: "Act III", title: "Who Has Been Looking at Your Credit?", beats: [
    story("<p>A hard inquiry usually comes from an application. A soft inquiry can be a promotion, a review by a lender you already have, or you checking your own file. For some mortgage, auto, and student-loan shopping, similar hard inquiries in about 14 to 45 days may be treated as one for scoring. That window is not a promise for every kind of credit.</p>"),
    pick("You check your own report. What kind of inquiry is that?", ["Hard", "Soft"], 1, "Looking at your own file is not an application for new credit.", "Yes. Your own check is a soft inquiry."),
    pick("You apply for a new card. What kind of inquiry is that usually?", ["Hard", "Soft"], 0, "An application usually lets the lender look in a way that can be a hard inquiry.", "Yes. A new card application is usually a hard inquiry."),
    pick("A lender you already have reviews your account. What kind of inquiry is that usually?", ["Hard", "Soft"], 1, "A routine review by a current lender is not the same as a new application.", "Yes. That review is usually soft."),
    pick("You apply for an auto loan. What kind of inquiry is that usually?", ["Hard", "Soft"], 0, "Applying for a loan usually creates a hard inquiry.", "Yes. An auto-loan application is usually a hard inquiry."),
    pick("A company prescreens you for a promotion. What kind of inquiry is that?", ["Hard", "Soft"], 1, "A prescreened offer is not an application you signed.", "Yes. A promotional prescreen is a soft inquiry.")
  ] },
  d15: { no: 15, act: "Act IV", title: "Understanding Your Credit Score", beats: [
    story("<p>One common FICO grouping, not a promise of your score: payment history about 35%, amounts owed about 30%, length of history about 15%, new credit about 10%, credit mix about 10%.</p><p>Ranges people often see: Poor 300–579, Fair 580–669, Good 670–739, Very good 740–799, Exceptional 800–850. Models differ. This lesson does not promise a point increase.</p>"),
    { k: "util" },
    pick("A card has a $2,000 balance and a $2,000 limit. What is the utilization?", ["30%", "50%", "100%"], 2, "Divide the balance by the limit. There is no special cutoff that makes this a different kind of math.", "Yes. $2,000 ÷ $2,000 = 100%. There is no universal 30% rule that changes this arithmetic.")
  ] },
  d16: { no: 16, act: "Act IV", title: "Find the Leak: Credit Detective", beats: [
    pick("Line A: Closed 2029 auto loan, $0, paid as agreed.", ["Normal reporting", "Monitor / financial concern", "Investigate"], 0, "A closed loan that was paid as agreed can stay on the file.", "Yes. That listing can be normal."),
    pick("Line B: A card he recognizes, balance $2,000 on a $2,000 limit.", ["Normal reporting", "Monitor / financial concern", "Investigate"], 1, "He knows the card. The full limit is in use. That is a money concern, not automatically a stranger's fraud.", "Yes. Watch that balance. It is a financial concern."),
    pick("Line C: Hard inquiry from an unknown lender, October 2032.", ["Normal reporting", "Monitor / financial concern", "Investigate"], 2, "He does not know this lender. A hard inquiry he did not make needs a closer look.", "Yes. An unknown hard inquiry should be investigated."),
    pick("Line D: An address in another state that he does not know.", ["Normal reporting", "Monitor / financial concern", "Investigate"], 2, "An address he never used does not belong quietly on the file.", "Yes. An unknown address should be investigated."),
    pick("Line E: A 30-day late mark, and he has proof the payment was on time.", ["Normal reporting", "Monitor / financial concern", "Investigate"], 2, "If his proof says the payment was on time, the late mark may be wrong.", "Yes. A late mark that fights his proof should be investigated."),
    pick("Line F: A promotional prescreened inquiry.", ["Normal reporting", "Monitor / financial concern", "Investigate"], 0, "A prescreened offer is a soft look, not an application he made.", "Yes. That kind of inquiry can be normal."),
    pick("Line G: A card he recognizes, $900 balance on a $1,000 limit, current.", ["Normal reporting", "Monitor / financial concern", "Investigate"], 1, "He knows the card and it is current. Most of the limit is in use.", "Yes. That is a balance to monitor, not automatic fraud."),
    pick("Line H: A $350 collection from a telecom company he does not know.", ["Normal reporting", "Monitor / financial concern", "Investigate"], 2, "Do not pay a collector he cannot identify. Verify it first.", "Yes. An unknown collection should be investigated."),
    pick("Line I: He requested his own report yesterday.", ["Normal reporting", "Monitor / financial concern", "Investigate"], 0, "Checking your own file is a soft inquiry.", "Yes. His own request can be normal."),
    pick("Line J: An open loan he knows, $800, and a recent payment is not on the file yet.", ["Normal reporting", "Monitor / financial concern", "Investigate"], 0, "Reports are not instant. A payment he made can take time to show.", "Yes. A lag on a known loan can be normal.")
  ] },
  d17: { no: 17, act: "Act IV", title: "Fix the Plan. Protect Your Credit.", beats: [
    story("<p>This credit file is an adult-life simulation years after Design's age-16 paycheck in January 2027. It is not that teen's file.</p><p>Five steps when a line looks wrong: 1. Get the report. 2. Gather proof. 3. Dispute with the bureau and the company that reported it. 4. Read the result. 5. Keep your papers.</p><p>Practice letter, not a real mailing: Design River disputes the September 2032 late mark on account XXXX-1001. He encloses proof the payment was on time. He asks them to investigate and correct the file. A dispute is often investigated in about 30 days, and some cases can take up to 45 days.</p><div class=\"cmp\"><p><b>Freeze</b><br>Restricts many new accounts. He can lift it when he wants to apply.</p><p><b>Fraud alert</b><br>Asks lenders to take extra steps to confirm identity. It does not lock new accounts the way a freeze can.</p><p><b>Dispute</b><br>Asks for an investigation of a line he believes is wrong. Do not dispute a line that is accurate.</p></div><p>Official places: AnnualCreditReport.com, each bureau's freeze and dispute pages, IdentityTheft.gov, and the Consumer Financial Protection Bureau. A parent can ask about a freeze for a child under 18. Card rules for people under 21 are stricter. This lesson does not tell a minor to open credit.</p>"),
    pick("Which tool is meant to restrict new accounts from being opened?", ["A fraud alert only", "A credit freeze", "Disputing an accurate late payment"], 1, "One of these locks most new credit. An alert asks for a check. A dispute is for a wrong line.", "Yes. A credit freeze is the tool that restricts new-account access.")
  ] },
  d18: { no: 18, act: "Act IV", title: "Build the Legacy", beats: [
    { k: "decide" },
    { k: "audience" },
    story("<p><b>Next time: One River. Multiple Streams.</b></p><p>They can ask what a payment costs. The next question is different. What if a paycheck is not the only stream of money?</p>")
  ] },
  lab: { no: 12, act: "Tools", title: "Grand River Credit and Debt Lab", beats: [{ k: "lab" }] },
  mission: { no: 18, act: "Yearbook", title: "My Credit and Debt Decision Plan", beats: [{ k: "mission" }] }
};
const RECAP = [
  { q: "Design worked 20 hours at $15 an hour. What was gross pay?", opts: ["$255", "$300", "$45"], ans: 1 },
  { q: "He earned $300 and $45 was deducted. What was net pay?", opts: ["$300", "$255", "$345"], ans: 1 },
  { q: "Which form gives federal income-tax withholding instructions?", opts: ["W-2", "W-4", "I-9"], ans: 1 },
  { q: "Which amount should an ordinary paycheck plan use?", opts: ["Gross earnings", "Net earnings"], ans: 1 },
  { q: "He planned $150 needs, $60 wants, and $45 savings from $255. How much was unallocated?", opts: ["$45", "$0", "$150"], ans: 1 },
  { q: "He worked 20 hours. Payroll recorded 18 at $15. How much gross pay is missing?", opts: ["$15", "$30", "$300"], ans: 1 },
  { q: "He takes home $255 a week. A new $60 monthly payment is…", opts: ["Free money", "A gift", "A commitment against future available money"], ans: 2 }
];
const mastery = [
  { q: "What are the four core parts of a credit report?", type: "one", opts: ["Personal information, accounts, negative information, and inquiries", "Only the score and the bank name", "Taxes, insurance, and a will"], ans: 0 },
  { q: "Name the three nationwide credit bureaus.", type: "one", opts: ["Equifax, Experian, and TransUnion", "The IRS, a state tax office, and a city treasurer", "Only the lender you pay"], ans: 0 },
  { q: "An address on the file is not hers. What should she do first?", type: "one", opts: ["Ignore it", "Verify and investigate it", "Pay a fee to a stranger who calls"], ans: 1 },
  { q: "Card A is $750 on a $3,000 limit. What is the utilization?", type: "num", ans: 25 },
  { q: "Card B is $1,000 on a $2,000 limit. What is the utilization?", type: "num", ans: 50 },
  { q: "The two cards together are $1,750 on $5,000. What is the combined utilization?", type: "num", ans: 35 },
  { q: "A closed auto loan from 2024 shows $0 and paid as agreed. Is that automatically an error?", type: "one", opts: ["Yes", "No"], ans: 1 },
  { q: "A late payment looks wrong, and she has proof it was on time. What should she do?", type: "one", opts: ["Ignore the proof", "Gather evidence and submit a dispute", "Dispute every true line too"], ans: 1 },
  { q: "She does not know a collection on the file. What is a sound first step?", type: "one", opts: ["Pay it immediately to a caller", "Verify the debt and the relevant information", "Send her password"], ans: 1 },
  { q: "She checked her own report. What kind of inquiry is that?", type: "one", opts: ["Hard inquiry", "Soft inquiry"], ans: 1 },
  { q: "About how long can many negative items be reported?", type: "one", opts: ["Seven years", "Forever", "One month"], ans: 0 },
  { q: "About how long can certain bankruptcy information be reported?", type: "one", opts: ["Up to ten years", "One year", "It can never appear"], ans: 0 },
  { q: "In the common FICO grouping in this lesson, which piece is the largest share?", type: "one", opts: ["Payment history", "Credit mix", "New credit"], ans: 0 },
  { q: "What does APR stand for?", type: "one", opts: ["Annual percentage rate", "Automatic payment receipt", "Average purchase return"], ans: 0 },
  { q: "Twelve payments of $60. What is the total repayment?", type: "num", ans: 720 },
  { q: "That total is for a $600 item. How many dollars are above the cash price?", type: "num", ans: 120 },
  { q: "Does $40 a month automatically cost less overall than $60 a month?", type: "one", opts: ["Yes", "No"], ans: 1 },
  { q: "How many weeks does it take to save $600 at $45 a week? Round up to a whole week.", type: "num", ans: 14 },
  { q: "Which tool restricts many new accounts from being opened?", type: "one", opts: ["A credit freeze", "A promotional inquiry", "A consumer statement alone"], ans: 0 },
  { q: "About how long does a dispute investigation usually take?", type: "one", opts: ["Usually 30 days, and up to 45 days in some cases", "One afternoon", "Ten years"], ans: 0 }
];
if (mastery.length !== 20 || RECAP.length !== 7) throw new Error("EP2 counts");

const w2 = R.weeks[1];
w2.deliverable = "My Credit and Debt Decision Plan";
w2.snips = [];
["d01", "d02", "d03", "d04", "d05", "d06", "d07", "d08", "d09", "d10", "d11", "d12", "d13", "d14", "d15", "d16", "d17", "d18"].forEach(function (id) {
  const c = chapters[id];
  w2.snips.push({ no: c.no, title: c.title, t: "cur", id: id });
});
w2.snips.push({ no: 12, title: "Grand River Credit and Debt Lab", t: "cur", id: "lab" });
w2.snips.push({ no: 17, title: "Week 2 Mastery", t: "mastery", id: "mastery" });
w2.snips.push({ no: 18, title: "My Credit and Debt Decision Plan", t: "cur", id: "mission" });

function walk(id, T) {
  T = T || {};
  if (id === "mastery") {
    if (T.done) return null;
    const k = T.k || 0;
    if (k >= mastery.length) return null;
    const it = mastery[k], a = (T.qa || {})[k];
    if (it.type === "num") { if (Number(a) === it.ans) return null; return { fill: "#gnum", value: String(it.ans) }; }
    if (a === it.ans) return null;
    return { sel: "[data-opt='" + it.ans + "']" };
  }
  const ch = chapters[id];
  if (!ch) return null;
  const b = ch.beats[Math.min(T.step || 0, ch.beats.length - 1)];
  if (!b) return null;
  if (b.k === "recap") {
    if (T.rpass) return null;
    if (T.rdone && !T.rpass) return { sel: "#mainBtn" };
    const i = T.ri || 0, it = RECAP[i], a = (T.ra || {})[i];
    if (a === it.ans) return null;
    return { sel: "[data-opt='" + it.ans + "']" };
  }
  if (b.k === "pick") { if (T.pick === b.ans) return null; return { sel: "[data-opt='" + b.ans + "']" }; }
  if (b.k === "report") {
    const left = REPORT.filter(function (s) { return !(T.seen && T.seen[s[0]]); })[0];
    return left ? { sel: "[data-line='" + left[0] + "']" } : null;
  }
  if (b.k === "decide") { if (T.pick === 0 || T.pick === 1 || T.pick === 2 || T.pick === 3) return null; return { sel: "[data-opt='0']" }; }
  return null;
}
R.current = { chapters: chapters, mastery: mastery, RECAP: RECAP, REPORT: REPORT, amortize: amortize, util: util, cents: cents, walk: walk };
})();
