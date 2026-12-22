/* Episode 008 — Become the Architect of Your River. Practice numbers only. */
(function () {
"use strict";
const R = window.RLRA;
function cents(n) { return Math.round(Number(n) * 100) / 100; }
function blueprint(s) {
  const product = cents(s.priceA * s.qtyA), edu = cents(s.priceB * s.qtyB), lic = cents(s.priceC * s.qtyC);
  const gross = cents(product + edu + lic), sales = s.qtyA + s.qtyB + s.qtyC;
  const costs = cents(s.fixed + s.variable * sales + gross * s.fee / 100);
  const profit = cents(gross - costs), reserve = cents(profit * s.reserve / 100);
  return { product: product, edu: edu, lic: lic, gross: gross, sales: sales, costs: costs, profit: profit, reserve: reserve, left: cents(profit - reserve) };
}
function breakEven(s) {
  const fee = cents(s.price * s.fee / 100);
  const contrib = cents(s.price - s.variable - fee);
  const be = contrib > 0 ? Math.ceil(s.fixed / contrib) : null;
  const need = contrib > 0 ? Math.ceil((s.fixed + s.target) / contrib) : null;
  return { fee: fee, contrib: contrib, be: be, need: need, gross: need == null ? 0 : cents(need * s.price) };
}
function funnel(s) {
  const interested = s.prospects * s.interest / 100;
  const trial = interested * s.trial / 100;
  const customers = trial * s.close / 100;
  return { interested: interested, trial: trial, customers: customers, gross: cents(customers * s.offer) };
}
const BLUE = { priceA: 19, qtyA: 20, priceB: 49, qtyB: 8, priceC: 249, qtyC: 1, fixed: 100, variable: 5, fee: 3, reserve: 25 };
const BE = { price: 19, variable: 5, fee: 3, fixed: 100, target: 1000 };
const FUN = { prospects: 100, interest: 30, trial: 50, close: 20, offer: 49 };
const b0 = blueprint(BLUE), e0 = breakEven(BE), f0 = funnel(FUN);
if (b0.gross !== 1021 || b0.sales !== 29 || b0.costs !== 275.63 || b0.profit !== 745.37 || b0.reserve !== 186.34 || b0.left !== 559.03) throw new Error("EP8 blueprint");
if (e0.fee !== 0.57 || e0.contrib !== 13.43 || e0.be !== 8 || e0.need !== 82 || e0.gross !== 1558) throw new Error("EP8 even");
if (f0.customers !== 3 || f0.gross !== 147) throw new Error("EP8 funnel");
if (cents(10 * 15.5) !== 155 || cents(20 * 15 - 45) !== 255) throw new Error("EP8 pay");
if (cents(400 - 60) !== 340 || cents(900 / 3000 * 100) !== 30 || cents(600 - 500) !== 100) throw new Error("EP8 mast a");
if (cents(1200 - 300 - 120) !== 780 || cents(780 / 40) !== 19.5 || cents(780 * 0.25) !== 195 || cents(780 - 195) !== 585) throw new Error("EP8 mast b");
if (cents(850 + 150) !== 1000 || 4500 / 1500 !== 3 || cents(2500 - 500) !== 2000 || cents(1200 - 1000) !== 200) throw new Error("EP8 mast c");

function pick(q, opts, ans, hint, ok) { return { k: "pick", q: q, opts: opts, ans: ans, hint: hint, ok: ok }; }
function story(html) { return { k: "story", html: html }; }
const NO = ["Yes", "No"];
const RECAP = [
  { q: "You earn $300 and $45 is deducted. What remains?", opts: ["$255", "$300", "$45"], ans: 0 },
  { q: "A $600 purchase is repaid as 12 × $60. What is the total repayment?", opts: ["$720", "$600", "$120"], ans: 0 },
  { q: "A $2,000 limit has a $500 balance. What is the utilization?", opts: ["25%", "20%", "50%"], ans: 0 },
  { q: "$10,000 of revenue and $3,800 of expenses. What is the pre-tax profit?", opts: ["$6,200", "$10,000", "$3,800"], ans: 0 },
  { q: "Does principal and interest include every cost of owning a home?", opts: NO, ans: 1 },
  { q: "A covered $6,000 loss has a $1,000 deductible. What does the insurer pay?", opts: ["$5,000", "$6,000", "$1,000"], ans: 0 },
  { q: "Which permission keeps ownership and still lets someone use the work?", opts: ["Nonexclusive license", "A full assignment", "A W-2"], ans: 0 },
  { q: "Federal tax is $5,000 and payments are $4,500. What is the result?", opts: ["$500 owed", "$500 refund", "$0"], ans: 0 },
  { q: "An AI calculator gives a wrong result. What should you do?", opts: ["Document the defect, correct it, and retest", "Mark it passed", "Hide it"], ans: 0 },
  { q: "What is the main job of Week 8?", opts: ["Demonstrate a functional solution and establish a financial action plan", "Promise $1,000 of sales", "Skip the tests"], ans: 0 }
];
const QA = ["The decimal wage shows $155", "Whole-dollar gross pay was retested", "Net pay was retested", "A failed test was written down", "The test was run again after the fix", "No unrun test was marked passed"];
const GUARD = ["No real Social Security number in the tool", "No real pay stub uploaded", "A backup you can recover", "A second lock on the account", "You can explain who owns the work", "The platform rules were read"];
const LAUNCH = ["One job works on a phone", "The decimal test passes", "A person can try it with pretend numbers", "Privacy limits are written", "You know it is still a practice version", "A trusted adult would review a real launch"];
const LANES = [["money", "Money Ready"], ["tax", "Tax Ready"], ["systems", "Systems Ready"], ["protection", "Protection Ready"], ["legacy", "Legacy Ready"], ["ai", "AI Ready"]];
const RUBRIC = ["The tool does one real job", "A user can try it", "The tests are written down", "A failed test was fixed or still open on purpose", "Ownership and privacy are named", "The 90-day plan is saved"];
const mastery = [
  { q: "What is Legacy's net weekly paycheck?", type: "num", ans: 340 },
  { q: "Which form summarizes annual employee wages and federal withholding?", type: "one", opts: ["W-2", "Only a text message", "A lease"], ans: 0 },
  { q: "What is the credit utilization percent?", type: "num", ans: 30 },
  { q: "What is the extra cost of financing the $500 item?", type: "num", ans: 100 },
  { q: "An account on the credit report is not hers. What should she do?", type: "one", opts: ["Investigate and appropriately dispute inaccurate information", "Pay it before reading", "Ignore every line"], ans: 0 },
  { q: "What is the monthly pre-tax business profit?", type: "num", ans: 780 },
  { q: "What is the effective pre-tax return per hour?", type: "num", ans: 19.5 },
  { q: "Which paper summarizes business revenue, expenses, and profit?", type: "one", opts: ["Profit and loss statement", "A W-4", "A birthday card"], ans: 0 },
  { q: "What is the complete modeled monthly rental cost?", type: "num", ans: 1000 },
  { q: "How long do the emergency reserves last?", type: "one", opts: ["Three months", "One month", "Nine months"], ans: 0 },
  { q: "What is the simplified insurer payment?", type: "num", ans: 2000 },
  { q: "What does a beneficiary designation do?", type: "one", opts: ["Identify the designated recipient of applicable benefits", "Replace every will automatically", "Set the tax rate"], ans: 0 },
  { q: "What is a significant concern in the $5,000 acquisition offer?", type: "one", opts: ["Specified ownership rights may be transferred and unlimited work required", "The number is too small to read", "It has no words"], ans: 0 },
  { q: "She wants several customers and she keeps ownership. Which fits?", type: "one", opts: ["Nonexclusive licensing", "Giving the work away at signing", "A W-2"], ans: 0 },
  { q: "What is a 25% illustrative reserve on $780 of profit?", type: "num", ans: 195 },
  { q: "What remains after that $195 reserve?", type: "num", ans: 585 },
  { q: "What is the modeled federal tax balance?", type: "one", opts: ["$200 owed", "$200 refund", "$0"], ans: 0 },
  { q: "The app's financial result is wrong. What should she do?", type: "one", opts: ["Document the problem, correct it, and independently retest", "Call it finished", "Delete the notes"], ans: 0 },
  { q: "What are three potential income streams from one digital asset?", type: "one", opts: ["Product access, education, and licensing", "Only a salary", "Only a loan"], ans: 0 },
  { q: "Does graduation require $1,000 of actual sales?", type: "one", opts: ["No. The Academy teaches a revenue plan and responsible implementation.", "Yes. You must sell $1,000", "Yes. You must run ads"], ans: 0 }
];
const chapters = {
  e01: { no: 1, act: "Build", title: "Look How Far You've Come", beats: [
    story("<p>Born in Detroit. Built for the world. Grand River and Avon, Rosedale Park, and downtown are still the map.</p><p>You vs you. Learn. Explore. eXperience. Implement. Find the leak. Fix the plan. Build the legacy. I can. I will. I am victorious.</p>"),
    { k: "quiz", items: RECAP }
  ] },
  e02: { no: 2, act: "Build", title: "From Consumer to Creator", beats: [
    story("<p>A screenshot can look finished. A tool lets a person enter numbers and get the result the builder promised.</p>"),
    { k: "try" },
    pick("Is a picture of a calculator the same as a calculator that works?", NO, 1, "The person has to be able to use it and get the intended result.", "Yes. Interaction is the test.")
  ] },
  e03: { no: 3, act: "Build", title: "What Do You Know That Others Need?", beats: [
    story("<p>Design knows a paycheck. Legacy knows a training plan. The same framework fits both: what I know, who needs it, what frustrates them, what I can build, and how I prove it works.</p>"),
    { k: "mission" }
  ] },
  e04: { no: 4, act: "Build", title: "Meet Your AI Wingman", beats: [
    story("<p>Seven roles: explainer, drafter, checker, planner, tester, designer, and question-asker. None of them replaces you.</p><p>A.A.V.D.: Ask what it claims. Analyze the pieces. Verify with a test or a source. Decide yourself.</p><p>A minor does not put a real Social Security number, a real paycheck, or a contract signature into a tool. A parent or guardian stays in the loop for anything real.</p>"),
    pick("Should you trust an AI result before you test it?", NO, 1, "Verify first. A confident answer can still be wrong.", "Yes. You decide after the test.")
  ] },
  e05: { no: 5, act: "Build", title: "The Architect's Blueprint", beats: [
    story("<p>The build grew in order: the problem, the audience, the product notes, the design, the first working version, the tests, the fix, and now the launch plan.</p><p>Week 1 named the leak. Week 2 named who it helps. Week 3 wrote the offer. Week 4 compared true cost. Week 5 protected the work. Week 6 tested the deal and caught a decimal bug. Week 7 accounted for tax. Week 8 shows the fixed tool and the plan.</p>")
  ] },
  e06: { no: 6, act: "Build", title: "Show Me What You Built", beats: [
    story("<p><b>Why.</b> The old build dropped the cents on a wage.</p><p><b>How.</b> Gross = hours × rate, including cents. Net = gross − deductions.</p><p><b>Try.</b> Version 0.2 keeps the cents.</p>"),
    { k: "pay" }
  ] },
  e07: { no: 7, act: "Build", title: "Prove That It Works", beats: [
    { k: "checks", items: QA, prefix: "Q" },
    pick("Can an unrun test be marked passed?", NO, 1, "A pass needs a run and a result that matches.", "Yes. Write the result down.")
  ] },
  e08: { no: 8, act: "Build", title: "Protect What You Own", beats: [
    { k: "checks", items: GUARD, prefix: "G" },
    pick("Does a platform's free plan mean you gave nothing away?", NO, 1, "Read who owns the work and what data the tool keeps.", "Yes. Ownership and privacy are part of the build.")
  ] },
  e09: { no: 9, act: "Build", title: "One Digital Asset. Three Income Streams.", beats: [
    story("<p>One tool can be reached three ways: product access, education, and licensing. A license can let someone use the work while you keep ownership.</p><p>Graduation does not require a real sale, an ad, or a contract.</p>"),
    pick("Do you have to sell $1,000 to finish the Academy?", NO, 1, "The lesson is the plan and a responsible way to implement it later.", "Yes. The plan is the assignment. Real sales are not required.")
  ] },
  e10: { no: 10, act: "Build", title: "Your First $1,000", beats: [
    story("<p><b>Why.</b> $1,000 can mean revenue, profit, or what remains after a reserve. Those are three different numbers.</p><p><b>How.</b> Gross = each price × its count. Costs = fixed + variable × sales + a percent of gross. Profit = gross − costs.</p><p><b>Try.</b></p>"),
    { k: "blue" }
  ] },
  e11: { no: 11, act: "Build", title: "When Do You Actually Make Money?", beats: [
    story("<p><b>Why.</b> The first sales may only cover the fixed cost.</p><p><b>How.</b> Contribution = price − variable cost − processing. Break-even sales = fixed cost ÷ contribution, rounded up. Sales for a profit target add that target to the fixed cost first.</p><p><b>Try.</b></p>"),
    { k: "even" },
    pick("Do the first seven sales at these defaults already pass break-even?", NO, 1, "The contribution does not cover $100 until the eighth sale.", "Yes. Eight sales is the minimum in this default.")
  ] },
  e12: { no: 12, act: "Build", title: "Find Your First Users", beats: [
    story("<p>A funnel is a plan, not a promise. Minors use a supervised channel. Nobody has to sell, run an ad, contact a stranger, or sign a contract to graduate.</p>"),
    { k: "funnel" }
  ] },
  e13: { no: 13, act: "Build", title: "Tell Your Story", beats: [
    story("<p>A three-minute pitch: 0:00 the person and the problem, 1:00 what you built, 2:00 the test, 2:30 what you will not claim, 3:00 the next step.</p><p>Design's sample: \"Teens cannot see net pay. I built a translator. 10 hours at $15.50 shows $155. I will not promise income.\"</p>"),
    { k: "pitch" }
  ] },
  e14: { no: 14, act: "Build", title: "Ready, Set, Launch?", beats: [
    story("<p>A practice version that works in class is not the same as a public product. This list separates the two.</p>"),
    { k: "checks", items: LAUNCH, prefix: "L" }
  ] },
  e15: { no: 15, act: "Build", title: "Your Financial GPS", beats: [
    story("<p>Six lanes hold the eight weeks. Money Ready: pay, credit, and the true cost of a commitment. Tax Ready: what must be accounted for. Systems Ready: offers, records, and a plan. Protection Ready: the storm and the papers. Legacy Ready: what you keep and pass on. AI Ready: a tool you tested.</p><p>Your yearbook is the place those lanes stay.</p>")
  ] },
  e16: { no: 16, act: "Build", title: "You vs You", beats: [
    { k: "growth" }
  ] },
  e17: { no: 17, act: "Build", title: "Design Your Next 90 Days", beats: [
    { k: "lane" },
    { k: "plan" }
  ] },
  e18: { no: 18, act: "Build", title: "The Graduation Showcase", beats: [
    { k: "rubric" },
    { k: "badges" },
    { k: "cert" }
  ] },
  lab: { no: 12, act: "Tools", title: "Legacy Builder Command Center", beats: [{ k: "lab" }] },
  mission: { no: 18, act: "Yearbook", title: "My Legacy Blueprint and 90-Day Action Plan", beats: [{ k: "finale" }] }
};
const w8 = R.weeks[7];
Object.assign(w8, {
  ep: "Episode 008", title: "Become the Architect of Your River", so: "So You Build What You Know",
  topic: "AI, Technology, Financial Independence and Digital Asset Ownership", env: "gold", deliverable: "My Legacy Blueprint and 90-Day Action Plan",
  power: "What can I create with everything I have learned?", belief: "I Can Turn What I Know Into Something I Own That Creates Value for Others.",
  analogy: "You studied the river. Now you place one stone that other people can use.",
  problem: "People collect lessons and never show a tool that works, or they claim a finish the records do not support.",
  lanes: "AI · Money · Legacy", comps: "A06, A07, L10",
  before: [["A picture is a product", "I can let someone try the tool"], ["A plan is a promise of sales", "I can separate a plan from cash received"], ["A certificate appears by itself", "I can read the completion record"]],
  opening: [["LEXI", "You vs you. The river is still yours."], ["LEXI", "Show one tool that works, then write the next 90 days."]],
  daily: ["Look How Far You've Come", "Show Me What You Built", "Prove That It Works", "One Digital Asset. Three Income Streams.", "Tell Your Story", "You vs You", "Become the Architect"],
  playbook: [["01", "Working tool", [6]], ["02", "Tests", [7]], ["03", "Revenue plan", [10]], ["04", "90-day plan", [17]], ["05", "Showcase", [18]]],
  cliff: [["LEXI", "The showcase is a beginning."], ["LEXI", "I can. I will. I am victorious."]],
  trailer: ["Graduation is next.", "Same 12 questions.", "You vs you.", "The certificate follows the records."]
});
w8.snips = [];
["e01", "e02", "e03", "e04", "e05", "e06", "e07", "e08", "e09", "e10", "e11", "e12", "e13", "e14", "e15", "e16", "e17", "e18"].forEach(function (id) {
  w8.snips.push({ no: chapters[id].no, title: chapters[id].title, t: "arc", id: id });
});
w8.snips.push({ no: 12, title: "Legacy Builder Command Center", t: "arc", id: "lab" });
w8.snips.push({ no: 17, title: "Final Mastery", t: "mastery", id: "mastery" });
w8.snips.push({ no: 18, title: "My Legacy Blueprint and 90-Day Action Plan", t: "arc", id: "mission" });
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
  if (b.k === "try") { if (T.tried) return null; return { sel: "[data-try='1']" }; }
  if (b.k === "pay") { if (T.fixed) return null; return { sel: "[data-fixed='1']" }; }
  if (b.k === "checks" || b.k === "rubric") {
    const items = b.k === "rubric" ? RUBRIC : b.items;
    const prefix = b.k === "rubric" ? "R" : b.prefix;
    const left = items.map(function (_, i) { return i; }).filter(function (i) { return !(T.seen && T.seen[prefix + i]); })[0];
    return left == null ? null : { sel: "[data-box='" + prefix + left + "']" };
  }
  if (b.k === "lane" || b.k === "finale") { if (T.lane) return null; return { sel: "[data-lane='money']" }; }
  return null;
}
R.architect = { chapters: chapters, mastery: mastery, blueprint: blueprint, breakEven: breakEven, funnel: funnel, cents: cents, BLUE: BLUE, BE: BE, FUN: FUN, QA: QA, GUARD: GUARD, LAUNCH: LAUNCH, LANES: LANES, RUBRIC: RUBRIC, walk: walk };
})();
