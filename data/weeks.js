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

{ n: 3, ep: "Episode 003", title: "One River. Multiple Streams.", so: "So You Never Have to Depend on Just One Paycheck", topic: "Business, Entrepreneurship, Income and Ownership", env: "channels", deliverable: "My Income Opportunity Blueprint",
  power: "How can I create additional income?", belief: "What I Know Can Become Something I Own By Solving Problems That Create Value.",
  analogy: "Grand River and Avon. A job is one stream. What you know can become another, if someone will pay for the problem you solve.",
  problem: "People can mix up revenue, profit, and cash, or spend before they know anyone will pay.",
  lanes: "Money · Systems · AI", comps: "M01, M03, M09",
  before: [["A job is the only way to earn", "I can name more than one kind of income"], ["Revenue is profit", "I can subtract expenses"], ["Cash and profit are the same", "I can follow what was collected"]],
  opening: [["LEXI", "Design kept his $255 and did not rush the $600 purchase."], ["LEXI", "He asks a new question. What if what he already knows could earn more?"]],
  daily: ["Look Around You", "What Do You Know?", "Know Your Customer", "Revenue Is Not Profit", "Follow the Cash", "Build Something You Own", "You vs You"],
  playbook: [["01", "Skill Inventory", [5]], ["02", "First Offer", [8]], ["03", "Profit and Loss", [11]], ["04", "Cash Flow", [12]], ["05", "Income Opportunity Blueprint", [18]]],
  snips: [],
  cliff: [["LEXI", "Several years later, in Rosedale Park, a rent sign says $900 a month."], ["LEXI", "A mortgage sign says $850 a month."], ["LEXI", "The payment is not the whole cost. Property taxes, insurance, upkeep, utilities, and emergencies sit under the surface."]],
  trailer: ["Next time…", "What Lies Beneath the Surface.", "Rent $900 or a mortgage $850.", "The monthly number is not the whole cost."] },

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
