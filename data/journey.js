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
    { id: 6, lane: "systems", type: "num", q: "A card has a $150 balance and a $500 limit. What percent of the limit is used?", unit: "%" },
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
      title: "Water and Money",
      open: "The river is the water. Money is the water in your life. Design just got a first paycheck from a market on Grand River.",
      cards: [
        { k: "teach", title: "Active and passive", say: "Active income comes from work you do. Passive income comes from something you already set up. This week we only practice pretend pay.", body: "Design works a shift. That pay is active. A story that pays later, with no shift that day, is passive. Most first paychecks are active." },
        { k: "try", title: "Try it", q: "Design works 4 hours at the market. What kind of income is that?", opts: ["Active income", "Passive income", "A bill"], ans: 0, why: "He worked the hours, so the pay is active." },
        { k: "activity", title: "Design's first check", say: "The stub and the check are two papers. The stub explains the math. The check is the payment.", body: "Gross pay is before anything comes out. Net pay is what Design can take home." },
        { k: "doc", title: "Practice pay stub", doc: "Pay stub", lines: stubLines },
        { k: "doc", title: "Practice paycheck", doc: "Paycheck", lines: checkLines },
        { k: "calc", title: "Paycheck math", q: "Design works 15 hours at $12. Gross pay is $180. Deductions are $25. What is net pay?", ans: 155, unit: "$", work: "15 × $12 = $180. $180 − $25 = $155." },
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
      title: "The Dam and Taxes",
      open: "Last week the water moved. This week a dam holds some of it back. Taxes and withholdings work like those gates.",
      cards: [
        { k: "teach", title: "The dam", say: "A dam does not steal the river. It holds water and lets some through. Withholding holds some pay so tax can be paid.", body: "Take-home pay is what passes the gate. Forms tell the employer how much to hold." },
        { k: "try", title: "Try it", q: "What does withholding do?", opts: ["It holds tax back from pay", "It adds a bonus", "It deletes the job"], ans: 0, why: "Withholding holds tax from the paycheck." },
        { k: "paper", form: "i9", title: "Form I-9" },
        { k: "paper", form: "w4", title: "Form W-4" },
        { k: "paper", form: "mi", title: "Michigan MI-W4" },
        { k: "paper", form: "dw", title: "Detroit DW-4" },
        { k: "calc", title: "Take-home math", q: "Gross pay is $240. Withholding is $36. What is take-home pay?", ans: 204, unit: "$", work: "$240 − $36 = $204." },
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
      title: "Channels and Credit",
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
      title: "The Bridge",
      open: "A bridge lets people cross after you. Estate planning is the bridge for papers, wishes, and the people you name.",
      cards: [
        { k: "teach", title: "Wills and names", say: "A will is a written plan. A beneficiary is the person named to receive something. A trust can hold things for someone.", body: "Adults make these papers with qualified help. In this Academy you only learn the words." },
        { k: "try", title: "Try it", q: "What is a beneficiary?", opts: ["The person named to receive something", "A late fee", "A routing number"], ans: 0, why: "A beneficiary is the person named to receive something." },
        { k: "activity", title: "Legacy papers", say: "Legacy keeps a list of questions, not private papers. Where is the will? Who is named? Who can help?", body: "You never upload a real will or a real ID here." },
        { k: "try", title: "Simulation", q: "A family cannot find the papers. What leak is that?", opts: ["The papers have no known place", "The river is too wide", "The score is 700"], ans: 0, why: "If nobody knows where the papers are, the plan cannot be used." },
        { k: "calc", title: "Bridge math", q: "A pretend gift of $20 is shared by 4 people equally. How much does each person get?", ans: 5, unit: "$", work: "$20 ÷ 4 = $5." },
        check([
          { type: "one", q: "What is a will?", opts: ["A written plan for what you leave", "A pay stub", "A credit card"], ans: 0 },
          { type: "one", q: "What can a trust do?", opts: ["Hold things for someone", "Replace a paycheck", "Delete a bill"], ans: 0 },
          { type: "match", q: "Match each word.", left: [["will", "Will"], ["ben", "Beneficiary"], ["exec", "Executor"]], right: [["named", "Person named to receive"], ["carry", "Person who carries out the will"], ["plan", "Written plan"]], ans: { will: "plan", ben: "named", exec: "carry" } },
          { type: "num", q: "$20 shared equally by 4 people. How much each?", ans: 5 },
          { type: "one", q: "In this Academy, estate papers are…", opts: ["Practice words only", "Real papers to upload", "A password list"], ans: 0 }
        ])
      ]
    },
    5: {
      title: "The Protection Wall",
      open: "A seawall protects the river bank when a storm hits. Insurance is a wall for money emergencies.",
      cards: [
        { k: "teach", title: "The wall", say: "A premium is what you pay to keep the wall. A deductible is what you pay first when something happens. Coverage is what the plan agrees to help with.", body: "No plan pays for every loss. Read what is covered." },
        { k: "try", title: "Try it", q: "What is a premium?", opts: ["The price to keep the plan", "The storm itself", "A credit score"], ans: 0, why: "A premium is the price of keeping the plan." },
        { k: "activity", title: "Storm card", say: "Design lists three risks: a phone crack, a bike theft, and a missed bus. Not every risk needs the same wall.", body: "Name the risk, then ask what the plan covers." },
        { k: "try", title: "Simulation", q: "The deductible is $100. The repair is $250. If the plan covers the rest, what does Design pay first?", opts: ["$100", "$250", "$0"], ans: 0, why: "The deductible is paid first." },
        { k: "calc", title: "Yearly premium", q: "A pretend plan costs $15 a month. How much is 12 months?", ans: 180, unit: "$", work: "$15 × 12 = $180." },
        check([
          { type: "one", q: "What is a deductible?", opts: ["What you pay before insurance pays", "A gift", "The company logo"], ans: 0 },
          { type: "one", q: "Does insurance pay for every kind of loss?", opts: ["No. Coverage has limits", "Yes, always", "Only on Fridays"], ans: 0 },
          { type: "match", q: "Match each insurance word.", left: [["prem", "Premium"], ["ded", "Deductible"], ["cov", "Coverage"]], right: [["first", "Paid before the plan pays"], ["price", "Price to keep the plan"], ["help", "What the plan agrees to help with"]], ans: { prem: "price", ded: "first", cov: "help" } },
          { type: "num", q: "$15 × 12 months. What is the yearly cost?", ans: 180 },
          { type: "one", q: "A text asks for your bank password. What do you do?", opts: ["Send it", "Contact the bank yourself with the official number", "Post it"], ans: 1 }
        ])
      ]
    },
    6: {
      title: "The Engine",
      open: "A waterwheel uses the river to do work. AI can be an engine that works faster. It still needs a careful hand.",
      cards: [
        { k: "teach", title: "The wheel", say: "AI can draft, sort, and explain. It can also be wrong. You stay the captain.", body: "A safe habit is simple: give a clear job, hide private numbers, and check the answer." },
        { k: "try", title: "Try it", q: "AI gives a budget. What do you do?", opts: ["Check it before you use it", "Share your password", "Assume it is always right"], ans: 0, why: "You check the answer before you use it." },
        { k: "activity", title: "Safe prompt", say: "A clear prompt names the job, the pretend numbers, and the form of the answer.", body: "Never put a real account number, password, or full ID in a prompt." },
        { k: "try", title: "Simulation", q: "Which prompt is safer?", opts: ["Here is my real password. Fix my bank.", "Use pretend numbers. Make a one-week snack budget as a table.", "Tell me how to get rich with no work."], ans: 1, why: "Pretend numbers and a clear job are safer." },
        { k: "calc", title: "Engine math", q: "AI says a $9 snack bought 4 times costs $30. What is the correct total?", ans: 36, unit: "$", work: "$9 × 4 = $36. The AI answer was wrong, so you check." },
        check([
          { type: "one", q: "Does AI always give correct answers?", opts: ["No", "Yes", "Only on tests"], ans: 0 },
          { type: "one", q: "What should stay out of an AI chat?", opts: ["Passwords and account numbers", "A pretend budget", "A practice question"], ans: 0 },
          { type: "match", q: "Match each safe habit.", left: [["prompt", "Clear prompt"], ["priv", "Private"], ["check", "Check"]], right: [["hide", "Keep secrets out"], ["job", "Name the job"], ["true", "See if the answer is true"]], ans: { prompt: "job", priv: "hide", check: "true" } },
          { type: "num", q: "$9 × 4. What is the total?", ans: 36 },
          { type: "one", q: "Who makes the final money choice?", opts: ["You", "The waterwheel", "A random guess"], ans: 0 }
        ])
      ]
    },
    7: {
      title: "Build Your Own Channel",
      open: "Some people dig a new channel. A business is a channel you build. Borrowing can fill it or flood it.",
      cards: [
        { k: "teach", title: "Your channel", say: "Revenue is money that comes in. Costs are money that goes out. Profit is what remains.", body: "Good credit can make borrowing calmer. Bad credit can make it cost more. This week uses pretend numbers only. You do not sell to strangers." },
        { k: "try", title: "Try it", q: "What is profit?", opts: ["Revenue minus costs", "Revenue plus costs", "A loan only"], ans: 0, why: "Profit is revenue minus costs." },
        { k: "activity", title: "Pretend stand", say: "Legacy's pretend stand sells 10 cards at $3. Costs are $12.", body: "Revenue is $30. Profit is $18. No real sale is required." },
        { k: "try", title: "Simulation", q: "A lender offers $60 a month and does not say for how long. What do you ask?", opts: ["What is the total cost and the full time?", "Where do I sign right now?", "Can I skip the math?"], ans: 0, why: "The monthly price is not the total cost." },
        { k: "calc", title: "Profit math", q: "Revenue is $30. Costs are $12. What is profit?", ans: 18, unit: "$", work: "$30 − $12 = $18." },
        check([
          { type: "one", q: "What is revenue?", opts: ["Money that comes in", "Money that goes out", "A credit score"], ans: 0 },
          { type: "one", q: "What can bad credit do to borrowing?", opts: ["It can make borrowing cost more", "It always makes borrowing free", "It deletes the loan"], ans: 0 },
          { type: "match", q: "Match each business word.", left: [["rev", "Revenue"], ["cost", "Costs"], ["prof", "Profit"]], right: [["out", "Money that goes out"], ["left", "What remains"], ["in", "Money that comes in"]], ans: { rev: "in", cost: "out", prof: "left" } },
          { type: "num", q: "Revenue $30 minus costs $12. What is profit?", ans: 18 },
          { type: "one", q: "This business practice asks you to…", opts: ["Use pretend numbers only", "Sell to strangers today", "Sign a real loan"], ans: 0 }
        ])
      ]
    },
    8: {
      title: "The Whole Living River",
      open: "You have seen the water, the dam, the channels, the bridge, the wall, the engine, and your own channel. Now the river is one system.",
      cards: [
        { k: "teach", title: "One river", say: "Money, taxes, systems, estate plans, insurance, and AI all touch the same water. A leak in one place can show up in another.", body: "You do not have to fix every leak today. You pick the next true step." },
        { k: "try", title: "Try it", q: "What is the Academy question at the end?", opts: ["You vs. You", "You vs. everyone", "Who is fastest"], ans: 0, why: "The finish line is your own growth." },
        { k: "activity", title: "System check", say: "Name one leak you found, one plan you fixed, and one thing you can teach.", body: "That is Find the Leak, Fix the Plan, Build the Legacy." },
        { k: "try", title: "Simulation", q: "Week 8 You is about to retake the 12 questions. What stays the same?", opts: ["The same 12 questions, in the same order", "A brand new secret test", "Only one question"], ans: 0, why: "The post-assessment repeats the same 12 questions." },
        { k: "calc", title: "River math", q: "Day 1 score is 4. Week 8 score is 9. How many more questions is that?", ans: 5, unit: "", work: "9 − 4 = 5." },
        check([
          { type: "one", q: "What are the three steps of the framework?", opts: ["Find the Leak, Fix the Plan, Build the Legacy", "Spend, hide, forget", "Guess, rush, skip"], ans: 0 },
          { type: "one", q: "The post-assessment is…", opts: ["The same 12 questions as Day 1", "A different secret quiz", "Optional and unscored"], ans: 0 },
          { type: "match", q: "Match each river picture.", left: [["dam", "Dam"], ["wall", "Seawall"], ["wheel", "Waterwheel"]], right: [["ai", "AI engine"], ["tax", "Taxes and withholding"], ["ins", "Insurance"]], ans: { dam: "tax", wall: "ins", wheel: "ai" } },
          { type: "num", q: "Week 8 score 9 minus Day 1 score 4. What is the growth?", ans: 5 },
          { type: "one", q: "After the post-assessment, you will…", opts: ["Revisit the 5 F's and see Day 1 next to Week 8", "Delete your Day 1 notes", "Start a real bank account in the app"], ans: 0 }
        ])
      ]
    }
  };
})();
