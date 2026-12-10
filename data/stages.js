/* Life-stage scenes: same decision at the learner's chosen life stage. One per group per week (Bible Part 10.4).
   tag: strong | trade | costly.  {name} and {age} are filled in. */
RLRA.stageScenes = {
 1: [
  { story: "At {age}, your first paycheck is small but real. Age 13 example: a youth sports referee job pays $100 gross. Social Security takes $6.20 and Medicare $1.45, so net pay is $92.35. (Work rules for teens depend on your state; check with a parent or guardian.)", choices: [
    { t: "Save $20, spend the rest on fun", r: "$20 saved is a start. Next check, try saving first.", tag: "trade" },
    { t: "Split it: needs first, $20 saved, the rest for fun", r: "That's a plan. Your first check already has a job for every dollar.", tag: "strong" } ] },
  { story: "At {age}, your first salary comes with benefits on the stub: health insurance and a retirement plan come out before you see your pay.", choices: [
    { t: "Ignore the stub; only look at the deposit", r: "The deposit hides the story. Missing benefits or errors stay hidden too.", tag: "costly" },
    { t: "Read every line once, and check your benefits", r: "Now you know where every dollar went, and what you're getting for it.", tag: "strong" } ] },
  { story: "At {age}, you got a raise. More money, but your withholding may not fit anymore.", choices: [
    { t: "Raise my spending to match", r: "The raise disappears into new bills. That's lifestyle creep.", tag: "costly" },
    { t: "Save half of the raise and recheck my W-4", r: "Your future self gets a raise too.", tag: "strong" } ] },
  { story: "At {age}, the last paychecks before retiring are coming. Each check can help close a gap.", choices: [
    { t: "Spend the last checks on a celebration", r: "Celebrate! But a small part could fill your cushion first.", tag: "trade" },
    { t: "Use part to build a cash cushion for year one", r: "A cushion makes the first retirement year calm water.", tag: "strong" } ] },
  { story: "At {age}, retirement income works like a paycheck: Social Security or a pension arrives each month.", choices: [
    { t: "Treat it like a paycheck with a 3-part plan", r: "Needs, wants and savings still work at any age.", tag: "strong" },
    { t: "Spend as it comes", r: "Without a plan, a surprise bill can sink the month.", tag: "costly" } ] },
  { story: "At {age}, money is fixed each month. A grandchild shows you their first pay stub and asks what it means.", choices: [
    { t: "Walk through it with them, line by line", r: "You just passed on a money skill. That's legacy.", tag: "strong" },
    { t: "Tell them not to worry about it", r: "They'll learn it the hard way. Your story could save them.", tag: "costly" } ] } ],
 2: [
  { story: "At {age}, it's time to read a first credit report (at 13, you probably don't have one yet, and that's normal). A store offers a card with 10% off today.", choices: [
    { t: "Open it for the 10% off", r: "A new card for a small discount can cost more in interest than you saved.", tag: "costly" },
    { t: "Skip it; learn how credit works first", r: "Credit is a reputation. You're building it on purpose.", tag: "strong" } ] },
  { story: "At {age}, you're shopping for a car loan and an apartment. Both will check your credit.", choices: [
    { t: "Check my own report first and fix errors", r: "Errors fixed before you apply can mean a better rate.", tag: "strong" },
    { t: "Apply at five places in one week", r: "Lots of new applications at once can make lenders nervous.", tag: "trade" } ] },
  { story: "At {age}, a lender offers to refinance your loans into one payment with a longer term.", choices: [
    { t: "Take it because the payment is lower", r: "Lower payment, but more months can mean more total interest.", tag: "trade" },
    { t: "Compare total cost, not just the payment", r: "You looked at the whole river, not one wave.", tag: "strong" } ] },
  { story: "At {age}, you could pay off the mortgage early or save more for retirement.", choices: [
    { t: "Compare the interest rate to my savings plan", r: "Comparing rates turns a feeling into a decision.", tag: "strong" },
    { t: "Pick whichever feels better today", r: "Feelings matter, but numbers keep the boat steady.", tag: "trade" } ] },
  { story: "At {age}, a grandchild asks you to co-sign a loan. If they miss payments, it's on your credit too.", choices: [
    { t: "Sign right away out of love", r: "Love is real. So is the risk to your credit and savings.", tag: "costly" },
    { t: "Talk it through and ask for a written plan first", r: "You protected the relationship and your money.", tag: "strong" } ] },
  { story: "At {age}, a caller says your credit is 'frozen' and asks for your Social Security number to fix it.", choices: [
    { t: "Hang up and call the official number myself", r: "That's how you guard your name and your credit.", tag: "strong" },
    { t: "Give the number so it gets fixed", r: "That's a scam pattern. Never give your number to a caller.", tag: "costly" } ] } ],
 3: [
  { story: "At {age}, a side hustle can start small: tutoring, crafts or lawn care. Under 18, a parent or guardian handles anything official.", choices: [
    { t: "Start small and track every dollar", r: "Test first, then grow.", tag: "strong" },
    { t: "Buy lots of supplies first", r: "Supplies before sales is a risky stream.", tag: "costly" } ] },
  { story: "At {age}, you're choosing between a side business and a second job.", choices: [
    { t: "Compare profit per hour for both", r: "Now you know which stream really flows faster.", tag: "strong" },
    { t: "Pick the one my friend picked", r: "Their river isn't your river.", tag: "trade" } ] },
  { story: "At {age}, your business is busy. You could hire your first helper.", choices: [
    { t: "Hire when the numbers show steady profit", r: "Growth built on profit holds up.", tag: "strong" },
    { t: "Hire now and hope sales follow", r: "Payroll comes every week, even when sales don't.", tag: "costly" } ] },
  { story: "At {age}, you could consult in your old field after you stop working full-time.", choices: [
    { t: "Set a price, track hours and set aside taxes", r: "Your experience becomes a new stream.", tag: "strong" },
    { t: "Work for free to stay busy", r: "Generous, but know what your time is worth.", tag: "trade" } ] },
  { story: "At {age}, your hobby (baking, woodwork, quilting) could earn a little.", choices: [
    { t: "Start with a few orders and keep records", r: "Small stream, clear records, no stress.", tag: "strong" },
    { t: "Skip records; it's just a hobby", r: "Money in is still income. Records protect you.", tag: "trade" } ] },
  { story: "At {age}, you know a family skill nobody else has written down.", choices: [
    { t: "Teach it and write it down for the family", r: "A skill passed on is a stream that keeps flowing.", tag: "strong" },
    { t: "Keep it to myself", r: "When it's gone, it's gone.", tag: "costly" } ] } ],
 4: [
  { story: "At {age}, the first apartment is close. (At 13, practice with a pretend plan.) A roommate could cut rent in half.", choices: [
    { t: "Live alone in the nicest place", r: "Beautiful, but the budget can't breathe.", tag: "costly" },
    { t: "Share with a roommate and save the difference", r: "Less fancy, more freedom.", tag: "strong" } ] },
  { story: "At {age}, you're thinking about a first home. Lenders look at debt-to-income.", choices: [
    { t: "Check my DTI and savings before house hunting", r: "Solid ground first, then the house.", tag: "strong" },
    { t: "Fall in love with a house first", r: "Love can make the numbers look smaller than they are.", tag: "costly" } ] },
  { story: "At {age}, you could buy a bigger home or pay down what you owe.", choices: [
    { t: "Run both plans with real totals", r: "Totals show what each choice really costs.", tag: "strong" },
    { t: "Upgrade because friends did", r: "Their foundation isn't yours.", tag: "trade" } ] },
  { story: "At {age}, the house feels big. Downsizing could free up cash.", choices: [
    { t: "Compare moving costs to the savings", r: "Now the move is a plan, not a guess.", tag: "strong" },
    { t: "Move fast before thinking it through", r: "Moving costs can surprise you.", tag: "trade" } ] },
  { story: "At {age}, the house needs repairs. You could stay and fix it or move somewhere easier.", choices: [
    { t: "Price the repairs and talk with family", r: "Clear numbers, shared decision.", tag: "strong" },
    { t: "Ignore the repairs", r: "Small leaks become big floods.", tag: "costly" } ] },
  { story: "At {age}, who gets the house someday? Deeds and titles decide, not wishes.", choices: [
    { t: "Check the deed and talk with a professional", r: "The paper matches your wishes now.", tag: "strong" },
    { t: "Assume everyone knows", r: "Unclear papers can split a family.", tag: "costly" } ] } ],
 5: [
  { story: "At {age}, protection starts with your identity and your stuff. Renters insurance covers your things, not the building.", choices: [
    { t: "Turn on two-step login and keep passwords private", r: "That's a levee for your name.", tag: "strong" },
    { t: "Use the same password everywhere", r: "One leak floods every account.", tag: "costly" } ] },
  { story: "At {age}, a new family depends on your income.", choices: [
    { t: "Estimate how much life insurance would cover them", r: "Now you know the size of the levee you need.", tag: "strong" },
    { t: "Put it off until later", r: "Storms don't wait for later.", tag: "costly" } ] },
  { story: "At {age}, an injury could stop your paycheck. Your beneficiary forms are 10 years old.", choices: [
    { t: "Check disability coverage and update the forms", r: "Both levees are up to date.", tag: "strong" },
    { t: "Leave everything as it is", r: "Old forms can send money to the wrong person.", tag: "costly" } ] },
  { story: "At {age}, long-term care could cost a lot. Planning early gives more choices.", choices: [
    { t: "Learn the options and talk with family", r: "A plan made in calm water beats one made in a storm.", tag: "strong" },
    { t: "Hope it never happens", r: "Hope is good. A plan is better.", tag: "trade" } ] },
  { story: "At {age}, a caller says your health plan will be canceled unless you 'verify' your number.", choices: [
    { t: "Hang up and call the number on my card", r: "You held the levee.", tag: "strong" },
    { t: "Verify to be safe", r: "That's how scams break the levee.", tag: "costly" } ] },
  { story: "At {age}, who would speak for you if you couldn't? A power of attorney and health care wishes answer that.", choices: [
    { t: "Write my wishes down and name someone I trust", r: "Your voice stays strong.", tag: "strong" },
    { t: "Let the family figure it out", r: "Guessing is hard on the people you love.", tag: "costly" } ] } ],
 6: [
  { story: "At {age}, an offer arrives: an NIL deal or a first job. (Under 18, a parent or guardian signs.)", choices: [
    { t: "Ask for time and read it with a trusted adult", r: "Asking is a skill.", tag: "strong" },
    { t: "Sign tonight before it expires", r: "A deadline is pressure, not a reason.", tag: "costly" } ] },
  { story: "At {age}: Job A pays more. Job B pays less but has better benefits.", choices: [
    { t: "Add up pay plus benefits for both", r: "Real value, not just the big number.", tag: "strong" },
    { t: "Take the bigger number", r: "Benefits are money too.", tag: "trade" } ] },
  { story: "At {age}, a friend offers a business partnership.", choices: [
    { t: "Put roles and money in writing first", r: "Clear paper keeps friendships strong.", tag: "strong" },
    { t: "Shake hands and start", r: "A handshake can't settle a disagreement later.", tag: "costly" } ] },
  { story: "At {age}, your employer offers early retirement with a payout.", choices: [
    { t: "Compare the payout to the income I'd give up", r: "You saw the whole bridge before crossing.", tag: "strong" },
    { t: "Take it because it's a lump sum", r: "A big check can still be smaller than years of pay.", tag: "trade" } ] },
  { story: "At {age}, someone calls with a 'can't-lose investment.'", choices: [
    { t: "Say no and check investor.gov", r: "Guaranteed big returns are a red flag.", tag: "strong" },
    { t: "Invest a little to try it", r: "Scams often start small.", tag: "costly" } ] },
  { story: "At {age}, a buyer offers cash for the family property.", choices: [
    { t: "Get it valued and talk with family first", r: "Now the bridge leads where you want.", tag: "strong" },
    { t: "Accept fast to make it simple", r: "Fast can mean far below value.", tag: "costly" } ] } ],
 7: [
  { story: "At {age}, taxes start with your first W-2. Teens who are someone's dependent may file differently; the rules depend on the type and amount of income.", choices: [
    { t: "Keep my W-2 in a safe folder", r: "Your tax folder starts today.", tag: "strong" },
    { t: "Toss it after I see my pay", r: "You'll need it at tax time.", tag: "costly" } ] },
  { story: "At {age}, you have a W-2 job plus a side 1099 job. No one holds back tax on the 1099 money.", choices: [
    { t: "Set money aside from every 1099 payment", r: "No surprise bill at the dam.", tag: "strong" },
    { t: "Spend the 1099 money; deal with it later", r: "Later comes in April.", tag: "costly" } ] },
  { story: "At {age}, business and family records pile up.", choices: [
    { t: "Use one folder for every tax paper", r: "Records turn guesses into facts.", tag: "strong" },
    { t: "Keep papers wherever they land", r: "Lost papers can cost real money.", tag: "costly" } ] },
  { story: "At {age}, retirement withdrawals can be taxed (concept only in this tryout).", choices: [
    { t: "Plan for taxes before withdrawing", r: "You checked the dam before opening it.", tag: "strong" },
    { t: "Withdraw first, think later", r: "The dam takes its share either way.", tag: "trade" } ] },
  { story: "At {age}, Social Security can be taxed for some people (concept only in this tryout).", choices: [
    { t: "Ask a qualified tax preparer to check my situation", r: "The right expert keeps you steady.", tag: "strong" },
    { t: "Guess", r: "Guessing at the dam is risky.", tag: "trade" } ] },
  { story: "At {age}, your heirs will need your records someday.", choices: [
    { t: "Organize tax records and tell someone where they are", r: "That's a map for the people after you.", tag: "strong" },
    { t: "Keep it all in my head", r: "Your memory can't be handed down.", tag: "costly" } ] } ],
 8: [
  { story: "At {age}, your first build can be a savings tracker.", choices: [
    { t: "Build it with pretend numbers and test it", r: "Builder mindset!", tag: "strong" },
    { t: "Use my real bank login", r: "Never share real logins. Pretend data only.", tag: "costly" } ] },
  { story: "At {age}, bills hit on different days. A bill calendar can help.", choices: [
    { t: "Design it before building", r: "Design before you build.", tag: "strong" },
    { t: "Skip the plan and start", r: "Plans save rebuilds.", tag: "trade" } ] },
  { story: "At {age}, a simple business dashboard could show sales at a glance.", choices: [
    { t: "Pick 3 numbers that matter most", r: "Clear beats crowded.", tag: "strong" },
    { t: "Show every number possible", r: "Too much water floods the channel.", tag: "trade" } ] },
  { story: "At {age}, a retirement budget planner could track income vs. spending.", choices: [
    { t: "Test it with an unusual month", r: "Edge tests catch surprises.", tag: "strong" },
    { t: "Test only a normal month", r: "One test can miss a leak.", tag: "trade" } ] },
  { story: "At {age}, an appointment command center could keep doctor visits and bills in one place (pretend data).", choices: [
    { t: "Keep it private and use pretend data", r: "Privacy is part of the build.", tag: "strong" },
    { t: "Share it publicly to get help", r: "Private things stay private.", tag: "costly" } ] },
  { story: "At {age}, a family story vault could save stories for grandchildren.", choices: [
    { t: "Build it and record one story today", r: "Your story becomes someone else's map.", tag: "strong" },
    { t: "Wait for a perfect tool", r: "Perfect waits forever. Start small.", tag: "trade" } ] } ]
};
/* One line per group used in each week's hook, so the opening speaks to the learner's age. */
RLRA.groupHooks = [
  "You're early on the river. Every habit you build now flows a long way.",
  "Your boat carries more now: a household, bills and big goals.",
  "You're in your strongest earning years. Small fixes now make big waves later.",
  "The river is turning toward retirement. Good choices now steady the boat.",
  "You've navigated a lot of river. Now it's about protecting and teaching.",
  "Your river is a story others will follow. Let's make the map clear."
];
/* Roadmap Part 8: 16 adaptable age groups. The learner's chosen life stage (17 ages) maps onto these; 88 and 93 share the last group. */
RLRA.ageGroups16 = [
  [13, 17, "First paycheck, saving for transportation, preparing for college"], [18, 22, "FAFSA, student loans, NIL, independent living"],
  [23, 27, "First career, credit cards, housing, additional income"], [28, 32, "Family expenses, homeownership, career development"],
  [33, 37, "Entrepreneurship, childcare, financial responsibilities"], [38, 42, "Household debt, income changes, family protection"],
  [43, 47, "Monetizing professional knowledge, career transitions"], [48, 52, "Retirement preparation, supporting aging parents"],
  [53, 57, "Business succession, wealth preservation"], [58, 62, "Retirement decisions, healthcare planning"],
  [63, 67, "Retirement income, housing costs, protection"], [68, 72, "Fraud prevention, managing retirement resources"],
  [73, 77, "Family financial assistance, transferring knowledge"], [78, 82, "Beneficiary reviews, document organization"],
  [83, 87, "Independence, emergency preparation, trusted assistance"], [88, 93, "Preserving family history, wishes and generational legacy"]
];
RLRA.ageGroupOf = (age) => RLRA.ageGroups16.find((g) => age >= g[0] && age <= g[1]) || RLRA.ageGroups16[0];

/* Week 2 life-stage adaptations from Adriane's Week 2 production bible (Part 7), one per 16 age groups. Minors practice decisions without being directed to open credit accounts. */
RLRA.week16 = { 2: [
  "Design, 16: saving for a computer vs. an installment plan (practice only; no one under 18 is asked to open credit)",
  "Legacy, 19: college funding and student loans (details in the FAFSA Bonus bonus)",
  "Design, 25: student debt and transportation financing",
  "Legacy, 30: household debt before buying a home",
  "Design, 35: business financing",
  "Legacy, 40: credit balances after an income reduction",
  "Design, 45: education funding for a career transition",
  "Legacy, 50: education and family support",
  "Design, 55: personal guarantees on business debt",
  "Legacy, 60: obligations before retirement",
  "Design, 65: financing a necessary home repair",
  "Legacy, 70: a suspicious debt-relief offer",
  "Design, 75: co-signing responsibilities",
  "Legacy, 80: reviewing credit for unfamiliar accounts",
  "Design, 85: organizing obligations and recurring payments",
  "Legacy, 90: independence and trusted assistance"] };
/* Week 1 life-stage lines (v5.5, same pattern as Weeks 2–8; for Adriane's review) */
RLRA.week16[1] = [
  "Design, 16: a first part-time paycheck and where every dollar goes (practice only)",
  "Legacy, 19: a campus job paycheck and a first spending plan",
  "Design, 25: a full-time paycheck, rent and a first savings goal",
  "Legacy, 30: two paychecks in one household and shared bills",
  "Design, 35: uneven business income and paying himself first",
  "Legacy, 40: a raise that disappears into new spending",
  "Design, 45: a career change and a smaller paycheck",
  "Legacy, 50: helping family without draining her own savings",
  "Design, 55: business income and planning for slow months",
  "Legacy, 60: checking her paycheck before retirement",
  "Design, 65: replacing a paycheck with retirement income",
  "Legacy, 70: a fixed monthly income and rising costs",
  "Design, 75: small monthly leaks on a fixed income",
  "Legacy, 80: checking bank statements for unfamiliar charges",
  "Design, 85: organizing deposits and recurring bills",
  "Legacy, 90: a trusted helper while she stays in charge of her money"];
RLRA.week16[3] = [
  "Design, 16: helping younger basketball players with a guardian-approved skills clinic",
  "Legacy, 19: student-athlete NIL, creating original educational content",
  "Design, 25: extra income from weekend technology services",
  "Legacy, 30: digital organization templates for families",
  "Design, 35: validating a service before thinking about leaving his job",
  "Legacy, 40: income decreased, so she tests a service built on an existing skill",
  "Design, 45: 20 years of experience turned into a guide or workshop",
  "Legacy, 50: a flexible knowledge service around caregiving",
  "Design, 55: his business depends on his time, so he documents workflows",
  "Legacy, 60: limited consulting before retirement",
  "Design, 65: sharing experience through mentoring or workshops",
  "Legacy, 70: small-group classes built on a creative skill",
  "Design, 75: a family cookbook from family recipes",
  "Legacy, 80: recorded lessons that preserve her knowledge",
  "Design, 85: digital storytelling",
  "Legacy, 90: a family legacy archive or publication"];
