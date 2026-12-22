/* Duolingo-style river journey. Pretend numbers only. Answers live in RLRA.journeyKey and are never shown before Submit. */
(function () {
  "use strict";
  const R = window.RLRA;
  R.config.introVideoUrl = ""; /* Content Manager: set the finished MP4 URL here, or set window.INTRO_VIDEO_URL. */
  R.pillars = [
    { id: "money", name: "Money" },
    { id: "tax", name: "Taxes" },
    { id: "systems", name: "Systems" },
    { id: "legacy", name: "Estate Planning" },
    { id: "protection", name: "Insurance" },
    { id: "ai", name: "AI" }
  ];
  R.introScript = [
    { t: "0:00", h: "Welcome to the River", p: "Welcome to the Real Life Readiness Academy. I am LEXI, your guide. Design and Legacy are with me on Grand River in Detroit, Michigan. Adriane Mayes and Enyka Gaines grew up traveling this river. They learned that money moves like that water. It keeps going whether you have a plan or not. You cannot stop the river. You can learn to read it, steer it, and keep more of what you earn. This Academy is practice. The numbers are pretend. The habits you build here today are real, useful, and yours to keep." },
    { t: "0:35", h: "Teach the Framework", p: "Here is the plan we use every week. First, Find the Leak. A leak is money, time, or trust that slips away before you notice. Picture a barrel by the river. It can look full and still drip. If you never look, the water is gone. Next, Fix the Plan. You name the leak in plain words. You write one clear step. You practice that step with pretend numbers until it feels ordinary. A plan is a step you can do this week. Last, Build the Legacy. You keep what you learned. You write it down. You leave a map so the next person does not have to guess. Find the Leak. Fix the Plan. Build the Legacy." },
    { t: "1:45", h: "Introduce the 5 F's", p: "Before Week 1, you will make a You vs. You Blueprint. It has five parts, and each part is one short card. Family is the people who matter to you. Faith is what grounds you and gives you peace and purpose. It can be quiet time, prayer, worship, music, helping someone, or a hope you hold. Fears are the leaks you want to face, not hide. Naming a fear is how you find the leak. Finance is your starting score on six topics: Money, Taxes, Systems, Estate Planning, Insurance, and AI. Fitness is how you care for your energy so you can keep going, like sleep, a walk, water, or a calm morning. There is no perfect answer. This is you on Day 1. At Week 8 you will answer the same five cards again." },
    { t: "2:35", h: "Call to Action", p: "Next you will answer 12 short questions. Some are tap cards. Some are matches. Some use the calculator. They are not a grade, and they are not a race with anyone else. They show where you are today. Then you will walk eight river weeks with Design, Legacy, and me. At the end of Week 8 you will answer the same 12 questions again, in the same order. Then you will see Day 1 You next to Week 8 You. Tap play, read the captions with me, and start the questions when you are ready. I can. I will. I am victorious." }
  ];
  R.introCards = [
    { who: "LEXI", title: "Find the Leak", text: "A barrel by Grand River looks full. One drip falls every hour. If you never look, the water is gone. A leak is anything that slips away before you notice." },
    { who: "Design", title: "Fix the Plan", text: "Design sees the drip. He does not panic. He writes one step: check the barrel, patch the hole, and count what is left. A plan is a small step you can do." },
    { who: "Legacy", title: "Build the Legacy", text: "Legacy keeps the patch notes. Next week she can show someone else how the barrel was fixed. Legacy is what you keep and pass on." },
    { who: "LEXI", title: "You vs. You", text: "This river is not a race with anyone else. Day 1 You and Week 8 You can stand side by side. Your job is to grow from your own starting point." }
  ];
  R.frameworkQs = [
    { q: "A bill is paid late and a fee shows up. What do you do first?", opts: ["Find the Leak", "Buy something new", "Ignore the fee"], ans: 0, why: "First you find where the money slipped away." },
    { q: "You found the leak. What comes next?", opts: ["Hide the bill", "Fix the Plan", "Wait a year"], ans: 1, why: "After you find the leak, you write one clear step." },
    { q: "You fixed the plan and wrote down what worked. What are you building?", opts: ["A new fee", "A secret", "The Legacy"], ans: 2, why: "Writing down what worked builds a legacy you can keep." }
  ];
  R.frameworkOrder = ["Find the Leak", "Fix the Plan", "Build the Legacy"];

  R.questions = [
    { id: 1, lane: "money", type: "one", q: "Which one is active income?", opts: ["Pay from hours you worked", "A gift you did not earn", "Money found on the sidewalk", "I'm not sure yet"] },
    { id: 2, lane: "money", type: "num", q: "You work 6 hours at $11 an hour. How much do you earn before anything is taken out?", unit: "$" },
    { id: 3, lane: "tax", type: "match", q: "Match each tax word to its meaning.", left: [["gross", "Gross pay"], ["net", "Net pay"], ["with", "Withholding"], ["ded", "Deduction"]], right: [["take", "Pay you take home"], ["before", "Pay before anything comes out"], ["held", "Tax held back from pay"], ["minus", "An amount taken out of pay"]] },
    { id: 4, lane: "tax", type: "num", q: "Your gross pay is $240. Taxes and other amounts take out $36. What is your take-home pay?", unit: "$" },
    { id: 5, lane: "systems", type: "one", q: "What does a budget do?", opts: ["It hides your bills", "It gives each dollar a job", "It spends every dollar today", "I'm not sure yet"] },
    { id: 6, lane: "systems", type: "num", q: "A card has a $150 balance and a $500 limit. What percent of the limit is used?", unit: "%", hint: "Enter as a whole percent, like 30. If the calculator shows 0.3, that is 0.3 × 100 = 30%." },
    { id: 7, lane: "legacy", type: "match", q: "Match each estate word to its meaning.", left: [["will", "Will"], ["ben", "Beneficiary"], ["trust", "Trust"], ["exec", "Executor"]], right: [["hold", "A plan that holds things for someone"], ["named", "The person named to receive something"], ["carry", "The person who carries out a will"], ["write", "A written plan for what you leave"]] },
    { id: 8, lane: "legacy", type: "one", q: "Who is a beneficiary?", opts: ["The store that sold the item", "The person named to receive something", "The bank teller on duty", "I'm not sure yet"] },
    { id: 9, lane: "protection", type: "num", q: "A pretend plan costs $15 each month. How much is that for 12 months?", unit: "$" },
    { id: 10, lane: "protection", type: "one", q: "What is a deductible?", opts: ["The amount you pay before insurance pays", "A prize for buying a plan", "The name of the insurance company", "I'm not sure yet"] },
    { id: 11, lane: "ai", type: "match", q: "Match each AI habit to its meaning.", left: [["prompt", "Prompt"], ["verify", "Verify"], ["priv", "Private"], ["check", "Check the source"]], right: [["ask", "The job you give the AI"], ["secret", "Keep passwords and account numbers out"], ["look", "See if the answer is true"], ["where", "Find where a fact came from"]] },
    { id: 12, lane: "ai", type: "one", q: "AI gives you a money answer. What should you do?", opts: ["Trust it with no check", "Share your password so it can help", "Check the answer before you use it", "I'm not sure yet"] }
  ];
  R.key = {
    1: 0, 2: 66,
    3: { gross: "before", net: "take", with: "held", ded: "minus" },
    4: 204, 5: 1, 6: 30,
    7: { will: "write", ben: "named", trust: "hold", exec: "carry" },
    8: 1, 9: 180, 10: 0,
    11: { prompt: "ask", verify: "look", priv: "secret", check: "where" },
    12: 2
  };
  R.bands = [[0, 5, "Opportunity to Grow"], [6, 8, "Developing Readiness"], [9, 10, "Building Momentum"], [11, 12, "Strong Foundation"]];

  R.fiveF = [
    { id: "family", title: "Family", prompt: "Who is in your circle?", chips: ["Parents or guardians", "Brothers or sisters", "Grandparents", "Friends I trust", "A mentor", "Just me for now"] },
    { id: "faith", title: "Faith", prompt: "What grounds you and gives you peace or purpose?", chips: ["Quiet time", "Prayer or worship", "Time outside", "Music", "Helping someone", "A hope I hold"] },
    { id: "fears", title: "Fears", prompt: "Which leak do you want to face first?", chips: ["Not knowing where money went", "A bill that surprises me", "Not understanding a paycheck", "Feeling behind", "Asking for help", "I am not sure yet"] },
    { id: "finance", title: "Finance", prompt: "These are your Day 1 scores. Tap Continue when you have looked.", chips: [] },
    { id: "fitness", title: "Fitness", prompt: "What helps you keep your energy for the week?", chips: ["Sleep", "A walk", "Water", "A sport", "A screen break", "A calm morning"] }
  ];

  const stubLines = [
    ["period", "Pay period", "Mar 1–Mar 14", "The pay period is the dates this check covers."],
    ["hours", "Hours", "15", "Hours are the time Design worked in this period."],
    ["rate", "Rate", "$12.00", "The rate is the pay for one hour."],
    ["gross", "Gross pay", "$180.00", "Gross pay is hours times rate, before anything comes out. 15 × $12 = $180."],
    ["ded", "Deductions", "$25.00", "Deductions are amounts taken out of gross pay."],
    ["net", "Net pay", "$155.00", "Net pay is what is left. $180 − $25 = $155."],
    ["ytd", "Year to date", "$540.00", "Year to date is the total so far this year, not just this check."]
  ];
  const checkLines = [
    ["head", "Header", "Grand River Market", "The header names who is paying."],
    ["payee", "Payee", "Design", "The payee is the person the check pays."],
    ["date", "Date", "March 15", "The date is the day the check can be used."],
    ["amt", "Amount", "$155.00", "The amount is the net pay, written in numbers."],
    ["memo", "Memo", "Practice pay", "The memo is a short note about why the check was written."],
    ["route", "Routing number", "000000000", "The routing number names the bank. This one is pretend."],
    ["acct", "Account number", "000111222", "The account number names the account. This one is pretend. Never share a real one."]
  ];
  const hardStub = {
    employer: "Grand River Health & Fitness",
    employee: "Legacy",
    period: "Mar 15–Mar 28",
    earn: [
      ["Regular Pay", "60 hrs @ $16.00", "$960.00"],
      ["Overtime Pay", "6 hrs @ $24.00", "$144.00"]
    ],
    gross: "$1,104.00",
    deds: [
      ["Federal Income Tax", "$110.40"],
      ["Social Security", "$68.45"],
      ["Medicare", "$16.01"],
      ["Health/Wellness Plan", "$32.22"]
    ],
    dedTotal: "$227.08",
    net: "$876.92",
    ytd: [
      ["YTD Gross", "$6,624.00"],
      ["YTD Taxes & Deductions", "$1,362.48"],
      ["YTD Net", "$5,261.52"]
    ]
  };
  const bookStub = {
    employer: "Riverfront Books & Coffee",
    employee: "Design",
    period: "Apr 6–Apr 12",
    sample: true,
    earn: [
      ["Regular", "40 hrs × $16.50", "$660.00"],
      ["Overtime", "4 hrs × $24.75", "$99.00"],
      ["Bonus", "This week", "$41.00"]
    ],
    gross: "$800.00",
    deds: [
      ["Federal income tax", "$48.00"],
      ["Social Security 6.2%", "$49.60"],
      ["Medicare 1.45%", "$11.60"],
      ["401(k) contribution 5%", "$40.00"]
    ],
    dedTotal: "$149.20",
    net: "$650.80",
    ytd: [
      ["YTD gross", "$8,000.00"],
      ["YTD deductions", "$1,492.00"],
      ["YTD net", "$6,508.00"]
    ]
  };
  const creditLines = [
    ["info", "Personal info", "Jordan Carter · 18 River Road · XXX-XX-0000", "Personal info is the name, address, and a hidden ID. This report is pretend."],
    ["acct", "Accounts", "Practice Card · limit $400 · balance $80", "Accounts show cards and loans, the limit, and the balance."],
    ["pay", "Payment history", "Practice Card · 30 days late", "Payment history shows if bills were on time. A late mark hurts."],
    ["inq", "Credit inquiries", "1 hard inquiry · 2 soft inquiries", "A hard inquiry happens when you apply. A soft inquiry is a look that does not affect the score."],
    ["pub", "Public records and collections", "None", "Public records and collections are serious marks. This pretend report has none."],
    ["err", "Spot the error", "Address and late mark", "Jordan says the address should be 81 River Road, and the Practice Card was paid on time. Those two marks look wrong."]
  ];

  function check(items) { return { k: "check", title: "Weekly Check", items: items }; }
  R.lessons = {
    1: {
      title: "Money: Paystub and Paycheck",
      book: { label: "From the Book", text: "Every wealth journey begins with mindset, not money. If mindset is broken, the money will leak.", by: "Enyka Gaines" },
      open: "The river is the water. Money is the water in your life. Design just got a first paycheck from a market on Grand River.",
      cards: [
        { k: "teach", title: "Active and passive", say: "Active income comes from work you do. Passive income comes from something you already set up. This week we only practice pretend pay.", body: "Design works a shift. That pay is active. A story that pays later, with no shift that day, is passive. Most first paychecks are active." },
        { k: "try", title: "Try it", q: "A story pays Design later, and he does not work a shift that day. What kind of income is that?", opts: ["Passive income", "Active income", "A bill"], ans: 0, why: "The pay comes from something already set up, with no shift that day, so it is passive." },
        { k: "activity", title: "Design's first check", say: "The stub and the check are two papers. The stub explains the math. The check is the payment.", body: "Gross pay is before anything comes out. Net pay is what Design can take home." },
        { k: "doc", title: "Practice pay stub", doc: "Pay stub", lines: stubLines },
        { k: "doc", title: "Practice paycheck", doc: "Paycheck", lines: checkLines },
        { k: "stubread", title: "Legacy's biweekly pay stub", scenario: "Legacy just got a biweekly pay stub after picking up 6 overtime hours. Read the pay stub carefully and answer on your own—no hints.", stub: hardStub },
        { k: "stubquiz", title: "Pay stub check", scenario: "Legacy just got a biweekly pay stub after picking up 6 overtime hours. Read the pay stub carefully and answer on your own—no hints.", stub: hardStub, items: [
          { type: "one", q: "What is the Net Pay on this pay stub—the exact amount that actually lands in Legacy's bank account?", opts: ["$1,104.00", "$876.92", "$960.00", "$227.08"], ans: 1, why: "Net Pay is $876.92. Gross Pay is $1,104.00 before anything comes out. Regular Pay is $960.00. Total Deductions are $227.08. $1,104.00 − $227.08 = $876.92." },
          { type: "one", q: "How much total money was taken out of this paycheck for taxes and deductions before Net Pay?", opts: ["$110.40", "$144.00", "$227.08", "$1,362.48"], ans: 2, why: "Total Deductions are $227.08. Federal Income Tax alone is $110.40. Overtime Pay is $144.00 of earnings, not a deduction. $1,362.48 is the year-to-date deduction total, not this paycheck." },
          { type: "one", q: "How much of this paycheck came from Overtime Pay alone?", opts: ["$960.00", "$1,104.00", "$144.00", "$876.92"], ans: 2, why: "Overtime Pay alone is $144.00. Regular Pay is $960.00. Gross Pay adds both and is $1,104.00. Net Pay is $876.92 after federal taxes and the wellness plan." },
          { type: "match", q: "Match each pay stub line to its meaning.", left: [["net", "Net Pay ($876.92)"], ["gross", "Gross Pay ($1,104.00)"], ["ded", "Total Deductions ($227.08)"], ["ytd", "YTD Gross ($6,624.00)"]], right: [["year", "Total earned so far this entire year"], ["bank", "What actually hits your bank account"], ["out", "Taxes + benefits subtracted this period"], ["before", "Total earned before anything is taken out"]], ans: { net: "bank", gross: "before", ded: "out", ytd: "year" }, why: "Net Pay hits the bank. Gross Pay is earned before anything comes out. Total Deductions are this period's federal taxes and benefits. YTD Gross is everything earned so far this year." }
        ] },
        { k: "teach", title: "Three new stub words", say: "A bonus is extra earnings. A 401(k) is money saved for later. Year-to-date is the running total this year.", body: "Design's next stub is a sample for learning. It is weekly, from Riverfront Books & Coffee. No state or local tax is on this sample." },
        { k: "bookstub", title: "Design's weekly sample stub", scenario: "This is a sample for learning. Design got a weekly pay stub from Riverfront Books & Coffee. Read it, then answer on your own.", stub: bookStub },
        { k: "bookquiz", title: "Riverfront stub questions", scenario: "This is a sample for learning. Read Design's weekly stub and answer on your own—no hints.", stub: bookStub, hideRate: true, items: [
          { type: "one", q: "Which deduction is money Design is saving for later?", opts: ["Federal income tax", "Social Security", "401(k) contribution", "Medicare"], ans: 2, why: "The 401(k) contribution is $40.00 saved for later. The tax lines are not savings." },
          { type: "fill", q: "Social Security and Medicare are both federal taxes. What do $49.60 and $11.60 add up to?", ans: 61.2, why: "$49.60 + $11.60 = $61.20." },
          { type: "one", q: "Next week Design works 40 regular hours, with no overtime and no bonus. What is gross pay?", opts: ["$800.00", "$99.00", "$660.00", "$650.80"], ans: 2, why: "40 × $16.50 = $660.00. This week's gross also included overtime and a bonus." },
          { type: "fill", q: "Overtime is 1.5 times the regular rate. The regular rate is $16.50. What is the overtime rate?", ans: 24.75, why: "$16.50 × 1.5 = $24.75. The stub hid that rate until you submitted." },
          { type: "match", q: "Match each Riverfront line to its meaning.", left: [["bonus", "Bonus"], ["k", "401(k)"], ["med", "Medicare"], ["ytd", "YTD"]], right: [["later", "Money saved for later"], ["health", "Federal health tax"], ["extra", "Extra earnings this week"], ["year", "The running total this year"]], ans: { bonus: "extra", k: "later", med: "health", ytd: "year" }, why: "A bonus is extra earnings. A 401(k) is savings. Medicare is a federal tax. YTD is the running total this year." },
          { type: "one", q: "What does YTD net $6,508.00 tell you?", opts: ["This week's take-home only", "Total take-home so far this year", "Gross pay before deductions", "The overtime rate"], ans: 1, why: "YTD net is total take-home so far this year, not just this check. This week's net pay is $650.80." }
        ] },
        { k: "calc", title: "Paycheck math", q: "Design works 15 hours at $12. Gross pay is $180. Deductions are $25. What is net pay?", ans: 155, unit: "$", work: "15 × $12 = $180. $180 − $25 = $155." },
        { k: "bookcalc", id: "budget", title: "50/30/20 Budget Calculator", why: "A take-home plan splits money into needs, wants, and savings.", prompt: "Legacy's take-home can be split before it is spent. Move the monthly take-home, or switch Starter and Heavy Saver, and watch needs, wants, and savings change." },
        { k: "sim", title: "Paycheck savings simulation", why: "Legacy takes home $876.92. Change the paychecks and the save amount, and watch the saved dollars move." },
        check([
          { type: "num", skill: "find-gross-mistake", q: "A stub lists 10 hours at $13, but gross pay is printed as $103. What should gross pay be?", ans: 130, why: "10 × $13 = $130." },
          { type: "one", skill: "compare-net", q: "Stub A net is $140. Stub B net is $120. Which stub leaves more to take home?", opts: ["Stub A", "Stub B", "They are the same"], ans: 0 },
          { type: "match", skill: "stub-lines", q: "Match each starter stub line.", left: [["hrs", "Hours"], ["rate", "Rate"], ["date", "Pay date"]], right: [["when", "The day the money is sent"], ["time", "How long Design worked"], ["pay", "Dollars for one hour"]], ans: { hrs: "time", rate: "pay", date: "when" } },
          { type: "match", skill: "paycheck-names", q: "Match each paycheck part.", left: [["payee", "Payee"], ["date", "Date"], ["route", "Routing number"]], right: [["bank", "Names the bank"], ["who", "Who the check pays"], ["day", "The day the check can be used"]], ans: { payee: "who", date: "day", route: "bank" } },
          { type: "num", skill: "gross-back", q: "Net pay is $94 and deductions are $18. What was gross pay?", ans: 112 }
        ])
      ]
    },
    2: {
      title: "Taxes: The Dam and the Forms",
      book: { label: "From the Book", text: "Find the leak. Fix the plan. Build the legacy.", by: "Adriane Mayes" },
      open: "Last week the water moved. This week a dam holds some of it back. Taxes and withholdings work like those gates.",
      cards: [
        { k: "teach", title: "The dam", say: "A dam does not steal the river. It holds water and lets some through. Withholding holds some pay so federal tax can be paid.", body: "Take-home pay is what passes the gate. Federal forms tell the employer how much to hold. Some states also collect state income tax, which varies by where you live. Here we master the federal forms every American uses." },
        { k: "try", title: "Try it", q: "What does withholding do?", opts: ["It holds tax back from pay", "It adds a bonus", "It deletes the job"], ans: 0, why: "Withholding holds tax from the paycheck." },
        { k: "teach", title: "Federal forms only", say: "Form W-4, Form W-2, Form 1099, and Form 1040 are the federal papers in this week.", body: "Some states also collect state income tax, which varies by where you live. Here we master the federal forms every American uses." },
        { k: "try", title: "Employee or contractor", q: "Design gets a regular paycheck with tax held back. Which paper usually reports those wages?", opts: ["Form W-2", "Form 1099-NEC", "A store receipt"], ans: 0, why: "A W-2 reports wages when you are an employee and tax was withheld." },
        { k: "try", title: "A side job", q: "Legacy does a one-time paid design job and no tax is held back. Which paper often reports that pay?", opts: ["Form 1099-NEC", "Form I-9", "A bus pass"], ans: 0, why: "A 1099-NEC often reports nonemployee pay. Tax may not have been held back." },
        { k: "try", title: "Refund or balance", q: "Too much federal tax was held back during the year. What can the federal return show?", opts: ["A refund", "A new job", "A higher hourly rate"], ans: 0, why: "If too much was withheld, the return can show a refund. If too little was withheld, you can owe." },
        { k: "paper", form: "i9", title: "Form I-9" },
        { k: "paper", form: "w4", title: "Form W-4" },
        { k: "doc", title: "Form W-2", doc: "Federal Form W-2 · practice only", lines: [
          ["b1", "Box 1 · Wages", "$18,720.00", "Box 1 is the taxable wages that go on the federal return."],
          ["b2", "Box 2 · Federal tax withheld", "$1,872.00", "Box 2 is the federal income tax already held back."],
          ["b3", "Box 3 · Social Security wages", "$18,720.00", "Box 3 is the wages Social Security used."],
          ["b4", "Box 4 · Social Security tax", "$1,160.64", "Social Security tax in this practice is 6.2% of those wages."],
          ["b5", "Box 5 · Medicare wages", "$18,720.00", "Box 5 is the wages Medicare used."],
          ["b6", "Box 6 · Medicare tax", "$271.44", "Medicare tax in this practice is 1.45% of those wages."]
        ] },
        { k: "doc", title: "Form 1099-NEC", doc: "Federal Form 1099-NEC · practice only", lines: [
          ["who", "Who paid", "Grand River Studio", "The payer is the business that paid the contractor."],
          ["box1", "Box 1 · Nonemployee compensation", "$600.00", "Box 1 is the pay. No federal income tax was held back on this practice form."],
          ["you", "Your job", "Set money aside", "Contractor pay can arrive in full. A reserve helps when the federal return is due."]
        ] },
        { k: "doc", title: "Form 1040", doc: "Federal Form 1040 · practice only", lines: [
          ["wages", "Wages", "$18,720.00", "Wages from the W-2 start the federal return."],
          ["side", "1099 pay", "$600.00", "Contractor pay is added. It was not on the W-2."],
          ["income", "Total income", "$19,320.00", "$18,720.00 + $600.00 = $19,320.00."],
          ["withheld", "Federal tax withheld", "$1,872.00", "This is Box 2 from the W-2. The 1099 had none."],
          ["result", "Refund or amount owed", "Compare tax with tax withheld", "If the federal tax is less than the tax withheld, the difference can be a refund. If it is more, you can owe."]
        ] },
        { k: "calc", title: "Take-home math", q: "Gross pay is $200. Withholding is $30. What is take-home pay?", ans: 170, unit: "$", work: "$200 − $30 = $170." },
        { k: "bookcalc", id: "tax", title: "Paycheck Take-Home / Federal Tax Withholding Calculator", why: "Gross pay is not take-home pay.", prompt: "Design's hours and rate change the federal tax estimate. Move the hourly rate or the hours, and watch Social Security, Medicare, and take-home pay change. This calculator stays federal." },
        { k: "sim", title: "Withholding simulation", why: "Gross pay stays $240. Change how much is held back, and watch take-home pay change." },
        check([
          { type: "one", skill: "deduction-meaning", q: "What is a deduction on a pay stub?", opts: ["An amount taken out", "A new job title", "The pay date only"], ans: 0 },
          { type: "one", skill: "w2-mistake", q: "A W-2 copy lists wages, but Box 2 federal tax withheld is blank. What should you check?", opts: ["Whether tax was withheld and the box was left empty", "The color of the form", "The movie ticket"], ans: 0 },
          { type: "match", skill: "w2-boxes", q: "Match each W-2 box to what it shows.", left: [["b1", "Box 1"], ["b2", "Box 2"], ["b4", "Box 4"]], right: [["ss", "Social Security tax"], ["wage", "Taxable wages"], ["held", "Federal income tax withheld"]], ans: { b1: "wage", b2: "held", b4: "ss" } },
          { type: "num", skill: "refund-math", q: "$900 of federal tax was held back this year. Form 1040 shows $780 owed. How much is the refund?", ans: 120, why: "$900 − $780 = $120." },
          { type: "one", q: "These forms in the Academy are…", opts: ["Real forms to sign with a real SSN", "Practice only. Never enter a real SSN", "A bill you must pay"], ans: 1 }
        ])
      ]
    },
    3: {
      title: "Systems: Channels and Credit",
      book: { label: "From the Book · Chapter 8", text: "Your credit score is built on habits, not luck. And habits can be changed in ninety days if you are intentional. Start today.", by: "Enyka Gaines" },
      open: "The river splits into channels. A budget is a channel. A credit report is a gauge that shows how past promises were kept.",
      cards: [
        { k: "teach", title: "Channels", say: "Water that has a channel can reach the garden. Money with a plan can reach the bill, the save jar, and the goal.", body: "Automation means the plan repeats, like a channel that keeps flowing." },
        { k: "try", title: "Part A · Two friends", q: "Two friends apply for the same apartment. One is approved. One is not. What can a credit report affect?", opts: ["Only the color of a door", "Places like apartments, cars, and some jobs", "The weather"], ans: 1, why: "A credit report can open or close doors like housing, cars, and some jobs." },
        { k: "doc", title: "Part B · Jordan Carter", doc: "PRETEND: practice only", lines: creditLines, bands: true },
        { k: "try", title: "Spot the error", q: "Jordan says the card was paid on time, and the address should be 81 River Road. What should you spot?", opts: ["The wrong late mark and the wrong address", "The pretend banner", "The score bands"], ans: 0, why: "The late mark and the address do not match what Jordan knows." },
        { k: "try", title: "Part C · Maya", q: "Maya's score is 686. She pays on time 98% of the time, but she uses 70% of her credit and has 5 hard inquiries. She wants a car. What is one leak?", opts: ["Her on-time habit", "High credit use and many hard inquiries", "Her first name"], ans: 1, why: "High use and many new applications can pull a score down." },
        { k: "try", title: "Maya · next step", q: "What is a calm next step for Maya?", opts: ["Apply for 5 more cards today", "Pay the balance down and wait before a new application", "Ignore the report"], ans: 1, why: "Lower use and fewer new applications give the report room to recover." },
        { k: "try", title: "Maya · the car", q: "Maya wants a car. What should she do before she signs?", opts: ["Read the full cost, not just the monthly price", "Sign without reading", "Share her password"], ans: 0, why: "The monthly price is not the full cost." },
        { k: "try", title: "Part C · Marcus", q: "Marcus has a 755 score, 100% on-time pay, and 20% credit use. He has one old $200 medical collection. He wants a home. What is still true?", opts: ["A strong score means the old collection does not matter to anyone", "He should still read the report and ask about the old collection", "He should hide the report"], ans: 1, why: "A strong score is not a reason to skip the report." },
        { k: "try", title: "Marcus · inquiries", q: "Marcus has 1 hard inquiry. Why does that matter?", opts: ["One recent application is easier to explain than many", "Inquiries never appear", "Hard inquiries raise every score"], ans: 0, why: "Fewer hard inquiries usually means fewer recent applications." },
        { k: "try", title: "Marcus · the offer", q: "Marcus uses less of his credit and pays on time. Maya uses more of her credit. Why may Marcus's offer have a lower rate than Maya's?", opts: ["Lower card use and on-time pay", "His first name", "He skipped the report"], ans: 0, why: "Lower card use and on-time pay can support a lower rate." },
        { k: "sort", title: "Part D · Helps or hurts", prompt: "Tap each item, then tap Helps or Hurts.", items: [["On-time student loan", "helps"], ["75% card use", "hurts"], ["No collections", "helps"], ["2 hard inquiries in 3 months", "hurts"]] },
        { k: "calc", title: "Part D · Credit use", q: "A card has a $150 balance and a $200 limit. What percent is used?", ans: 75, unit: "%", work: "$150 ÷ $200 = 75%." },
        { k: "bookcalc", id: "credit", title: "Credit Utilization Calculator", why: "Utilization is the balance divided by the limit.", prompt: "Jordan's card has a balance and a limit. Move either number and watch the percent used. A lower percent is easier on a credit score." },
        { k: "sim", title: "Credit use simulation", why: "Change the balance and the limit. Utilization is the balance divided by the limit." },
        { k: "match", title: "Part D · Report jobs", q: "Match each report job.", left: [["score", "Score band"], ["hist", "Payment history"], ["use", "Card use"]], right: [["band", "A range such as poor or good"], ["time", "On time or late"], ["pct", "The percent of a limit that is used"]], ans: { score: "band", hist: "time", use: "pct" } },
        { k: "try", title: "Part D · Three months", q: "This report is only 3 months old. What does that mean?", opts: ["There is not much history yet", "The score can never change", "Age does not matter"], ans: 0, why: "A short history has less to show. Time and good habits can add to it." },
        { k: "try", title: "Part D · One year later", q: "One year later, the card is paid down and every payment is on time. What likely happens?", opts: ["The habits can help the report", "The report disappears", "On-time pay hurts"], ans: 0, why: "On-time pay and lower use are habits a report can show." },
        { k: "try", title: "Part E · Credit is a language", q: "Adriane and Enyka teach credit as a language. What can you do with that language?", opts: ["Read a report and ask better questions", "Promise a score", "Skip every bill"], ans: 0, why: "The language helps you read and ask. It does not promise a score." },
        check([
          { type: "one", q: "A score under 580 is in which band?", opts: ["Poor", "Excellent", "Good"], ans: 0 },
          { type: "one", q: "What is credit utilization?", opts: ["The percent of a limit that is used", "The name of the bank", "A late fee only"], ans: 0 },
          { type: "match", q: "Match each report part.", left: [["pay", "Payment history"], ["inq", "Inquiries"], ["pub", "Collections"]], right: [["ask", "Applications and looks"], ["owe", "Unpaid accounts sent away"], ["time", "On time or late"]], ans: { pay: "time", inq: "ask", pub: "owe" } },
          { type: "one", skill: "hidden-id", q: "On the practice report, the ID is hidden. What can you still read?", opts: ["The name and the accounts", "A real Social Security number", "A password"], ans: 0, why: "The practice report hides the ID. You can still read the name and the accounts." },
          { type: "one", skill: "score-band", q: "A score of 700 is in which practice band?", opts: ["Good", "Poor", "The bank name"], ans: 0, why: "670 to 739 is the Good band on this practice page." }
        ])
      ]
    },
    4: {
      title: "Estate Planning: The Bridge",
      book: { label: "From the Book", text: "The person you trust with your documentation is the person you trust with your freedom.", by: "Adriane Mayes" },
      open: "A bridge lets people cross after you. Estate planning is the bridge for papers, wishes, and the people a family names.",
      cards: [
        { k: "teach", who: "Legacy", title: "Wills and names", say: "A will is a written plan. A beneficiary is the person named to receive something. A trust can hold things for someone.", body: "Adults make these papers with qualified help. In this Academy you only learn the words and the questions." },
        { k: "try", title: "Try it", q: "A beneficiary form lists shares. What must those shares add up to?", opts: ["100%", "50%", "10%"], ans: 0, why: "The shares need to add to 100% or the form is incomplete." },
        { k: "papers", title: "Where are the important papers?", prompt: "Tap each item. Mark whether a family knows where it is, or still needs to ask. Do not type a real number.", items: ["Will", "Beneficiary form", "Trusted adult or executor", "Emergency contacts"] },
        { k: "try", title: "A missing place", q: "A family cannot find the papers. What leak is that?", opts: ["Nobody knows where the papers are kept", "The savings goal is too small", "The paycheck arrived on Friday"], ans: 0, why: "If nobody knows the place, the plan cannot be used." },
        { k: "activity", who: "Design", title: "Questions, not secrets", say: "Design asks a parent: Who is named? Where is the folder? Who can help if something happens?", body: "You never upload a real will, a real ID, or a password here." },
        { k: "try", title: "Who carries it out", q: "The will is written, but nobody is asked to carry it out. What is missing?", opts: ["The person who carries out the plan", "A new hourly rate", "A credit card limit"], ans: 0, why: "Someone has to be asked to carry out the plan." },
        { k: "calc", title: "Four-month fund", q: "A family wants a $1,200 emergency fund in 4 months. How much is that each month?", ans: 300, unit: "$", work: "$1,200 ÷ 4 = $300." },
        { k: "bookcalc", id: "heirs", title: "Beneficiary Distribution Calculator", why: "A beneficiary share is a percent of the total.", prompt: "A family names who receives a pretend asset. Move one share and watch the dollars. The percents need to add up to 100%." },
        { k: "sim", title: "Beneficiary split simulation", why: "A pretend $1,200 is split by percent. Change one share and watch the dollars move. The shares need to add up to 100%." },
        { k: "try", title: "After the repair", q: "The $1,200 fund pays a $350 car repair. How much is left?", opts: ["$850", "$1,200", "$350"], ans: 0, why: "$1,200 − $350 = $850." },
        { k: "try", title: "A trust", q: "What can a trust do?", opts: ["Hold things for someone", "Replace every paycheck", "Delete a bill"], ans: 0, why: "A trust can hold things for the person named." },
        check([
          { type: "one", q: "Design asks a parent who is named on the form. What is he practicing?", opts: ["Asking who the form names", "Changing the hourly rate", "Hiding the folder"], ans: 0, why: "The practice is to ask who is named, not to guess." },
          { type: "one", q: "What should you never type into this lesson?", opts: ["A real Social Security number", "A pretend first name", "A practice question"], ans: 0, why: "Real ID numbers stay out of the Academy." },
          { type: "match", skill: "beneficiary-parts", q: "Match each beneficiary-form part.", left: [["primary", "Primary"], ["backup", "Contingent"], ["share", "Share"]], right: [["first", "First in line"], ["next", "Next if the first cannot"], ["pct", "A percent of the account"]], ans: { primary: "first", backup: "next", share: "pct" }, why: "Primary is first. Contingent is the backup. A share is a percent." },
          { type: "num", skill: "fund-back", q: "A fund collects $160 a month for 5 months. What total is that?", ans: 800, why: "$160 × 5 = $800." },
          { type: "one", q: "In this Academy, estate papers are…", opts: ["Practice words and questions only", "Real papers to upload", "A password list"], ans: 0, why: "This week is practice. Real papers stay with a trusted adult." }
        ])
      ]
    },
    5: {
      title: "Insurance: The Protection Wall",
      book: { label: "From the Book", text: "When you know better, you build better. Let’s build together.", by: "Enyka Gaines" },
      open: "A seawall protects the river bank when a storm hits. Insurance is a wall for money emergencies.",
      cards: [
        { k: "teach", who: "LEXI", title: "The wall", say: "A premium is what you pay to keep the wall. A deductible is what you pay first when something happens. Coverage is what the plan agrees to help with.", body: "No plan pays for every loss. Read what is covered." },
        { k: "try", title: "Try it", q: "What is a premium?", opts: ["The price to keep the plan", "The repair bill itself", "A credit score"], ans: 0, why: "A premium is the price of keeping the plan." },
        { k: "plans", title: "Two phone plans", repair: 400, plans: [{ id: "a", name: "Plan A", month: 12, ded: 100 }, { id: "b", name: "Plan B", month: 8, ded: 250 }], ask: "The phone repair is $400. Which plan costs less in a year with one repair?", ans: "a", why: "Plan A is $144 for the year plus a $100 deductible, or $244. Plan B is $96 plus $250, or $346." },
        { k: "activity", who: "Design", title: "Storm card", say: "Design lists three risks: a phone crack, a bike theft, and a missed bus. Not every risk needs the same wall.", body: "Name the risk, then ask what the plan covers." },
        { k: "try", title: "Deductible first", q: "The deductible is $100. The repair is $250. If the plan covers the rest, what does Design pay first?", opts: ["$100", "$250", "$150"], ans: 0, why: "The deductible is paid first." },
        { k: "try", title: "Coverage limit", q: "Does insurance pay for every kind of loss?", opts: ["No. Coverage has limits", "Yes, every loss", "Only if the premium is low"], ans: 0, why: "A plan pays only what it covers." },
        { k: "calc", title: "Yearly premium", q: "A pretend plan costs $18 a month. How much is 12 months?", ans: 216, unit: "$", work: "$18 × 12 = $216." },
        { k: "bookcalc", id: "life", title: "Life Insurance Needs Calculator", why: "A protection target starts with income to replace.", prompt: "Move the income to replace, or the years of protection, and watch the target. This is an estimate, not a policy." },
        { k: "sim", title: "Premium and deductible simulation", why: "A pretend phone repair is $400. Change the monthly premium and the deductible, and watch the yearly cost." },
        { k: "try", title: "Over the limit", q: "A plan limit is $1,000 and the loss is $1,400. How much is not covered?", opts: ["$400", "$1,000", "$1,400"], ans: 0, why: "$1,400 − $1,000 = $400." },
        { k: "try", title: "A password text", q: "A text asks for a bank password. What do you do?", opts: ["Contact the bank yourself with the official number", "Reply with the password", "Send a photo of the card"], ans: 0, why: "You contact the bank yourself. You do not send a password." },
        check([
          { type: "one", skill: "claim-meaning", q: "A covered loss happens. What is a claim?", opts: ["A request for the plan to help", "The monthly premium only", "A credit score"], ans: 0, why: "A claim asks the plan to help with a covered loss." },
          { type: "one", q: "Does the lowest monthly price always mean the lowest cost after a repair?", opts: ["No. Add the deductible too", "Yes, always", "Only in December"], ans: 0, why: "A lower premium can hide a higher deductible." },
          { type: "match", skill: "claim-steps", q: "Match each claim step.", left: [["read", "Read the page"], ["ask", "File the claim"], ["limit", "Check the limit"]], right: [["most", "See the most the plan pays"], ["start", "Start with what the plan says"], ["help", "Ask the plan to help with a covered loss"]], ans: { read: "start", ask: "help", limit: "most" }, why: "Read the page, ask the plan to help, and check the limit." },
          { type: "num", skill: "month-from-year", q: "A yearly premium is $240. What is one monthly payment?", ans: 20, why: "$240 ÷ 12 = $20." },
          { type: "one", skill: "premium-compare", q: "Plan C is $9 a month. Plan D is $14 a month. Which monthly premium is lower?", opts: ["Plan C", "Plan D", "They are the same"], ans: 0, why: "$9 is less than $14." }
        ])
      ]
    },
    6: {
      title: "AI: The Engine",
      book: { label: "From the Book", text: "AI does not replace the expert. It makes the expert more efficient.", by: "Adriane Mayes" },
      open: "A waterwheel uses the river to do work. AI can be an engine that works faster. It still needs a careful hand.",
      cards: [
        { k: "teach", who: "LEXI", title: "The wheel", say: "AI can draft, sort, and explain. It can also be wrong. You stay the captain.", body: "A safe habit is simple: give a clear job, hide private numbers, and check the answer." },
        { k: "try", title: "Try it", q: "AI gives a budget, and the total looks off. What do you do?", opts: ["Check the total before you use the budget", "Use it even if the math looks off", "Paste a real account number so it can be exact"], ans: 0, why: "You check the answer before you use it." },
        { k: "activity", who: "Design", title: "Safe prompt", say: "A clear prompt names the job, the pretend numbers, and the form of the answer.", body: "Never put a real account number, password, or full ID in a prompt." },
        { k: "try", title: "Fact or guess", q: "A helper says a fee will drop next month and names no source. What is that sentence?", opts: ["A guess until the source is found", "A fact because it was written down", "A password"], ans: 0, why: "Without a source, the sentence is a guess." },
        { k: "try", title: "What to remove", q: "A draft prompt says: Use my real card number 4111 and make a budget. What should come out?", opts: ["The real card number", "The word budget", "The request for a table"], ans: 0, why: "A real card number does not belong in a prompt." },
        { k: "calc", title: "Engine math", q: "AI says a $9 snack bought 4 times costs $30. What is the correct total?", ans: 36, unit: "$", work: "$9 × 4 = $36. The AI answer was wrong, so you check." },
        { k: "bookcalc", id: "time", title: "AI Time Savings Calculator", why: "Time saved is the minutes you no longer spend, times the number of tasks.", prompt: "Design checks a helper instead of doing every minute by hand. Move the tasks or the minutes and watch the hours saved." },
        { k: "sim", title: "AI time simulation", why: "Change the minutes saved on one task and the number of tasks. The saved time is minutes times tasks." },
        { k: "try", title: "Missing detail", q: "A draft budget leaves out the bus fare. What should you add?", opts: ["The missing bus fare", "A real password", "A guess with no numbers"], ans: 0, why: "A missing detail belongs in the draft before you use it." },
        { k: "try", title: "Who decides", q: "Who makes the final money choice?", opts: ["You", "The AI", "The first answer on the screen"], ans: 0, why: "AI can help. You make the choice." },
        check([
          { type: "one", skill: "ai-can-err", q: "Does AI always give correct answers?", opts: ["No", "Yes", "Only on tests"], ans: 0, why: "AI can be wrong, so you check." },
          { type: "one", skill: "chat-private", q: "What should stay out of an AI chat?", opts: ["Passwords and account numbers", "A pretend budget", "A practice question"], ans: 0, why: "Private numbers stay out." },
          { type: "match", q: "Match each safe habit.", left: [["prompt", "Clear prompt"], ["source", "Source"], ["check", "Check"]], right: [["where", "Find the original page"], ["job", "Name the job"], ["true", "See if the answer is true"]], ans: { prompt: "job", source: "where", check: "true" }, why: "Name the job, find the source, and see if the answer is true." },
          { type: "one", skill: "ai-cannot", q: "What can AI not do for you?", opts: ["Make the final money choice", "Draft a pretend budget", "Sort a practice list"], ans: 0, why: "AI can draft. You make the choice." },
          { type: "one", skill: "use-after-check", q: "The draft is checked and the math matches. What can you do next?", opts: ["Use the checked draft", "Skip the check next time", "Paste a real password"], ans: 0, why: "After the check, you can use the draft." },
        ])
      ]
    },
    7: {
      title: "Business: Build Your Own Channel",
      book: { label: "From the Book · Chapter 8", text: "Your credit score is built on habits, not luck. And habits can be changed in ninety days if you are intentional. Start today.", by: "Enyka Gaines" },
      open: "Some people dig a new channel. A business is a channel you build. Borrowing can fill it or flood it.",
      cards: [
        { k: "teach", who: "Legacy", title: "Your channel", say: "Revenue is money that comes in. Costs are money that goes out. Profit is what remains.", body: "Good credit can make borrowing calmer. Weaker credit can make it cost more. This week uses pretend numbers only. You do not sell to strangers." },
        { k: "try", title: "Try it", q: "What is profit?", opts: ["Revenue minus costs", "Revenue plus costs", "The loan payment only"], ans: 0, why: "Profit is revenue minus costs." },
        { k: "activity", who: "Legacy", title: "Pretend print shop", say: "Legacy's pretend shop sells 20 prints at $8. Costs are $70.", body: "Revenue is $160. No real sale is required." },
        { k: "calc", title: "Profit math", q: "Revenue is $160. Costs are $70. What is profit?", ans: 90, unit: "$", work: "$160 − $70 = $90." },
        { k: "bookcalc", id: "profit", title: "Profit & Loss + DTI Calculator", why: "Profit is revenue minus costs.", prompt: "Legacy's pretend shop has a price and costs. Move the units or the price and watch profit. Then glance at the debt-to-income check." },
        { k: "sim", title: "Print shop simulation", why: "Legacy's pretend shop sells prints. Change how many sell and the price, and watch revenue and profit." },
        { k: "try", title: "Break-even", q: "Costs are $70. Each print sells for $8. How many prints cover the costs?", opts: ["9 prints, because 9 × $8 = $72", "2 prints", "70 prints"], ans: 0, why: "Break-even is the point where revenue covers costs. 8 × $8 = $64, which is still short. 9 × $8 = $72." },
        { k: "plans", title: "Two equipment loans", repair: 0, plans: [{ id: "a", name: "Loan A", month: 40, months: 6, note: "Good-credit offer" }, { id: "b", name: "Loan B", month: 35, months: 12, note: "Longer, costlier offer" }], ask: "Which loan costs less in total?", ans: "a", why: "Loan A is $40 × 6 = $240. Loan B is $35 × 12 = $420. The smaller monthly bill costs more overall." },
        { k: "try", title: "Ask the total", q: "A lender offers $35 a month and does not say for how long. What do you ask?", opts: ["What is the total cost, and for how long?", "Where do I sign today?", "Can the monthly bill be the only number?"], ans: 0, why: "The monthly price is not the total cost." },
        { k: "try", title: "Repeating cost", q: "Ink is bought every week. A stamp is bought once. Which cost repeats?", opts: ["The ink", "The stamp", "Neither cost"], ans: 0, why: "Ink bought every week repeats. The stamp is a one-time cost." },
        check([
          { type: "one", skill: "revenue-meaning", q: "What is revenue?", opts: ["Money that comes in", "Money that goes out", "A credit score"], ans: 0, why: "Revenue is money coming in." },
          { type: "one", skill: "loan-months-back", q: "A loan total is $200, paid as $25 a month. How many months is that?", opts: ["8", "25", "200"], ans: 0, why: "$200 ÷ $25 = 8 months." },
          { type: "match", q: "Match each shop number.", left: [["price", "Price"], ["units", "Units sold"], ["rev", "Revenue"]], right: [["count", "How many sold"], ["each", "Dollars for one item"], ["in", "Price times units"]], ans: { price: "each", units: "count", rev: "in" }, why: "Revenue is the price times the units sold." },
          { type: "one", skill: "minimum-trap", q: "Paying only the minimum on a practice loan does what?", opts: ["It can stretch the debt", "It always ends the debt today", "It deletes the interest"], ans: 0, why: "The minimum is not the full cost. Paying only that can stretch the debt." },
          { type: "one", skill: "profit-falls", q: "The print price stays $8 and paper costs rise. What happens to profit?", opts: ["Profit goes down", "Profit goes up", "The loan disappears"], ans: 0, why: "Higher costs leave less profit when the price stays the same." },
        ])
      ]
    },
    8: {
      title: "Put It All Together",
      book: { label: "From the Book · Chapter 9", text: "Find the leak. Fix the plan. Build the legacy.", by: "Adriane Mayes" },
      open: "An 18-year-old gets a first paycheck. Money, taxes, credit, protection, papers, and AI all touch that one week.",
      cards: [
        { k: "teach", who: "LEXI", title: "One river", say: "A leak in one place can show up in another. Read the stub, the tax gate, the card, the wall, and the helper before you decide.", body: "You do not have to fix every leak today. You pick the next true step." },
        { k: "try", title: "First paycheck", q: "Gross pay is $480. Withholding and other deductions are $72. What is take-home pay?", opts: ["$408", "$480", "$72"], ans: 0, why: "$480 − $72 = $408." },
        { k: "calc", title: "Tax held back", q: "Take-home pay is $390 and $45 was held back. What was gross pay?", ans: 435, unit: "$", work: "$390 + $45 = $435." },
        { k: "bookcalc", id: "goal", title: "Goal Timeline Calculator", why: "Months to a goal are the dollars still needed, divided by what you save each month.", prompt: "Pick a goal, then move the monthly save. Watch how many months the goal takes. This is the last calculator before the Week 8 Practice and Knowledge Check." },
        { k: "sim", title: "Goal timeline simulation", why: "A pretend goal is $900 and $180 is already saved. Change the monthly save and watch the months left." },
        { k: "try", title: "Card use", q: "A card balance rose, and the limit stayed the same. What happened to the percent used?", opts: ["The percent used went up", "The percent used went down", "The limit disappeared"], ans: 0, why: "A higher balance on the same limit raises the percent used." },
        { k: "try", title: "Protection choice", q: "A phone plan costs $10 a month with a $75 deductible. A crack will cost $200 to fix. What should you compare?", opts: ["The yearly premium plus the deductible", "Only the monthly price", "Only the color of the phone"], ans: 0, why: "The monthly price is not the whole cost of a repair." },
        { k: "try", title: "Papers", q: "A workplace form still names someone from years ago. What is the careful move?", opts: ["Ask a trusted adult about updating the form", "Ignore the form", "Post the form online"], ans: 0, why: "An old name on the form should be checked with a trusted adult." },
        { k: "try", title: "AI helper", q: "AI copied gross pay and called it take-home. The stub shows a deduction. What do you do?", opts: ["Use the stub's take-home line, not the gross line", "Use AI because it answered fast", "Paste the real Social Security number so AI can be sure"], ans: 0, why: "Take-home is not the gross line. Check the stub." },
        { k: "activity", who: "Design", title: "Next true step", say: "Design writes one step: read every stub, keep the card balance low, and ask a trusted adult before signing.", body: "That is Find the Leak, Fix the Plan, Build the Legacy." },
        check([
          { type: "one", skill: "goal-cover", q: "A check leaves $306 to use. A goal still needs $150. Can the goal be covered and still leave money to spend?", opts: ["Yes. $306 is more than $150", "No. The goal is larger than the check", "Only if the card limit is ignored"], ans: 0, why: "$306 is more than $150, so the goal can be covered and still leave money." },
          { type: "one", skill: "limit-room", q: "The card limit is $500 and $450 is used. How much room is left before the limit?", opts: ["$50", "$450", "$500"], ans: 0, why: "$500 − $450 = $50." },
          { type: "match", q: "Match each river step.", left: [["leak", "Find the Leak"], ["plan", "Fix the Plan"], ["legacy", "Build the Legacy"]], right: [["write", "Write the next step"], ["keep", "Keep what worked"], ["spot", "Spot where money slipped"]], ans: { leak: "spot", plan: "write", legacy: "keep" }, why: "Find the leak, fix the plan, then build the legacy." },
          { type: "one", skill: "plan-fits", q: "Take-home is $280. Which plan fits?", opts: ["Needs $160, wants $70, save $50", "Needs $160, wants $70, save $80", "Needs $300, wants $10, save $10"], ans: 0, why: "$160 + $70 + $50 = $280." },
          { type: "one", skill: "first-move", q: "Rent, a card payment, and a goal all need money from this check. What do you do first?", opts: ["Pay the rent and the card, then save what is left", "Save first and skip the rent", "Spend the card limit"], ans: 0, why: "Bills that are due come before extra saving." },
        ])
      ]
    }
  };
  Object.keys(R.lessons).forEach((n) => {
    R.lessons[n].cards.forEach((card) => {
      if (card.k !== "check") return;
      card.items.forEach((it) => { if (!it.why) it.why = "Look back at this week's practice, then try the check again."; });
    });
  });
  function after(n, kind, cards) {
    const list = R.lessons[n].cards;
    const i = list.findIndex((c) => c.k === kind);
    list.splice(i + 1, 0, ...cards);
  }
  after(1, "teach", [
    { k: "teach", title: "Gross is not the bank deposit", say: "Gross pay is everything earned before anything comes out. Net pay is what can land in the bank.", body: "A bigger gross number can still leave a smaller deposit if more is taken out." },
    { k: "teach", title: "Overtime is its own line", say: "Regular pay and overtime pay are both earnings. They are not the same line.", body: "On Legacy's stub, 60 hours at $16 is regular pay. 6 hours at $24 is overtime pay. Add them to get gross pay." },
    { k: "teach", title: "This check is not the whole year", say: "Year-to-date is the running total since January 1. It is not this paycheck.", body: "Using the year-to-date number as this week's deposit is a common leak." },
    { k: "try", title: "Myth or fact", q: "Myth: the biggest number on the stub is the money that hits the bank. What is the fact?", opts: ["Net pay is the deposit. Gross pay is before deductions.", "Gross pay always hits the bank.", "Year-to-date is this week's deposit."], ans: 0, why: "Net pay is what remains after deductions." },
    { k: "try", title: "Spot the leak", q: "Design worked 20 hours. The stub says 18. What is the careful move?", opts: ["Ask payroll to check the hours", "Spend the check and stay quiet", "Change the rate yourself"], ans: 0, why: "A short hour line should be checked before the money is treated as final." }
  ]);
  after(1, "sim", [
    { k: "try", title: "What if the save amount rises?", q: "Legacy saves more from the same $876.92 take-home. What changes?", opts: ["More is saved, and less is left to spend from that check", "Gross pay goes up", "Overtime hours disappear"], ans: 0, why: "Saving more from the same take-home leaves less to spend. The gross pay does not change." }
  ]);
  after(3, "teach", [
    { k: "teach", title: "Five parts of a report", say: "A pretend report has personal info, accounts, payment history, inquiries, and public records.", body: "You read each part. You do not need a perfect score to ask a better question." },
    { k: "teach", title: "Age 18 starter report", say: "A first report can be short. A short history is not a broken history.", body: "On-time pay and low use are habits a new report can start to show." },
    { k: "try", title: "Spot the dispute", q: "Jordan finds a late mark that does not match the payment record. What should Jordan gather before asking about a dispute?", opts: ["The payment record that shows the bill was paid", "Five new card applications", "A post of the report online"], ans: 0, why: "A dispute needs the record that shows what really happened." }
  ]);
  after(4, "papers", [
    { k: "doc", title: "Beneficiary form", doc: "Practice beneficiary form · not a real filing", lines: [
      ["who", "Primary beneficiary", "The first person named", "The primary beneficiary is first in line to receive the account."],
      ["next", "Contingent beneficiary", "The person named if the first cannot", "A contingent name is the backup. It is not a secret password."],
      ["share", "Share", "Percents that add to 100%", "The shares need to add to 100% or the form is incomplete."]
    ] },
    { k: "doc", title: "Simple will checklist", doc: "Practice checklist · not legal advice", lines: [
      ["plan", "A written plan", "What should happen", "A will is a written plan. This screen is practice, not a will."],
      ["exec", "Executor", "Who carries it out", "The executor is the person asked to carry out the plan."],
      ["place", "Where it is kept", "A known folder", "A plan that nobody can find cannot be used."]
    ] },
    { k: "doc", title: "Power of attorney", doc: "Practice words only", lines: [
      ["alive", "While the person is alive", "A helper can act", "A financial power of attorney can let a helper act while the person is alive."],
      ["end", "It is not a will", "It ends at death", "It does not replace a will. A will is the plan for after death."],
      ["ask", "Ask a trusted adult", "No real signature here", "A young person practices the question. A real form needs a qualified adult."]
    ] }
  ]);
  after(5, "teach", [
    { k: "doc", title: "Declarations page", doc: "Practice insurance page · not a policy", lines: [
      ["prem", "Premium", "$12 a month", "The premium is the price to keep the plan."],
      ["ded", "Deductible", "$100", "The deductible is paid before the plan pays on a covered loss."],
      ["copay", "Copay", "$25 a visit", "A copay is a set amount for a covered visit. It is not the whole bill."],
      ["limit", "Coverage limit", "$1,000", "The limit is the most the plan agrees to pay."],
      ["ben", "Beneficiary", "A named person", "On a life plan, the beneficiary is the person named to receive the benefit."],
      ["out", "Exclusion", "Not every loss", "An exclusion is a loss the plan does not cover."]
    ] },
    { k: "try", title: "Four walls", q: "Which pair names two different kinds of protection?", opts: ["Auto insurance and renters insurance", "A premium and the same premium", "A logo and a slogan"], ans: 0, why: "Auto and renters plans protect different things. The premium is the price, not a second plan." }
  ]);
  after(6, "activity", [
    { k: "doc", title: "Prompt lab", doc: "Practice prompts · no real account", lines: [
      ["weak", "Weak prompt", "Do my money.", "A weak prompt does not name the job or the pretend numbers."],
      ["strong", "Strong prompt", "One-week snack budget, pretend $40, food and bus fare.", "A strong prompt names the job, the pretend dollars, and the shape of the answer."],
      ["leak", "Privacy leak", "A real Social Security number or card number", "Those numbers come out before the prompt is sent."],
      ["check", "Fact check", "8 × $7 is $56, not $50", "You check the math before you use an AI answer."]
    ] },
    { k: "try", title: "Prompt order", q: "Which order makes a safer prompt?", opts: ["Name the job, add pretend numbers, then ask for a table", "Paste a password, then ask for money help", "Ask for a guess with no job named"], ans: 0, why: "Name the job first, then use pretend numbers." },
        { k: "try", title: "Original source", q: "A draft says a fee is $12, but no source is named. What do you look for?", opts: ["The original page that lists the fee", "A faster guess", "A real account number"], ans: 0, why: "Find the original source before you treat the fee as a fact." },
    { k: "try", title: "Hallucination", q: "AI says 8 × $7 = $50. Which check catches the mistake?", opts: ["Multiply 8 × $7 yourself and compare", "Trust $50 because AI wrote it", "Send a bank password so AI can check"], ans: 0, why: "You compare AI's answer with your own multiplication." },
    { k: "teach", title: "After the draft", say: "A follow-up can improve a draft. If a detail is missing, add it.", body: "A fact can be checked against an original source. A guess cannot. AI can draft. You decide. Ask a trusted adult before a real account, a signature, or a money choice." }
  ]);
  after(7, "activity", [
    { k: "doc", title: "Profit and loss", doc: "Practice profit and loss · pretend shop", lines: [
      ["rev", "Revenue", "20 prints × $8 = $160", "Revenue is money that comes in."],
      ["cost", "Costs", "$70", "Costs are money that goes out to make the sales."],
      ["profit", "Profit", "$90", "$160 − $70 = $90. Profit is what remains."]
    ] },
    { k: "doc", title: "Loan terms", doc: "Practice loan sheet · not an offer", lines: [
      ["apr", "APR", "The yearly rate, not just the monthly bill", "APR helps you compare the price of borrowing."],
      ["total", "Total paid", "Monthly bill × number of months", "A smaller monthly bill can still cost more if it lasts longer."],
      ["min", "Minimum payment trap", "Paying only the minimum can stretch the debt", "The minimum is not the full cost."],
      ["ask", "Good question", "What is the total, and for how long?", "Ask for the total before you treat a monthly number as the deal."]
    ] }
  ]);
  [1, 2, 3, 4, 5, 6, 7, 8].forEach((n) => {
    const list = R.lessons[n].cards;
    const calcAt = list.findIndex((c) => c.k === "bookcalc");
    const simAt = list.findIndex((c) => c.k === "sim");
    if (calcAt >= 0 && simAt >= 0 && calcAt < simAt) {
      const card = list.splice(calcAt, 1)[0];
      list.splice(list.findIndex((c) => c.k === "sim") + 1, 0, card);
    }
    const checkAt = list.findIndex((c) => c.k === "check");
    const simNow = list.findIndex((c) => c.k === "sim");
    if (checkAt > simNow && simNow >= 0) {
      const checkCard = list.splice(checkAt, 1)[0];
      list.splice(list.findIndex((c) => c.k === "sim"), 0, checkCard);
    }
  });
  after(8, "teach", [
    { k: "doc", title: "Monthly money plan", doc: "Practice plan · one paycheck", lines: [
      ["net", "Start with take-home", "$408 from the $480 example", "A plan starts with money that actually arrives."],
      ["need", "Needs", "Rent share, food, and a bus pass", "Needs are the bills that keep life running."],
      ["save", "Save", "A set amount before spending the rest", "Saving first keeps the goal from depending on leftovers."],
      ["check", "Check the helper", "AI must match the stub", "If a helper ignores a deduction, you use the stub."]
    ] },
    { k: "activity", who: "LEXI", title: "Day 1 You and Week 8 You", say: "Day 1 asked what money felt like. Week 8 asks what you can now read.", body: "You do not have to be finished. You can name one leak, one plan, and one next step." },
    { k: "try", title: "One river", q: "A helper uses last year's year-to-date line as this week's deposit. What do you trust?", opts: ["This week's stub, not last year's total", "The helper, because it answered fast", "The year-to-date line from a different year"], ans: 0, why: "This week's deposit is on this week's stub." }
  ]);
})();
