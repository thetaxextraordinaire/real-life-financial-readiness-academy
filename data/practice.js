/* Week Practice & Knowledge Check. Five practice questions, then five knowledge-check questions.
   Each week mixes multiple choice, tap-to-match, and fill in the blank. Pretend numbers only. */
(function () {
  const R = window.RLRA;
  const one = (q, opts, ans, why) => ({ type: "one", q, opts, ans, why });
  const fill = (q, ans, why) => ({ type: "fill", q, ans, why });
  const bank = (q, bank, ans, why) => ({ type: "bank", q, bank, ans, why });
  const match = (q, left, right, ans, why) => ({ type: "match", q, left, right, ans, why });
  R.practice = {
    1: {
      practice: [
        one("The starter paycheck amount is $155. Which stub line should match that deposit?", ["Net pay", "Gross pay", "Year to date"], 0, "The paycheck amount is the net pay, not the gross pay."),
        fill("On the Riverfront stub, federal income tax is $48.00 and the 401(k) is $40.00. What do those two lines add up to?", 88, "$48.00 + $40.00 = $88.00."),
        match("Match each starter paycheck line.", [["head", "Header"], ["amt", "Amount"], ["acct", "Account number"]], [["who", "Names who is paying"], ["dep", "The net pay in numbers"], ["acctn", "Names the account"]], { head: "who", amt: "dep", acct: "acctn" }, "The header names the payer. The amount is the net pay. The account number names the account."),
        one("A 50/30/20 plan uses $900 take-home. What are needs?", ["$270", "$180", "$450", "$900"], 2, "50% of $900 is $450."),
        fill("A savings plan uses 3 paychecks and $25 saved from each. How many dollars are saved?", 75, "3 × $25 = $75.")
      ],
      check: [
        one("Legacy's Grand River stub covers two weeks. What is that pay schedule called?", ["Weekly", "Biweekly", "Yearly"], 1, "Biweekly pay covers two weeks. Weekly pay covers one week."),
        fill("Riverfront YTD gross is $8,000.00, and each week gross was $800.00. How many weeks does that cover?", 10, "$8,000 ÷ $800 = 10 weeks."),
        match("Match each paper part to its job.", [["stub", "Pay stub"], ["check", "Paycheck"], ["route", "Routing number"]], [["pay", "The payment itself"], ["math", "The paper that explains the math"], ["bank", "Names the bank"]], { stub: "math", check: "pay", route: "bank" }, "The stub explains the math. The check is the payment. The routing number names the bank."),
        one("A 401(k) is 5% of gross. If gross pay were $600, what would 5% be?", ["$30", "$40", "$5", "$600"], 0, "5% of $600 is $30."),
        bank("Weekly pay covers one ____.", ["week", "year", "store"], "week", "Weekly pay covers one week of work.")
      ]
    },
    2: {
      practice: [
        one("A job pays $16 an hour for 25 hours. What is gross pay?", ["$400", "$16", "$25", "$41"], 0, "16 × 25 = $400."),
        fill("Social Security is 6.2%. On $500 gross, what is the Social Security tax?", 31, "6.2% of $500 is $31.00."),
        match("Match each federal paper to when you use it.", [["w4", "Form W-4"], ["w2", "Form W-2"], ["f1040", "Form 1040"]], [["start", "When you start a job"], ["year", "After the year, from the employer"], ["file", "The federal return"]], { w4: "start", w2: "year", f1040: "file" }, "The W-4 starts withholding. The W-2 reports the year. Form 1040 is the federal return."),
        one("Medicare tax on the practice W-2 is $271.44 on $18,720. What rate is that?", ["6.2%", "1.45%", "10%"], 1, "Medicare tax is 1.45%. Social Security is 6.2%."),
        fill("Medicare is 1.45%. On $400 gross, what is the Medicare tax?", 5.8, "1.45% of $400 is $5.80.")
      ],
      check: [
        one("W-2 wages are $12,000 and 1099 pay is $800. What is total income?", ["$12,000", "$800", "$12,800", "$11,200"], 2, "$12,000 + $800 = $12,800."),
        fill("Gross pay is $300 and $45 is held back. What is take-home pay?", 255, "$300 − $45 = $255."),
        match("Match each federal tax to its practice rate.", [["ss", "Social Security"], ["med", "Medicare"], ["fit", "Federal income tax"]], [["small", "1.45%"], ["wage", "6.2%"], ["form", "Set with Form W-4"]], { ss: "wage", med: "small", fit: "form" }, "Social Security is 6.2%. Medicare is 1.45%. Federal income tax withholding follows the W-4."),
        one("A contractor is paid $450 and no federal income tax is held back. What should the worker do?", ["Set aside a tax reserve", "Assume no tax is ever due", "Ask the W-4 to cover this pay"], 0, "Contractor pay often arrives in full. A reserve helps when the federal return is due."),
        bank("State income tax, where a state collects it, depends on where you ____.", ["live", "shop", "park"], "live", "State income tax depends on where you live. This Academy practices the federal forms.")
      ]
    },
    3: {
      practice: [
        one("A card has a $60 balance and a $250 limit. What percent is used?", ["24%", "60%", "25%", "250%"], 0, "$60 ÷ $250 = 24%."),
        fill("A card limit is $400 and the balance is $100. How many dollars of the limit are still unused?", 300, "$400 − $100 = $300."),
        match("Match each report part to what it shows.", [["info", "Personal info"], ["acct", "Accounts"], ["inq", "Inquiries"]], [["who", "Name and a hidden ID"], ["cards", "Cards, limits, and balances"], ["ask", "Applications and looks"]], { info: "who", acct: "cards", inq: "ask" }, "Each part of the report has one job."),
        one("A collection on a report is…", ["An unpaid account sent away", "A paid-on-time mark", "The bank's logo"], 0, "A collection is an unpaid account sent away."),
        fill("A $360 limit has a $90 balance. How many dollars of the limit are unused?", 270, "$360 − $90 = $270.")
      ],
      check: [
        one("Marcus uses 20% of his limit. Maya uses 70%. Whose use is lower?", ["Marcus", "Maya", "They are the same"], 0, "20% is lower than 70%. Lower use is easier on a score."),
        fill("A $250 limit has $50 used. How many dollars of the limit are unused?", 200, "$250 − $50 = $200."),
        match("Match each mark to what it means.", [["late", "Late mark"], ["ontime", "On-time mark"], ["soft", "Soft inquiry"]], [["hurt", "A month that was not on time"], ["help", "A month that was paid on time"], ["look", "A look that does not affect the score"]], { late: "hurt", ontime: "help", soft: "look" }, "Late hurts. On time helps. A soft inquiry is only a look."),
        one("To lower a 40% use on a $200 limit, what should the balance get to?", ["$80 or less", "$200", "$40 more"], 0, "30% of $200 is $60, and 40% is $80. Paying down lowers the percent."),
        bank("A hard inquiry happens when you ____ for credit.", ["apply", "wait", "save"], "apply", "Applying creates a hard inquiry.")
      ]
    },
    4: {
      practice: [
        one("Three shares are 25%, 25%, and 30%. What percent is still missing?", ["20%", "30%", "80%", "0%"], 0, "100 − 25 − 25 − 30 = 20%."),
        fill("A pretend asset is $40,000. One share is 25%. How many dollars is that share?", 10000, "25% of $40,000 is $10,000."),
        match("Match each estate paper to its job.", [["will", "Will"], ["poa", "Power of attorney"], ["ben", "Beneficiary form"]], [["after", "A written plan for after death"], ["alive", "A helper who can act while the person is alive"], ["named", "Names who receives an account"]], { will: "after", poa: "alive", ben: "named" }, "A will is for after death. A power of attorney can work while the person is alive. A beneficiary form names who receives an account."),
        one("A power of attorney ends at death. Which paper is the plan for after death?", ["A will", "A pay stub", "A credit card"], 0, "A power of attorney is not a will."),
        fill("A $900 gift is split. The first share is 40%. How many dollars is that?", 360, "40% of $900 is $360.")
      ],
      check: [
        one("The primary beneficiary cannot receive an account. Who is next?", ["The contingent beneficiary", "The store clerk", "The bus driver"], 0, "The contingent name is the backup."),
        fill("A family fund of $16,000 gives one person a 25% share. How many dollars is that?", 4000, "25% of $16,000 is $4,000."),
        match("Match each role to the person.", [["exec", "Executor"], ["ben", "Beneficiary"], ["help", "Trusted adult"]], [["carry", "Carries out the will"], ["gets", "Receives what is named"], ["ask", "Helps a young person ask questions"]], { exec: "carry", ben: "gets", help: "ask" }, "Each role has one job."),
        one("Shares are 20% and 35%. What percent is left?", ["45%", "55%", "20%", "35%"], 0, "100 − 20 − 35 = 45%."),
        bank("A plan nobody can find cannot be ____.", ["used", "printed", "mailed"], "used", "If nobody knows where the papers are, the plan cannot be used.")
      ]
    },
    5: {
      practice: [
        one("A declarations page lists a $25 copay. What is a copay?", ["A set amount for a covered visit", "The whole repair bill", "A credit score"], 0, "A copay is a set amount for a covered visit."),
        fill("A pretend plan costs $22 a month. How much is 6 months of premiums?", 132, "$22 × 6 = $132."),
        match("Match each insurance word to its meaning.", [["ded", "Deductible"], ["copay", "Copay"], ["limit", "Coverage limit"]], [["first", "Paid before the plan pays"], ["visit", "A set amount for a covered visit"], ["most", "The most the plan agrees to pay"]], { ded: "first", copay: "visit", limit: "most" }, "Deductible, copay, and limit are three different jobs."),
        one("The declarations page lists an exclusion. What is an exclusion?", ["A loss the plan does not cover", "A gift from the company", "The monthly premium"], 0, "An exclusion is a loss the plan does not cover."),
        fill("A plan costs $10 a month. One covered repair has a $75 deductible, and the plan covers the rest. What is the yearly premium plus that deductible?", 195, "$10 × 12 = $120, plus $75, is $195.")
      ],
      check: [
        one("Income to replace is $30,000 for 8 years. Debts are $4,000 and savings are $2,000. What is the target?", ["$242,000", "$30,000", "$4,000", "$2,000"], 0, "$30,000 × 8 = $240,000, plus $4,000, minus $2,000, is $242,000."),
        fill("A covered repair is $180 and the deductible is $40. If the plan covers the rest, what do you pay first?", 40, "The deductible is paid first. You pay $40 first."),
        match("Match each plan to what it protects.", [["auto", "Auto insurance"], ["rent", "Renters insurance"], ["life", "Life insurance"]], [["car", "A covered car loss"], ["things", "Belongings in a rented home"], ["named", "Money for a named person"]], { auto: "car", rent: "things", life: "named" }, "Different plans protect different things."),
        one("Plan D is $15 a month with a $200 deductible. A $500 repair happens once. What do you compare?", ["A year of premiums plus the deductible", "Only the monthly price", "Only the company logo"], 0, "The monthly price is not the whole cost of a repair."),
        bank("On a life plan, the person named to receive the benefit is the ____.", ["beneficiary", "premium", "copay"], "beneficiary", "The beneficiary is the person named to receive the benefit.")
      ]
    },
    6: {
      practice: [
        one("Which prompt uses pretend numbers and names the job?", ["Snack budget, pretend $25, food and bus", "Do my money", "Here is my real card number"], 0, "A safer prompt names the job and uses pretend numbers."),
        fill("A helper saves 12 minutes on each of 6 tasks. How many minutes are saved?", 72, "6 × 12 = 72 minutes."),
        match("Match each prompt problem to the fix.", [["weak", "Do my money"], ["leak", "A real card number"], ["wrong", "7 × $6 = $40"]], [["name", "Name the job and pretend dollars"], ["out", "Take the number out"], ["math", "Recalculate. The total is $42"]], { weak: "name", leak: "out", wrong: "math" }, "Name the job, keep private numbers out, and check the math."),
        one("AI writes 7 × $6 as $40. What is the correct total?", ["$42", "$40", "$13", "$7"], 0, "7 × $6 = $42. You check the math."),
        fill("Checking one draft saves 8 minutes. There are 5 drafts. How many minutes are saved?", 40, "8 × 5 = 40 minutes.")
      ],
      check: [
        one("A prompt includes a bank password. What comes out before you send it?", ["The password", "The word budget", "The request for a table"], 0, "A password does not belong in a prompt."),
        fill("AI says 4 × $8 = $30. What is the correct total?", 32, "4 × $8 = $32."),
        match("Match each safe habit to its meaning.", [["draft", "Draft"], ["verify", "Verify"], ["decide", "Decide"]], [["make", "Let AI write a first version"], ["look", "See if the answer is true"], ["you", "You make the choice"]], { draft: "make", verify: "look", decide: "you" }, "AI can draft. You verify, and you decide."),
        one("AI can be wrong. What do you do with a money answer?", ["Check it before you use it", "Use it with no check", "Paste a real account number"], 0, "You check the answer before you use it."),
        bank("A real account number should stay ____ of an AI chat.", ["out", "inside", "public"], "out", "Private numbers stay out of the chat.")
      ]
    },
    7: {
      practice: [
        one("A shop sells 12 items at $15. What is revenue?", ["$180", "$15", "$12", "$27"], 0, "12 × $15 = $180."),
        fill("A shop sells 10 cards at $6. What is revenue?", 60, "10 × $6 = $60."),
        match("Match each loan word to its meaning.", [["apr", "APR"], ["total", "Total paid"], ["min", "Minimum payment"]], [["year", "The yearly rate"], ["all", "Monthly bill times the months"], ["trap", "Paying only this can stretch the debt"]], { apr: "year", total: "all", min: "trap" }, "APR, total paid, and the minimum payment are different ideas."),
        one("A smaller monthly bill can still cost more. Why?", ["The loan can last more months", "The monthly bill is the total", "Interest is always zero"], 0, "Total cost is the monthly bill times the number of months."),
        fill("Revenue is $180 and costs are $45. What is profit?", 135, "$180 − $45 = $135.")
      ],
      check: [
        one("A shop sells 15 prints at $10. Costs are $70. What is profit?", ["$80", "$150", "$70", "$10"], 0, "15 × $10 = $150. $150 − $70 = $80."),
        fill("Costs are $48. Each card sells for $6. How many cards cover the costs? Use the smallest whole number.", 8, "7 × $6 = $42, which is still short. 8 × $6 = $48."),
        match("Match each business word to its meaning.", [["rev", "Revenue"], ["cost", "Costs"], ["even", "Break-even"]], [["in", "Money that comes in"], ["out", "Money that goes out"], ["cover", "The point where revenue covers costs"]], { rev: "in", cost: "out", even: "cover" }, "Revenue comes in, costs go out, and break-even is where they meet."),
        one("Loan C is $50 for 4 months. Loan D is $30 for 10 months. Which costs less in total?", ["Loan C, $200", "Loan D, $300", "They cost the same"], 0, "$50 × 4 = $200. $30 × 10 = $300."),
        bank("What remains after costs is ____.", ["profit", "revenue", "a loan"], "profit", "Profit is what remains after costs.")
      ]
    },
    8: {
      practice: [
        one("Why does a monthly plan start with take-home pay?", ["A plan can only use money that arrives", "Gross pay is always smaller", "Take-home pay is a tax"], 0, "A plan starts with money that actually arrives."),
        fill("A goal is $600 and $140 is already saved. How many dollars are still needed?", 460, "$600 − $140 = $460."),
        match("Match each river picture to the topic.", [["dam", "Dam"], ["wall", "Seawall"], ["wheel", "Waterwheel"]], [["tax", "Taxes and withholding"], ["ins", "Insurance"], ["ai", "AI engine"]], { dam: "tax", wall: "ins", wheel: "ai" }, "The dam is taxes, the wall is insurance, and the wheel is AI."),
        one("A card has a $90 balance and a $600 limit. What percent is used?", ["15%", "90%", "60%"], 0, "$90 ÷ $600 = 15%."),
        fill("A goal is $500 and $125 is already saved. How many dollars are still needed?", 375, "$500 − $125 = $375.")
      ],
      check: [
        one("Gross pay is $520 and $65 is held back. A helper says take-home is $520. What do you trust?", ["The stub. Take-home is $455.", "The helper, because it answered fast", "A year-to-date line from a different year"], 0, "$520 − $65 = $455."),
        fill("$460 is still needed, and the monthly save is $50. How many months does the goal take?", 10, "$460 ÷ $50 = 9.2, so the goal takes 10 months."),
        match("Match each first-paycheck check to the careful move.", [["stub", "Read the stub"], ["card", "Check card use"], ["helper", "Check the helper"]], [["tax", "See what was held back"], ["use", "See the percent of the limit"], ["math", "See if the answer matches"]], { stub: "tax", card: "use", helper: "math" }, "Read the stub, check the card, and check the helper."),
        one("Renters insurance is meant to protect what?", ["Belongings in a rented home", "Only the monthly rent", "A credit score"], 0, "Renters insurance can protect belongings in a rented home."),
        bank("Day 1 You and Week 8 You compares you with ____.", ["yourself", "a stranger", "a score promise"], "yourself", "The comparison is you against your own start.")
      ]
    }
  };
})();
