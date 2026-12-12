/* Episode 003 — One River. Multiple Streams. Pretend business numbers only. */
(function () {
"use strict";
const R = window.RLRA;
function cents(n) { return Math.round(Number(n) * 100) / 100; }
function books(s) {
  const units = Math.max(0, s.units | 0), price = +s.price || 0, variable = +s.variable || 0, fixed = +s.fixed || 0;
  const paid = Math.max(0, Math.min(units, s.paid | 0)), open = +s.open || 0;
  const gross = cents(units * price), direct = cents(units * variable), gp = cents(gross - direct);
  const profit = cents(gp - fixed), collected = cents(paid * price), ar = cents((units - paid) * price);
  const expensesPaid = cents(direct + fixed), nocf = cents(collected - expensesPaid), ending = cents(open + nocf);
  const gap = price - variable;
  const be = gap > 0 ? Math.ceil(fixed / gap) : null;
  return { units: units, price: price, variable: variable, fixed: fixed, paid: paid, open: open, gross: gross, direct: direct, gp: gp, profit: profit, collected: collected, ar: ar, expensesPaid: expensesPaid, nocf: nocf, ending: ending, be: be, assets: cents(ending + ar), equity: cents(open + profit), gpPct: gross ? Math.round(gp / gross * 1000) / 10 : 0, npPct: gross ? Math.round(profit / gross * 1000) / 10 : 0, warn: price <= variable };
}
const base = books({ units: 10, price: 15, variable: 2, fixed: 20, paid: 8, open: 50 });
if (base.gross !== 150 || base.direct !== 20 || base.gp !== 130 || base.profit !== 110) throw new Error("EP3 pnl");
if (base.gpPct !== 86.7 || base.npPct !== 73.3) throw new Error("EP3 margin");
if (base.collected !== 120 || base.ar !== 30 || base.nocf !== 80 || base.ending !== 130) throw new Error("EP3 cash");
if (base.be !== 2 || base.assets !== 160) throw new Error("EP3 be");
const leg = books({ units: 25, price: 20, variable: 4, fixed: 80, paid: 20, open: 100 });
if (leg.gross !== 500 || leg.direct !== 100 || leg.gp !== 400 || leg.profit !== 320 || leg.npPct !== 64) throw new Error("EP3 legacy pnl");
if (leg.be !== 5 || leg.collected !== 400 || leg.ar !== 100 || leg.nocf !== 220 || leg.ending !== 320) throw new Error("EP3 legacy cash");
if (cents(20 * 15 + 4 * 50 + 2 * 250) !== 1000 || cents(1000 - 100) !== 900) throw new Error("EP3 thousand");
if (cents(24 * 18) !== 432 || cents(432 - 67) !== 365 || cents(365 - 200 - 75) !== 90) throw new Error("EP3 challenge pay");
if (cents(1000 / 2500 * 100) !== 40 || cents(18 * 60) !== 1080 || cents(1080 - 900) !== 180) throw new Error("EP3 challenge debt");
if (cents(20 * 25) !== 500 || cents(5 * 20 + 100) !== 200 || cents(500 - 200) !== 300 || cents(15 * 25 - 200) !== 175) throw new Error("EP3 challenge biz");

function pick(q, opts, ans, hint, ok) { return { k: "pick", q: q, opts: opts, ans: ans, hint: hint, ok: ok }; }
function story(html) { return { k: "story", html: html }; }
const NO = ["Yes", "No"];
const RECAP = [
  { q: "20 hours × $15. What is gross pay?", opts: ["$255", "$300", "$45"], ans: 1 },
  { q: "$300 minus $45 deductions. What is net pay?", opts: ["$300", "$255", "$345"], ans: 1 },
  { q: "What are the four core parts of a credit report?", opts: ["Personal information, accounts, negative information, and inquiries", "Only a score", "Taxes and a will"], ans: 0 },
  { q: "Who are the three nationwide credit bureaus?", opts: ["Equifax, Experian, and TransUnion", "Only your bank", "The IRS and two cities"], ans: 0 },
  { q: "A $2,000 limit with a $600 balance. What is the utilization?", opts: ["20%", "30%", "60%"], ans: 1 },
  { q: "A paid-off auto loan still on the report. Is that automatically an error?", opts: NO, ans: 1 },
  { q: "An unfamiliar hard inquiry shows up. What should you do?", opts: ["Ignore it", "Verify the lender and investigate possible unauthorized activity", "Send your password"], ans: 1 },
  { q: "Does checking your own credit report hurt the score?", opts: NO, ans: 1 },
  { q: "Twelve payments of $60 on a $600 item. What is the extra borrowing cost?", opts: ["$60", "$120", "$720"], ans: 1 },
  { q: "How many weeks to save $600 at $45 a week, starting from zero? Round up.", opts: ["12", "13", "14"], ans: 2 }
];
const BUILD = [
  { q: "A great idea alone means the business will make a profit.", opts: NO, ans: 1 },
  { q: "Recurring income is always passive income.", opts: NO, ans: 1 },
  { q: "Money received by a business is all personal spending money.", opts: NO, ans: 1 },
  { q: "An unpaid invoice is the same as cash in the bank.", opts: NO, ans: 1 },
  { q: "A business with $1 million of revenue is automatically a millionaire.", opts: NO, ans: 1 },
  { q: "An LLC automatically lowers taxes and removes all liability.", opts: NO, ans: 1 },
  { q: "Owner money put into the business is sales revenue.", opts: NO, ans: 1 },
  { q: "You should count the same saved dollar as both the emergency fund and this new purchase.", opts: NO, ans: 1 }
];
const mastery = [
  { q: "What is the foundation of a viable business?", type: "one", opts: ["Solving a problem customers value", "A fancy logo", "Borrowing as much as possible"], ans: 0 },
  { q: "What should you do before spending heavily?", type: "one", opts: ["Validate demand", "Buy every tool first", "Quit a job the same day"], ans: 0 },
  { q: "25 units at $20. What is total sales revenue?", type: "num", ans: 500 },
  { q: "25 units at $4 variable cost. What are total variable costs?", type: "num", ans: 100 },
  { q: "Software is $30 and ads are $50. What are total fixed operating expenses?", type: "num", ans: 80 },
  { q: "What is gross profit?", type: "num", ans: 400 },
  { q: "What is total pre-tax net profit?", type: "num", ans: 320 },
  { q: "What is the pre-tax net profit margin, as a percent?", type: "num", ans: 64 },
  { q: "Fixed costs are $80. Price is $20 and variable cost is $4. How many break-even units?", type: "num", ans: 5 },
  { q: "20 customers paid $20 each. How much cash was collected?", type: "num", ans: 400 },
  { q: "5 customers still owe $20 each. What is accounts receivable?", type: "num", ans: 100 },
  { q: "Cash collected is $400 and expenses paid are $180. What is net operating cash flow?", type: "num", ans: 220 },
  { q: "Opening cash is $100 and net operating cash flow is $220. What is ending cash?", type: "num", ans: 320 },
  { q: "What does an invoice document?", type: "one", opts: ["A request for payment", "Proof the cash is already in the bank", "A tax return"], ans: 0 },
  { q: "Which statement shows performance over a period?", type: "one", opts: ["Profit and loss statement", "A single invoice", "A birth certificate"], ans: 0 },
  { q: "What is the basic accounting equation?", type: "one", opts: ["Assets = Liabilities + Equity", "Revenue = Cash", "Price = Profit"], ans: 0 },
  { q: "Does an LLC automatically make a business profitable or tax-free?", type: "one", opts: ["Yes", "No"], ans: 1 },
  { q: "Which federal form does a sole proprietor often use for business profit?", type: "one", opts: ["Schedule C", "Form W-4 only", "A library card"], ans: 0 },
  { q: "Can income be reportable even when no 1099 arrives?", type: "one", opts: ["Yes", "No"], ans: 0 },
  { q: "Which is the best description of a digital asset?", type: "one", opts: ["It can create value and potential income when it serves an audience", "It is guaranteed money", "It replaces a paycheck the day you name it"], ans: 0 }
];
const challenge = [
  { id: "c1", q: "24 hours × $18. What is gross pay?", ans: 432 },
  { id: "c2", q: "Subtract $67 of deductions. What is net pay?", ans: 365 },
  { id: "c3", q: "Subtract $200 needs and $75 personal. What is left?", ans: 90 },
  { id: "c4", q: "A $1,000 balance on a $2,500 limit. What is utilization, as a percent?", ans: 40 },
  { id: "c5", q: "18 payments of $60. What is total repayment?", ans: 1080 },
  { id: "c6", q: "The cash price was $900. How much extra did financing cost?", ans: 180 },
  { id: "c7", q: "20 sales at $25. What is business revenue?", ans: 500 },
  { id: "c8", q: "$5 variable cost on each of 20 sales, plus $100 fixed. What are total expenses?", ans: 200 },
  { id: "c9", q: "What is pre-tax business profit?", ans: 300 },
  { id: "c10", q: "15 customers paid $25, and $200 of expenses were paid. What is net operating cash flow?", ans: 175 }
];

const chapters = {
  e01: { no: 1, act: "Learn", title: "Previously on Grand River", beats: [
    story("<p>Episode 001: $300 gross, $45 deductions, $255 net. Episode 002: a $600 item, $720 if financed, $120 extra cost. Design is 16. He does not rush into debt. He asks how to create another stream from what he already knows.</p><p>Entrepreneurship is an opportunity. It is not a promise, and it is not a knock on having a job.</p><p class=\"note\">L.E.X.I. · Learn · Explore · eXperience · Implement</p>"),
    { k: "quiz", items: RECAP, all: true }
  ] },
  e02: { no: 2, act: "Learn", title: "Look Around You", beats: [
    story("<p>On Grand River Avenue, businesses solve problems: a barbershop, an auto shop, a restaurant, childcare, tax help, a tech company.</p><p>A great idea is not automatic profit. Someone has to value it enough to pay, and the costs have to fit.</p>"),
    pick("Does a great idea automatically make a profit?", NO, 1, "Profit is what is left after costs. An idea still has to be tested.", "Yes. An idea is a start, not a profit.")
  ] },
  e03: { no: 3, act: "Learn", title: "Where Does Money Come From?", beats: [
    story("<p>Money can come from wages, a service, a product, rent, licensing or royalties, interest, dividends, or a business distribution.</p><p>Active income takes your time now. Recurring income can repeat. Passive is a word people overuse. Recurring is not the same as passive.</p>"),
    pick("Is recurring income the same thing as passive income?", NO, 1, "A payment can repeat and still take work, risk, or upkeep.", "Yes. Recurring does not mean passive.")
  ] },
  e04: { no: 4, act: "Explore", title: "Employee or Business Owner?", beats: [
    story("<div class=\"cmp\"><p><b>Employee paycheck</b><br>$300 gross · $45 deductions · $255 net. A W-2 can report the job.</p><p><b>Illustrative project</b><br>$150 revenue · $40 expenses · $110 profit before tax. Records can be invoices and receipts. A 1099 may arrive, and it may not.</p></div>"),
    pick("The project received $150. Is that all personal spending money?", NO, 1, "Expenses and taxes can still come out. Received is not the same as yours to spend.", "Yes. $150 received is not all spending money.")
  ] },
  e05: { no: 5, act: "Explore", title: "What Do You Already Know?", beats: [{ k: "skills" }] },
  e06: { no: 6, act: "Explore", title: "Who Needs What You Know?", beats: [
    story("<p>Too broad: everyone. Specific: a teen with a first paycheck who cannot tell gross pay from net pay.</p>"),
    pick("Which audience is specific enough to build for?", ["Everyone with money", "A teen with a first paycheck who cannot read a pay stub"], 1, "A smaller group is easier to help clearly.", "Yes. A specific person with a specific problem.")
  ] },
  e07: { no: 7, act: "Explore", title: "Will Someone Actually Pay?", beats: [
    story("<p>Five steps: 1. Name the problem. 2. Name who has it. 3. Ask what they do now. 4. Ask what they would pay. 5. Look at the answers before you spend.</p><p>Five discovery questions, for ages 13 and up as role-play or fictional answers, with a parent nearby for anything real: What is hard? What do you do now? What have you tried? What would help? What would you pay?</p><p>Liking an idea is not the same as being willing to pay.</p>"),
    pick("If friends say they like the idea, have they promised to pay?", NO, 1, "A compliment is not a payment.", "Yes. Liking an idea is not the same as paying.")
  ] },
  e08: { no: 8, act: "eXperience", title: "Create Your First Offer", beats: [
    story("<p>Design's fictional product: the Grand River First Paycheck Starter Kit, proposed at $15. It holds a pay-stub guide, a verification checklist, a budget worksheet, and a savings calculator.</p>"),
    { k: "offer" }
  ] },
  e09: { no: 9, act: "eXperience", title: "What Will It Cost You?", beats: [
    story("<p>Costs can be startup, fixed, variable, direct, or operating.</p><p>Design's example: $2 × 10 kits = $20 direct delivery cost. Software and promo $20. Total expenses $40.</p>"),
    pick("Are the $40 of costs already profit?", NO, 1, "Costs leave. Profit is what remains after them.", "Yes. Those $40 are expenses, not profit.")
  ] },
  e10: { no: 10, act: "eXperience", title: "Show Me the Revenue", beats: [
    story("<p>Gross sales = units × price. Net sales are gross sales minus returns and discounts. Sales tax you collect for the government is not your sales.</p><p>A quote is a price offer. An invoice asks to be paid. A receipt shows a payment happened.</p>"),
    { k: "invoice" },
    pick("An invoice is still unpaid. Is that cash in the bank?", NO, 1, "An invoice is a request. Cash arrives when the customer pays.", "Yes. Unpaid is not cash yet.")
  ] },
  e11: { no: 11, act: "eXperience", title: "The Business Report Card", beats: [
    { k: "pnl" },
    story("<div class=\"cmp\"><p><b>Business A</b><br>$1,000 revenue, $950 expenses, profit $50.</p><p><b>Business B</b><br>$500 revenue, $100 expenses, profit $400.</p><p><b>Business C</b><br>$2,000 revenue, $2,300 expenses, loss $300.</p></div><p>The biggest revenue is not the biggest profit.</p>"),
    pick("Does $1 million of revenue make the owner a millionaire?", NO, 1, "Revenue is the top line. Profit is what is left, and cash may differ again.", "Yes. Revenue is not the same as wealth.")
  ] },
  e12: { no: 12, act: "Implement", title: "Where Did the Cash Go?", beats: [
    { k: "cash" },
    pick("Profit is $110 and net operating cash flow is $80. Are those the same number?", NO, 1, "Some customers have not paid yet. Profit can be counted before the cash arrives.", "Yes. Profit and cash flow can differ.")
  ] },
  e13: { no: 13, act: "Implement", title: "What Do You Own and Owe?", beats: [
    { k: "balance" },
    pick("Assets are $5,000 and liabilities are $2,000. What is equity?", ["$7,000", "$3,000", "$2,000"], 1, "Equity is assets minus liabilities.", "Yes. $5,000 − $2,000 = $3,000.")
  ] },
  e14: { no: 14, act: "Implement", title: "When Does the Business Make Money?", beats: [
    { k: "even" },
    pick("If the price is not higher than the variable cost, can you find a useful break-even?", NO, 1, "Each sale would not cover its own direct cost. More sales would not fix that.", "Yes. Price has to be above the variable cost.")
  ] },
  e15: { no: 15, act: "Implement", title: "Make Your Business Official", beats: [
    story("<p>Forms of business include a sole proprietorship, a partnership, an LLC, a corporation, and an S corporation. An LLC does not automatically reduce taxes, erase liability, or make a profit.</p><p>A document kit can include a business name, articles, an EIN, an operating agreement, a business bank account, licenses, a W-9, a 1099-NEC, a 1099-K, Schedule C, Schedule SE, and insurance.</p><p>An employee often sees a W-2. A sole proprietor often reports profit on Schedule C and self-employment tax on Schedule SE. Income can still be reportable when no 1099 arrives.</p><p>Official places to read, not to file from this app: <a href='https://www.michigan.gov/lara'>Michigan LARA</a>, <a href='https://www.sba.gov'>the SBA</a>, and <a href='https://www.irs.gov'>the IRS</a>. The full formation walkthrough lives in the Starting My Business bonus. A minor does not form a business or get an EIN to finish the Academy.</p>"),
    pick("Does forming an LLC automatically make the business profitable?", NO, 1, "A legal form is not a profit. Customers and costs still decide that.", "Yes. An LLC is not a profit button.")
  ] },
  e16: { no: 16, act: "Implement", title: "Find the Leak. Fix the System.", beats: [
    story("<p>Seven simple systems: attract, price, deliver, invoice, collect, record, and review.</p><p>Design's practice ledger: $170 cash in, $40 cash out, $130 ending cash. The $50 he put in, and any loan, are not sales.</p><p>Three leaks: unused subscriptions, unpaid invoices, and work you repeat by hand that a checklist could hold.</p>"),
    pick("Is an owner contribution the same as a sale?", NO, 1, "A sale is a customer paying for the offer. Owner money is capital.", "Yes. Owner money is not sales revenue.")
  ] },
  e17: { no: 17, act: "Implement", title: "Build Something You Own", beats: [
    story("<p>A digital asset might be a guide, a checklist, a calculator, a short class, a template, or a tool. One asset can feed three streams: sell it, teach it, or license it.</p><p>Illustrative plan only, not guaranteed income: 20 × $15 = $300, plus 4 × $50 = $200, plus 2 × $250 = $500. That is $1,000 of gross sales. Minus $100 of expenses is $900 of pre-tax profit on paper.</p>"),
    { k: "thou" },
    pick("Is that $900 a promise of what you will earn?", NO, 1, "It is a plan with pretend numbers. Real customers can say no.", "Yes. It is a practice plan, not guaranteed income.")
  ] },
  e18: { no: 18, act: "Implement", title: "Prove It and the Cliffhanger", beats: [
    { k: "quiz", items: BUILD, all: true },
    { k: "blue" },
    { k: "prd" },
    story("<p><b>Several years later, Rosedale Park.</b> A rent sign says $900 a month. A mortgage sign says $850 a month.</p><p>Under the surface: property taxes, insurance, maintenance, utilities, transportation, a down payment, closing costs, and emergencies.</p><p>Next time: What Lies Beneath the Surface.</p>")
  ] },
  lab: { no: 12, act: "Tools", title: "Grand River Business Builder Lab", beats: [{ k: "lab" }] },
  mission: { no: 18, act: "Yearbook", title: "My Income Opportunity Blueprint", beats: [{ k: "blue" }, { k: "prd" }] }
};

const w3 = R.weeks[2];
w3.deliverable = "My Income Opportunity Blueprint";
w3.snips = [];
["e01", "e02", "e03", "e04", "e05", "e06", "e07", "e08", "e09", "e10", "e11", "e12", "e13", "e14", "e15", "e16", "e17", "e18"].forEach(function (id) {
  const c = chapters[id];
  w3.snips.push({ no: c.no, title: c.title, t: "stm", id: id });
});
w3.snips.push({ no: 12, title: "Grand River Business Builder Lab", t: "stm", id: "lab" });
w3.snips.push({ no: 17, title: "Week 3 Mastery", t: "mastery", id: "mastery" });
w3.snips.push({ no: 18, title: "My Income Opportunity Blueprint", t: "stm", id: "mission" });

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
  if (b.k === "quiz") {
    const items = b.items;
    if (T.qpass) return null;
    if (T.qdone && !T.qpass) return null;
    const i = T.qi || 0, it = items[i], a = (T.qa2 || {})[i];
    if (a === it.ans) return null;
    return { sel: "[data-opt='" + it.ans + "']" };
  }
  if (b.k === "pick") { if (T.pick === b.ans) return null; return { sel: "[data-opt='" + b.ans + "']" }; }
  if (b.k === "pnl" || b.k === "invoice") {
    const need = b.k === "invoice" ? ["bill", "qty", "price", "status"] : ["gross", "returns", "net", "direct", "gp", "soft", "ads", "opex", "profit", "margin"];
    const left = need.filter(function (x) { return !(T.seen && T.seen[x]); })[0];
    return left ? { sel: "[data-line='" + left + "']" } : null;
  }
  return null;
}
R.streams = { chapters: chapters, mastery: mastery, RECAP: RECAP, BUILD: BUILD, challenge: challenge, books: books, cents: cents, walk: walk };
})();
