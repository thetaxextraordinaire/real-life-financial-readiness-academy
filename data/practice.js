/* Week Practice & Knowledge Check. Five practice questions, then five knowledge-check questions.
   Each item has a skill tag. A skill is used at most twice in a week, and the second use is a different kind of task. */
(function () {
  const R = window.RLRA;
  const one = (skill, q, opts, ans, why) => ({ type: "one", skill, q, opts, ans, why });
  const fill = (skill, q, ans, why) => ({ type: "fill", skill, q, ans, why });
  const bank = (skill, q, bank, ans, why) => ({ type: "bank", skill, q, bank, ans, why });
  const match = (skill, q, left, right, ans, why) => ({ type: "match", skill, q, left, right, ans, why });
  R.practice = {
    1: {
      practice: [
        one("compare-deposit", "Check A deposits $155. Check B deposits $210. Which check puts more in the bank?", ["Check B", "Check A", "They deposit the same"], 0, "Compare the deposit amounts. $210 is more than $155."),
        fill("rate-gap", "The stub rate is $12. The agreed rate is $14. How many dollars is the rate short?", 2, "$14 − $12 = $2."),
        match("paycheck-lines", "Match each starter paycheck line.", [["head", "Header"], ["amt", "Amount"], ["acct", "Account number"]], [["who", "Names who is paying"], ["dep", "The net pay in numbers"], ["acctn", "Names the account"]], { head: "who", amt: "dep", acct: "acctn" }, "The header names the payer. The amount is the net pay. The account number names the account."),
        one("budget-split", "A 50/30/20 plan uses $900 take-home. What are needs?", ["$270", "$180", "$450", "$900"], 2, "50% of $900 is $450."),
        fill("save-left", "After saving $75, take-home was $200. How much is left to spend?", 125, "$200 − $75 = $125.")
      ],
      check: [
        one("pay-schedule", "Legacy's Grand River stub covers two weeks. What is that pay schedule called?", ["Weekly", "Biweekly", "Yearly"], 1, "Biweekly pay covers two weeks."),
        fill("overtime-hours", "Overtime pay is $144 and the overtime rate is $24. How many overtime hours is that?", 6, "$144 ÷ $24 = 6 hours."),
        match("paper-jobs", "Match each paper part to its job.", [["stub", "Pay stub"], ["check", "Paycheck"], ["memo", "Memo"]], [["pay", "The payment itself"], ["math", "The paper that explains the math"], ["note", "A short note on the check"]], { stub: "math", check: "pay", memo: "note" }, "The stub explains the math. The check is the payment. The memo is a short note."),
        one("bonus-gross", "Regular pay is $660 and the bonus is $41, with no overtime. What is gross pay?", ["$701", "$660", "$41", "$800"], 0, "$660 + $41 = $701."),
        bank("memo-word", "A memo is a short ____ on the check.", ["note", "bank", "tax"], "note", "The memo is a short note.")
      ]
    },
    2: {
      practice: [
        one("gross-hours", "A job pays $16 an hour for 25 hours. What is gross pay?", ["$400", "$16", "$25", "$41"], 0, "16 × 25 = $400."),
        fill("ss-tax", "Social Security is 6.2%. On $500 gross, what is the Social Security tax?", 31, "6.2% of $500 is $31.00."),
        match("form-timing", "Match each federal paper to when you use it.", [["w4", "Form W-4"], ["w2", "Form W-2"], ["f1040", "Form 1040"]], [["start", "When you start a job"], ["year", "After the year, from the employer"], ["file", "The federal return"]], { w4: "start", w2: "year", f1040: "file" }, "The W-4 starts withholding. The W-2 reports the year. Form 1040 is the federal return."),
        one("medicare-rate", "Medicare tax on the practice W-2 is $271.44 on $18,720. What rate is that?", ["6.2%", "1.45%", "10%"], 1, "Medicare tax is 1.45%. Social Security is 6.2%."),
        fill("find-withholding", "Gross pay is $260. Take-home is $221. How much was held back?", 39, "$260 − $221 = $39.")
      ],
      check: [
        one("total-income", "W-2 wages are $12,000 and 1099 pay is $800. What is total income?", ["$12,000", "$800", "$12,800", "$11,200"], 2, "$12,000 + $800 = $12,800."),
        fill("medicare-tax", "Medicare is 1.45%. On $400 gross, what is the Medicare tax?", 5.8, "1.45% of $400 is $5.80."),
        match("tax-rates", "Match each federal tax to its practice rate.", [["ss", "Social Security"], ["med", "Medicare"], ["fit", "Federal income tax"]], [["small", "1.45%"], ["wage", "6.2%"], ["form", "Set with Form W-4"]], { ss: "wage", med: "small", fit: "form" }, "Social Security is 6.2%. Medicare is 1.45%. Federal income tax withholding follows the W-4."),
        one("contractor-reserve", "A contractor is paid $450 and no federal income tax is held back. What should the worker do?", ["Set aside a tax reserve", "Assume no tax is ever due", "Ask the W-4 to cover this pay"], 0, "Contractor pay often arrives in full. A reserve helps when the federal return is due."),
        bank("state-tax", "State income tax, where a state collects it, depends on where you ____.", ["live", "shop", "park"], "live", "State income tax depends on where you live.")
      ]
    },
    3: {
      practice: [
        one("soft-look", "A soft inquiry is which kind of look?", ["A look that does not affect the score", "A new loan", "A late mark"], 0, "A soft inquiry is only a look."),
        fill("unused-limit", "A card limit is $400 and the balance is $100. How many dollars of the limit are still unused?", 300, "$400 − $100 = $300."),
        match("report-parts", "Match each report part to what it shows.", [["info", "Personal info"], ["acct", "Accounts"], ["late", "Late mark"]], [["who", "Name and a hidden ID"], ["cards", "Cards, limits, and balances"], ["hurt", "A month that was not on time"]], { info: "who", acct: "cards", late: "hurt" }, "Each part of the report has one job."),
        one("collection-meaning", "A collection on a report is…", ["An unpaid account sent away", "A paid-on-time mark", "The bank's logo"], 0, "A collection is an unpaid account sent away."),
        fill("pay-down", "A $500 limit is at 40% use. The balance is $200. How many dollars must be paid to reach a $150 balance?", 50, "$200 − $150 = $50.")
      ],
      check: [
        one("helps-hurts", "Which item usually hurts a credit report?", ["A payment that is 30 days late", "A payment that is on time", "A hidden ID"], 0, "A late payment can hurt the report."),
        fill("work-back-limit", "A balance of $60 is 20% of the limit. What is the limit?", 300, "$60 ÷ 0.20 = $300."),
        match("score-habits", "Match each habit to its usual effect.", [["ontime", "On-time pay"], ["highuse", "High card use"], ["manyapps", "Many new applications"]], [["help", "Can help the report"], ["hurt", "Can pull a score down"], ["inq", "Can add hard inquiries"]], { ontime: "help", highuse: "hurt", manyapps: "inq" }, "On-time pay can help. High use and many applications can hurt."),
        one("limit-meaning", "On a card, the limit is what?", ["The most the card lets you use", "The bank name", "A late fee"], 0, "The limit is the most the card lets you use."),
        bank("hard-inquiry", "A hard inquiry happens when you ____ for credit.", ["apply", "wait", "save"], "apply", "Applying creates a hard inquiry.")
      ]
    },
    4: {
      practice: [
        one("missing-share", "Three shares are 25%, 25%, and 30%. What percent is still missing?", ["20%", "30%", "80%", "0%"], 0, "100 − 25 − 25 − 30 = 20%."),
        fill("share-dollars", "A pretend asset is $40,000. One share is 25%. How many dollars is that share?", 10000, "25% of $40,000 is $10,000."),
        match("estate-papers", "Match each estate paper to its job.", [["will", "Will"], ["poa", "Power of attorney"], ["benform", "Beneficiary form"]], [["after", "A written plan for after death"], ["alive", "A helper who can act while the person is alive"], ["named", "Names who receives an account"]], { will: "after", poa: "alive", benform: "named" }, "A will is for after death. A power of attorney can work while the person is alive. A beneficiary form names who receives an account."),
        one("poa-not-will", "A helper can act while the person is alive. Which paper is that?", ["Power of attorney", "A pay stub", "A credit card"], 0, "A power of attorney can work while the person is alive."),
        fill("fund-total", "A fund needs $80 each month for 6 months. What total is that?", 480, "$80 × 6 = $480.")
      ],
      check: [
        one("contingent", "The primary beneficiary cannot receive an account. Who is next?", ["The contingent beneficiary", "The store clerk", "The bus driver"], 0, "The contingent name is the backup."),
        fill("share-back", "A 20% share is $3,000. What is the whole amount?", 15000, "$3,000 ÷ 0.20 = $15,000."),
        match("estate-roles", "Match each role to the person.", [["exec", "Executor"], ["heir", "Person who receives"], ["helper", "Trusted adult"]], [["carry", "Carries out the will"], ["gets", "Receives what is named"], ["ask", "Helps a young person ask questions"]], { exec: "carry", heir: "gets", helper: "ask" }, "Each role has one job."),
        one("trust-job", "Which paper can hold things for someone?", ["A trust", "A bus pass", "A movie ticket"], 0, "A trust can hold things for the person named."),
        bank("ask-adult", "A young person should ask a trusted ____ before signing a real form.", ["adult", "store", "bus"], "adult", "A real form needs a qualified adult.")
      ]
    },
    5: {
      practice: [
        one("copay-meaning", "A declarations page lists a $25 copay. What is a copay?", ["A set amount for a covered visit", "The whole repair bill", "A credit score"], 0, "A copay is a set amount for a covered visit."),
        fill("months-from-year", "A yearly premium is $132. The plan is paid monthly. What is one month?", 11, "$132 ÷ 12 = $11."),
        match("insurance-words", "Match each insurance word to its meaning.", [["ded", "Deductible"], ["copay", "Copay"], ["limit", "Coverage limit"]], [["first", "Paid before the plan pays"], ["visit", "A set amount for a covered visit"], ["most", "The most the plan agrees to pay"]], { ded: "first", copay: "visit", limit: "most" }, "Deductible, copay, and limit are three different jobs."),
        one("exclusion", "The declarations page lists an exclusion. What is an exclusion?", ["A loss the plan does not cover", "A gift from the company", "The monthly premium"], 0, "An exclusion is a loss the plan does not cover."),
        fill("repair-compare", "Plan D costs $120 for the year and has a $75 deductible. What is the year cost with one covered repair if the plan pays the rest?", 195, "$120 + $75 = $195.")
      ],
      check: [
        one("life-target", "Income to replace is $30,000 for 8 years. Debts are $4,000 and savings are $2,000. What is the target?", ["$242,000", "$30,000", "$4,000", "$2,000"], 0, "$30,000 × 8 = $240,000, plus $4,000, minus $2,000, is $242,000."),
        fill("deductible-back", "Design paid $40 first on a covered repair, and the plan paid the rest. What was the deductible?", 40, "The amount paid first is the deductible."),
        match("plan-types", "Match each plan to what it protects.", [["auto", "Auto insurance"], ["rent", "Renters insurance"], ["life", "Life insurance"]], [["car", "A covered car loss"], ["things", "Belongings in a rented home"], ["named", "Money for a named person"]], { auto: "car", rent: "things", life: "named" }, "Different plans protect different things."),
        one("exclusion-claim", "A loss is listed as an exclusion. What should you expect?", ["The plan does not cover that loss", "The plan always pays it", "The premium becomes zero"], 0, "An exclusion is a loss the plan does not cover."),
        bank("life-beneficiary", "On a life plan, the person named to receive the benefit is the ____.", ["beneficiary", "premium", "copay"], "beneficiary", "The beneficiary is the person named to receive the benefit.")
      ]
    },
    6: {
      practice: [
        one("prompt-table", "The job is named and the dollars are pretend. What can you ask the helper to show?", ["A table of the pretend costs", "A real password", "A guess with no numbers"], 0, "After the job and pretend numbers, you can ask for a table."),
        fill("time-saved", "A helper saves 12 minutes on each of 6 tasks. How many minutes are saved?", 72, "6 × 12 = 72 minutes."),
        match("prompt-fixes", "Match each prompt problem to the fix.", [["weak", "Do my money"], ["leak", "A real card number"], ["wrong", "7 × $6 = $40"]], [["name", "Name the job and pretend dollars"], ["out", "Take the number out"], ["math", "Recalculate. The total is $42"]], { weak: "name", leak: "out", wrong: "math" }, "Name the job, keep private numbers out, and check the math."),
        one("ai-wrong-step", "AI wrote 7 × $6 = $40. Which step did it skip?", ["Checking the multiplication", "Adding a password", "Deleting the budget"], 0, "The multiplication was not checked. 7 × $6 = $42."),
        fill("hours-saved", "72 minutes were saved. How many hours is that?", 1.2, "72 ÷ 60 = 1.2 hours.")
      ],
      check: [
        one("password-leak", "A prompt includes a bank password. What comes out before you send it?", ["The password", "The word budget", "The request for a table"], 0, "A password does not belong in a prompt."),
        fill("wrong-total-gap", "AI says 4 × $8 = $30. The correct total is $32. How many dollars is the AI answer off?", 2, "$32 − $30 = $2."),
        match("ai-roles", "Match each safe habit to its meaning.", [["draft", "Draft"], ["verify", "Verify"], ["decide", "Decide"]], [["make", "Let AI write a first version"], ["look", "See if the answer is true"], ["you", "You make the choice"]], { draft: "make", verify: "look", decide: "you" }, "AI can draft. You verify, and you decide."),
        one("source-check", "AI gives a money fact with no source. What should you do?", ["Find where the fact came from", "Use it with no check", "Paste a real account number"], 0, "Check the source before you use the fact."),
        bank("private-out", "A real account number should stay ____ of an AI chat.", ["out", "inside", "public"], "out", "Private numbers stay out of the chat.")
      ]
    },
    7: {
      practice: [
        one("revenue-units", "A shop sells 12 items at $15. What is revenue?", ["$180", "$15", "$12", "$27"], 0, "12 × $15 = $180."),
        fill("find-cost", "Revenue is $90 and profit is $35. What were the costs?", 55, "$90 − $35 = $55."),
        match("loan-words", "Match each loan word to its meaning.", [["apr", "APR"], ["total", "Total paid"], ["min", "Minimum payment"]], [["year", "The yearly rate"], ["all", "Monthly bill times the months"], ["trap", "Paying only this can stretch the debt"]], { apr: "year", total: "all", min: "trap" }, "APR, total paid, and the minimum payment are different ideas."),
        one("loan-length", "A smaller monthly bill can still cost more. Why?", ["The loan can last more months", "The monthly bill is the total", "Interest is always zero"], 0, "Total cost is the monthly bill times the number of months."),
        fill("price-back", "Revenue is $96 from 12 sales. What was the price of one sale?", 8, "$96 ÷ 12 = $8.")
      ],
      check: [
        one("profit-compare", "Shop A profit is $80. Shop B profit is $45. Which shop kept more?", ["Shop A", "Shop B", "They kept the same"], 0, "$80 is more than $45."),
        fill("break-even-gap", "Costs are $48. Seven cards at $6 bring in $42. How many more dollars are needed to cover the costs?", 6, "$48 − $42 = $6."),
        match("shop-words", "Match each shop word to its meaning.", [["sale", "One sale"], ["stock", "Items on hand"], ["left", "Profit"]], [["price", "Money from that sale"], ["count", "What the shop can sell"], ["remain", "What remains after costs"]], { sale: "price", stock: "count", left: "remain" }, "A sale brings money in. Stock is what can be sold. Profit remains after costs."),
        one("apr-use", "What does APR help you compare?", ["The yearly price of borrowing", "The color of the form", "The shop logo"], 0, "APR is the yearly rate."),
        bank("pretend-only", "This shop practice uses ____ numbers only.", ["pretend", "real", "secret"], "pretend", "The Academy uses pretend numbers.")
      ]
    },
    8: {
      practice: [
        one("plan-start", "Why does a monthly plan start with take-home pay?", ["A plan can only use money that arrives", "Gross pay is always smaller", "Take-home pay is a tax"], 0, "A plan starts with money that actually arrives."),
        fill("goal-gap", "A goal is $600 and $140 is already saved. How many dollars are still needed?", 460, "$600 − $140 = $460."),
        match("river-pictures", "Match each river picture to the topic.", [["dam", "Dam"], ["wall", "Seawall"], ["wheel", "Waterwheel"]], [["tax", "Taxes and withholding"], ["ins", "Insurance"], ["ai", "AI engine"]], { dam: "tax", wall: "ins", wheel: "ai" }, "The dam is taxes, the wall is insurance, and the wheel is AI."),
        one("card-and-stub", "A stub shows take-home $400. A card uses 70% of its limit. What should you check first?", ["Both the deposit and the card use", "Only the card color", "Only the bank logo"], 0, "Week 8 combines the stub and the card. Check both."),
        fill("goal-months", "$460 is still needed, and the monthly save is $50. How many months does the goal take?", 10, "$460 ÷ $50 = 9.2, so the goal takes 10 months.")
      ],
      check: [
        one("bill-and-card", "A bill is due, and the card is nearly maxed. What is the careful next step?", ["Pay the bill and lower the card balance", "Use the rest of the limit", "Ignore the due date"], 0, "Pay the bill and lower the balance."),
        fill("save-for-months", "A goal needs $300 more. You can save $60 a month. How many months is that?", 5, "$300 ÷ $60 = 5 months."),
        match("week-checks", "Match each first-paycheck check to the careful move.", [["stub", "Read the stub"], ["card", "Check card use"], ["helper", "Check the helper"]], [["tax", "See what was held back"], ["use", "See the percent of the limit"], ["math", "See if the answer matches"]], { stub: "tax", card: "use", helper: "math" }, "Read the stub, check the card, and check the helper."),
        one("renters", "Renters insurance is meant to protect what?", ["Belongings in a rented home", "Only the monthly rent", "A credit score"], 0, "Renters insurance can protect belongings in a rented home."),
        bank("growth-compare", "Day 1 You and Week 8 You compares you with ____.", ["yourself", "a stranger", "a score promise"], "yourself", "The comparison is you against your own start.")
      ]
    }
  };
})();
