/* The Grand River Method — Episode 001 content and deterministic math.
   Pretend dollars only. Income-tax amounts on the stub are teaching inputs. */
(function () {
"use strict";
const R = window.RLRA;
function cents(n) { return Math.round(Number(n) * 100) / 100; }
function fica(gross) {
  const ss = cents(gross * 0.062), med = cents(gross * 0.0145);
  return { ss: ss, med: med, total: cents(ss + med) };
}
function withOt(hours, rate) {
  const regH = Math.min(hours, 40), otH = Math.max(0, hours - 40);
  const reg = cents(regH * rate), ot = cents(otH * rate * 1.5);
  return { regH: regH, otH: otH, reg: reg, ot: ot, gross: cents(reg + ot) };
}
function ytd(checks) {
  const n = Math.max(0, checks | 0);
  return { n: n, gross: cents(300 * n), ded: cents(45 * n), net: cents(255 * n) };
}
const DESIGN = {
  employer: "GRAND RIVER MARKET", place: "Detroit, Michigan · Fictional employer",
  employee: "Design", empId: "001", period: "Jan. 4–10, 2027", date: "Jan. 15, 2027",
  freq: "Weekly", method: "Direct deposit",
  regH: 20, regR: 15, reg: 300, otH: 0, otR: 22.5, ot: 0, gross: 300,
  rows: [["fed", "Federal income tax", 5], ["ss", "Social Security (6.2%)", 18.6], ["med", "Medicare (1.45%)", 4.35], ["mi", "Michigan income tax", 9.85], ["det", "Detroit income tax", 7.2], ["oth", "Other deductions", 0]],
  ded: 45, net: 255, ytdG: 300, ytdN: 255
};
const LEGACY = {
  employer: "ROSEDALE COMMUNITY MARKET", place: "Fictional Detroit employer",
  employee: "Legacy", empId: "014", period: "Jan. 11–17, 2027", date: "Jan. 22, 2027",
  freq: "Weekly", method: "Direct deposit",
  regH: 25, regR: 16, reg: 400, otH: 0, otR: 24, ot: 0, gross: 400,
  rows: [["fed", "Federal income tax", 10], ["ss", "Social Security (6.2%)", 24.8], ["med", "Medicare (1.45%)", 5.8], ["mi", "Michigan income tax", 9.8], ["det", "Detroit income tax", 9.6]],
  ded: 60, net: 340, hideDed: true, hideNet: true
};
const SECTIONS = [
  ["who", "Employee and employer"], ["period", "Pay period"], ["date", "Pay date"], ["hours", "Hours"],
  ["rate", "Rate"], ["gross", "Gross"], ["ded", "Deductions"], ["net", "Net"], ["ytd", "YTD"], ["method", "Payment method"]
];
const MEANS = {
  who: "This names who did the work and who paid them.",
  period: "The pay period is the days this paycheck covers. It is not the day you get paid.",
  date: "The pay date is the day the money is sent. It comes after the pay period.",
  hours: "Hours are how long you worked in this pay period.",
  rate: "The rate is the dollars you earn for one hour.",
  gross: "Gross pay is hours times rate, before anything is taken out.",
  ded: "Deductions are dollars taken out of gross pay.",
  net: "Net pay is what is left. Gross minus deductions.",
  ytd: "YTD means year-to-date: the total since January 1.",
  method: "The payment method is how the money arrives, like a direct deposit."
};
const DISC = "EDUCATIONAL SIMULATION ONLY. NOT A REAL PAYROLL DOCUMENT. Income tax withholding amounts are fictional teaching inputs. Social Security (6.2%) and Medicare (1.45%) use ordinary employee rates.";
function pick(q, opts, ans, hint, ok, before) { return { k: "pick", before: before || "", q: q, opts: opts, ans: ans, hint: hint, ok: ok }; }
function story(html) { return { k: "story", html: html }; }

const BANNER = "EDUCATIONAL SIMULATION ONLY — NEVER ENTER A REAL SSN";
const PAPERS = {
  i9: { title: "Form I-9", sub: "Employment Eligibility Verification · OMB 1615-0047 · Expires 05/31/2027 · Training copy", parts: [
    ["i9-notice", "Anti-discrimination notice", "You choose which documents to show", "The employee chooses which acceptable documents to show. The employer cannot demand one specific document."],
    ["i9-s1", "Section 1 · Your information", "Design · Detroit, MI · XXX-XX-0000", "Section 1 is the employee's name, address, date of birth, Social Security number, and email or phone. Fill it no later than the first day of work, and not before you accept the job."],
    ["i9-attest", "Section 1 · Attestation", "Status boxes 1 to 4 · Sign and date", "You check one box for citizenship or immigration status, then sign and date. This says the information is true."],
    ["i9-s2", "Section 2 · Employer review", "Original documents · Within 3 business days", "The employer looks at your original documents and completes Section 2 within 3 business days of your start date."],
    ["i9-a", "List A", "Proves identity and work authorization", "List A proves both who you are and that you may work. A U.S. passport is one example. If you use List A, you do not also need List B and List C."],
    ["i9-bc", "List B and List C", "Identity plus work authorization", "List B proves identity, such as a state driver's license or ID. List C proves work authorization, such as a Social Security card or a birth certificate. Use one from each list if you do not use List A."]
  ] },
  w4: { title: "Form W-4", sub: "Employee's Withholding Certificate · 2026 · OMB 1545-0074 · Training copy", parts: [
    ["w4-s1", "Step 1 · Personal information", "Design · Detroit, MI · XXX-XX-0000 · Single", "Step 1 is your name, address, Social Security number, and filing status. Design checks Single or Married filing separately."],
    ["w4-s2", "Step 2 · Multiple jobs", "Blank · Design has one job", "Step 2 is for more than one job, or a spouse who also works. One job can leave this step blank."],
    ["w4-s3", "Step 3 · Dependents and credits", "No dependents on this practice form", "Step 3 is where you claim dependents and other credits. Those credits can lower the tax held out of each paycheck."],
    ["w4-s4", "Step 4 · Other adjustments", "Other income, deductions, extra withholding", "Step 4 is for other income, deductions, and any extra tax you want held back. Extra withholding makes the paycheck smaller."],
    ["w4-s5", "Step 5 · Sign here", "Design · March 1, 2026", "Step 5 is your signature and the date. Give this form to your employer, not to the IRS."],
    ["w4-emp", "Employers only", "The employer keeps this section", "The employer fills in their own information. You do not send this practice copy to the IRS."]
  ] },
  mi: { title: "Form MI-W4", sub: "Michigan withholding exemption certificate · Rev. 12-20 · Training copy", parts: [
    ["mi-who", "Employee information", "Design · Detroit, MI · XXX-XX-0000", "This block is your name, address, and Social Security number for Michigan withholding."],
    ["mi-hire", "New hire date", "First day at the Grand River store", "The new-hire date tells Michigan when this job started."],
    ["mi-l6", "Line 6 · Exemptions", "Personal and dependent exemptions", "Line 6 is the number of personal and dependent exemptions. More exemptions can mean less Michigan tax held back."],
    ["mi-l7", "Line 7 · Extra withholding", "Extra Michigan tax, if you ask for it", "Line 7 is extra Michigan tax you want taken out of each paycheck."],
    ["mi-l8", "Line 8 · Exemption claim", "Claim only if you truly qualify", "Line 8 is for someone who claims to be exempt from Michigan withholding. Do not claim it unless you qualify."],
    ["mi-sign", "Line 9 and employer", "Employee signs · Employer completes the rest", "Line 9 is your signature. The employer section is for the business, not for you to send to the state yourself."]
  ] },
  dw: { title: "Form DW-4", sub: "City of Detroit withholding certificate · Training copy", parts: [
    ["dw-who", "Name, SSN, and address", "Design · Detroit, MI · XXX-XX-0000", "The top is who you are and where you live for Detroit income tax."],
    ["dw-place", "Where you work", "Grand River, Detroit · Earnings in the city", "This part names the main place you work and the share of pay earned in Detroit. Design works in the city."],
    ["dw-ex", "Lines 4 to 7 · Exemptions", "Withholding exemptions for the city", "These lines are the exemptions that change how much Detroit tax is held back."],
    ["dw-sign", "Signature and date", "Design · March 1, 2026", "You sign and date the form so the employer can withhold Detroit tax."]
  ] }
};
const chapters = {
  c01: { no: 1, act: "Act I", title: "Where the River Begins", beats: [
    story("<p class=\"quote-ad\"><b>Adriane Mayes and Enyka Gaines</b></p><p>Adriane Mayes and Enyka Gaines grew up traveling Grand River in Detroit, Michigan often. Every day, people traveled these streets on their way to earn money. But earning money and understanding money are two completely different things.</p><p>The one thing this week: <b>Direct your paycheck before your paycheck disappears.</b></p>"),
    { k: "kind", id: "job", n: 1, of: 4, icon: "job", motif: "stream", day: "Monday", story: "Monday, Design bags groceries at a store on Grand River. Payday sends a stream into his river: a pay stub, with taxes already taken out.", label: "Employment", clue: "You get a pay stub, and taxes come out.", say: "Employment is a stream someone else sends you for your work." },
    { k: "kind", id: "self", n: 2, of: 4, icon: "self", motif: "stream", day: "Wednesday", story: "Wednesday, Design mows a neighbor's lawn for $20 cash. That small stream has no boss and no pay stub.", label: "Self-employment", clue: "No boss and no pay stub. You find your own customer.", say: "Self-employment is a stream you start yourself." },
    { k: "kind", id: "biz", n: 3, of: 4, icon: "biz", motif: "stream", day: "Friday", story: "Friday, Design's shirt brand, River Tees, sells 3 shirts online while he is at school. A business can keep a stream moving when you step away.", label: "Business", clue: "It has its own name and a product, and it can earn while you are at school.", say: "A business is a stream you build so it can flow past your own hours." },
    { k: "kind", id: "gift", n: 4, of: 4, icon: "gift", motif: "stream", day: "Sunday", story: "Sunday, Grandma hands Design birthday money. A gift is a stream you did not have to work to start.", label: "Gift", clue: "You did not earn it. Someone chose to give it.", say: "A gift flows in because someone chose to give, not because you worked." },
    { k: "ready", title: "Design's week", btn: "Ready to sort?", say: "Four streams joined Design's river. Ready to sort?" },
    pick("A grocery-store job pays you. What kind of money is that?", ["Employment", "Self-employment", "Business", "Gift"], 0, "Think about who you work for. A store is an employer.", "Yes. A job for an employer is employment income."),
    pick("You mow lawns for neighbors and they pay you. What kind of money is that?", ["Employment", "Self-employment", "Gift", "A loan"], 1, "You work for yourself here, not for one employer.", "Yes. Work you do on your own can be self-employment."),
    pick("You sell a digital product you made. What kind of money is that?", ["Gift", "Employment", "Business", "A tax refund"], 2, "You made something and sold it. That is a kind of business income.", "Yes. Selling something you made can be business income."),
    pick("A relative hands you birthday money. What kind of money is that?", ["Employment", "Self-employment", "Business", "Gift"], 3, "You did not work for this money.", "Yes. Birthday money is a gift, not a paycheck."),
    pick("Design, age 16, works 20 hours for Grand River Market. What kind of income is that?", ["Employment", "Self-employment", "Business", "Gift"], 0, "He works for an employer. He does not own the market, and this is not a gift.", "Yes. Hours for an employer are employment income.")
  ] },
  c02: { no: 2, act: "Act I", title: "Before the First Dollar", beats: [
    { k: "paper", form: "i9" },
    { k: "paper", form: "w4" },
    { k: "paper", form: "mi" },
    { k: "paper", form: "dw" },
    pick("Which paper tells the employer how much federal income tax to hold back?", ["Employment offer", "Form I-9", "Form W-4", "Direct deposit form"], 2, "Look for the federal withholding form, not the ID form or the bank form.", "Yes. Form W-4 is the federal withholding form.")
  ] },
  c03: { no: 3, act: "Act I", title: "Show Me the Money", beats: [
    { k: "explore" },
    pick("Is the pay period the same thing as the pay date?", ["Yes", "No"], 1, "Look at the two dates on the stub. One is a span of days. One is a single day.", "Yes. The pay period is the days you worked. The pay date is when you are paid.", "stub")
  ] },
  c04: { no: 4, act: "Act I", title: "Every Hour Counts", beats: [
    story("<p>Gross pay = hours × rate.</p><div class=\"cmp\"><p><b>Grand River Market</b><br>20 × $15.00 = $300.00</p><p><b>Neighborhood Rec Center</b><br>16 × $18.00 = $288.00</p></div><p>A higher hourly rate does not always mean a bigger paycheck. Hours matter too.</p>"),
    pick("What is 24 hours × $15?", ["$300", "$360", "$288"], 1, "Multiply 24 by 15. Don't use the other job's hours.", "Yes. 24 × $15 = $360.")
  ] },
  c05: { no: 5, act: "Act II", title: "More Than Your Hourly Wage", beats: [
    story("<p>Pay can be regular hours, overtime, salary, tips, commission, a bonus, PTO, or a shift differential.</p><p>For many covered nonexempt jobs, overtime is 1.5 times the rate after 40 hours in a week.</p><p>Try this adult-life example. It is not Design's stub. Rate $20. Hours 45.</p><p>Regular: 40 × $20 = $800.<br>Overtime: 5 × $30 = $150.</p>"),
    pick("What is the gross pay for 45 hours at $20, with overtime after 40?", ["$800", "$900", "$950"], 2, "Add the regular pay and the overtime pay. The total is not just the first line.", "Yes. $800 + $150 = $950 gross.")
  ] },
  c06: { no: 6, act: "Act II", title: "Who Touched My Money?", beats: [
    story("<p>On Design's $300 gross, $45 is taken out. That is 15%.</p><ul><li>Federal income tax $5.00</li><li>Social Security $18.60</li><li>Medicare $4.35</li><li>Michigan income tax $9.85</li><li>Detroit income tax $7.20</li><li>Other deductions $0.00</li></ul><p>$5 + $18.60 + $4.35 + $9.85 + $7.20 + $0 = $45.</p><p>Some lines are taxes. A benefit deduction, like a retirement contribution, is not a government tax.</p>"),
    pick("Is a retirement contribution a government tax?", ["Yes", "No"], 1, "A tax is money for a government. A retirement contribution is a choice to set money aside.", "Yes. A retirement contribution is not a government tax.")
  ] },
  c07: { no: 7, act: "Act II", title: "The Federal Government", beats: [
    story("<p>Withholding is tax held back from pay. Your final tax can be different.</p><div class=\"cmp\"><p><b>Overpayment</b><br>$1,200 held back. Tax is $1,000. Refund $200.</p><p><b>Exact</b><br>$1,000 held back. Tax is $1,000. You owe $0.</p><p><b>Underpayment</b><br>$800 held back. Tax is $1,000. You owe $200.</p></div><p>These are lesson numbers, not your real tax.</p>"),
    pick("Does a refund mean you paid no taxes?", ["Yes", "No"], 1, "A refund can mean too much was held back. The tax was still figured.", "Yes. A refund means you paid more than the tax, not zero tax.")
  ] },
  c08: { no: 8, act: "Act II", title: "Your Future Self", beats: [
    { k: "fica", gross: 300 },
    pick("What is ordinary employee FICA on $400? Social Security is 6.2%. Medicare is 1.45%.", ["$24.80", "$30.60", "$36.00"], 1, "Add 6.2% of $400 and 1.45% of $400. Don't stop at Social Security alone.", "Yes. $24.80 + $5.80 = $30.60.")
  ] },
  c09: { no: 9, act: "Act II", title: "The Detroit Difference", beats: [
    story("<p>Three levels can touch a paycheck: federal, Michigan, and a city.</p><p>Michigan's income-tax rate referenced for 2026 is 4.25%. The Michigan dollars on Design's stub are a made-up teaching amount, not a filed return.</p><p>Detroit's wage tax in this lesson is 2.4% for a resident and 1.2% for a nonresident on Detroit earnings. 2.4% of $300 is $7.20, the Detroit line on Design's stub.</p><div class=\"cmp\"><p><b>Design</b> lives in Detroit and works in Detroit. Resident.</p><p><b>Legacy</b> lives in Southfield and works in Detroit. Nonresident on those Detroit earnings.</p><p><b>Jordan</b> lives in Livonia and works in Livonia. Generally no Detroit wage tax.</p><p><b>Cameron</b> lives in Detroit and works in Dearborn. Detroit resident rules can still apply.</p></div>"),
    pick("Do two people with the same salary always take home the same pay?", ["Yes", "No"], 1, "Where you live and where you work can change city tax.", "Yes. The same salary can have a different take-home pay.")
  ] },
  c10: { no: 10, act: "Act III", title: "What You Signed Before Getting Paid", beats: [
    story("<p>A W-4 has five steps. Design fills out a practice copy. No real Social Security number.</p><ol><li>Step 1: name and filing status.</li><li>Step 2: more than one job, if that fits.</li><li>Step 3: dependents, if any.</li><li>Step 4: other adjustments, including extra tax held back.</li><li>Step 5: sign and date.</li></ol><p>Michigan has MI-W4. Detroit has DW-4, also called Form 5527. Those are state and city forms. They are not the federal W-4.</p>"),
    { k: "extra" },
    pick("Design's net pay is $255. He adds $10 of extra federal withholding. What is the new net pay?", ["$265", "$255", "$245"], 2, "Extra withholding comes out. The net pay gets smaller, not bigger.", "Yes. $255 − $10 = $245. Over 52 weeks, that extra $10 is $520.")
  ] },
  c11: { no: 11, act: "Act III", title: "Where Else Did My Money Go?", beats: [
    story("<p>Benefit deductions can include medical, dental, vision, a 401(k), a Roth 401(k), an HSA, an FSA, union dues, a garnishment, or an employer match.</p><p>Try this picture. Gross pay is $1,000. A traditional 401(k) takes $50.</p><p>Federal taxable wages in this picture: $950.<br>Social Security and Medicare wages in this picture: still $1,000.</p><p>Not every deduction is subtracted before every tax.</p>"),
    pick("Is every deduction taken out before all taxes?", ["Yes", "No"], 1, "Some deductions change taxable wages. Some do not change every tax.", "Yes. Not every deduction comes out before every tax.")
  ] },
  c12: { no: 12, act: "Act III", title: "What Did I Actually Earn This Year?", beats: [
    story("<p>Pay can come weekly (52), every two weeks (26), twice a month (24), or monthly (12).</p><p>The paper trail: W-4, then the pay stub, then Form W-2, then Form 1040.</p>"),
    { k: "ytd" },
    pick("Four identical paychecks each have $300 gross. What is YTD gross?", ["$300", "$900", "$1,200"], 2, "Add $300 four times. YTD means the running total.", "Yes. 4 × $300 = $1,200 gross. Deductions would be 4 × $45 = $180. Net would be $1,020.")
  ] },
  c13: { no: 13, act: "Act III", title: "Trust, but Verify", beats: [
    { k: "error" },
    { k: "taps", items: [
      ["name", "1. Name and employer"], ["dates", "2. Pay period and pay date"], ["hours", "3. Hours"],
      ["rate", "4. Rate"], ["math", "5. Hours × rate"], ["deds", "6. Each deduction"], ["net", "7. Gross − deductions = net"]
    ] },
    story("<p>A short note to payroll can sound like this:</p><p>Hello, I worked 20 hours in the week of Jan. 4–10. My stub shows 18 hours. Please look at my time record. Thank you, Design.</p><p>Be polite. Keep your own record. This is a practice note, not a real email.</p>"),
    pick("Should Design assume payroll will notice and fix it with no word from him?", ["Yes", "No"], 1, "A quiet mistake can stay on the stub. He can ask, kindly, and show his hours.", "Yes. He should speak up and keep his record. Don't assume it fixes itself.")
  ] },
  c14: { no: 14, act: "Act III", title: "Your Money Has Arrived", beats: [
    story("<p>Pay can arrive by direct deposit, a paper check, or a payroll card.</p><p>A split deposit can send one net pay to two accounts. Design's $255 could be $210 to checking and $45 to savings. $210 + $45 = $255.</p><p>Security: never share a password or a one-time code. Never put a real, unredacted paycheck into a public AI chat. Use a made-up stub, or cover private numbers first.</p>"),
    { k: "taps", items: [["pw", "Never share a password"], ["code", "Never share a one-time code"], ["ai", "Don't upload a real paycheck to public AI"]] },
    pick("The stub says net pay $255. Checking shows a $210 deposit. Must that be an error?", ["Yes, the bank lost $45", "No, check for a split deposit"], 1, "Look at where the rest of the net pay might have gone.", "Yes. $45 may be in savings. Check the split before you call it an error.")
  ] },
  c15: { no: 15, act: "Act IV", title: "Find the Leak", beats: [
    pick("Bus fare to get to work.", ["Need", "Want", "Goal"], 0, "If he can't get to work, he can't earn the paycheck.", "Yes. Getting to work is a need."),
    pick("Replacing a working phone with the newest model.", ["Need", "Want", "Goal"], 1, "The phone he has still works. The newest model is extra.", "Yes. That upgrade is a want."),
    pick("Setting money aside for a surprise bill.", ["Need", "Want", "Goal"], 2, "This money is for a future surprise, not for spending today.", "Yes. That is a goal."),
    pick("Shoes the job requires.", ["Need", "Want", "Goal"], 0, "The job says he must have them.", "Yes. Required work shoes are a need."),
    pick("A second pair of designer sneakers.", ["Need", "Want", "Goal"], 1, "He already has shoes for the job. These are extra.", "Yes. Extra sneakers are a want."),
    pick("Saving for tools for a future business.", ["Need", "Want", "Goal"], 2, "This money is waiting for a plan, not leaving today.", "Yes. That is a goal.")
  ] },
  c16: { no: 16, act: "Act IV", title: "Fix the Plan", beats: [
    { k: "plan" },
    pick("Do you build the paycheck plan from gross pay or from net pay?", ["Gross pay", "Net pay"], 1, "The plan can only spend money that actually arrives.", "Yes. Build the plan from net pay, the money that remains.")
  ] },
  c17: { no: 17, act: "Act IV", title: "Build the Legacy", beats: [
    story("<p>$45 a week × 12 weeks = $540.</p><p>One dollar cannot do two jobs. The same $45 cannot be both the emergency fund and a new phone.</p>"),
    pick("Can the same dollar be your emergency fund and a planned purchase at the same time?", ["Yes", "No"], 1, "If you spend it on the purchase, it is not waiting for an emergency.", "Yes. One dollar cannot do two jobs."),
    { k: "journal" }
  ] },
  c18: { no: 18, act: "Act IV", title: "Prove It and the Cliffhanger", beats: [
    { k: "reflect" },
    { k: "cliff" }
  ] },
  lab: { no: 12, act: "Tools", title: "Grand River Paycheck Lab", beats: [{ k: "lab" }] },
  mission: { no: 18, act: "Yearbook", title: "My First Paycheck Plan", beats: [{ k: "mission" }] }
};

const mastery = [
  { q: "What is Legacy's hourly rate?", type: "num", ans: 16 },
  { q: "How many regular hours are on Legacy's stub?", type: "num", ans: 25 },
  { q: "What are Legacy's gross earnings?", type: "num", ans: 400 },
  { q: "Add every deduction. What is the total?", type: "num", ans: 60 },
  { q: "What is Legacy's net pay?", type: "num", ans: 340 },
  { q: "Ordinary employee FICA is which pair?", type: "one", opts: ["Social Security and Medicare", "Federal income tax only", "Detroit tax only"], ans: 0 },
  { q: "What is 6.2% of $400?", type: "num", ans: 24.8 },
  { q: "What is 1.45% of $400?", type: "num", ans: 5.8 },
  { q: "Why can a Detroit tax line show up on a paycheck?", type: "one", opts: ["Detroit has an income tax that can apply to eligible residents and to nonresident earnings", "Every U.S. city takes the same wage tax", "It is a tip for the manager"], ans: 0 },
  { q: "Which form gives federal withholding instructions?", type: "one", opts: ["W-2", "W-4", "I-9"], ans: 1 },
  { q: "Which form shows wages and withholding for the year?", type: "one", opts: ["W-2", "W-4", "A work permit"], ans: 0 },
  { q: "Does withholding always equal the final tax?", type: "one", opts: ["Yes", "No"], ans: 1 },
  { q: "Three identical $400 gross paychecks. What is YTD gross?", type: "num", ans: 1200 },
  { q: "How many paychecks are in a biweekly year?", type: "one", opts: ["12", "24", "26", "52"], ans: 2 },
  { q: "42 hours at $20, with overtime after 40 at 1.5×. What is gross pay?", type: "num", ans: 860 },
  { q: "Legacy worked 25 hours. The stub recorded 23 at $16. How much gross pay is missing?", type: "num", ans: 32 },
  { q: "A paycheck plan should start from which number?", type: "one", opts: ["Gross pay", "Net pay"], ans: 1 },
  { q: "Needs $180, wants $100, savings $80. Net pay is $340. What is true?", type: "one", opts: ["She has $20 left", "She is $20 over", "She is even"], ans: 1 },
  { q: "She saves $40 for 10 paychecks. How much is that?", type: "num", ans: 400 },
  { q: "Before a paycheck goes into an AI chat, what should you do?", type: "one", opts: ["Upload the real stub", "Use fictional or redacted information", "Type the Social Security number"], ans: 1 }
];

if (fica(300).ss !== 18.6 || fica(300).med !== 4.35 || fica(400).total !== 30.6) throw new Error("GRM fica");
if (withOt(45, 20).gross !== 950 || withOt(42, 20).gross !== 860) throw new Error("GRM ot");
if (ytd(4).gross !== 1200 || ytd(4).ded !== 180 || ytd(4).net !== 1020) throw new Error("GRM ytd");
if (cents(20 * 15) !== 300 || cents(24 * 15) !== 360 || cents(25 * 16) !== 400) throw new Error("GRM gross");
if (cents(5 + 18.6 + 4.35 + 9.85 + 7.2) !== 45 || cents(300 - 45) !== 255) throw new Error("GRM design net");
if (cents(10 + 24.8 + 5.8 + 9.8 + 9.6) !== 60 || cents(400 - 60) !== 340) throw new Error("GRM legacy net");
if (cents(45 * 12) !== 540 || cents(255 - 10) !== 245) throw new Error("GRM goals");
if (mastery.length !== 20) throw new Error("GRM mastery count");

const w1 = R.weeks[0];
w1.deliverable = "My First Paycheck Plan";
w1.snips = [];
Object.keys(chapters).forEach(function (id) {
  if (id === "lab" || id === "mission") return;
  const c = chapters[id];
  w1.snips.push({ no: c.no, title: c.title, t: "grm", id: id });
});
w1.snips.push({ no: 12, title: "Grand River Paycheck Lab", t: "grm", id: "lab" });
w1.snips.push({ no: 17, title: "Week 1 Mastery", t: "mastery", id: "mastery" });
w1.snips.push({ no: 18, title: "My First Paycheck Plan", t: "grm", id: "mission" });

function walk(id, T) {
  T = T || {};
  if (id === "mastery") {
    if (T.done) return null;
    const k = T.k || 0;
    if (k >= mastery.length) return null;
    const it = mastery[k], a = (T.qa || {})[k];
    if (it.type === "num") { if (cents(parseFloat(a)) === it.ans || Number(a) === it.ans) return null; return { fill: "#gnum", value: String(it.ans) }; }
    if (a === it.ans) return null;
    return { sel: "[data-opt='" + it.ans + "']" };
  }
  const ch = chapters[id];
  if (!ch) return null;
  const b = ch.beats[Math.min(T.step || 0, ch.beats.length - 1)];
  if (!b || b.k === "story" || b.k === "kind" || b.k === "ready" || b.k === "plan" || b.k === "notes" || b.k === "reflect" || b.k === "journal" || b.k === "lab" || b.k === "fica") return null;
  if (b.k === "cliff") { if (T.pick === 0 || T.pick === 1 || T.pick === 2) return null; return { sel: "[data-opt='0']" }; }
  if (b.k === "pick") { if (T.pick === b.ans) return null; return { sel: "[data-opt='" + b.ans + "']" }; }
  if (b.k === "explore") {
    const left = SECTIONS.map(function (s) { return s[0]; }).filter(function (sid) { return !(T.seen && T.seen[sid]); })[0];
    return left ? { sel: "[data-line='" + left + "']" } : null;
  }
  if (b.k === "paper") {
    const form = PAPERS[b.form];
    const left = form && form.parts.filter(function (p) { return !(T.seen && T.seen[p[0]]); })[0];
    return left ? { sel: "[data-line='" + left[0] + "']" } : null;
  }
  if (b.k === "taps") {
    const left = b.items.filter(function (it) { return !(T.seen && T.seen[it[0]]); })[0];
    return left ? { sel: "[data-line='" + left[0] + "']" } : null;
  }
  if (b.k === "extra") return null;
  if (b.k === "ytd") { if ((T.checks || 0) === 4) return null; return { sel: "[data-step='1']" }; }
  return null;
}

R.grand = { chapters: chapters, mastery: mastery, DESIGN: DESIGN, LEGACY: LEGACY, SECTIONS: SECTIONS, MEANS: MEANS, DISC: DISC, PAPERS: PAPERS, BANNER: BANNER, fica: fica, withOt: withOt, ytd: ytd, cents: cents, walk: walk };
})();
