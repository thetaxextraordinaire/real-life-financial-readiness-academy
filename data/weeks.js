/* v5.4 (Dec 9, 2026): Week 4 story scenes, days and Playbook are replaced by data/weeks48.js, which loads after this file. */
/* Weeks 1–8 (editable). Source: Adriane's Official Curriculum Roadmap (Dec 8, 11:47 PM; supersedes earlier sequence) + Bible v5.1.
   Every week = one movie episode, 90-minute clock, 18 snippets in 7 acts:
   Pause 01–02 · Ponder 03–04 · Find the Leak 05–07 · Calm Waters 08 · Fix the Plan 09–12 · Build the Legacy 13–16 · Proceed 17–18.
   A snippet may hold more than one scene ("sub"). Weeks 2–7 follow the roadmap; Weeks 1 and 8 are drafted in the same structure from Bible v5.1.
   FAFSA/student aid lives in the FAFSA & Student Aid bonus (Adriane, Dec 8 11:26 PM, reconfirmed 11:50 PM). Legacy is the female KEY.
   Guided practice (kc), independent mastery (Captain's Challenge, snippet 17) and completion are recorded separately. */
RLRA.weeks = [];
RLRA.weeks.push(
{ n: 1, ep: "Episode 001", title: "The River Begins With You", so: "So You Don't Have to Compare Yourself to Anyone Else Again", topic: "Your First Paycheck", env: "dam", deliverable: "My First Paycheck Plan", drafted: true,
  power: "Where did my money come from, where did it go, and what should I do with what remains?", belief: "Direct your paycheck before your paycheck disappears.",
  analogy: "Grand River and Avon, Detroit. People travel these streets to earn money. Earning money and understanding money are two different things.",
  lanes: "Money · Tax · Systems", before: [["Looks only at the deposit", "Reads every line of a pay stub"], ["Mixes up gross and take-home", "Can name gross, each deduction, and net"], ["Can't tell if the stub is wrong", "Can check that gross minus deductions equals net"]],
  opening: [["LEXI", "What up doe, Captain! Design just got a job at Grand River Market in Detroit."], ["LEXI", "He will earn $15 an hour. The paycheck will not all stay."], ["LEXI", "Direct your paycheck before your paycheck disappears."]],
  daily: ["Know Your Worth", "Follow the Money", "The Detroit Difference", "Trust but Verify", "Give Every Dollar a Job", "Think Like a Builder", "You vs You"],
  /* Scenes are filled by data/grandriver.js (The Grand River Method). */
  snips: [],
  cliff: [["LEXI", "On Grand River Avenue, a tech item costs $600."], ["LEXI", "The salesperson says, \"You only need $60 a month.\""], ["LEXI", "Legacy asks, \"Sixty dollars a month for how long?\""]],
  trailer: ["Next time…", "A $600 tech item on Grand River Avenue.", "\"You only need $60 a month.\"", "Legacy asks, \"Sixty dollars a month for how long?\""] },

{ n: 2, ep: "Episode 002", title: "The Current That Pulls You Backward", so: "So Borrowed Money Never Quietly Takes Away Your Freedom", topic: "Credit and Debt", env: "storm", deliverable: "My Credit and Debt Decision Plan",
  power: "What will borrowing this money cost my future self?", belief: "Calculate the true cost of borrowing before agreeing to it.",
  analogy: "On Grand River Avenue, a $60 monthly offer can pull tomorrow's paycheck backward. The monthly price is not the total cost.",
  problem: "People agree to borrow before they know the total cost, the term, or whether the payment fits.",
  world: [["The River", "Money"], ["The Current", "Debt"], ["The Anchor", "A payment you still owe"], ["The Gate", "A credit check"]],
  lanes: "Money · Systems · Protection", comps: "M06, M07, M08, M10",
  before: [["Looks only at the monthly payment", "Adds up the total repayment"], ["Thinks every deduction is a tax", "Can tell a tax from a debt payment"], ["Ignores the credit report", "Reads each section before deciding"]],
  opening: [["LEXI", "Previously on the river: Design's practice paycheck was $300 gross, $45 held back, and $255 net."], ["LEXI", "On Grand River Avenue, a tech item costs $600. The seller says, \"You only need $60 a month.\""], ["LEXI", "Legacy asks, \"Sixty dollars a month for how long?\""]],
  daily: ["Know Before You Owe", "Follow Your Credit History", "Read Between the Lines", "Know Your Numbers", "Become a Credit Detective", "Protect Your Future", "You vs You"],
  playbook: [["01", "True Cost Card", [4, 5]], ["02", "Minimum Payment Notes", [6]], ["03", "Save Before Borrowing", [7]], ["04", "Credit Report Review", [10, 11]], ["05", "Credit Detective", [16]], ["06", "Protection Plan", [17]], ["07", "Decision Plan", [18]]],
  /* Scenes are filled by data/current.js */
  snips: [],
  cliff: [["LEXI", "They learned to ask what a payment really costs."], ["LEXI", "But the river has more than one stream."], ["LEXI", "What if a paycheck was not the only way money came in?"]],
  trailer: ["Next time…", "One River. Multiple Streams.", "A paycheck is one stream.", "What else could flow in?"] },

{ n: 3, ep: "Episode 003", title: "One River. Multiple Streams.", so: "So You Never Have to Depend on Just One Paycheck", topic: "Business and Income", env: "channels", deliverable: "Income Opportunity Blueprint",
  /* Source: Adriane's Week 3 Cinematic Production Bible (t245). Episode titles stay on the Official Curriculum Roadmap (t242). */
  power: "What if something you already know how to do could become another stream of income?", belief: "Income opportunities begin with solving problems for other people.",
  analogy: "One river can be fed by many tributaries. A job is one stream. Knowledge, skills and original creations can become others, each with its own responsibilities and risks.",
  problem: "People often depend on a single source of income without recognizing how their knowledge, skills, experiences and resources could create more. Even then, they may confuse revenue with profit, spend before validating demand, or start without understanding their responsibilities.",
  promise: "Identify an income opportunity, define a customer, develop a simple offer, calculate revenue and expenses, evaluate risks and plan toward a first $1,000 in business revenue. The $1,000 challenge is an educational planning exercise, not a guaranteed earnings promise.",
  world: [["The Tributaries", "Income streams"], ["The Spring", "Knowledge and skills"], ["The Marketplace", "Customers"], ["The Waterwheel", "Business systems"], ["The Dam", "Taxes: business revenue comes with reporting responsibilities"], ["The Golden Key", "Knowledge (Legacy's permanent symbol)"]],
  lanes: "Money Ready · Systems Ready · AI Ready (supporting: Tax, Protection, Legacy Ready)", comps: "M01, M03, M04, M09 (M09.01–M09.08), M10, T05, T06, T08, S09, P09, P10, L09, A03, A04, A06, A07",
  before: [["I need someone to give me a job.", "I understand employment and entrepreneurship opportunities."], ["I don't have anything valuable to sell.", "I can identify skills and knowledge that may solve problems."], ["I need a business idea.", "I can start by identifying a customer problem."], ["I need money to start.", "I can investigate demand before spending money."], ["Revenue is profit.", "I can calculate revenue, expenses and profit."], ["I need hundreds of customers.", "I can calculate how many customers a goal requires."], ["AI will build my business for me.", "I can use AI to support research, planning and execution."], ["I have an idea.", "I have a measurable Income Opportunity Blueprint."]],
  opening: [["LEXI", "The boat moves forward again after escaping the debt current. Then the water level starts to drop."], ["LEXI", "They fixed their debt problem. Why are they slowing down again?"], ["LEXI", "Look! There's barely any water coming into the river."], ["LEXI", "What up doe, Captain! Last week, we learned how debt can pull us backward. But what happens when the money flowing into our lives slows down or stops?"]],
  daily: ["Where Does Money Come From?", "Your Knowledge Has Value", "Turn a Problem Into an Offer", "Revenue, Expenses and Profit", "The First $1,000 Challenge", "Build and Protect Your Business System", "Build Your Income Opportunity Blueprint"],
  playbook: [["01", "Income Streams Map", [1, 2]], ["02", "Knowledge Asset Inventory", [3, 4]], ["03", "One-Sentence Offer", [9, 10]], ["04", "Business Numbers Sheet", [6]], ["05", "First $1,000 Roadmap", [11]], ["06", "Business Systems and Responsibility Checklist", [7, 14, 15]], ["07", "30-Day Income Opportunity Plan", [13, 16]], ["08", "Independent Mastery Evidence", [17]], ["09", "Week 3 Growth Reflection", [8]], ["10", "Personal Readiness GPS Update", [18]]],
  closing: "Captain, you don't need to build every possible income stream today. Identify one opportunity, investigate it responsibly and take one measurable step.",
  snips: [
    { no: 1, title: "What If the River Runs Dry?", t: "opening", env: "river" },
    { no: 1, sub: true, title: "When the stream slows", t: "kc", env: "river", items: [
      { q: "A household earns $3,000 a month and spends $2,500. Then income drops by $1,000. What is the new monthly income?", type: "num", ans: 2000, why: "$3,000 − $1,000 = $2,000." },
      { q: "With $2,500 in expenses, how big is the monthly shortfall?", type: "num", ans: 500, why: "$2,000 − $2,500 = −$500. They're $500 short each month." } ],
      cliff: [["LEXI", "What if there was another way to get water into the river?"], ["LEXI", "A hidden tributary appears."]] },
    { no: 2, title: "The Hidden Streams", t: "teach", env: "channels", who: "lexi", d: [["LEXI", "Design thought the only way to earn money was to get a job."], ["LEXI", "A job is one way to earn income. People may also earn money by providing services, selling products, licensing original creations or receiving income from investments. Each comes with different responsibilities and risks."]],
      lines: ["Employment, services, products, licensing and investments are different streams.", "No income is guaranteed.", "\"Passive\" income can still require work, money and upkeep."] },
    { no: 2, sub: true, title: "Match the stream", t: "kc", items: [
      { q: "Working at a grocery store is…", type: "one", opts: ["Employment", "Service business", "Product sales", "Licensing or royalty", "Investment income"], ans: 0, why: "You work for an employer." },
      { q: "Doing lawn care independently is…", type: "one", opts: ["Employment", "Service business", "Product sales", "Licensing or royalty", "Investment income"], ans: 1, why: "You sell a service." },
      { q: "Selling an original workbook is…", type: "one", opts: ["Employment", "Service business", "Product sales", "Licensing or royalty", "Investment income"], ans: 2, why: "You sell a product." },
      { q: "Letting someone use your original content for a fee is…", type: "one", opts: ["Employment", "Service business", "Product sales", "Licensing or royalty", "Investment income"], ans: 3, why: "That's licensing." },
      { q: "Dividends from owning shares are…", type: "one", opts: ["Employment", "Service business", "Product sales", "Licensing or royalty", "Investment income"], ans: 4, why: "That's investment income, and it isn't guaranteed." } ] },
    { no: 3, title: "What's Already in Your Boat?", t: "baseline", env: "boat", d: [["LEXI", "Legacy finds a locked chest on the deck."], ["LEXI", "They've been searching for something valuable, but they never looked at what they already have."], ["LEXI", "Your knowledge, skills, experiences and original creations may have value to other people."]], items: [
      { q: "True or false: a business must always begin with a large amount of money.", type: "one", opts: ["True", "False"], ans: 1 },
      { q: "A business earns $500 and spends $200. How much remains before taxes?", type: "num", ans: 300 },
      { q: "What should you investigate before creating a product?", type: "one", opts: ["The fanciest logo", "Whether customers need it (demand)", "How many products to order"], ans: 1 } ] },
    { no: 3, sub: true, title: "The chest opens", t: "quote", q: "preparation", d: [["LEXI", "Legacy's golden key opens the chest."]] },
    { no: 4, title: "Your Knowledge Has Potential", t: "kc", env: "channels", d: [["LEXI", "Inside the chest: a basketball, a cookbook and a computer."], ["LEXI", "Design know how to play basketball, but how could that help Design earn income?"], ["LEXI", "Someone may need help learning a skill you already understand. Your ability becomes a potential business opportunity when it solves a problem someone values."]], items: [
      { q: "Basketball skill + beginners who need practice guidance =", type: "one", opts: ["A skills clinic", "A meal-planning guide", "A document workshop"], ans: 0, why: "Skill meets a real need." },
      { q: "Cooking skill + families who need help with meal prep =", type: "one", opts: ["A workflow setup", "A meal-planning guide", "An editing service"], ans: 1, why: "Skill meets a real need." },
      { q: "Organizing skill + people who lose important documents =", type: "one", opts: ["A skills clinic", "A document organization workshop", "A meal-planning guide"], ans: 1, why: "Skill meets a real need." } ],
      cliff: [["LEXI", "But does that mean someone will actually pay for it?"]] },
    { no: 5, title: "The Marketplace With No Customers", t: "choice", id: "w3m", env: "channels", who: "lexi", d: [["LEXI", "Design spent $300 creating these products. Why isn't anyone buying them?"], ["LEXI", "You started with what you wanted to sell instead of investigating what your customer needed. A product is not automatically a business opportunity."]],
      setup: "Design's stall is full and the marketplace is empty. What should he do next?", opts: [
      { t: "Spend more on inventory", res: "More money in, still no customers. The leak gets bigger.", tag: "costly", lexi: "More product doesn't create demand." },
      { t: "Lower every price", res: "Even cheap products don't sell if they don't solve a problem people have.", tag: "trade", lexi: "Price isn't the first question. Need is." },
      { t: "Talk with potential customers about their problems", res: "He learns what people actually need before he spends another dollar.", tag: "strong", lexi: "Investigate the customer problem first." } ],
      cliff: [["LEXI", "What if they asked people what they needed before they built anything?"]] },
    { no: 6, title: "The $1,000 That Disappeared", t: "kc", env: "dam", d: [["LEXI", "Legacy made $1,000! Does that mean Legacy has $1,000 to spend?"], ["LEXI", "Revenue is the money a business earns from sales. Profit is what remains after applicable business expenses. Taxes and other financial obligations may still need to be considered."]], note: "Revenue $1,000. Materials $300. Operating costs $150.", items: [
      { q: "What are Legacy's total expenses?", type: "num", ans: 450, why: "$300 + $150 = $450." },
      { q: "What is her profit before taxes?", type: "num", ans: 550, why: "$1,000 − $450 = $550. Taxes may still apply." } ],
      cliff: [["LEXI", "So making sales doesn't automatically mean they are making money?"]] },
    { no: 6, sub: true, title: "Profit Calculator", t: "calc", id: "profit" },
    { no: 7, title: "The Business That Owns You", t: "kc", env: "engine", d: [["LEXI", "Design turns the waterwheel alone, faster and faster."], ["LEXI", "Every customer needs Design… Design cannot stop working!"], ["LEXI", "A business needs a system. Before accepting customers, understand how much time, money and effort each sale requires."]], items: [
      { q: "Each customer takes 2 hours. Design accepts 10 customers. How many hours is that?", type: "num", ans: 20, why: "10 × 2 = 20 hours." },
      { q: "Are more customers always better?", type: "one", opts: ["Yes, always", "Not if the business can't serve them responsibly"], ans: 1, why: "Capacity is part of the plan." } ] },
    { no: 8, title: "Calm Waters", t: "calm" },
    { no: 8, sub: true, title: "Captain's Log", t: "reflect", d: [["LEXI", "Captain, we discovered three leaks: building without customers, confusing revenue with profit and creating work without a system. Now let's fix the plan."]], q: "Which of the three leaks would be easiest for you to fall into, and why?" },
    { no: 9, title: "Find a Problem Worth Solving", t: "reflect", env: "channels", d: [["LEXI", "Legacy wants to help everybody. Where should Legacy start?"], ["LEXI", "Start with one specific group of people and one problem you understand."]], q: "Fill in: I help [specific audience] who struggle with [specific problem] and want [desired result]. Example: I help young athletes who struggle to organize practice schedules and want consistent training habits." },
    { no: 10, title: "Create an Offer People Understand", t: "reflect", env: "channels", d: [["LEXI", "Design's sign says \"I Can Help With Anything.\" Legacy replaces it with a sign for one specific basketball clinic."], ["LEXI", "An offer explains who you help, what you provide, what result it is designed to support and what it costs."]], q: "Fill in: I provide [product or service] for [customer] to help them [result] at an illustrative price of [amount]." },
    { no: 10, sub: true, title: "Which offer is clearer?", t: "leak", text: "Pick the offer a customer would understand.", opts: [{ t: "\"I can help with anything.\"", ok: false, why: "Too vague. Who? With what?" }, { t: "\"I provide a document organization checklist for families who struggle to locate important records.\"", ok: true, why: "Clear customer, clear problem, clear product." }] },
    { no: 11, title: "The First $1,000 Equation", t: "calc", id: "biz1000", env: "gold", d: [["LEXI", "A thousand dollars sounds like a lot. How many customers would Design needs?"], ["LEXI", "Break the goal into smaller numbers. Divide your revenue goal by your selling price, then round up."]], note: "Fictional planning numbers. Then investigate whether enough customers will buy at this price." },
    { no: 11, sub: true, title: "Check the equation", t: "kc", note: "Price $50. Cost per sale $10. Fixed costs $100. Goal $1,000 in revenue.", items: [
      { q: "How many sales reach $1,000?", type: "num", ans: 20, why: "$1,000 ÷ $50 = 20." },
      { q: "What are the total expenses?", type: "num", ans: 300, why: "20 × $10 + $100 = $300." },
      { q: "What is the profit before taxes?", type: "num", ans: 700, why: "$1,000 − $300 = $700." } ] },
    { no: 12, title: "One Idea. Three Income Streams.", t: "teach", env: "channels", who: "lexi", d: [["LEXI", "What if Legacy could teach the same knowledge in different ways?"], ["LEXI", "One knowledge asset may become a digital product, an interactive tool or an educational experience."]],
      lines: ["Case study: the founders' book, Building Wealth and Legacy With AI. One book. Three income streams. Your first $1,000.", "One book could become a workbook (a digital product), a calculator or app (an interactive tool), or a workshop (an educational experience).", "This is a teaching example. No projected numbers here are the founders' actual revenue."],
      cliff: [["LEXI", "Which one should you test first?"]] },
    { no: 12, sub: true, title: "From the book", t: "quote", q: "map" },
    { no: 13, title: "Test Before You Invest", t: "kc", env: "channels", d: [["LEXI", "Before you spend that money, how do you know anyone wants the product?"], ["LEXI", "Customer validation means collecting evidence that a real problem exists and investigating whether people value your proposed solution."]], note: "Practice with pretend customers. Under 18: only simulated or guardian-approved conversations. No real sales required.", items: [
      { q: "Which is a strong interview question?", type: "one", opts: ["\"Wouldn't you love my product?\"", "\"What's your biggest challenge with this problem?\""], ans: 1, why: "Ask about their problem, not your product." },
      { q: "Ten people say \"Cool idea!\" One person pre-orders. Which is stronger evidence?", type: "one", opts: ["The ten compliments", "The one purchase"], ans: 1, why: "Buying behavior is stronger evidence than positive comments." } ] },
    { no: 13, sub: true, title: "Your validation questions", t: "lexi", prompt: "LEXI, help me plan a low-cost test of one income idea. Ask me one question at a time.", asks: ["What is the biggest challenge your customer has with this problem?", "How do they handle it right now?", "What would a better solution need to do?"] },
    { no: 14, sub: true, title: "Why a waterwheel", t: "wheelwhy", env: "engine" },
    { no: 14, sub: true, title: "How the wheel turns", t: "wheelhow", env: "engine" },
    { no: 14, title: "Build the Business Waterwheel", t: "wheel", env: "engine", q: "Tap the six steps in order.", steps: ["Attract", "Communicate", "Agree", "Deliver", "Record", "Improve"] },
    { no: 15, title: "Protect What You Build", t: "teach", env: "dam", who: "lexi", d: [["LEXI", "Design started making sales. Is there anything else Design needs to do?"], ["LEXI", "Businesses may have responsibilities involving taxes, records, licenses, insurance, customer agreements and intellectual property. The requirements depend on what you do and where you operate."]],
      lines: ["Keep a record of every sale, including cash.", "Week 7 goes deeper on taxes. The Starting My Business bonus covers forming a business.", "Check official sources, such as SBA.gov and IRS.gov, or a qualified professional."] },
    { no: 15, sub: true, title: "Cash counts too", t: "leak", text: "Design gets paid $40 in cash for a clinic. Does it need to be recorded?", opts: [{ t: "No, cash never counts", ok: false, why: "Cash income still has to be recorded." }, { t: "Yes, record it like every other sale", ok: true, why: "Records protect you at tax time." }] },
    { no: 16, title: "Meet Your AI Business Wingman", t: "aavd", d: [["LEXI", "AI can help you brainstorm, organize information, draft materials and test assumptions. It cannot guarantee customers or replace your responsibility to verify information."]], ai: "\"Your plan is great, so customers will definitely buy it.\"", ask: "What's wrong with this AI answer?", opts: [{ t: "An AI plan can't prove customers will buy. You still have to test it.", ok: true }, { t: "Nothing. AI is always right.", ok: false }] },
    { no: 16, sub: true, title: "Your Blueprint, one question at a time", t: "lexi", prompt: "LEXI, help me build my Income Opportunity Blueprint. Ask me one question at a time.", asks: ["What knowledge, skill or creation could you start with?", "Who is your customer, and what problem do they have?", "What is your one-sentence offer and illustrative price?", "How will you test demand before spending money?", "What is your first measurable step in the next 30 days?"] },
    { no: 17, title: "Week 3 Knowledge Check", t: "quiz", target: 80, items: [
      { q: "Income opportunities begin with…", type: "one", opts: ["Buying inventory", "Solving a problem for other people", "A big loan"], ans: 1 },
      { q: "Revenue $800. Expenses $350. Profit before taxes?", type: "num", ans: 450 },
      { q: "True or false: revenue and profit mean the same thing.", type: "one", opts: ["True", "False"], ans: 1 },
      { q: "Goal $1,000 at $40 per sale. How many sales?", type: "num", ans: 25 },
      { q: "Goal $1,000 at $80 per sale. How many sales (round up)?", type: "num", ans: 13 },
      { q: "Selling an original workbook is which kind of income stream?", type: "one", opts: ["Employment", "Product sales", "Investment income"], ans: 1 },
      { q: "The strongest evidence that people want your product is…", type: "one", opts: ["Compliments", "People actually buying or pre-ordering"], ans: 1 },
      { q: "Six customers each need 3 hours. Total hours?", type: "num", ans: 18 },
      { q: "True or false: cash income doesn't need to be recorded.", type: "one", opts: ["True", "False"], ans: 1 },
      { q: "An AI-generated business plan…", type: "one", opts: ["Proves customers will buy", "Can help you plan, but you still test and verify"], ans: 1 } ] },
    { no: 17, sub: true, title: "Captain's Challenge: The First $1,000", t: "challenge", pass: 80, setup: "Legacy, 19, has an original educational workbook. Goal: $1,000 in revenue. Startup budget: $200. Time: 12 hours. Option A, digital workbook: $25 each, $5 cost per sale, $100 fixed costs, 15 minutes per sale. Option B, workshop: $100 per participant, $20 cost per participant, $150 fixed costs, 1 hour per participant.", items: [
      { skill: "Required sales, Option A", pts: 10, q: "How many workbook sales reach $1,000?", type: "num", ans: 40 },
      { skill: "Required sales, Option B", pts: 10, q: "How many workshop participants reach $1,000?", type: "num", ans: 10 },
      { skill: "Expenses", pts: 15, q: "Option A: total expenses at 40 sales?", type: "num", ans: 300 },
      { skill: "Profit", pts: 15, q: "Option B: profit before taxes at 10 participants?", type: "num", ans: 650 },
      { skill: "Budget, capacity and cash timing", pts: 15, req: true, q: "Fixed costs come out of her $200 budget before any sales. With Option B, how much of the $200 is left?", type: "num", ans: 50 },
      { skill: "Justified decision", pts: 15, q: "Which is the better first test, and why?", type: "one", opts: ["B, because the price is higher", "A, because it has the higher profit ($700 vs. $650), fits the budget and fits her 12 hours. She still has to test demand.", "Neither. Never start a business."], ans: 1 },
      { skill: "Validation plan", pts: 15, req: true, q: "How should she validate demand first?", type: "one", opts: ["Print 500 copies", "Ask target customers about the problem and offer a small pre-order or sample", "Assume her friends will buy"], ans: 1 },
      { skill: "Uncertainty and risks", pts: 5, q: "Which statement is true?", type: "one", opts: ["$700 profit is guaranteed", "These are planning numbers; sales, costs and taxes can change"], ans: 1 } ] },
    { no: 18, title: "Where Will Your River Take You?", t: "finale" } ],
  cliff: [["LEXI", "They learned how to create more streams of income."], ["LEXI", "But what are they going to do with the money flowing into their river?"], ["LEXI", "Houses, apartments and land line the riverbank."], ["LEXI", "What if they could own something instead of always paying someone else?"], ["LEXI", "Captain, before you decide where to live or what to own, there's something you need to understand."], ["LEXI", "A sign on the bank: RENT OR OWN?"]],
  trailer: ["Next time…", "A dream house on the shore. A payment that fits.", "Then: drip… drip… the roof.", "The price of getting something isn't always the price of keeping it."] },

{ n: 4, ep: "Episode 004", title: "What Lies Beneath the Surface", so: "So You Know What It Really Costs to Live, Not Just the Monthly Payment", topic: "Housing and Ownership", env: "levee", deliverable: "Independent Living and Ownership Playbook",
  power: "Can you afford the lifestyle you want, or just the monthly payment?", belief: "Ownership requires understanding the complete cost of responsibility.",
  analogy: "Going ashore creates new opportunities, but maintaining a home, vehicle or other asset requires ongoing resources.",
  lanes: "Money · Systems · Protection · Legacy Ready", comps: "M04, M05, M07, S03, S04, S06, P02, P04, L02",
  before: [["Considers only rent or mortgage", "Calculates total living costs"], ["Buys based on monthly payment", "Evaluates full ownership costs"], ["Has no emergency plan", "Prepares for unexpected expenses"], ["Assumes ownership is always better", "Evaluates renting versus owning"], ["Overlooks recurring responsibilities", "Creates an independent living system"]],
  opening: [["LEXI", "Legacy finds a house with an attractive monthly payment."], ["LEXI", "The payment fits Legacy's budget. Legacy think Legacy can afford it!"], ["LEXI", "Suddenly, the roof begins leaking."], ["LEXI", "Captain, the price of getting something isn't always the price of keeping it. Let's investigate what ownership really costs."]],
  daily: ["Independent living", "Renting versus owning", "Transportation", "Hidden ownership costs", "Insurance and deposits", "Managing responsibilities", "Lifestyle affordability"],
  snips: [] /* v5.5: scenes for this week live in weeks48.js */,
  cliff: [["LEXI", "Thunder shakes the river. The water begins rising."], ["LEXI", "You've learned how to build something. But have you learned how to protect it?"]],
  trailer: ["Next time…", "Storm clouds. A damaged levee.", "Why didn't they repair that when the weather was good?", "Protection is something you prepare before you need it."] }
);
