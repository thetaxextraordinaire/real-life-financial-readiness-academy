/* Weeks 4–8 rebuilt to Adriane's full Cinematic Production Bibles (Week 4 t249, Week 5 t250, Week 6 t251–t252, Week 7 t253–t254, Week 8 t255)
   and Bible v5.3 Part 6. Tryout v5.4, Dec 9, 2026.
   This file replaces each week's story scenes, daily lessons (Days 22–56), deliverable sections and age-range adaptations.
   The approved Knowledge Checks and Captain's Challenges (snippet 17) are reused unchanged from weeks.js / weeks2.js.
   Dialogue is simplified to a grades 5–6 reading level. Her numbers are unchanged. LEXI is prewritten only. */
(function () {
  const R = RLRA, W = (n) => R.weeks[n - 1];
  const REUSE = R.reuse48 || {}; /* the approved Knowledge Checks, Captain's Challenges and a few scenes kept from the first Weeks 4–8 build (data/weeks48_reused.js) */
  const old = (n, f) => { const s = (REUSE[n] || []).find(f); if (!s) { console.error("[RLRA] Week " + n + ": reused scene not found"); return { t: "teach", lines: ["This scene is being updated."] }; } return s; };
  const kc17 = (n) => (REUSE[n] || []).filter((s) => s.no === 17);
  const TF = ["True", "False"], YN = ["Yes", "No"];

  /* ======================= WEEK 4 ======================= */
  const w4kc = kc17(4), w4aavd = old(4, (s) => s.t === "aavd");
  Object.assign(W(4), {
    env: "levee",
    power: "Just because you can afford the monthly payment, does that mean you can afford the lifestyle?",
    belief: "Being able to make a payment is not the same as being ready to own.",
    analogy: "The river splits into Rental Harbor and Ownership Harbor. Both are good choices for different people. The anchor is a commitment: it gives you stability, but it can limit how freely you move.",
    problem: "People choose housing and cars by the advertised monthly payment. They may get approved for a loan without being able to comfortably afford the lifestyle.",
    promise: "Compare renting and owning, figure out real living costs, understand mortgage and car costs, prepare for surprises and make an independent living plan for your life stage. The goal is a smart decision, not convincing everyone to buy.",
    world: [["Rental Harbor", "Renting: flexibility, deposits, monthly costs"], ["Ownership Harbor", "Owning: equity, loans, upkeep, long-term duties"], ["The Toll Bridge", "Upfront costs to move in or buy"], ["The Anchor", "Commitments that give stability but limit flexibility"], ["The Unexpected Storm", "Repairs, emergencies and surprise bills"], ["The Golden Key", "Knowledge (Legacy's symbol)"]],
    lanes: "Money Ready · Systems Ready · Protection Ready (supporting: Tax, Legacy, AI Ready)", comps: "M02–M07, M10, T01, S03, S04, S06, S07, P02, P03, P04, P08, L02, L03, A03, A04",
    before: [["I want to move out.", "I understand what living on my own costs."], ["Renting is throwing money away.", "I can compare renting and owning fairly."], ["I can afford the monthly payment.", "I understand the total cost of owning."], ["The lender approved me, so I'm ready.", "I can judge what I can afford myself."], ["My car payment is my transportation budget.", "I count insurance, fuel and upkeep too."], ["I'll deal with emergencies when they happen.", "I have a plan for surprise costs."], ["AI says I can afford it.", "I check the numbers and decide for myself."], ["I have a dream home.", "I have a housing plan I can measure."]],
    opening: [["LEXI", "The boat drifts toward a beautiful house on the water."], ["LEXI", "That's it! That's where Design wants to live. They learned how to earn money. Now let's buy something!"], ["LEXI", "What up doe, Captain! Income matters. But before we drop our anchor, we need to know what it really costs to live here."]],
    daily: ["The Real Cost of Independent Living", "Renting Versus Owning", "Understanding Mortgages and Housing Payments", "Transportation and Ownership Decisions", "The Hidden Costs of Ownership", "Preparing for Unexpected Expenses", "My Independent Living and Ownership Plan"],
    playbook: [["01", "My Independent Living Budget", [3, 4, 5]], ["02", "My Rent-versus-Own Comparison", [9]], ["03", "My Mortgage and Equity Decoder", [10, 11, 12]], ["04", "My Transportation Cost Comparison", [6]], ["05", "My Ownership Responsibility Calendar", [13]], ["06", "My Emergency Harbor Plan", [14, 15]], ["07", "My 30-Day Housing and Ownership Plan", [16]], ["08", "My Independent Mastery Evidence", [17]], ["09", "My Week 4 Growth Reflection", [8]], ["10", "My Personal Readiness GPS Update", [18]]],
    closing: "Captain, your goal isn't to own something just to say you own it. Your goal is to make choices that support the life you're building. Your anchor should give you stability, not stop your progress.",
    snips: [
      { no: 1, title: "The Dream Home", t: "opening", env: "levee" },
      { no: 1, sub: true, title: "Wanting vs. ready", t: "kc", env: "levee", items: [
        { q: "What decides if you're ready to own a home?", type: "one", opts: ["How nice it looks", "Your income, expenses, savings and responsibilities", "Where it is"], ans: 1, why: "Wanting a place and being ready for it are two different things." } ],
        cliff: [["LEXI", "Design, did you see the price on that sign?"]] },
      { no: 2, title: "The Price on the Sign", t: "teach", env: "levee", who: "lexi", d: [["LEXI", "The sign says: $1,200 a month."], ["LEXI", "Design brings home $3,000 a month. Design can afford $1,200!"], ["LEXI", "That payment is only part of the picture. What about property taxes, insurance, utilities, upkeep, transportation and food?"]],
        lines: ["Getting approved for a loan is one thing.", "The advertised payment is another.", "What you can truly afford is a third."], cliff: [["LEXI", "Wait. How much does it really cost to live on Design's own?"]] },
      { no: 3, title: "The Cost of Leaving the Dock", t: "baseline", env: "boat", d: [["LEXI", "Design saved enough for Design's rent. Design is ready!"], ["LEXI", "Rent is only one cost. Living on your own can include food, utilities, transportation, insurance, a phone, debt payments and savings."]], items: [
        { q: "True or false: rent is the only cost of living on your own.", type: "one", opts: TF, ans: 1 },
        { q: "Take-home pay is $2,500. Expenses are $2,200. How much is left? ($)", type: "num", ans: 300 },
        { q: "Which cost might you pay before you move in?", type: "one", opts: ["A security deposit", "Next year's groceries", "A car wash"], ans: 0 } ] },
      { no: 3, sub: true, title: "Sort the costs", t: "kc", items: [
        { q: "Monthly rent is…", type: "one", opts: ["A recurring cost", "An upfront cost", "An occasional cost"], ans: 0, why: "It comes every month." },
        { q: "A security deposit is…", type: "one", opts: ["A recurring cost", "An upfront cost", "An occasional cost"], ans: 1, why: "You pay it before you move in." },
        { q: "Fixing a broken window is…", type: "one", opts: ["A recurring cost", "An upfront cost", "An occasional cost"], ans: 2, why: "It happens now and then." } ] },
      { no: 4, title: "The Toll to Enter", t: "kc", env: "bridge", d: [["LEXI", "A toll bridge stands at the entrance to Rental Harbor."], ["LEXI", "They have to pay before they can even get inside?"], ["LEXI", "Moving in can mean deposits, first month's rent, moving costs and utility setup. Buying can mean a down payment and closing costs."]],
        note: "First month $1,000 · deposit $1,000 · moving $300 · utility setup $150 · supplies $350. Real deposits, fees and rules vary.", items: [
        { q: "What is the total move-in cost? ($)", type: "num", ans: 2800, why: "$1,000 + $1,000 + $300 + $150 + $350 = $2,800." } ],
        cliff: [["LEXI", "Design saved enough for one month's rent, but not enough to move in!"]] },
      { no: 5, title: "The House That Drains the River", t: "kc", env: "storm", d: [["LEXI", "Design is making Design's house payment. Why am Design running out of money?"], ["LEXI", "You planned for the payment, but not the whole lifestyle. Every cost is another channel your money flows into."]],
        note: "Take-home $3,000. Payment $1,200 + other housing $650 + other living costs and savings $1,250.", items: [
        { q: "What do all the costs add up to? ($)", type: "num", ans: 3100, why: "$1,200 + $650 + $1,250 = $3,100." },
        { q: "What is left each month? (Use a minus sign if short.) ($)", type: "num", ans: -100, why: "$3,000 − $3,100 = −$100. The plan needs more than he brings home." } ],
        cliff: [["LEXI", "What happens if something breaks?"]] },
      { no: 5, sub: true, title: "Can I Afford This Lifestyle?", t: "calc", id: "lifestyle", preset: { pay: 3000, house: 1850, trans: 0, other: 1250, rep: 2400, cush: 1000 }, note: "Housing here is the $1,200 payment plus $650 in other housing costs. A positive number alone doesn't prove you can afford it." },
      { no: 5, sub: true, title: "Give every dollar a job", t: "calc", id: "b503020" },
      { no: 5, sub: true, title: "Build your money plan", t: "plan" },
      { no: 6, title: "The Car Payment Trap", t: "kc", env: "river", d: [["LEXI", "An ad at the transportation dock: only $350 a month!"], ["LEXI", "Only $350 a month! That's affordable."], ["LEXI", "A car payment isn't the whole cost. You may also pay for insurance, fuel, registration, upkeep and repairs."]],
        note: "Payment $350 · insurance $150 · fuel $120 · upkeep savings $75 · registration savings $15.", items: [
        { q: "What is the real monthly cost? ($)", type: "num", ans: 710, why: "$350 + $150 + $120 + $75 + $15 = $710." } ],
        cliff: [["LEXI", "That car costs about twice what you thought!"]] },
      { no: 6, sub: true, title: "Another way to get there", t: "leak", text: "Which question helps Design compare ways to get around?", opts: [{ t: "Which one has the shiniest paint?", ok: false, why: "Looks don't move the budget." }, { t: "What does each choice cost in total, and is it reliable and easy to use?", ok: true, why: "Compare cost, reliability, access and convenience." }] },
      { no: 7, title: "The $2,400 Surprise", t: "kc", env: "storm", d: [["LEXI", "A storm builds over Ownership Harbor. A repair costs $2,400."], ["LEXI", "Design did not plan for this. Design only have $1,000 saved!"]], items: [
        { q: "How much is Design short? ($)", type: "num", ans: 1400, why: "$2,400 − $1,000 = $1,400." } ] },
      { no: 7, sub: true, title: "What should Design do?", t: "choice", id: "w4a", env: "storm", who: "lexi", d: [["LEXI", "Owning things comes with responsibilities. An emergency fund can keep a surprise from becoming a crisis."]],
        setup: "The repair is $2,400 and Design has $1,000. What should he do?", opts: [
        { t: "Ignore the problem", res: "The damage and the safety risk may grow.", tag: "costly", lexi: "Waiting can make a repair bigger." },
        { t: "Take expensive financing right away", res: "He adds a new cost and a new monthly bill.", tag: "costly", lexi: "Fast money can be the most expensive money." },
        { t: "Check the repair, check his coverage and compare safe options", res: "He makes an informed choice and protects his must-pay bills.", tag: "strong", lexi: "Check first, then decide. Urgent safety problems still get fixed right away." },
        { t: "Spend all his savings without checking his bills", res: "The repair is paid, but rent and food are now at risk.", tag: "trade", lexi: "It works, with trade-offs. Protect your must-pay bills too." } ],
        cliff: [["LEXI", "Captain, the problem isn't just the repair. It's the plan that didn't prepare for it."]] },
      { no: 8, title: "Is Your Anchor Too Heavy?", t: "calm" },
      { no: 8, sub: true, title: "Captain's Log", t: "reflect", d: [["LEXI", "Captain, we found three leaks: housing budgets that leave things out, car costs that are too low and no plan for emergencies. Now let's fix the plan."]], q: "Which cost surprised you the most this week, and why?" },
      { no: 9, title: "Rent or Own?", t: "teach", env: "levee", who: "lexi", d: [["LEXI", "Renting is throwing money away, right?"], ["LEXI", "Rent pays for a place to live and can give you flexibility. Owning may build equity, but it comes with costs, risks and responsibilities."]],
        lines: ["Renting: often lower upfront costs and more flexibility. The lease says who fixes what.", "Owning: a down payment and closing costs up front, and the owner usually pays for repairs.", "Both can change: rent can go up, and home values can go up or down."], cliff: [["LEXI", "What if the better choice depends on where they are in life?"]] },
      { no: 9, sub: true, title: "Myth or fact?", t: "kc", items: [
        { q: "Renting is always throwing money away.", type: "one", opts: TF, ans: 1, why: "Rent buys a place to live and flexibility. The right choice depends on your situation." },
        { q: "Which one may build equity?", type: "one", opts: ["Paying rent", "Paying down a home loan"], ans: 1, why: "Equity can grow as you pay down the loan, but home values can also fall." } ] },
      { no: 10, sub: true, title: "What a lender looks at", t: "morttour" },
      { no: 10, sub: true, title: "Which one is this?", t: "leak", text: "A bank statement shows which part?", opts: [
        { t: "Income", ok: false, why: "Income is pay stubs and W-2s." },
        { t: "Property", ok: false, why: "Property is the home and what it is worth." },
        { t: "Assets", ok: true, why: "A bank statement shows money you already have. That part is assets." },
        { t: "Credit", ok: false, why: "Credit is the report of how you have paid." } ] },
      { no: 10, title: "What's Inside a Mortgage Payment?", t: "kc", env: "nav", d: [["LEXI", "Why does Design's payment include more than the money Design borrowed?"], ["LEXI", "A mortgage payment may include principal, interest, property taxes and insurance. We call these four parts PITI. Other costs can apply too."]],
        note: "Principal $400 · interest $800 · taxes $250 · insurance $150.", items: [
        { q: "What is the total PITI payment? ($)", type: "num", ans: 1600, why: "$400 + $800 + $250 + $150 = $1,600." },
        { q: "Paying back the money you borrowed is called…", type: "one", opts: ["Principal", "Interest", "Insurance"], ans: 0, why: "Principal is the borrowed money." },
        { q: "Which part lowers what you still owe?", type: "one", opts: ["Interest", "Principal", "Taxes"], ans: 1, why: "Only principal pays down the loan. Mortgage insurance, association fees, upkeep and utilities can add more." } ] },
      { no: 11, title: "How Much Does Borrowing Really Cost?", t: "calc", id: "mortgage", env: "nav", d: [["LEXI", "This loan has a lower monthly payment. It must be the better deal."], ["LEXI", "A longer loan can lower the monthly payment but raise the total interest. Compare the whole agreement."]], note: "Fictional: a $200,000 home, 10% down, a 6.00% fixed rate. Try 30, 20 and 15 years." },
      { no: 11, sub: true, title: "Compare the terms", t: "kc", note: "Same $180,000 loan at 6%. 30 years: about $1,079 a month and $208,509 in interest. 15 years: about $1,519 a month and $93,410 in interest.", items: [
        { q: "Which loan has the lower monthly payment?", type: "one", opts: ["30 years", "15 years"], ans: 0, why: "Spreading payments over more months makes each one smaller." },
        { q: "Which loan costs less interest in total?", type: "one", opts: ["30 years", "15 years"], ans: 1, why: "$93,410 vs. $208,509." } ],
        cliff: [["LEXI", "So the cheapest payment isn't always the cheapest loan?"]] },
      { no: 12, title: "What Do You Actually Own?", t: "kc", env: "gold", d: [["LEXI", "Inside the ownership vault."], ["LEXI", "If Legacy's home is worth $250,000, do Legacy has $250,000 in wealth?"], ["LEXI", "Not always. Home equity is the home's estimated value minus the debt you still owe on it."]], items: [
        { q: "Value $250,000. Still owed $180,000. What is the equity? ($)", type: "num", ans: 70000, why: "$250,000 − $180,000 = $70,000." },
        { q: "Is equity the same as cash in your hand?", type: "one", opts: YN, ans: 1, why: "Equity isn't cash. Selling costs lower what you'd get, and values can go down." } ],
        cliff: [["LEXI", "But what if the house loses value?"]] },
      { no: 13, title: "Read Before You Drop the Anchor", t: "rules", env: "bridge", min: 5, d: [["LEXI", "Where do Design sign?"], ["LEXI", "Before you sign, understand the payment, how long it lasts, the deposit, fees, who fixes what and how the agreement ends."]],
        q: "Tap the parts of a lease you'd check before signing. (Practice only. Week 6 goes deeper on contracts.)", opts: ["Payment and due date", "How long it lasts", "Security deposit", "Who fixes what", "Late fees", "Renewal and ending", "Questions to ask first"],
        cliff: [["LEXI", "What happens if they sign something they don't understand?"]] },
      { no: 14, title: "Build Your Protective Levees", t: "kc", env: "levee", d: [["LEXI", "If something happens to their things, who pays?"], ["LEXI", "Insurance may help pay for certain losses. Each policy covers different things, with its own terms, limits and exclusions."]], items: [
        { q: "Someone steals a renter's laptop. Which coverage may help?", type: "one", opts: ["Renters insurance", "Homeowners insurance", "Auto liability"], ans: 0, why: "Renters insurance covers the renter's belongings." },
        { q: "A storm damages a home someone owns. Which coverage may help?", type: "one", opts: ["Renters insurance", "Homeowners insurance", "Auto liability"], ans: 1, why: "Homeowners insurance can cover covered damage to the home." },
        { q: "A driver causes a car accident. Which coverage may help?", type: "one", opts: ["Renters insurance", "Homeowners insurance", "Auto liability"], ans: 2, why: "Liability coverage helps when you're responsible for harm." },
        { q: "Flood damage usually needs…", type: "one", opts: ["Separate flood coverage, where it applies", "Nothing extra"], ans: 0, why: "Many policies leave out floods." } ],
        cliff: [["LEXI", "Insurance matters, but it doesn't replace an emergency fund."]] },
      { no: 15, title: "Build Your Emergency Harbor", t: "calc", id: "emharbor", env: "gold", d: [["LEXI", "Design does not want another $2,400 surprise to stop their journey."], ["LEXI", "Start with your must-pay costs, your savings and your risks. Then set an emergency savings goal that fits you."]], note: "Fictional numbers. Try 1, 3 or 6 months." },
      { no: 16, title: "Your AI Housing Wingman", t: "lexi", env: "engine", d: [["LEXI", "They have all these numbers. How do they organize them?"], ["LEXI", "AI can help organize information and compare choices. But we check the costs, loan terms, insurance and agreements ourselves."]],
        prompt: "LEXI, help me compare a fictional housing plan. Ask me one question at a time. Don't tell me where to live.",
        asks: ["What is your take-home pay each month?", "What do you already owe each month?", "What will it cost up front to move in?", "What will housing cost each month?", "What will transportation and other living cost?", "What insurance and upkeep should you plan for?", "How much emergency savings do you have, and what are your risks?", "What are the pros and cons of each choice?", "What do you still need to check?", "What is one action you'll take next?"] },
      Object.assign({}, w4aavd, { no: 16, sub: true, title: "Check the AI's math", d: [["LEXI", "Captain, you practiced with us. Now it's time to make your own decision."]] }),
      ...w4kc,
      { no: 18, title: "The Storm on the Horizon", t: "finale" } ],
    cliff: [["LEXI", "They finally understand what it costs to live on their own."], ["LEXI", "They planned their costs, their savings and their responsibilities."], ["LEXI", "Thunder. Upstream, a levee is damaged."], ["LEXI", "LEXI, what's that?"], ["LEXI", "Captain, you've learned how to build your life. But what if something threatens everything you've built?"], ["LEXI", "Who protects their legacy if they are not here?"]],
    trailer: ["Next time…", "Storm clouds. A crack in the levee.", "LEXI, there's a crack in their levee!", "Building your river is important. Have you built anything to protect it?"]
  });

  /* ======================= WEEK 5 ======================= */
  const w5kc = kc17(5);
  Object.assign(W(5), {
    env: "storm",
    power: "What happens to everything you've built if something happens to you?",
    belief: "Building wealth is only part of the journey. Protecting it and passing it on wisely matter just as much.",
    analogy: "The sky darkens, the water rises and the levee cracks. Legacy sees that the bridge to the next generation isn't finished. Building the river and protecting it are two different jobs.",
    problem: "People build for years without a plan to protect it. They wait until an emergency, illness, accident, identity theft or family loss, when choices can cost more or be impossible to undo.",
    promise: "Spot risks, compare basic insurance, guard your identity, learn the basics of estate planning and build a protection and legacy roadmap. This week doesn't sell insurance or create legal documents.",
    world: [["The Unexpected Storm", "Illness, accidents, lost income, damage"], ["The Protective Levees", "Insurance, emergency savings, managing risk"], ["The Legacy Vault", "Documents, family knowledge, records, wishes"], ["The Digital Shield", "Protecting your identity online"], ["The Legacy Bridge", "Passing on wealth, knowledge, values and opportunities"], ["The Golden Key", "Knowledge (Legacy's symbol)"]],
    lanes: "Protection Ready · Legacy Ready (supporting: Money, Tax, Systems, AI Ready)", comps: "M05, M10, S04, S07, S08, P01–P10, L01–L10, A03, A04, A05",
    before: [["Nothing is going to happen to me.", "Unexpected events can happen."], ["Insurance is another bill I don't need.", "I understand how insurance manages risk."], ["All policies work the same.", "I compare premiums, deductibles, limits and exclusions."], ["My family will figure it out.", "I see why writing down wishes matters."], ["Estate planning is only for rich people.", "Legacy planning matters at every income."], ["My passwords are good enough.", "I can make my digital protection stronger."], ["AI can write my will.", "I know AI's limits and when to ask a professional."], ["I hope everything works out.", "I have a protection and legacy plan I can measure."]],
    opening: [["LEXI", "Ownership Harbor. Last week's plan is in place."], ["LEXI", "They have income, a place to live and a plan. What else could they need?"], ["LEXI", "Thunder."], ["LEXI", "What up doe, Captain! Building your river is important. But have you built anything to protect it?"]],
    daily: ["What Are You Protecting?", "Understanding Insurance", "Protecting Your Income and Family", "Protecting Your Identity and Digital Life", "Who Receives What You Own?", "Wills, Trusts and Powers of Attorney", "My Protection and Legacy Plan"],
    playbook: [["01", "My Protection Inventory", [1, 2]], ["02", "My Insurance Comparison", [3, 4, 5, 9]], ["03", "My Income and Family Protection Plan", [6, 10, 11]], ["04", "My Digital Shield Checklist", [12]], ["05", "My Beneficiary and Ownership Review", [13]], ["06", "My Estate Planning Readiness Checklist", [14, 15]], ["07", "My 30-Day Protection and Legacy Plan", [16]], ["08", "My Independent Mastery Evidence", [17]], ["09", "My Week 5 Growth Reflection", [7, 8]], ["10", "My Personal Readiness GPS Update", [18]]],
    closing: "Captain, wealth isn't just what you collect. It's also what you protect, what you preserve and what you make possible for someone else.",
    snips: [
      { no: 1, title: "The Storm Nobody Expected", t: "opening", env: "storm" },
      { no: 1, sub: true, title: "What could go wrong?", t: "rules", env: "storm", min: 5, q: "Tap every risk that could hit a family. (All five are real.)", opts: ["Losing income", "Damage to property", "Health problems", "Identity theft", "Changes in the family"], cliff: [["LEXI", "LEXI, there's a crack in their levee!"]] },
      { no: 2, title: "What Are You Protecting?", t: "teach", env: "levee", who: "lexi", d: [["LEXI", "Design thought protection was only about protecting Design's money."], ["LEXI", "Your ability to earn, your things, your identity, your knowledge and the people who count on you all need protecting."]],
        lines: ["Your ability to earn income.", "Your things, your identity and your knowledge.", "The people who depend on you."], cliff: [["LEXI", "Now that they know what matters, how do they protect it?"]] },
      { no: 2, sub: true, title: "My protection inventory", t: "reflect", q: "Name three things in a pretend household that need protecting. You can't find the gaps until you name them." },
      { no: 3, title: "Why the River Needs Levees", t: "teach", env: "levee", who: "lexi", d: [["LEXI", "Why am Design paying for protection when nothing has happened?"], ["LEXI", "Insurance helps manage certain money risks. You pay for coverage, and the policy explains which losses may be covered."]],
        lines: ["Insurance is an agreement: you pay, and it may pay for certain losses.", "Kinds include health, auto, renters, homeowners, life, disability and business.", "Each policy has its own rules about what it covers."], cliff: [["LEXI", "Does that mean insurance pays for everything?"]] },
      { no: 4, title: "What's Inside Your Insurance Policy?", t: "kc", env: "nav", d: [["LEXI", "Premium? Deductible? Coverage limit? What does all this mean?"]], items: [
        { q: "A premium is…", type: "one", opts: ["What you pay for coverage", "The most the policy pays", "What isn't covered"], ans: 0, why: "You pay the premium to keep your coverage." },
        { q: "A deductible is…", type: "one", opts: ["A request for benefits", "What you may pay toward a covered loss", "The named person who receives money"], ans: 1, why: "You pay that part first." },
        { q: "A coverage limit is…", type: "one", opts: ["The most the policy pays", "What you pay each month", "What isn't covered"], ans: 0, why: "The policy won't pay past its limit." },
        { q: "An exclusion is…", type: "one", opts: ["What you pay each month", "What isn't covered", "A request for benefits"], ans: 1, why: "Exclusions are left out of the coverage." },
        { q: "A claim is…", type: "one", opts: ["A request for benefits", "The most the policy pays", "What you pay for coverage"], ans: 0, why: "You file a claim to ask the insurer to pay." },
        { q: "A beneficiary is…", type: "one", opts: ["What isn't covered", "The named person who receives the money", "A deductible"], ans: 1, why: "Some policies pay the person you name." } ],
        cliff: [["LEXI", "Captain, having insurance doesn't mean you understand your protection."]] },
      { no: 5, title: "The Levee With a Hidden Crack", t: "kc", env: "storm", d: [["LEXI", "Design has insurance. Why do Design still have to pay anything?"], ["LEXI", "The deductible, the limit and the exclusions decide what's left for you to pay."]],
        note: "A covered loss of $5,000. Deductible $1,000. Coverage limit $10,000.", items: [
        { q: "How much does the insurer pay? ($)", type: "num", ans: 4000, why: "$5,000 − $1,000 deductible = $4,000, which is under the $10,000 limit." },
        { q: "How much do you pay? ($)", type: "num", ans: 1000, why: "You pay the $1,000 deductible." } ],
        cliff: [["LEXI", "What if the next emergency hits their income instead of their things?"]] },
      { no: 5, sub: true, title: "Claim Simulator", t: "calc", id: "claim" },
      { no: 6, title: "When the Water Stops Flowing", t: "kc", env: "storm", d: [["LEXI", "Design cannot work for the next three months. How will Design pay Design's bills?"]],
        note: "Must-pay costs $3,000 a month for 3 months. Savings $4,000. No other income.", items: [
        { q: "How much is needed for 3 months? ($)", type: "num", ans: 9000, why: "$3,000 × 3 = $9,000." },
        { q: "How big is the gap? ($)", type: "num", ans: 5000, why: "$9,000 − $4,000 = $5,000." } ],
        cliff: [["LEXI", "Captain, disability insurance and life insurance cover different risks. Neither one is an emergency savings account."], ["LEXI", "What happens if the income never comes back?"]] },
      { no: 7, title: "The Missing Instructions", t: "teach", env: "bridge", who: "lexi", d: [["LEXI", "Inside the Legacy Vault."], ["LEXI", "They have savings, property and a business. But where are the instructions for what happens to them?"], ["LEXI", "Ownership records, beneficiary forms and estate planning documents can decide who manages or receives things. Without a plan, default legal rules may apply."], ["LEXI", "Design always thought Design's family would know what to do."]],
        lines: ["Leak 1: not really understanding your insurance.", "Leak 2: income with no protection.", "Leak 3: no instructions for what happens to what you own."] },
      { no: 8, title: "What Matters Most?", t: "calm" },
      { no: 8, sub: true, title: "Captain's Log", t: "reflect", d: [["LEXI", "Protection isn't about living in fear. It's about preparing for the things that matter to you."]], q: "What matters most to you to protect? You can skip this or use a pretend answer." },
      { no: 9, title: "Compare Before You Commit", t: "kc", env: "nav", d: [["LEXI", "Design will take the cheapest one."], ["LEXI", "A lower premium doesn't always mean better value."]],
        note: "Policy A: $75 a month, $2,000 deductible. Policy B: $125 a month, $500 deductible. Both cover up to $25,000.", items: [
        { q: "What does Policy A cost in premiums for a year? ($)", type: "num", ans: 900, why: "$75 × 12 = $900." },
        { q: "How much more is B's yearly premium than A's? ($)", type: "num", ans: 600, why: "$125 × 12 = $1,500. $1,500 − $900 = $600." },
        { q: "One $4,000 covered loss happens. What does A cost that year in all? ($)", type: "num", ans: 2900, why: "$900 + $2,000 deductible = $2,900." },
        { q: "What does B cost that year in all? ($)", type: "num", ans: 2000, why: "$1,500 + $500 deductible = $2,000." } ],
        cliff: [["LEXI", "What if they save on the premium but can't pay the deductible?"]] },
      { no: 9, sub: true, title: "Compare Two Policies", t: "calc", id: "policy2" },
      { no: 10, title: "Protecting Your Ability to Earn", t: "kc", env: "levee", note: "Must-pay costs $3,000 a month for 3 months. Savings $4,000. Other income $1,000 a month.", items: [
        { q: "How much other income comes in over 3 months? ($)", type: "num", ans: 3000, why: "$1,000 × 3 = $3,000." },
        { q: "What are the total resources? ($)", type: "num", ans: 7000, why: "$4,000 + $3,000 = $7,000." },
        { q: "What is the gap? ($)", type: "num", ans: 2000, why: "$9,000 − $7,000 = $2,000." } ],
        cliff: [["LEXI", "Now they understand losing income for a while. What about protecting the people who depend on them?"]] },
      { no: 10, sub: true, title: "Income Interruption Simulator", t: "calc", id: "incomegap" },
      { no: 11, title: "Protecting the People Who Depend on You", t: "kc", env: "bridge", d: [["LEXI", "If Legacy's income stopped for good, what would still need paying?"], ["LEXI", "Life insurance may pay a death benefit to the people you name. This is an example, not a recommendation."]],
        note: "Final costs $15,000 · debts and duties $35,000 · 3 years of support $90,000 · education $20,000 · resources already in place $40,000.", items: [
        { q: "What is the total need? ($)", type: "num", ans: 160000, why: "$15,000 + $35,000 + $90,000 + $20,000 = $160,000." },
        { q: "What is the gap after resources? ($)", type: "num", ans: 120000, why: "$160,000 − $40,000 = $120,000." } ],
        cliff: [["LEXI", "How does the insurance company know who should get the money?"]] },
      { no: 11, sub: true, title: "Life Insurance Needs Calculator", t: "calc", id: "lifeins", preset: { debts: 35000, inc: 30000, yrs: 3, final: 15000, edu: 20000, have: 40000 } },
      { no: 12, title: "The Digital Intruder", t: "leak", env: "nav", d: [["LEXI", "It says Design's bank account will close unless Design confirm Design's password right now."], ["LEXI", "Rushing you, threats, strange links and asks for private information are common warning signs."]],
        text: "A pretend message says: \"Your account will be suspended in 15 minutes. Enter your username, password and code.\" What do you do?", opts: [
        { t: "Click the link", ok: false, why: "The link could steal your login." },
        { t: "Reply with the information", ok: false, why: "Never send passwords or codes." },
        { t: "Contact the bank yourself, using a number or app you trust", ok: true, why: "You check it on your own terms." },
        { t: "Forward it to friends", ok: false, why: "That spreads the scam." } ] },
      { no: 12, sub: true, title: "Your digital shield", t: "teach", env: "nav", who: "lexi", lines: ["Use strong, different passwords and two-step login.", "Never share one-time codes or passwords.", "Contact companies yourself, using a number or app you trust."], cliff: [["LEXI", "Protecting their money also means protecting their identity."]] },
      { no: 13, title: "Who Receives What You Own?", t: "kc", env: "bridge", d: [["LEXI", "Legacy know what Legacy own. But who gets it when Legacy is gone?"], ["LEXI", "Some accounts and policies let you name a beneficiary."], ["LEXI", "What if the person Design named years ago isn't who Design wants now?"]], items: [
        { q: "When should you review beneficiary forms?", type: "one", opts: ["Never", "After big life changes, like a marriage, divorce, birth or death"], ans: 1, why: "Old forms can send money to the wrong person." },
        { q: "True or false: a will always overrides a valid beneficiary form.", type: "one", opts: TF, ans: 1, why: "Not necessarily. A valid beneficiary form can decide who receives that account." } ] },
      { no: 13, sub: true, title: "Who receives what?", t: "calc", id: "beneficiary" },
      { no: 14, title: "The Three Missing Keys", t: "kc", env: "gold", d: [["LEXI", "Three keys can help: a will, a trust and a power of attorney. Health care planning papers matter too."]], note: "Rules vary by place. Education only. The app never creates legal documents.", items: [
        { q: "Which can say who gets property after death and may name guardians for children?", type: "one", opts: ["A will", "A power of attorney", "A deductible"], ans: 0, why: "That's what a will is for." },
        { q: "Which manages assets under its own written terms?", type: "one", opts: ["A trust", "A claim", "A premium"], ans: 0, why: "A trust holds and manages assets." },
        { q: "Which lets someone act for you while you're alive?", type: "one", opts: ["A will", "A power of attorney"], ans: 1, why: "A power of attorney works during your lifetime." } ] },
      { no: 15, title: "Build Your Legacy Vault", t: "rules", env: "gold", min: 3, d: [["LEXI", "Design has important papers everywhere…."], ["LEXI", "List what exists, where it's kept and who needs access. The app saves statuses only, never documents."]],
        q: "Tap the vault categories you'd track. (Labels only. Your Records Playbook tracks status the same way.)", opts: ["Identification", "Insurance", "Financial accounts", "Ownership records", "Business", "Estate planning", "Emergency contacts", "Family history", "Digital account instructions"] },
      { no: 16, title: "A Legacy Greater Than Money", t: "reflect", env: "bridge", d: [["LEXI", "What if Legacy does not have a lot of money to leave behind?"], ["LEXI", "Your legacy can include knowledge, values, family stories, skills, creations, relationships and opportunities."]], q: "Name three things you want to pass on that aren't money." },
      { no: 16, sub: true, title: "Your protection and legacy map", t: "lexi", prompt: "LEXI, help me map protection and legacy for a fictional household. Ask one question at a time. No products, no coverage amounts and no legal documents.",
        asks: ["What does this household need to protect?", "Which risk worries you most?", "What protection is already in place?", "What would happen to income if someone couldn't work?", "Who depends on this household?", "Are beneficiary forms up to date?", "Where are important papers kept (status only)?", "What non-money legacy matters most?", "What would you ask a professional?", "What is one action for the next 30 days?"] },
      { no: 16, sub: true, title: "Grow It: a storm year", t: "growit", calc: "grow", preset: { m: 100, y: 30, r: 6 }, text: "Investing can grow over time, but it can also drop. If a $10,000 investment falls 15%, it's worth $8,500. Practice only, not advice." },
      ...w5kc,
      { no: 18, title: "The Bridge Beyond the Storm", t: "finale" } ],
    cliff: [["LEXI", "They made it through the storm."], ["LEXI", "And now they know how to protect what they've built."], ["LEXI", "A golden envelope waits at the bridge: a $10,000 offer."], ["LEXI", "Look at this! All Design has to do is sign!"], ["LEXI", "Captain, not every opportunity takes you where you want to go."], ["LEXI", "What aren't they telling them?"]],
    trailer: ["Next time…", "A golden bridge rises. An envelope with $10,000 inside.", "Design, did you read the other pages?", "Before you cross a bridge, make sure you know where it goes."]
  });

  /* ======================= WEEK 6 ======================= */
  const w6kc = kc17(6);
  Object.assign(W(6), {
    env: "bridge",
    power: "Just because an opportunity is there, does that mean you should take it?",
    belief: "Every opportunity deserves a careful look before you commit.",
    analogy: "After the storm, a golden bridge and an envelope appear: a $10,000 offer. Not every opportunity is worth taking, not every dollar offered is a dollar earned, and not every agreement should be signed.",
    problem: "People decide based on excitement, pressure, promises or the dollar amount: jobs, business deals, sponsorships, financing, subscriptions and partnerships.",
    promise: "Weigh opportunities, spot contract terms, figure out an offer's real value, recognize warning signs, ask better questions and decide before you commit.",
    world: [["The Golden Bridge", "Opportunities"], ["The Opportunity Gate", "Decisions before you commit"], ["The Contract Chamber", "Written terms"], ["The Hidden Toll Station", "Hidden costs"], ["The Verification Tower", "Checking facts and stopping scams"], ["The Negotiation Table", "Asking for changes"], ["The Fork in the River", "Accept, negotiate, decline or investigate"], ["The Golden Key", "Knowledge (Legacy's symbol)"]],
    lanes: "Money Ready · Systems Ready · Protection Ready (supporting: Tax, Legacy, AI Ready)",
    before: [["I need to say yes before it disappears.", "I review first."], ["They offered $10,000, so I'm making $10,000.", "I know the offer from what I really keep."], ["I trust them.", "Written terms matter."], ["It's too complicated.", "I know which parts need attention."], ["Negotiating might make them dislike me.", "I can ask respectfully."], ["Every opportunity is good.", "I check it against my goals."], ["AI told me the contract was safe.", "AI can't promise a contract is legally safe."], ["I don't know when to walk away.", "I have a plan I can use again."]],
    opening: [["LEXI", "After the storm, a golden bridge rises. An envelope waits."], ["LEXI", "Ten thousand dollars! All Design has to do is sign this agreement."], ["LEXI", "What up doe, Captain! Before we celebrate, let's understand what Design is being offered and what he has to give in return."], ["LEXI", "Design, did you read the other pages?"]],
    daily: ["Recognizing Real Opportunities", "Read Before You Sign", "Understanding the Real Value of an Offer", "Obligations, Restrictions and Hidden Costs", "Verifying Opportunities and Avoiding Scams", "Negotiating and Asking Better Questions", "My Opportunity and Contract Decision Plan"],
    playbook: [["01", "Opportunity Inventory", [1, 2]], ["02", "Ten-Question Contract Review", [3, 10]], ["03", "Opportunity Financial Value Calculator", [4, 5, 6]], ["04", "Hidden Costs and Restrictions Review", [7]], ["05", "Opportunity Verification Checklist", [9]], ["06", "Negotiation and Communication Plan", [13, 14]], ["07", "Opportunity Decision Roadmap", [16]], ["08", "Six-Lane Opportunity Scorecard", [15]], ["09", "Independent Mastery Evidence", [17]], ["10", "Week 6 Growth Reflection", [8]], ["11", "Personal Readiness GPS Update", [18]]],
    closing: "Captain, your signature isn't just your name on paper. It can commit your time, money, duties and future chances. Understand what you're agreeing to before you sign.",
    snips: [
      { no: 1, title: "The Golden Envelope", t: "opening", env: "bridge" },
      { no: 1, sub: true, title: "What should Design check?", t: "rules", env: "bridge", min: 4, q: "Tap what you'd check before signing anything.", opts: ["What I have to do", "When I get paid", "How long it lasts", "What I'm not allowed to do", "Who owns what I make", "How it ends"] },
      { no: 2, title: "Where Does This Bridge Lead?", t: "kc", env: "bridge", d: [["LEXI", "Why can't they just cross every bridge?"], ["LEXI", "Your time, money and energy are limited. Saying yes to one opportunity may mean saying no to another."]], items: [
        { q: "Saying yes to one opportunity may mean…", type: "one", opts: ["Saying no to another", "Nothing else changes"], ans: 0, why: "Time and energy are limited." },
        { q: "Before you decide if an offer is good, decide…", type: "one", opts: ["What \"good\" means for you", "How fast you can sign"], ans: 0, why: "Your goals are the measuring stick." } ],
        cliff: [["LEXI", "What if the offer that pays the most takes them the wrong way?"]] },
      { no: 2, sub: true, title: "What does good mean to you?", t: "reflect", q: "Rank these for you: an extra job, training, a business partnership or a sponsorship. Which comes first, and why?" },
      { no: 3, title: "The Agreement Behind the Opportunity", t: "kc", env: "nav", d: [["LEXI", "It's just paperwork…."], ["LEXI", "A contract is an agreement that can create rights and duties the law can enforce."]], items: [
        { q: "Compensation means…", type: "one", opts: ["What you're paid", "How long it lasts", "How it ends"], ans: 0, why: "Compensation is your pay." },
        { q: "Deliverables means…", type: "one", opts: ["What you must provide", "Who signs", "When it ends"], ans: 0, why: "The work you promise to deliver." },
        { q: "The term means…", type: "one", opts: ["What you're paid", "How long it lasts", "Who owns your work"], ans: 1, why: "The term is the length of the deal." },
        { q: "Exclusivity means…", type: "one", opts: ["You can't work with others like them", "You get paid twice", "You can quit anytime"], ans: 0, why: "It limits other deals." },
        { q: "Termination means…", type: "one", opts: ["How the agreement can end", "The first payment", "A bonus"], ans: 0, why: "How and when it can end." } ],
        cliff: [["LEXI", "What if one of them can't do everything it requires?"]] },
      { no: 4, title: "What Are You Really Getting Paid For?", t: "kc", env: "bridge", d: [["LEXI", "Design is going to deposit ten thousand dollars tomorrow."]],
        note: "Paid in three parts: $2,000 at signing, $3,000 after the first deliverables and $5,000 at the end.", items: [
        { q: "How much is paid right after signing? ($)", type: "num", ans: 2000, why: "Only the first $2,000." },
        { q: "What do all three parts add up to? ($)", type: "num", ans: 10000, why: "$2,000 + $3,000 + $5,000 = $10,000, paid over time." } ],
        cliff: [["LEXI", "If they have to spend money before they get paid, where will it come from?"]] },
      { no: 5, title: "The Hidden Toll", t: "kc", env: "storm", d: [["LEXI", "Nobody told Design Design had to pay to cross this bridge!"]],
        note: "$10,000 offer. Travel $1,200 · equipment $800 · other $1,000. Pretend tax reserve: 25%.", items: [
        { q: "What are the total costs? ($)", type: "num", ans: 3000, why: "$1,200 + $800 + $1,000 = $3,000." },
        { q: "What is left before taxes? ($)", type: "num", ans: 7000, why: "$10,000 − $3,000 = $7,000." },
        { q: "What is a 25% reserve on $7,000? ($)", type: "num", ans: 1750, why: "$7,000 × 25% = $1,750." },
        { q: "What is left after the reserve? ($)", type: "num", ans: 5250, why: "$7,000 − $1,750 = $5,250." } ],
        cliff: [["LEXI", "Captain, $10,000 coming into your river doesn't mean $10,000 stays in your river."], ["LEXI", "They haven't even thought about taxes yet."]] },
      { no: 5, sub: true, title: "The Hidden Toll Simulator", t: "calc", id: "toll", note: "The reserve is a pretend budgeting number, not a tax bill." },
      { no: 6, title: "The Opportunity You Cannot See", t: "kc", env: "bridge", d: [["LEXI", "There's another offer over there, but this agreement says they can't take it."], ["LEXI", "Opportunity cost is the value of the next-best choice you give up."]],
        note: "Offer A: $10,000 − $3,000 costs = $7,000 for 140 hours, with 12 months of exclusivity. Offer B: $7,500 − $500 costs = $7,000 for 70 hours, not exclusive.", items: [
        { q: "Offer A: how much per hour? ($)", type: "num", ans: 50, why: "$7,000 ÷ 140 = $50 an hour." },
        { q: "Offer B: how much per hour? ($)", type: "num", ans: 100, why: "$7,000 ÷ 70 = $100 an hour." },
        { q: "Which offer leaves more freedom?", type: "one", opts: ["Offer A", "Offer B"], ans: 1, why: "B pays the same $7,000 in half the time, with no exclusivity." } ],
        cliff: [["LEXI", "What if the smaller offer gives them more freedom?"]] },
      { no: 6, sub: true, title: "The $10,000 Decision", t: "calc", id: "nil", preset: { pay: 10000, exp: 3000, hrs: 140, lost: 7000 } },
      { no: 7, title: "The Fine Print Nobody Read", t: "leak", env: "storm", d: [["LEXI", "Design, this agreement blocks other partnerships and lets the company use your content for two years."], ["LEXI", "Design thought Design was accepting ten thousand dollars. Design did not know Design was accepting all this."]],
        text: "Which leak did Design fall into?", opts: [{ t: "He only looked at the dollar amount", ok: true, why: "The three leaks: looking only at the offer amount, ignoring time and opportunity cost, and missing the contract's duties." }, { t: "He read every page", ok: false, why: "He didn't. Legacy did." }] },
      { no: 8, title: "What Is Your Yes Worth?", t: "calm" },
      { no: 8, sub: true, title: "Captain's Log", t: "reflect", d: [["LEXI", "Captain, you don't have to accept every opportunity to be successful. Sometimes protecting your future means asking one more question before saying yes."]], q: "When is it hard for you to say no? What could you ask first?" },
      { no: 9, title: "Is This Opportunity Real?", t: "leak", env: "nav", d: [["LEXI", "They're guaranteeing Design $5,000 if Design pay a processing fee today."], ["LEXI", "Guaranteed earnings, surprise upfront fees, pressure and people you can't check are warning signs."]],
        text: "A pretend offer: $5,000 a week, guaranteed. Pay a $250 fee in 30 minutes. No interview. What do you do?", opts: [
        { t: "Pay the fee fast so you don't miss out", ok: false, why: "Pressure and fees are warning signs." },
        { t: "Check the company, the sender and the offer yourself before doing anything", ok: true, why: "Even if the company is real, the person contacting you might not work there." },
        { t: "Send your bank details to get paid", ok: false, why: "Never share account details with someone you can't verify." } ] },
      { no: 10, title: "Read Before You Sign", t: "rules", env: "nav", min: 5, d: [["LEXI", "Ask these ten power questions before you sign anything."]],
        q: "Tap the power questions you'd ask about a pretend agreement.", opts: ["Who is this with?", "What do I receive?", "What do I provide?", "When and how am I paid?", "What costs or fees do I pay?", "How long does it last?", "What am I not allowed to do?", "Who owns and can use what I create?", "What if someone can't deliver?", "How does it end, and who should review it with me?"],
        cliff: [["LEXI", "What do they do when something isn't explained clearly?"]] },
      { no: 11, title: "The Tax Responsibility Nobody Mentioned", t: "teach", env: "dam", who: "lexi", d: [["LEXI", "They paid Design the full amount. Does that mean Design's taxes are handled?"], ["LEXI", "Employees and contractors are different."]],
        lines: ["Employee: taxes are usually held back from pay, and you get a W-2.", "Contractor: often nothing is held back, and you may get a 1099-NEC.", "Contractors track income and costs, and may need to make estimated payments."], cliff: [["LEXI", "They need to understand the tax dam before they spend everything."]] },
      { no: 12, title: "Meet Your AI Contract Wingman", t: "aavd", d: [["LEXI", "LEXI, can you tell Design if this contract is safe to sign?"], ["LEXI", "I can help you understand it. But I can't promise a contract is legally safe."]],
        ai: "\"Summary: You'll post 12 videos and get $10,000. There are no other rules.\"", ask: "The contract also has 12 months of exclusivity. What did the AI summary leave out?", opts: [{ t: "The 12-month exclusivity rule", ok: true }, { t: "Nothing. The summary is complete.", ok: false }] },
      { no: 12, sub: true, title: "Your contract review", t: "lexi", prompt: "LEXI, help me review a fictional agreement in plain language. Ask one question at a time. Don't tell me it's safe to sign.",
        asks: ["Who are the parties?", "What will you receive, and when?", "What must you provide?", "What costs or fees will you pay?", "How long does it last?", "What are you not allowed to do?", "Who owns what you create?", "What happens if someone can't deliver?", "How can it end?", "Who should review it with you?"] },
      { no: 13, title: "Everything Is Not Written in Stone", t: "choice", id: "w6a", env: "bridge", who: "lexi", d: [["LEXI", "Design does not like these terms, but Design does not want to lose the deal."], ["LEXI", "You can ask questions, ask for changes or say no. The other side may or may not agree."]],
        setup: "The deal has 12 months of exclusivity. What does Design say?", opts: [
        { t: "\"Fine. I'll sign it as it is.\"", res: "He keeps the deal but gives up other offers for a year.", tag: "costly", lexi: "Signing just to avoid an awkward talk can cost a lot." },
        { t: "\"Could we shorten the exclusivity to 3 months, or limit it to similar brands?\"", res: "He asks respectfully. They may say yes, no or offer something in between.", tag: "strong", lexi: "A respectful request is fair. Asking doesn't guarantee a yes." },
        { t: "\"Change everything or I walk.\"", res: "The talk ends fast, and he may lose the deal.", tag: "trade", lexi: "You can walk away, but demands can close doors." } ],
        cliff: [["LEXI", "What if they won't change anything?"]] },
      { no: 14, title: "Protect What You Create", t: "kc", env: "gold", d: [["LEXI", "What if an agreement lets someone else use everything they create?"], ["LEXI", "Owning something and giving someone permission to use it are different."]], items: [
        { q: "Owning your work and letting someone use it are…", type: "one", opts: ["The same thing", "Different things"], ans: 1, why: "A contract can give permission to use your work without giving away ownership, or it can do both. Read it." },
        { q: "Which can be something you create and own?", type: "one", opts: ["A book, a video, a photo, an app or a lesson plan", "Only money"], ans: 0, why: "Your name, image and likeness matter too." } ],
        cliff: [["LEXI", "Could a choice Design make today affect how Design earn from Design's work tomorrow?"]] },
      { no: 15, title: "The Opportunity Scorecard", t: "calc", id: "lane6", env: "nav", d: [["LEXI", "Score the offer 0 to 5 in each of the six lanes. A high score doesn't erase a serious risk."]], note: "Write down any serious concerns separately." },
      { no: 15, sub: true, title: "Opportunity Cost Scorecard", t: "calc", id: "scorecard" },
      { no: 16, title: "Four Doors, One Decision", t: "choice", id: "w6b", env: "bridge", who: "lexi", d: [["LEXI", "Design thought Design's only choices were yes or no."], ["LEXI", "You can accept, negotiate, investigate further or decline."]],
        setup: "The offer: $10,000, $3,000 in costs, 12 months of exclusivity. A $7,500 offer with no exclusivity is also waiting. Which door?", opts: [
        { t: "Accept as it is", res: "He gets $7,000 before taxes but can't take the other offer for a year.", tag: "trade", lexi: "Fine if exclusivity truly fits your goals." },
        { t: "Negotiate the exclusivity first", res: "He asks for a shorter or narrower limit before deciding.", tag: "strong", lexi: "Asking is fair. They may or may not agree." },
        { t: "Investigate further, then decide", res: "He checks the company and asks a trusted adult or professional to review it.", tag: "strong", lexi: "More facts, better decision." },
        { t: "Decline and take the smaller offer", res: "Same $7,000 in half the time, and he keeps his freedom.", tag: "trade", lexi: "Smaller can be smarter. Compare the whole deal." } ],
        cliff: [["LEXI", "Captain, now it's time to make your own decision."]] },
      ...w6kc,
      { no: 18, title: "The Bridge to Your Future", t: "finale" } ],
    cliff: [["LEXI", "They did it! They understood the agreement and made a better decision."], ["LEXI", "And now they know how much they might really earn."], ["LEXI", "Ahead, the tax dam slowly closes."], ["LEXI", "Wait! Where is Design's money going?"], ["LEXI", "Earning money is one thing. Knowing what you get to keep is something else."], ["LEXI", "What happens if they don't understand how this dam works?"]],
    trailer: ["Next time…", "The water rushes toward a giant dam.", "Design earned that money. Where is it going?", "Welcome to the Tax Dam."]
  });

  /* ======================= WEEK 7 ======================= */
  const w7kc = kc17(7), w7choice = old(7, (s) => s.id === "w7a"), w7aavd = old(7, (s) => s.t === "aavd"), w7lab = old(7, (s) => s.t === "f1040"), w7refund = old(7, (s) => s.t === "calc" && s.id === "refund");
  Object.assign(W(7), {
    env: "dam",
    power: "Do you understand what happens to your money before and after you receive it?",
    belief: "Understanding your tax responsibilities is part of building and protecting wealth.",
    analogy: "The dam sends some water another way before it reaches the boat. The dam isn't something we pretend isn't there. It's something we learn to navigate.",
    problem: "People earn money without knowing how it may be taxed, which records to keep or what to do during the year. They mix up a refund with paying no tax, spend business money without planning for taxes and trust wrong information.",
    promise: "Name common taxes, read basic tax forms, tell employee and contractor duties apart, explain deductions and credits, organize records, spot tax scams and build a year-round Tax Readiness Plan. You won't become a tax preparer.",
    world: [["The Tax Dam", "Taxes send part of the river another way"], ["The Public Service Reservoir", "What taxes help pay for"], ["The Paycheck Control Station", "Gross pay to net pay"], ["The Two Income Channels", "Employee and contractor income"], ["The Tax Document Vault", "Forms and records"], ["The Tax Planning Control Room", "Reserves, payments and planning"], ["The Tax Identity Shield", "Scams and identity protection"], ["The AI Engine Room", "Checking AI help"]],
    lanes: "Tax Ready · Money Ready · Systems Ready (supporting: Protection, Legacy, AI Ready)",
    before: [["I think about taxes once a year.", "Tax readiness is a year-round job."], ["My paycheck is smaller and I don't know why.", "I can tell gross pay, deductions, withholding and net pay apart."], ["Nobody held back taxes, so I don't owe.", "Income may be taxable even when nothing is held back."], ["No tax form means I don't report it.", "Income can need reporting even without a form."], ["A refund means I didn't pay taxes.", "Tax owed, payments and refunds are different."], ["Everything I buy for my business is deductible.", "Deductions have to meet the rules."], ["I'll use whatever papers I can find.", "I keep an organized system."], ["AI will tell me exactly what I owe.", "I check it."], ["I react to tax problems.", "I plan ahead."]],
    opening: [["LEXI", "Wait! Design earned that money. Where is it going?"], ["LEXI", "Look at the screen. Some of the water is being sent another way before it reaches their boat."], ["LEXI", "Can they just go around the dam?"], ["LEXI", "What up doe, Captain! Welcome to the Tax Dam."], ["LEXI", "A second stream flows past with nothing taken out."], ["LEXI", "That money came through untouched. Does that mean it's tax-free?"], ["LEXI", "Not always. Nothing taken out today doesn't mean nothing is owed tomorrow."]],
    daily: ["Why Do We Pay Taxes?", "Understanding Taxable Income", "W-2 vs. 1099", "Understanding Tax Forms and Records", "Deductions, Credits and Tax Planning", "Filing, Paying and Protecting Your Tax Identity", "My Tax Readiness Plan"],
    playbook: [["01", "My Tax Awareness Map", [1, 2]], ["02", "My Gross-to-Net Income Map", [3, 10]], ["03", "My Income Classification and Responsibility Chart", [4, 5, 6]], ["04", "My Tax Document Inventory", [9, 14]], ["05", "My Tax Planning Question Sheet", [11, 12]], ["06", "My Year-Round Tax Habit Calendar", [13]], ["07", "My Tax Identity Protection Plan", [15]], ["08", "My Questions for a Tax Professional", [16]], ["09", "My Year-Round Tax Readiness Roadmap", [16]], ["10", "My Independent Mastery Evidence", [17]], ["11", "My Week 7 Growth Reflection", [7, 8]], ["12", "My Personal Readiness GPS Update", [18]]],
    closing: "Captain, you can't control every money duty that comes your way. But you can get better at preparing for it. Understanding the dam helps you navigate your river with your eyes open.",
    snips: [
      { no: 1, title: "Where Did My Money Go?", t: "opening", env: "dam" },
      { no: 1, sub: true, title: "Earn, receive, have", t: "kc", env: "dam", d: [["LEXI", "Design earned the money. Why isn't all of it reaching Design's boat?"], ["LEXI", "Different taxes and deductions can change how much you receive and what you may owe."]], items: [
        { q: "Earning money, receiving money and having money to spend are…", type: "one", opts: ["All the same", "Three different things"], ans: 1, why: "Taxes and deductions sit in between." } ],
        cliff: [["LEXI", "Where does the tax money actually go?"]] },
      { no: 2, title: "Why Do We Pay Taxes?", t: "kc", env: "channels", d: [["LEXI", "Design thought the water just disappeared."], ["LEXI", "Governments collect taxes to help pay for public services, roads, schools and other programs."]], items: [
        { q: "A tax on what you earn is…", type: "one", opts: ["Income tax", "Sales tax", "Property tax"], ans: 0, why: "Income tax is on earnings." },
        { q: "A tax taken from pay for Social Security and Medicare is…", type: "one", opts: ["Excise tax", "Payroll tax", "Property tax"], ans: 1, why: "Those are payroll taxes." },
        { q: "A tax added at the store is…", type: "one", opts: ["Sales tax", "Income tax", "Payroll tax"], ans: 0, why: "Sales tax is added when you buy." },
        { q: "A tax on a home or land is…", type: "one", opts: ["Excise tax", "Property tax", "Sales tax"], ans: 1, why: "Owners pay property tax." },
        { q: "An extra tax on certain things, like gas, is…", type: "one", opts: ["Excise tax", "Income tax", "Payroll tax"], ans: 0, why: "That's an excise tax." } ],
        cliff: [["LEXI", "So income isn't the only thing that can be taxed?"]] },
      { no: 3, title: "Gross Is Not Net", t: "kc", env: "dam", d: [["LEXI", "Design's paycheck says Design earned $1,000, but Design's bank got less."]],
        note: "Gross $1,000. Federal income tax $80 · state and local $30 · payroll taxes $76.50 · other deductions $50.", items: [
        { q: "How much was taken out in all? ($)", type: "num", ans: 236.5, why: "$80 + $30 + $76.50 + $50 = $236.50.", stub: { noRate: true, gross: 1000, dedRows: [["fed", "Federal income tax", 80], ["state", "State and local tax", 30], ["pay", "Payroll taxes", 76.5], ["oth", "Other deductions", 50]], hide: "net", hideTotal: true } },
        { q: "What is the net pay? ($)", type: "num", ans: 763.5, why: "$1,000 − $236.50 = $763.50.", stub: { noRate: true, gross: 1000, dedRows: [["fed", "Federal income tax", 80], ["state", "State and local tax", 30], ["pay", "Payroll taxes", 76.5], ["oth", "Other deductions", 50]], hide: "net", hideTotal: true } } ],
        cliff: [["LEXI", "Is every dollar taken out income tax?"], ["LEXI", "No. Some can pay for insurance, retirement or other benefits."]] },
      { no: 3, sub: true, title: "Gross-to-Net Paycheck Map", t: "calc", id: "grossnet" },
      { no: 4, title: "Two Streams, Different Responsibilities", t: "kc", env: "channels", note: "Design is an employee paid $1,000. Legacy is a contractor paid $1,000 with nothing taken out.", items: [
        { q: "Who usually has taxes held back from pay?", type: "one", opts: ["Design, the employee", "Legacy, the contractor"], ans: 0, why: "Employers usually withhold taxes." },
        { q: "Legacy got the full $1,000. Does she get to keep all of it?", type: "one", opts: ["Yes", "Not necessarily. She may still owe taxes."], ans: 1, why: "Contractors often pay their own taxes later." } ] },
      { no: 5, title: "The Money Nobody Set Aside", t: "kc", env: "storm", note: "Revenue $10,000 · expenses $1,000 · pretend reserve 25% · already set aside $500.", items: [
        { q: "What is the profit? ($)", type: "num", ans: 9000, why: "$10,000 − $1,000 = $9,000." },
        { q: "What is a 25% reserve? ($)", type: "num", ans: 2250, why: "$9,000 × 25% = $2,250." },
        { q: "How much more needs setting aside? ($)", type: "num", ans: 1750, why: "$2,250 − $500 = $1,750." },
        { q: "How much profit is left after the reserve? ($)", type: "num", ans: 6750, why: "$9,000 − $2,250 = $6,750." } ],
        cliff: [["LEXI", "A tax reserve is money you set aside. It isn't the same as a tax payment."]] },
      { no: 5, sub: true, title: "Tax Reserve Planner", t: "calc", id: "reserve" },
      { no: 6, title: "The Income That Nobody Recorded", t: "leak", env: "channels", d: [["LEXI", "Design got paid for some work, but nobody sent Design a tax form."], ["LEXI", "Getting a tax form isn't what decides whether income must be reported."]],
        text: "Design was paid $300 for weekend work and got no form. What should he do?", opts: [{ t: "Ignore it. No form means no income.", ok: false, why: "Income can need reporting even without a form." }, { t: "Record it: the date, who paid and what it was for", ok: true, why: "Not every deposit is taxable, and not every taxable payment comes with a form. Keep records." }] },
      { no: 7, title: "The Missing Receipt", t: "leak", env: "storm", d: [["LEXI", "Design should have organized this when it happened."]],
        text: "Design can't prove $300 of business expenses. What could happen?", opts: [{ t: "Without records, he may not be able to prove the expense", ok: true, why: "Records protect you. Keep receipts all year." }, { t: "Nothing. Memory is enough.", ok: false, why: "You may need proof." }] },
      { no: 7, sub: true, title: "Three leaks", t: "teach", env: "dam", who: "lexi", d: [["LEXI", "Tax season shouldn't be the first time you organize your year."]], lines: ["Leak 1: spending without planning for taxes.", "Leak 2: not recording income.", "Leak 3: losing or mixing up records."] },
      { no: 8, title: "What Do You Actually Know About Taxes?", t: "calm" },
      { no: 8, sub: true, title: "Captain's Log", t: "reflect", q: "What is one thing about taxes that made more sense today?" },
      { no: 9, title: "Unlocking the Tax Document Vault", t: "kc", env: "nav", note: "Fictional or blank forms only. Other forms you may hear about: Schedule C, Schedule SE, 1040-ES, 1098-T, 1099-INT, 1099-R, SSA-1099 and 1095-A.", items: [
        { q: "The W-4 is…", type: "one", opts: ["The form you give your employer to set withholding", "Your yearly return", "Pay from a contractor job"], ans: 0, why: "It tells your job how much to hold back." },
        { q: "The W-2 is…", type: "one", opts: ["From your employer: wages and taxes held back", "A bank statement", "A receipt"], ans: 0, why: "Employers send it after the year ends." },
        { q: "The W-9 is…", type: "one", opts: ["A form that gives your taxpayer ID to someone who asks (sensitive)", "Your refund", "A pay stub"], ans: 0, why: "Share it only with people you've checked." },
        { q: "The 1099-NEC shows…", type: "one", opts: ["Pay as a nonemployee (contractor)", "Your wages as an employee", "Your home value"], ans: 0, why: "Contractor pay can be reported on it." },
        { q: "The 1040 is…", type: "one", opts: ["The individual tax return", "A W-2", "A bill"], ans: 0, why: "It's where a person reports income and figures tax." } ],
        cliff: [["LEXI", "Why do they need so many forms?"]] },
      { no: 10, title: "What Is Taxable Income?", t: "kc", env: "dam", note: "Gross income $50,000 · adjustments $2,000 · deductions $10,000. Teaching numbers, not the 2025 standard deduction.", items: [
        { q: "What is the adjusted gross income (AGI)? ($)", type: "num", ans: 48000, why: "$50,000 − $2,000 = $48,000." },
        { q: "What is the taxable income? ($)", type: "num", ans: 38000, why: "$48,000 − $10,000 = $38,000." } ],
        cliff: [["LEXI", "What's the difference between a deduction and a credit?"]] },
      { no: 11, title: "Deductions Are Not Credits", t: "kc", env: "gold", note: "A $1,000 deduction at a pretend 20% rate vs. a $1,000 credit you can fully use.", items: [
        { q: "How much tax does the $1,000 deduction save? ($)", type: "num", ans: 200, why: "$1,000 × 20% = $200." },
        { q: "How much tax does the $1,000 credit save? ($)", type: "num", ans: 1000, why: "A credit lowers tax dollar for dollar." },
        { q: "Which one lowers your tax directly?", type: "one", opts: ["A deduction", "A credit"], ans: 1, why: "A deduction lowers taxable income. A credit lowers the tax itself." } ] },
      Object.assign({}, w7aavd, { no: 11, sub: true }),
      { no: 12, title: "The Refund That Fooled Everybody", t: "kc", env: "dam", d: [["LEXI", "Design got a refund. That means Design did not pay any taxes!"]],
        note: "Tax owed for the year $3,000. Payments during the year $5,000.", items: [
        { q: "How big is the refund? ($)", type: "num", ans: 2000, why: "$5,000 − $3,000 = $2,000." },
        { q: "Did Design pay tax?", type: "one", opts: ["No", "Yes, $3,000"], ans: 1, why: "The refund is just the extra he paid." } ],
        cliff: [["LEXI", "Should their goal be the biggest refund, or understanding their whole tax picture?"]] },
      Object.assign({}, w7refund, { no: 12, sub: true }),
      { no: 13, title: "Control the Flow Throughout the Year", t: "teach", env: "dam", who: "lexi", lines: ["Withholding: tax held back from each paycheck.", "Estimated payments: payments you send during the year.", "A reserve: money you set aside so taxes don't surprise you."] },
      Object.assign({}, w7choice, { no: 13, sub: true }),
      { no: 13, sub: true, title: "Your tax rhythm", t: "rules", min: 3, q: "Tap the habits you'd add to your year.", opts: ["After each payment: record it", "Weekly: file receipts", "Monthly: check your reserve", "After a life change: review withholding", "At year-end: gather your forms"] },
      { no: 14, title: "Build Your Tax Document Vault", t: "rules", env: "nav", min: 5, d: [["LEXI", "Ten folders keep the year organized. The app never stores real returns or forms."]],
        q: "Tap the folders you'd set up (labels only).", opts: ["Income forms", "Pay stubs", "Business income", "Business expenses", "Receipts", "Bank statements", "Education forms", "Health coverage forms", "Last year's return", "Letters and notices"] },
      { no: 15, title: "Someone Is Trying to Steal Your Identity", t: "leak", env: "storm", text: "A message says: \"This is the IRS. Pay today with gift cards or you'll be arrested. Send your Social Security number.\" What do you do?", opts: [
        { t: "Buy the gift cards", ok: false, why: "The IRS doesn't ask for gift cards." },
        { t: "Don't reply or pay. Check through official IRS channels yourself.", ok: true, why: "Threats, gift cards and asks for your number are scam signs." },
        { t: "Send your Social Security number", ok: false, why: "Never send it to someone you can't verify." } ] },
      { no: 15, sub: true, title: "The Identity Protection PIN", t: "teach", env: "nav", who: "lexi", lines: ["An Identity Protection PIN is a number the IRS can give you.", "It helps stop someone else from filing a return in your name.", "If you think someone did, follow the official IRS steps."], cliff: [["LEXI", "What if someone already filed using their information?"]] },
      { no: 16, title: "Meet Your AI Tax Readiness Wingman", t: "lexi", env: "engine", d: [["LEXI", "Can AI just do Design's taxes and tell Design exactly what Design owe?"], ["LEXI", "No. AI can help you organize and explain. You check with official sources or a qualified professional."]],
        prompt: "LEXI, help me get a fictional tax year ready. Ask me one question at a time. Don't tell me what I owe.",
        asks: ["Where does your income come from?", "Which forms do you expect?", "Is tax held back from your pay?", "Do you have contractor income?", "What expenses do you track?", "Do you keep a tax reserve?", "Where are your records kept (status only)?", "Which deductions or credits would you ask about?", "How do you protect your tax identity?", "What questions would you ask a tax professional?"] },
      { no: 16, sub: true, title: "How to read a Form 1040", t: "f1040tour" },
      Object.assign({}, w7lab, { no: 16, sub: true, title: "Practice: the 2025 Form 1040 lab" }),
      ...w7kc,
      { no: 18, title: "You Can Build a Better System", t: "finale" } ],
    cliff: [["LEXI", "Paychecks, credit, income, housing, protection, offers and taxes. They learned a lot."], ["LEXI", "But they still have to remember to do all these things."], ["LEXI", "A blueprint appears."], ["LEXI", "What is that?"], ["LEXI", "Your next opportunity."], ["LEXI", "Are you saying they can build their own technology to solve one of these problems?"], ["LEXI", "Exactly, Captain. You spent seven weeks learning to navigate your river. Now it's time to become its architect."], ["LEXI", "WHAT PROBLEM WILL YOU SOLVE?"]],
    trailer: ["Next time…", "Deep in the boat, the AI Engine Room lights up.", "Don't you have to know how to code to build technology?", "Your job is to explain the problem, set the requirements and check the results."]
  });

  /* ======================= WEEK 8 ======================= */
  const w8kc = kc17(8), w8choice = old(8, (s) => s.id === "w8a"), w8aavd = old(8, (s) => s.t === "aavd"), w8prompt = old(8, (s) => s.t === "leak"), w8build = old(8, (s) => s.t === "builder"),
    w8time = old(8, (s) => s.t === "calc" && s.id === "timesave"), w8plan = old(8, (s) => s.t === "rules"), w8any = old(8, (s) => s.title === "Any building platform"), w8quote = old(8, (s) => s.t === "quote" && s.q === "expert");
  Object.assign(W(8), {
    env: "engine",
    power: "What real-life problem could you solve by building your own technology?",
    belief: "You don't have to be a traditional software developer to start creating technology that solves real problems.",
    analogy: "The AI Engine Room becomes the Legacy Innovation Lab: nine stations, one for each Blueprint step. You unlock them by finishing activities, never by buying anything.",
    problem: "People have good ideas but don't know how to turn them into useful technology. They may think tech is only for programmers, costs thousands, or that AI will build a great product without planning or testing.",
    promise: "Find a problem, define a user, write a product requirements document (PRD), pick any building tool, build a working prototype, test it and present it. A prototype must show a working function. A picture or mockup alone doesn't count.",
    world: [["Water", "Money: budgeting and income tools"], ["Dam", "Taxes: tax readiness and record tools"], ["Channels", "Systems: organization tools"], ["Levee", "Protection: safety tools"], ["Bridge", "Legacy: knowledge and planning tools"], ["Engine", "AI: building and automation"], ["Leak", "An unsolved problem: the product idea"], ["Golden Key", "Knowledge that unlocks building"]],
    lanes: "AI Ready (supporting: Money, Tax, Systems, Protection, Legacy Ready)",
    before: [["Has ideas but no way to build them", "Finds problems worth solving"], ["Depends on technology other people make", "Explains requirements to AI clearly"], ["Doesn't know how to explain what's needed", "Builds and tests a useful prototype"], ["Thinks building tech is out of reach", "Has a step-by-step way to create solutions"]],
    opening: [["LEXI", "The AI Engine Room powers up. Design finds a blueprint that links every problem from the Academy."], ["LEXI", "What up doe, Captain! Every problem you learned to solve could become a chance to create something useful."], ["LEXI", "But don't you have to know how to code to build technology?"]],
    daily: ["Find the Problem You Want to Solve", "Identify Who Needs Your Solution", "Create Your Product Requirements Document", "Choose Your AI Wingman and Technology", "Build Your First Working Prototype", "Test, Improve and Protect Your Technology", "Showcase Your Solution and Build Your 90-Day Plan"],
    playbook: [["01", "Problem Discovery Map", [1, 5]], ["02", "User and Transformation Map", [3, 4]], ["03", "Product Requirements Document", [9]], ["04", "User Journey", [10]], ["05", "AI Wingman Selection", [11]], ["06", "Master Build Prompt", [12]], ["07", "MVP Development Log", [13]], ["08", "Technology Testing Report", [14]], ["09", "Privacy and Protection Checklist", [16]], ["10", "Improvement History", [15]], ["11", "Technology Showcase", [17]], ["12", "Independent Mastery Evidence", [17]], ["13", "Growth Reflection", [8]], ["14", "90-Day Action Plan", [16]]],
    closing: "Captain, eight weeks ago you began learning to navigate your river. Today, you've begun learning to design it.",
    snips: [
      { no: 1, title: "The Blueprint Nobody Knew Existed", t: "opening", env: "engine" },
      { no: 1, sub: true, title: "Pick your lane", t: "rules", env: "engine", min: 1, q: "Pick a Legacy Lane for your project. It lights a station in the Innovation Lab.", opts: ["Money Ready: Paycheck Decoder", "Tax Ready: Tax Readiness Organizer", "Systems Ready: Life Responsibility Tracker", "Protection Ready: Scam Awareness Simulator", "Legacy Ready: Family Legacy Journal", "AI Ready: AI Prompt Builder"] },
      { no: 1, sub: true, title: "The nine-step AI Builder Blueprint", t: "teach", env: "engine", who: "lexi", lines: ["Steps 1–3: Find the Leak, Define the User, Define the Transformation.", "Steps 4–6: Create the PRD, Choose Your AI Wingman, Build the MVP.", "Steps 7–9: Test the Experience, Fix the Plan, Build the Legacy."] },
      { no: 2, title: "You Don't Have to Know Everything to Start", t: "kc", env: "engine", d: [["LEXI", "Design does not understand any of this. Maybe building technology isn't for Design."], ["LEXI", "AI can help turn your instructions into technology. Your job is to explain the problem, set the requirements and check the results."]],
        note: "If you just say \"Build me a nice house,\" the builder has to guess. A PRD tells your AI building tool exactly what to build.", items: [
        { q: "Which instruction is clearer?", type: "one", opts: ["\"Build me a nice app.\"", "\"Build a tool where a teen enters gross pay and deductions and sees net pay with a short explanation.\""], ans: 1, why: "It names the user, the inputs and the result." },
        { q: "What do we need first?", type: "one", opts: ["Code", "Clarity"], ans: 1, why: "Clear requirements come before building." } ],
        cliff: [["LEXI", "So the first thing they need isn't code. It's clarity."]] },
      { no: 3, title: "Who Are You Building This For?", t: "kc", env: "engine", d: [["LEXI", "Design's app is for everyone!"], ["LEXI", "A useful product starts with one specific person who has one specific problem."]], items: [
        { q: "Which audience is stronger?", type: "one", opts: ["Everyone", "Teens getting their first paycheck"], ans: 1, why: "A clear user leads to clear features." },
        { q: "Which audience is stronger?", type: "one", opts: ["Business owners", "First-time contractors organizing their expenses"], ans: 1, why: "Specific beats broad." },
        { q: "Which audience is stronger?", type: "one", opts: ["Retirees learning to spot suspicious messages", "Older adults"], ans: 0, why: "It names the person and the problem." } ] },
      { no: 4, title: "Paint the Before-and-After Picture", t: "reflect", env: "gold", d: [["LEXI", "People don't need another app just because it exists. They need a better way to get something done."]],
        q: "Fill in: Before, my user ___. After using my tool, my user can ___. Example: Before, they plan with gross pay. After, they plan with net pay and can explain the deductions." },
      { no: 5, title: "The Application Nobody Needed", t: "kc", env: "storm", d: [["LEXI", "At the Abandoned Prototype Dock, shiny apps float with no one using them."], ["LEXI", "These apps look great. Why isn't anyone using them?"], ["LEXI", "A beautiful app can't fix a problem nobody has or cares about."]],
        note: "Five discovery questions: What are you trying to do? What makes it hard? How do you handle it now? What happens when that fails? What would better look like? Use pretend interviews or approved feedback only. Minors never contact strangers.", items: [
        { q: "Which is a good discovery question?", type: "one", opts: ["\"Wouldn't you love my app?\"", "\"What makes this task hard for you?\""], ans: 1, why: "Ask about their problem, not your idea." } ] },
      Object.assign({}, w8choice, { no: 5, sub: true }),
      { no: 6, title: "The Feature Overload Trap", t: "kc", env: "storm", d: [["LEXI", "The boat sinks lower with every feature Design adds."], ["LEXI", "Your first version should solve one important problem well. More features don't automatically make a better product."]], items: [
        { q: "Which set is the MVP for a Paycheck Decoder?", type: "one", opts: ["Enter gross pay, enter deductions, calculate net pay correctly and explain the result", "A social network, a crypto marketplace, animated avatars and a paid subscription"], ans: 0, why: "Keep version one small and useful." } ],
        cliff: [["LEXI", "What if AI builds something that looks finished but doesn't actually work?"]] },
      { no: 7, title: "AI Built It. But Is It Right?", t: "kc", env: "engine", d: [["LEXI", "Legacy enters $500 gross pay and $100 in deductions. The app shows $600."], ["LEXI", "AI-made technology can have mistakes. A nice-looking screen doesn't prove the math works."]], items: [
        { q: "What should the app show? ($)", type: "num", ans: 400, why: "$500 − $100 = $400." },
        { q: "What did the app do wrong?", type: "one", opts: ["It added instead of subtracting", "Nothing"], ans: 0, why: "$500 + $100 = $600. That's the bug." } ],
        cliff: [["LEXI", "Captain, your job isn't to accept everything AI makes. It's to make sure the solution works."]] },
      Object.assign({}, w8aavd, { no: 7, sub: true }),
      { no: 8, title: "What Problem Matters to You?", t: "calm" },
      { no: 8, sub: true, title: "Captain's Log", t: "reflect", d: [["LEXI", "Legacy's golden key unlocks the Product Blueprint Station."]], q: "If you could give a younger you one digital tool, what would it help them do?" },
      { no: 9, title: "Create Your Product Requirements Document", t: "lexi", env: "engine", d: [["LEXI", "A PRD tells your AI Wingman what to build, who it's for, how it works and how you'll know it works."]],
        prompt: "LEXI, help me write a beginner PRD for a fictional tool. Ask me one question at a time.",
        asks: ["Product name?", "What problem does it solve?", "Who is it for?", "How do they handle it now?", "What changes for them (before and after)?", "What are the 3–5 core features?", "What steps does the user take?", "What does the user type in (inputs)?", "What does the tool show (outputs)?", "What rules must it follow?", "What data will it never collect?", "How should it look and feel?", "How will you know it works (tests)?", "What could you add later?"] },
      { no: 10, title: "Design the User Journey", t: "order", env: "engine", d: [["LEXI", "A user journey is the route someone follows to reach a goal. Every screen should have a purpose."]], q: "Tap the Paycheck Decoder screens in order.", steps: ["Welcome", "Enter gross pay", "Enter deductions", "Calculate", "Understand the result", "Use it in a pretend spending plan"] },
      { no: 11, title: "Choose Your AI Wingman", t: "teach", env: "engine", who: "lexi", d: [["LEXI", "Design wants the most expensive tool. It must be the best."], ["LEXI", "The best tool is the one that fits your problem, your experience, your budget and your needs."]],
        lines: ["Score each tool on your experience, budget, project type and what matters most to you: ease, control or privacy.", "You can use any building platform you choose, or the Academy's built-in sandbox with pretend data.", "No purchase or credit card is ever required. Check age rules before using any outside tool."] },
      Object.assign({}, w8any, { no: 11, sub: true }),
      Object.assign({}, w8prompt, { no: 12, sub: false, title: "Give AI the Right Instructions", d: [["LEXI", "Design types: \"Build me a cool financial app.\" He gets something that has nothing to do with his idea."], ["LEXI", "The better you explain what you want, the less your AI Wingman has to guess. Use the formula: Role · Goal · Context · Requirements · Rules · Constraints · Output · Verification."]] }),
      Object.assign({}, w8build, { no: 13, span: "Snippets 13–15", title: "Build Your First MVP" }),
      Object.assign({}, w8time, { no: 13, sub: true }),
      { no: 14, title: "Test Before You Trust", t: "kc", env: "engine", d: [["LEXI", "Testing means checking what should happen against what actually happens."]], items: [
        { q: "Gross $500, deductions $100. Expected net? ($)", type: "num", ans: 400, why: "$500 − $100 = $400." },
        { q: "Gross $500, deductions $0. Expected net? ($)", type: "num", ans: 500, why: "Nothing taken out." },
        { q: "Gross $100.50, deductions $20.25. Expected net? ($)", type: "num", ans: 80.25, why: "$100.50 − $20.25 = $80.25." },
        { q: "Gross $1,000, deductions $250. Expected net? ($)", type: "num", ans: 750, why: "$1,000 − $250 = $750." },
        { q: "Someone types a negative gross pay. The tool should…", type: "one", opts: ["Show a clear message", "Calculate anyway"], ans: 0, why: "Invalid inputs get a clear message. So do blank pay and deductions bigger than pay." } ] },
      { no: 15, title: "Fix the Plan, Not Just the Screen", t: "kc", env: "engine", d: [["LEXI", "Let's ask AI to redesign everything!"], ["LEXI", "When one feature fails, explain the exact problem. You may not need to rebuild everything."]], items: [
        { q: "Which bug report is better?", type: "one", opts: ["\"Redo the whole app.\"", "\"With $500 gross and $100 deductions I expected $400 but got $600. Make net = gross − total deductions. Keep the other features, add input checks and retest.\""], ans: 1, why: "Specific steps, expected result and actual result." },
        { q: "When can you say it works?", type: "one", opts: ["When the AI says so", "After you retest and it passes"], ans: 1, why: "Don't claim it works until it's checked." } ] },
      Object.assign({}, w8quote, { no: 15, sub: true }),
      { no: 16, title: "Protect What You Build", t: "leak", env: "levee", text: "A pretend app asks for a Social Security number to calculate net pay. What should the builder do?", opts: [
        { t: "Keep it. More data is better.", ok: false, why: "Collect only what the tool needs." },
        { t: "Remove it. Collect only what the tool needs.", ok: true, why: "Use pretend data, never expose passwords or keys, use licensed materials, check accuracy and make it usable for everyone. A prototype isn't a secure commercial product." } ] },
      Object.assign({}, w8plan, { no: 16, sub: true }),
      ...w8kc,
      { no: 18, title: "Your Journey Is Just Beginning", t: "finale" } ],
    cliff: [["LEXI", "When they started, Design did not even know how to read a paycheck."], ["LEXI", "They learned to manage money, understand credit, create income, weigh offers, protect their future and prepare for taxes."], ["LEXI", "And now they are building technology that can help someone else do the same."], ["LEXI", "Captain, your journey was never about competing with someone else. It was about becoming better than you were yesterday."], ["LEXI", "You vs. You. Find the Leak. Fix the Plan. Build the Legacy."]]
  });

  /* ---------- Age-range adaptations (16 ranges, her week bibles; Week 7 drafted in her pattern) ---------- */
  Object.assign(R.week16, {
    4: ["Design, 16: wants independence, has saved $500 and looks into future living costs (practice only)", "Legacy, 19: a $10,000 NIL payment; campus housing vs. an apartment", "Design, 25: $55,000 income and a $2,400 car repair; rent, transportation and savings", "Legacy, 30: household income $95,000, $25,000 saved, a $325,000 home and childcare", "Design, 35: self-employed with income that changes month to month", "Legacy, 40: income down 20%; rethinking commitments", "Design, 45: moving for work", "Legacy, 50: caring for an aging family member", "Design, 55: a business owner who still has a mortgage", "Legacy, 60: retiring within two years; downsizing", "Design, 65: retirement income and a $15,000 repair", "Legacy, 70: staying in her home; access and upkeep", "Design, 75: moving closer to family", "Legacy, 80: rising upkeep; stay or choose another option", "Design, 85: a short-term mobility limit; changes to the home", "Legacy, 90: keeping independence and stability"],
    5: ["Design, 16: a suspicious gaming message", "Legacy, 19: protecting a $10,000 NIL payment", "Design, 25: first apartment and renters insurance", "Legacy, 30: new family responsibilities", "Design, 35: starting a business", "Legacy, 40: a break in income", "Design, 45: savings and the things he's created", "Legacy, 50: an aging family member", "Design, 55: who runs the business next", "Legacy, 60: getting close to retirement", "Design, 65: retiring and updating beneficiaries", "Legacy, 70: a suspicious investment pitch", "Design, 75: giving gifts to family", "Legacy, 80: records that are out of date", "Design, 85: a health problem that interrupts plans", "Legacy, 90: family history and wishes"],
    6: ["Design, 16: a $300 social media promotion (a parent or guardian reviews it)", "Legacy, 19: a $10,000 NIL offer", "Design, 25: job offers of $55,000 and $60,000", "Legacy, 30: a promotion that requires moving", "Design, 35: a $15,000 business contract", "Legacy, 40: a partnership offer", "Design, 45: licensing his curriculum", "Legacy, 50: consulting work", "Design, 55: an offer to buy his business", "Legacy, 60: an early retirement package", "Design, 65: part-time consulting", "Legacy, 70: \"guaranteed\" investment returns", "Design, 75: lending money to a family business", "Legacy, 80: a home improvement proposal", "Design, 85: a long-term service agreement", "Legacy, 90: publishing a family history"],
    7: ["Design, 16: a first paycheck and what was held back", "Legacy, 19: an NIL payment with nothing held back (1099)", "Design, 25: a W-2 job plus a side gig", "Legacy, 30: family changes and credits to ask about", "Design, 35: business income and estimated payments", "Legacy, 40: a big refund vs. better withholding", "Design, 45: royalties from his curriculum", "Legacy, 50: education forms for a child (1098-T)", "Design, 55: business records before a sale", "Legacy, 60: planning for retirement withdrawals", "Design, 65: retirement income forms (1099-R, SSA-1099)", "Legacy, 70: a fake \"IRS\" call", "Design, 75: records for gifts to family", "Legacy, 80: keeping records simple and safe", "Design, 85: a trusted helper organizing paperwork", "Legacy, 90: organizing records for her family"],
    8: ["Design, 16: First Paycheck Decoder", "Legacy, 19: NIL Opportunity Comparison Tool", "Design, 25: Student Debt Repayment Comparison Tool", "Legacy, 30: Household Budget and Housing Comparison Tool", "Design, 35: Business Revenue and Expense Calculator", "Legacy, 40: Emergency Savings Goal Tracker", "Design, 45: Knowledge-to-Product Idea Generator", "Legacy, 50: Family Responsibility Organizer", "Design, 55: Business Succession Preparation Checklist", "Legacy, 60: Retirement Conversation Preparation Tool", "Design, 65: Fixed-Income Spending Planner", "Legacy, 70: Financial Scam Awareness Simulator", "Design, 75: Family Giving Decision Worksheet", "Legacy, 80: Estate Planning Document Checklist", "Design, 85: Trusted Contact Preparation Organizer", "Legacy, 90: Family Stories and Wisdom Journal"]
  });

  /* ---------- Days 22–56 (her daily lesson tables). power = the day's power question; from = the episode snippets it builds on ---------- */
  const D = (power, adv, check, turn, sheet, from, comps) => ({ power, adv, check, turn, sheet, from, comps });
  const C = (q, opts, ans, why) => ({ q, opts, ans, why });
  R.daily.lessons.splice(28, 28,
    D("What are you protecting?", "Design and Legacy list what matters: income, belongings, identity, knowledge and family.", C("True or false: protection planning is only for people with expensive things.", TF, 1, "Everyone has income, identity and people to protect."), "Make a pretend protection inventory: list five things and one risk for each.", "My Protection Inventory", "Snippets 01–02", "P01"),
    D("What does insurance really pay?", "A $3,000 covered loss with a $500 deductible: the insurer pays $2,500.", C("What do you pay to keep your coverage?", ["The premium", "The deductible", "The claim"], 0, "The premium is the price of coverage."), "Policy A: $80 a month, $1,500 deductible. Policy B: $120 a month, $500 deductible. For a year, A costs $960 and B costs $1,440. With one $3,000 loss, A costs $2,460 and B costs $1,940. Which would you pick, and why?", "My Insurance Comparison", "Snippets 03–05, 09", "P02 · P03"),
    D("How long could your savings carry you?", "Legacy has $5,000 saved. Her must-pay costs are $2,500 a month. That covers 2 months.", C("True or false: disability and life insurance do exactly the same job.", TF, 1, "Disability can replace part of your income while you can't work. Life insurance pays after a death."), "Write two questions you'd ask about protecting income and family.", "My Income and Family Protection Plan", "Snippets 06, 10–11", "P04 · P05"),
    D("Would you know a fake message?", "A caller says they're from your bank and asks for the code that was just texted to you.", C("Should you give a one-time code to someone who called you?", ["Yes, if they sound official", "No. Hang up and contact the bank yourself."], 1, "Real banks don't ask you for those codes."), "Finish your digital shield checklist: passwords, two-step login, updates and what you'd do if a message felt rushed.", "My Digital Shield Checklist", "Snippet 12", "P06 · P07"),
    D("Who would receive what you own?", "Design finds an old beneficiary form. It still names someone from years ago.", C("True or false: a will always overrides a valid beneficiary form.", TF, 1, "Not necessarily. Review beneficiary forms after life changes."), "Look over a pretend list of accounts. Which ones need a beneficiary checked?", "My Beneficiary and Ownership Review", "Snippet 13", "L04 · L05"),
    D("Who could act for you if you couldn't?", "LEXI shows the three missing keys: a will, a trust and a power of attorney.", C("Who can handle money matters for you while you're alive?", ["Anyone who asks", "Someone named in a proper power of attorney"], 1, "A power of attorney gives that permission. Rules vary by place."), "Mark which documents you'd want to ask a professional about. Learning only.", "My Estate Planning Readiness Checklist", "Snippets 14–15", "L06 · L07"),
    D("What is one step to protect your legacy?", "Design and Legacy review their plan. Then a golden envelope appears at the dock.", C("True or false: a legacy can include knowledge, values and skills, even with little money.", TF, 0, "Legacy is more than money."), "Choose one 30-day protection or legacy action and write when you'll do it.", "My 30-Day Protection and Legacy Plan", "Snippet 16", "L01 · L10"),
    D("What does a good opportunity mean to you?", "Design lists every offer he's heard about this month.", C("True or false: the offer that pays the most is always the best.", TF, 1, "Time, freedom, risk and your goals matter too."), "Build an opportunity inventory. Then write what \"good\" means to you.", "My Opportunity Inventory", "Snippets 01–02", "S05 · S08"),
    D("What are you agreeing to do?", "Legacy reads a six-month deal: $600 a month for 4 assignments a month.", C("What is the total pay?", ["$600", "$3,600", "$2,400"], 1, "$600 × 6 = $3,600, for 24 assignments (4 × 6)."), "Use the ten power questions on a pretend agreement. Which question was hardest to answer?", "My Ten-Question Contract Review", "Snippets 03, 10", "S07 · P09"),
    D("What is an offer really worth per hour?", "One offer: $5,000 − $800 − $700 = $3,500 for 100 hours, or $35 an hour. Another offer: $4,000 − $500 = $3,500 for 50 hours, or $70 an hour.", C("A $2,500 offer has $600 in costs. What's the net?", ["$1,900", "$2,500", "$3,100"], 0, "$2,500 − $600 = $1,900."), "Find the net value and the value per hour for a new pretend offer.", "My Opportunity Financial Value Calculator", "Snippets 04–06", "M03 · M09"),
    D("What does the fine print take away?", "Legacy finds an exclusivity clause on page 9.", C("True or false: exclusivity can stop you from taking other offers.", TF, 0, "That's what exclusivity means."), "List the hidden costs and limits in a sample agreement.", "My Hidden Costs and Restrictions Review", "Snippets 05, 07", "S07 · P10"),
    D("How can you tell if an offer is real?", "The \"guaranteed income\" offer comes back, with a new deadline.", C("\"Guaranteed\" big money plus an upfront fee is…", ["A warning sign", "A great deal"], 0, "Guarantees, fees and pressure are common scam signs."), "Complete the verification checklist: Who sent it? Can you check the company yourself? What are they asking for?", "My Opportunity Verification Checklist", "Snippet 09", "P06 · A04"),
    D("How do you ask for a change respectfully?", "Design practices asking for a shorter exclusivity period.", C("Does asking guarantee they'll agree?", YN, 1, "They may say yes, no or offer something else."), "Write two respectful questions or requests for a pretend deal.", "My Negotiation and Communication Plan", "Snippet 13", "S08 · M10"),
    D("Which door will you choose?", "Four doors stand at the fork: accept, negotiate, investigate further or decline.", C("The four choices are…", ["Accept, negotiate, investigate further, decline", "Yes or no only"], 0, "You have more than two choices."), "Pick a door for a pretend offer and explain why.", "My Opportunity Decision Roadmap", "Snippets 15–16", "S05 · M10"),
    D("What do taxes pay for?", "Design and Legacy visit the Public Service Reservoir: roads, schools, parks and more.", C("True or false: income tax is the only kind of tax.", TF, 1, "Payroll, sales, property and excise taxes exist too."), "Map five kinds of taxes and one thing each might help pay for.", "My Tax Awareness Map", "Snippets 01–02", "T01"),
    D("How much of your pay reaches your boat?", "Legacy's pretend check: $800 gross, $120 in taxes and $40 in other deductions.", C("What is her net pay?", ["$680", "$640", "$760"], 1, "$800 − $120 − $40 = $640."), "Build a gross-to-net map for a new pretend paycheck.", "My Gross-to-Net Income Map", "Snippets 03, 10", "T02 · T03"),
    D("Employee or contractor: what changes?", "Legacy earns $2,000 in contract pay with $400 in expenses. That's $1,600. A pretend 25% reserve is $400, leaving $1,200.", C("True or false: a contractor has no tax duties if nothing is held back.", TF, 1, "Contractors may still owe taxes."), "Sort pretend income into employee or contractor, and write one duty for each.", "My Income Classification and Responsibility Chart", "Snippets 04–06", "T05 · T06"),
    D("Which form does which job?", "Design spreads out a W-4, a W-2, a W-9, a 1099-NEC and a 1040.", C("Which form shows wages and taxes held back by a job?", ["W-2", "W-9", "1040"], 0, "Your employer sends a W-2."), "Build a pretend document inventory: which forms would your household expect?", "My Tax Document Inventory", "Snippets 09, 14", "T04 · S04"),
    D("Which saves more: a deduction or a credit?", "A $1,000 deduction at a pretend 20% rate cuts tax by $200. A $1,000 credit cuts it by $1,000.", C("True or false: every $500 deduction cuts your tax by $500.", TF, 1, "A deduction lowers taxable income. The tax saved depends on the rate."), "Write two tax planning questions you'd ask a qualified professional.", "My Tax Planning Question Sheet", "Snippets 11–13", "T07 · T08"),
    D("How do you protect your tax identity?", "The fake \"IRS\" text comes back, demanding gift cards.", C("Is more time to file also more time to pay?", YN, 1, "An extension gives more time to file, not more time to pay."), "Write your tax identity protection plan: what you'd never share and who you'd contact.", "My Tax Identity Protection Plan", "Snippet 15", "T09 · P06"),
    D("What will you do each month to stay ready?", "LEXI unrolls a year-round calendar with habits for every month.", C("When should records be organized?", ["Only in April", "All through the year"], 1, "Small habits all year beat a scramble at tax time."), "Build a month-by-month habit calendar (habits, not deadlines).", "My Year-Round Tax Readiness Roadmap", "Snippet 16", "T10 · S04"),
    D("What problem do you want to solve?", "Design looks back at the problems from Weeks 1–7. A problem isn't the same as a product idea.", C("Start with the technology or the problem?", ["The technology", "Understand the problem first"], 1, "Tools solve problems. Start there."), "Describe a pretend or non-sensitive problem, how people handle it now and what happens when that fails.", "My Problem Discovery Map", "Snippets 01, 05", "A01 · S08"),
    D("Who needs your solution most?", "LEXI shows a broad audience (everyone) and a focused one (teens with a first paycheck).", C("Which audience is easier to build for?", ["Everyone", "One specific group"], 1, "A clear user leads to clear features."), "Define your user, the before and after, and one success measure you can test.", "My User and Transformation Map", "Snippets 03–04", "A02"),
    D("What must your tool do?", "At the Product Blueprint Station, Legacy splits features into must-haves and nice-to-haves.", C("How many essential features should a first version have?", ["3 to 5", "25"], 0, "Keep version one small."), "Pick 3 to 5 essential features. Write the inputs, outputs and rules.", "My Product Requirements Document", "Snippets 06, 09–10", "A03"),
    D("Which building tool fits your project?", "Design compares tools on cost, experience, privacy and what they can do.", C("The best tool is…", ["The most expensive one", "The one that fits your problem, skills, budget and privacy needs"], 1, "Fit beats price. You can use any building platform."), "Choose a building path, turn your PRD into a build prompt and give three reasons for your choice.", "My AI Wingman Selection and Build Prompt", "Snippets 11–12", "A03 · A05"),
    D("Does your first version actually work?", "Design builds the smallest useful version: one task that works.", C("Which counts as a prototype?", ["A screenshot", "A tool with at least one working function"], 1, "A mockup alone doesn't count."), "Try the main task. Write what works and what doesn't.", "My MVP Development Log", "Snippet 13", "A06"),
    D("How do you know you can trust it?", "Design finds a math bug. LEXI shows three kinds of tests: normal, edge and invalid.", C("$500 gross and $100 deductions should show…", ["$600", "$400"], 1, "Net = gross − deductions."), "Run 3 or more tests, mark pass or fail, fix one thing, retest and check privacy.", "My Technology Testing and Protection Report", "Snippets 14–16", "A04 · P10"),
    D("What will you do in the next 90 days?", "Design and Legacy practice a five-part showcase. A prototype isn't a finished product yet.", C("After the showcase, what comes next?", ["Stop learning", "Set 30-, 60- and 90-day goals"], 1, "Keep building."), "Present your tool in a few sentences. Then set your 30-, 60- and 90-day goals. LEXI unlocks the graduation check.", "My Technology Showcase and 90-Day Action Plan", "Snippets 17–18", "A07 · L10"));
  if (R.daily.lessons.length !== 56) console.error("[RLRA] daily lessons must total 56, found " + R.daily.lessons.length);
})();
