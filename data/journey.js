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
      ["Michigan State Tax", "$46.92"],
      ["Social Security", "$68.45"],
      ["Medicare", "$16.01"],
      ["Health/Wellness Plan", "$32.22"]
    ],
    dedTotal: "$274.00",
    net: "$830.00",
    ytd: [
      ["YTD Gross", "$6,624.00"],
      ["YTD Taxes & Deductions", "$1,644.00"],
      ["YTD Net", "$4,980.00"]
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
        { k: "try", title: "Try it", q: "Design works 4 hours at the market. What kind of income is that?", opts: ["Active income", "Passive income", "A bill"], ans: 0, why: "He worked the hours, so the pay is active." },
        { k: "activity", title: "Design's first check", say: "The stub and the check are two papers. The stub explains the math. The check is the payment.", body: "Gross pay is before anything comes out. Net pay is what Design can take home." },
        { k: "doc", title: "Practice pay stub", doc: "Pay stub", lines: stubLines },
        { k: "doc", title: "Practice paycheck", doc: "Paycheck", lines: checkLines },
        { k: "stubread", title: "Legacy's biweekly pay stub", scenario: "Legacy just got a biweekly pay stub after picking up 6 overtime hours. Read the pay stub carefully and answer on your own—no hints.", stub: hardStub },
        { k: "stubquiz", title: "Pay stub check", scenario: "Legacy just got a biweekly pay stub after picking up 6 overtime hours. Read the pay stub carefully and answer on your own—no hints.", stub: hardStub, items: [
          { type: "one", q: "What is the Net Pay on this pay stub—the exact amount that actually lands in Legacy's bank account?", opts: ["$1,104.00", "$830.00", "$960.00", "$274.00"], ans: 1, why: "Net Pay is $830.00. Gross Pay is $1,104.00 before anything comes out. Regular Pay is $960.00. Total Deductions are $274.00. $1,104.00 − $274.00 = $830.00." },
          { type: "one", q: "How much total money was taken out of this paycheck for taxes and deductions before Net Pay?", opts: ["$110.40", "$144.00", "$274.00", "$1,644.00"], ans: 2, why: "Total Deductions are $274.00. Federal Income Tax alone is $110.40. Overtime Pay is $144.00 of earnings, not a deduction. $1,644.00 is the year-to-date deduction total, not this paycheck." },
          { type: "one", q: "How much of this paycheck came from Overtime Pay alone?", opts: ["$960.00", "$1,104.00", "$144.00", "$830.00"], ans: 2, why: "Overtime Pay alone is $144.00. Regular Pay is $960.00. Gross Pay adds both and is $1,104.00. Net Pay is $830.00 after deductions." },
          { type: "match", q: "Match each pay stub line to its meaning.", left: [["net", "Net Pay ($830.00)"], ["gross", "Gross Pay ($1,104.00)"], ["ded", "Total Deductions ($274.00)"], ["ytd", "YTD Gross ($6,624.00)"]], right: [["year", "Total earned so far this entire year"], ["bank", "What actually hits your bank account"], ["out", "Taxes + benefits subtracted this period"], ["before", "Total earned before anything is taken out"]], ans: { net: "bank", gross: "before", ded: "out", ytd: "year" }, why: "Net Pay hits the bank. Gross Pay is earned before anything comes out. Total Deductions are this period's taxes and benefits. YTD Gross is everything earned so far this year." }
        ] },
        { k: "calc", title: "Paycheck math", q: "Design works 15 hours at $12. Gross pay is $180. Deductions are $25. What is net pay?", ans: 155, unit: "$", work: "15 × $12 = $180. $180 − $25 = $155." },
        { k: "bookcalc", id: "budget", title: "50/30/20 Budget Calculator", why: "A take-home plan splits money into needs, wants, and savings. Change the pay and watch the dollars change." },
        check([
          { type: "one", q: "What is gross pay?", opts: ["Pay before anything comes out", "Pay after deductions", "A tip only"], ans: 0 },
          { type: "one", q: "What is net pay?", opts: ["Hours only", "Pay after deductions", "The routing number"], ans: 1 },
          { type: "match", q: "Match each pay stub part.", left: [["gross", "Gross pay"], ["ded", "Deductions"], ["net", "Net pay"]], right: [["left", "Pay after amounts come out"], ["before", "Pay before anything comes out"], ["out", "Amounts taken out"]] , ans: { gross: "before", ded: "out", net: "left" } },
          { type: "match", q: "Match each paycheck part.", left: [["payee", "Payee"], ["memo", "Memo"], ["route", "Routing number"]], right: [["bank", "Names the bank"], ["who", "Who the check pays"], ["note", "A short note on the check"]], ans: { payee: "who", memo: "note", route: "bank" } },
          { type: "num", q: "15 hours × $12 = $180 gross. Deductions are $25. What is net pay?", ans: 155 }
        ])
      ]
    },
    2: {
      title: "Taxes: The Dam and the Forms",
      book: { label: "From the Book", text: "Find the leak. Fix the plan. Build the legacy.", by: "Adriane Mayes" },
      open: "Last week the water moved. This week a dam holds some of it back. Taxes and withholdings work like those gates.",
      cards: [
        { k: "teach", title: "The dam", say: "A dam does not steal the river. It holds water and lets some through. Withholding holds some pay so tax can be paid.", body: "Take-home pay is what passes the gate. Forms tell the employer how much to hold." },
        { k: "try", title: "Try it", q: "What does withholding do?", opts: ["It holds tax back from pay", "It adds a bonus", "It deletes the job"], ans: 0, why: "Withholding holds tax from the paycheck." },
        { k: "paper", form: "i9", title: "Form I-9" },
        { k: "paper", form: "w4", title: "Form W-4" },
        { k: "paper", form: "mi", title: "Michigan MI-W4" },
        { k: "paper", form: "dw", title: "Detroit DW-4" },
        { k: "calc", title: "Take-home math", q: "Gross pay is $240. Withholding is $36. What is take-home pay?", ans: 204, unit: "$", work: "$240 − $36 = $204." },
        { k: "bookcalc", id: "tax", title: "Paycheck Take-Home / Tax Withholding Calculator", why: "Gross pay is not take-home pay. Taxes and withholding come out before the money reaches you." },
        check([
          { type: "one", q: "What is a deduction on a pay stub?", opts: ["An amount taken out", "A new job title", "The pay date only"], ans: 0 },
          { type: "one", q: "Which form tells an employer how much tax to hold?", opts: ["A grocery list", "Form W-4", "A movie ticket"], ans: 1 },
          { type: "match", q: "Match each form to its job.", left: [["i9", "Form I-9"], ["w4", "Form W-4"], ["mi", "MI-W4"]], right: [["fed", "Federal withholding"], ["work", "Permission to work"], ["mich", "Michigan withholding"]], ans: { i9: "work", w4: "fed", mi: "mich" } },
          { type: "num", q: "Gross pay is $240. $36 is held back. What is take-home pay?", ans: 204 },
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
        { k: "try", title: "Marcus · the home", q: "Before a home loan, Marcus should…", opts: ["Check the report for errors", "Post the report online", "Skip the payment"], ans: 0, why: "Errors can be disputed. Checking first is the careful step." },
        { k: "sort", title: "Part D · Helps or hurts", prompt: "Tap each item, then tap Helps or Hurts.", items: [["On-time student loan", "helps"], ["75% card use", "hurts"], ["No collections", "helps"], ["2 hard inquiries in 3 months", "hurts"]] },
        { k: "calc", title: "Part D · Credit use", q: "A card has a $150 balance and a $200 limit. What percent is used?", ans: 75, unit: "%", work: "$150 ÷ $200 = 75%." },
        { k: "bookcalc", id: "credit", title: "Credit Utilization Calculator", why: "Utilization is the balance divided by the limit. A lower percent is easier on a credit score." },
        { k: "match", title: "Part D · Hard or soft", q: "Match each inquiry.", left: [["hard", "Hard inquiry"], ["soft", "Soft inquiry"]], right: [["apply", "You apply for credit"], ["look", "A look that does not affect the score"]], ans: { hard: "apply", soft: "look" } },
        { k: "try", title: "Part D · Three months", q: "This report is only 3 months old. What does that mean?", opts: ["The history is still short", "The score can never change", "Age does not matter"], ans: 0, why: "A short history has less to show. Time and good habits can add to it." },
        { k: "try", title: "Part D · One year later", q: "One year later, the card is paid down and every payment is on time. What likely happens?", opts: ["The habits can help the report", "The report disappears", "On-time pay hurts"], ans: 0, why: "On-time pay and lower use are habits a report can show." },
        { k: "try", title: "Part E · Credit is a language", q: "Adriane and Enyka teach credit as a language. What can you do with that language?", opts: ["Read a report and ask better questions", "Promise a score", "Skip every bill"], ans: 0, why: "The language helps you read and ask. It does not promise a score." },
        check([
          { type: "one", q: "A score under 580 is in which band?", opts: ["Poor", "Excellent", "Good"], ans: 0 },
          { type: "one", q: "What is credit utilization?", opts: ["The percent of a limit that is used", "The name of the bank", "A late fee only"], ans: 0 },
          { type: "match", q: "Match each report part.", left: [["pay", "Payment history"], ["inq", "Inquiries"], ["pub", "Collections"]], right: [["ask", "Applications and looks"], ["owe", "Unpaid accounts sent away"], ["time", "On time or late"]], ans: { pay: "time", inq: "ask", pub: "owe" } },
          { type: "num", q: "$150 balance ÷ $200 limit. What percent is used?", ans: 75 },
          { type: "num", q: "$150 balance ÷ $500 limit. What percent is used?", ans: 30 }
        ])
      ]
    },
    4: {
      title: "Estate Planning: The Bridge",
      book: { label: "From the Book", text: "The person you trust with your documentation is the person you trust with your freedom.", by: "Adriane Mayes" },
      open: "A bridge lets people cross after you. Estate planning is the bridge for papers, wishes, and the people a family names.",
      cards: [
        { k: "teach", who: "Legacy", title: "Wills and names", say: "A will is a written plan. A beneficiary is the person named to receive something. A trust can hold things for someone.", body: "Adults make these papers with qualified help. In this Academy you only learn the words and the questions." },
        { k: "try", title: "Try it", q: "What is a beneficiary?", opts: ["The person named to receive something", "The company that prints a form", "The day a bill is due"], ans: 0, why: "A beneficiary is the person named to receive something." },
        { k: "papers", title: "Where are the important papers?", prompt: "Tap each item. Mark whether a family knows where it is, or still needs to ask. Do not type a real number.", items: ["Will", "Beneficiary form", "Trusted adult or executor", "Emergency contacts"] },
        { k: "try", title: "A missing place", q: "A family cannot find the papers. What leak is that?", opts: ["Nobody knows where the papers are kept", "The savings goal is too small", "The paycheck arrived on Friday"], ans: 0, why: "If nobody knows the place, the plan cannot be used." },
        { k: "activity", who: "Design", title: "Questions, not secrets", say: "Design asks a parent: Who is named? Where is the folder? Who can help if something happens?", body: "You never upload a real will, a real ID, or a password here." },
        { k: "try", title: "Who carries it out", q: "Who carries out the wishes in a will?", opts: ["The executor", "The store clerk", "The bus driver"], ans: 0, why: "The executor is the person who carries out the will." },
        { k: "calc", title: "Four-month fund", q: "A family wants a $1,200 emergency fund in 4 months. How much is that each month?", ans: 300, unit: "$", work: "$1,200 ÷ 4 = $300." },
        { k: "bookcalc", id: "heirs", title: "Beneficiary Distribution Calculator", why: "A beneficiary share is a percent of the total. The percents need to add up to 100%." },
        { k: "try", title: "Three goals", q: "The same $1,200 is split across 3 equal goals. How much is each goal?", opts: ["$400", "$1,200", "$300"], ans: 0, why: "$1,200 ÷ 3 = $400." },
        { k: "try", title: "A trust", q: "What can a trust do?", opts: ["Hold things for someone", "Replace every paycheck", "Delete a bill"], ans: 0, why: "A trust can hold things for the person named." },
        check([
          { type: "one", q: "What is a will?", opts: ["A written plan for what you leave", "A pay stub", "A credit card"], ans: 0, why: "A will is a written plan." },
          { type: "one", q: "What should you never type into this lesson?", opts: ["A real Social Security number", "A pretend first name", "A practice question"], ans: 0, why: "Real ID numbers stay out of the Academy." },
          { type: "match", q: "Match each word.", left: [["will", "Will"], ["ben", "Beneficiary"], ["exec", "Executor"]], right: [["named", "Person named to receive"], ["carry", "Person who carries out the will"], ["plan", "Written plan"]], ans: { will: "plan", ben: "named", exec: "carry" }, why: "Each estate word has one job." },
          { type: "num", q: "$1,200 split across 4 months. How much each month?", ans: 300, why: "$1,200 ÷ 4 = $300." },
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
        { k: "calc", title: "Yearly premium", q: "A pretend plan costs $15 a month. How much is 12 months?", ans: 180, unit: "$", work: "$15 × 12 = $180." },
        { k: "bookcalc", id: "life", title: "Life Insurance Needs Calculator", why: "A protection target starts with income to replace, then adds debts and subtracts savings already set aside." },
        { k: "try", title: "Bike repair", q: "A bike repair is $180. The deductible is $50. If the plan covers the rest, what does the rider pay first?", opts: ["$50", "$180", "$130"], ans: 0, why: "The rider pays the $50 deductible first." },
        { k: "try", title: "A password text", q: "A text asks for a bank password. What do you do?", opts: ["Contact the bank yourself with the official number", "Reply with the password", "Send a photo of the card"], ans: 0, why: "You contact the bank yourself. You do not send a password." },
        check([
          { type: "one", q: "What is a deductible?", opts: ["What you pay before insurance pays", "A gift", "The company logo"], ans: 0, why: "A deductible is paid before the plan pays." },
          { type: "one", q: "Does the lowest monthly price always mean the lowest cost after a repair?", opts: ["No. Add the deductible too", "Yes, always", "Only in December"], ans: 0, why: "A lower premium can hide a higher deductible." },
          { type: "match", q: "Match each insurance word.", left: [["prem", "Premium"], ["ded", "Deductible"], ["cov", "Coverage"]], right: [["first", "Paid before the plan pays"], ["price", "Price to keep the plan"], ["help", "What the plan agrees to help with"]], ans: { prem: "price", ded: "first", cov: "help" }, why: "Premium, deductible, and coverage are three different jobs." },
          { type: "num", q: "$15 × 12 months. What is the yearly cost?", ans: 180, why: "$15 × 12 = $180." },
          { type: "one", q: "Plan A costs $12 a month and has a $100 deductible. What is 12 months of premiums?", opts: ["$144", "$100", "$12"], ans: 0, why: "$12 × 12 = $144." }
        ])
      ]
    },
    6: {
      title: "AI: The Engine",
      book: { label: "From the Book", text: "AI does not replace the expert. It makes the expert more efficient.", by: "Adriane Mayes" },
      open: "A waterwheel uses the river to do work. AI can be an engine that works faster. It still needs a careful hand.",
      cards: [
        { k: "teach", who: "LEXI", title: "The wheel", say: "AI can draft, sort, and explain. It can also be wrong. You stay the captain.", body: "A safe habit is simple: give a clear job, hide private numbers, and check the answer." },
        { k: "try", title: "Try it", q: "AI gives a budget. What do you do?", opts: ["Check it before you use it", "Use it even if the math looks off", "Paste a real account number so it can be exact"], ans: 0, why: "You check the answer before you use it." },
        { k: "activity", who: "Design", title: "Safe prompt", say: "A clear prompt names the job, the pretend numbers, and the form of the answer.", body: "Never put a real account number, password, or full ID in a prompt." },
        { k: "try", title: "Fix the prompt", q: "Design wants a one-week snack budget. Which prompt is clearer and safer?", opts: ["Make a one-week snack budget for a pretend teen with $40. Show food and bus fare as a table.", "Help me with money stuff.", "Here is my login. Look at my real account and fix it."], ans: 0, why: "The safer prompt names the job, uses pretend numbers, and asks for a table." },
        { k: "try", title: "What to remove", q: "A draft prompt says: Use my real card number 4111 and make a budget. What should come out?", opts: ["The real card number", "The word budget", "The request for a table"], ans: 0, why: "A real card number does not belong in a prompt." },
        { k: "calc", title: "Engine math", q: "AI says a $9 snack bought 4 times costs $30. What is the correct total?", ans: 36, unit: "$", work: "$9 × 4 = $36. The AI answer was wrong, so you check." },
        { k: "bookcalc", id: "time", title: "AI Time Savings Calculator", why: "Time saved is the minutes you no longer spend, times the number of tasks." },
        { k: "try", title: "Check the helper", q: "AI says 15 × $12 = $170. What should you do?", opts: ["Recalculate it. 15 × $12 = $180.", "Trust $170 because AI wrote it", "Ask AI to guess again with no numbers"], ans: 0, why: "You check the math. 15 × $12 = $180." },
        { k: "try", title: "Who decides", q: "Who makes the final money choice?", opts: ["You", "The AI", "The first answer on the screen"], ans: 0, why: "AI can help. You make the choice." },
        check([
          { type: "one", q: "Does AI always give correct answers?", opts: ["No", "Yes", "Only on tests"], ans: 0, why: "AI can be wrong, so you check." },
          { type: "one", q: "What should stay out of an AI chat?", opts: ["Passwords and account numbers", "A pretend budget", "A practice question"], ans: 0, why: "Private numbers stay out." },
          { type: "match", q: "Match each safe habit.", left: [["prompt", "Clear prompt"], ["priv", "Private"], ["check", "Check"]], right: [["hide", "Keep secrets out"], ["job", "Name the job"], ["true", "See if the answer is true"]], ans: { prompt: "job", priv: "hide", check: "true" }, why: "A clear job, private numbers kept out, and a check." },
          { type: "num", q: "$9 × 4. What is the total?", ans: 36, why: "$9 × 4 = $36." },
          { type: "one", q: "Which prompt is safer?", opts: ["Use pretend numbers and name the job", "Paste a real password", "Ask for a guess with no details"], ans: 0, why: "Pretend numbers and a clear job are safer." }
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
        { k: "bookcalc", id: "profit", title: "Profit & Loss Calculator", why: "Profit is revenue minus costs. Debt-to-income compares monthly debt payments with monthly income." },
        { k: "try", title: "Break-even", q: "Costs are $70. Each print sells for $8. How many prints cover the costs?", opts: ["9 prints, because 9 × $8 = $72", "2 prints", "70 prints"], ans: 0, why: "Break-even is the point where revenue covers costs. 8 × $8 = $64, which is still short. 9 × $8 = $72." },
        { k: "plans", title: "Two equipment loans", repair: 0, plans: [{ id: "a", name: "Loan A", month: 40, months: 6, note: "Good-credit offer" }, { id: "b", name: "Loan B", month: 35, months: 12, note: "Longer, costlier offer" }], ask: "Which loan costs less in total?", ans: "a", why: "Loan A is $40 × 6 = $240. Loan B is $35 × 12 = $420. The smaller monthly bill costs more overall." },
        { k: "try", title: "Ask the total", q: "A lender offers $35 a month and does not say for how long. What do you ask?", opts: ["What is the total cost and the full time?", "Where do I sign today?", "Can the monthly bill be the only number?"], ans: 0, why: "The monthly price is not the total cost." },
        { k: "try", title: "Credit and the loan", q: "What can weaker credit do to borrowing?", opts: ["It can make the loan cost more", "It always makes the loan free", "It deletes the loan"], ans: 0, why: "Weaker credit can raise the cost of borrowing." },
        check([
          { type: "one", q: "What is revenue?", opts: ["Money that comes in", "Money that goes out", "A credit score"], ans: 0, why: "Revenue is money coming in." },
          { type: "one", q: "Loan A costs $240 total. Loan B costs $420 total. Which costs less?", opts: ["Loan A", "Loan B", "They cost the same"], ans: 0, why: "$240 is less than $420." },
          { type: "match", q: "Match each business word.", left: [["rev", "Revenue"], ["cost", "Costs"], ["prof", "Profit"]], right: [["out", "Money that goes out"], ["left", "What remains"], ["in", "Money that comes in"]], ans: { rev: "in", cost: "out", prof: "left" }, why: "Revenue comes in, costs go out, profit remains." },
          { type: "num", q: "Revenue $160 minus costs $70. What is profit?", ans: 90, why: "$160 − $70 = $90." },
          { type: "one", q: "This business practice asks you to…", opts: ["Use pretend numbers only", "Sell to strangers today", "Sign a real loan"], ans: 0, why: "The Academy uses pretend numbers. No real sale or loan." }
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
        { k: "calc", title: "Tax held back", q: "Gross pay is $480. $72 is held back. What is take-home pay?", ans: 408, unit: "$", work: "$480 − $72 = $408." },
        { k: "bookcalc", id: "goal", title: "Goal Timeline Calculator", why: "Months to a goal are the dollars still needed, divided by what you save each month." },
        { k: "try", title: "Card use", q: "A card has a $150 balance and a $500 limit. What percent is used?", opts: ["30%", "15%", "50%"], ans: 0, why: "$150 ÷ $500 = 30%." },
        { k: "try", title: "Protection choice", q: "A phone plan costs $10 a month with a $75 deductible. A crack will cost $200 to fix. What should you compare?", opts: ["The yearly premium plus the deductible", "Only the monthly price", "Only the color of the phone"], ans: 0, why: "The monthly price is not the whole cost of a repair." },
        { k: "try", title: "Papers", q: "A first job asks for a beneficiary on a workplace form. What is that person?", opts: ["The person named to receive something", "The person who sets the hourly rate", "The bank's routing number"], ans: 0, why: "A beneficiary is the person named to receive something." },
        { k: "try", title: "AI helper", q: "AI says take-home pay is $480 because it ignored the $72 held back. What do you do?", opts: ["Check the stub. Take-home is $408.", "Use $480 because AI wrote it", "Paste the real Social Security number so AI can be sure"], ans: 0, why: "You check the stub. $480 − $72 = $408." },
        { k: "activity", who: "Design", title: "Next true step", say: "Design writes one step: read every stub, keep the card balance low, and ask a trusted adult before signing.", body: "That is Find the Leak, Fix the Plan, Build the Legacy." },
        check([
          { type: "one", q: "Gross pay is $480 and $72 is held back. What is take-home pay?", opts: ["$408", "$480", "$552"], ans: 0, why: "$480 − $72 = $408." },
          { type: "one", q: "$150 used of a $500 limit is…", opts: ["30%", "50%", "15%"], ans: 0, why: "$150 ÷ $500 = 30%." },
          { type: "match", q: "Match each river picture.", left: [["dam", "Dam"], ["wall", "Seawall"], ["wheel", "Waterwheel"]], right: [["ai", "AI engine"], ["tax", "Taxes and withholding"], ["ins", "Insurance"]], ans: { dam: "tax", wall: "ins", wheel: "ai" }, why: "The dam is taxes, the wall is insurance, and the wheel is AI." },
          { type: "num", q: "$480 − $72. What is take-home pay?", ans: 408, why: "$480 − $72 = $408." },
          { type: "one", q: "AI gives a money answer. What should you do?", opts: ["Check it against the stub or the math", "Use it with no check", "Send a real password"], ans: 0, why: "You check the answer before you use it." }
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
})();
