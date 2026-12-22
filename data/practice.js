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
        one("On Legacy's Grand River stub, regular pay is 60 hours at $16. What is regular pay?", ["$144.00", "$960.00", "$1,104.00", "$876.92"], 1, "60 × $16 = $960. Overtime is a separate line."),
        fill("On Design's Riverfront stub, regular pay is 40 hours at $16.50. What is regular pay?", 660, "40 × $16.50 = $660.00."),
        match("Match each Riverfront line to its job.", [["bonus", "Bonus $41.00"], ["save", "401(k) $40.00"], ["med", "Medicare $11.60"], ["ytd", "YTD gross $8,000.00"]], [["later", "Money saved for later"], ["extra", "Extra earnings this week"], ["health", "Federal health tax for later life"], ["year", "Gross pay so far this year"]], { bonus: "extra", save: "later", med: "health", ytd: "year" }, "A bonus is earnings. A 401(k) is savings. Medicare is a federal tax. YTD gross is the year so far."),
        one("The 50/30/20 calculator starts at $1,200 take-home. If the split stays 50/30/20, what are wants?", ["$600", "$240", "$360", "$1,200"], 2, "30% of $1,200 is $360. Needs are $600 and savings are $240."),
        fill("The savings simulation uses 4 paychecks and $20 saved from each. How many dollars are saved?", 80, "4 × $20 = $80.")
      ],
      check: [
        one("Design's Riverfront stub is weekly. What does weekly mean?", ["Paid once a week", "Paid once a year", "Paid only for overtime"], 0, "Weekly pay covers one week. Legacy's other stub was biweekly, which covers two weeks."),
        fill("On the Riverfront stub, regular pay is $660.00, overtime is $99.00, and the bonus is $41.00. What is gross pay?", 800, "$660.00 + $99.00 + $41.00 = $800.00."),
        match("Match each paycheck paper to what it is.", [["stub", "Pay stub"], ["check", "Paycheck"], ["ytd", "Year to date"]], [["pay", "The payment itself"], ["math", "The paper that explains the math"], ["run", "The running total this year"]], { stub: "math", check: "pay", ytd: "run" }, "The stub explains the math. The check is the payment. Year to date is the running total."),
        one("On the Riverfront stub, which line is extra earnings for this week?", ["401(k) contribution", "Medicare", "Bonus", "Net pay"], 2, "The $41.00 bonus is extra earnings. The 401(k) and Medicare are amounts taken out."),
        bank("Year to date is the running total for this ____.", ["year", "hour", "store"], "year", "Year to date means so far this year, not just this check.")
      ]
    },
    2: {
      practice: [
        one("The take-home calculator uses $15 an hour and 40 hours. What is gross pay?", ["$600", "$15", "$40", "$494.10"], 0, "15 × 40 = $600 gross, before federal taxes."),
        fill("Social Security is 6.2%. On $600 gross, what is the Social Security tax?", 37.2, "6.2% of $600 is $37.20."),
        match("Match each federal paper to when you use it.", [["w4", "Form W-4"], ["w2", "Form W-2"], ["f1040", "Form 1040"]], [["start", "When you start a job"], ["year", "After the year, from the employer"], ["file", "The federal return"]], { w4: "start", w2: "year", f1040: "file" }, "The W-4 starts withholding. The W-2 reports the year. Form 1040 is the federal return."),
        one("The W-2 practice copy shows Box 4 Social Security tax of $1,160.64 on $18,720. What rate is that?", ["1.45%", "6.2%", "10%"], 1, "Social Security tax is 6.2%. Medicare is 1.45%."),
        fill("Medicare is 1.45%. On $600 gross, what is the Medicare tax?", 8.7, "1.45% of $600 is $8.70.")
      ],
      check: [
        one("The 1040 practice adds W-2 wages $18,720 and 1099 pay $600. What is total income?", ["$18,720", "$600", "$19,320", "$1,872"], 2, "$18,720 + $600 = $19,320."),
        fill("The withholding simulation starts at $240 gross and $36 held back. What is take-home pay?", 204, "$240 − $36 = $204."),
        match("Match each federal tax to its practice rate.", [["ss", "Social Security"], ["med", "Medicare"], ["fit", "Federal income tax"]], [["small", "1.45%"], ["wage", "6.2%"], ["form", "Set with Form W-4"]], { ss: "wage", med: "small", fit: "form" }, "Social Security is 6.2%. Medicare is 1.45%. Federal income tax withholding follows the W-4."),
        one("The 1099-NEC practice copy shows $600 and no federal income tax held back. What should the worker remember?", ["The full $600 can arrive, so a tax reserve may be needed", "A 1099 means no tax is ever due", "The W-4 already covered this pay"], 0, "Contractor pay often arrives with no tax held back. A reserve helps when the federal return is due."),
        bank("Some states also collect state income tax, which varies by where you ____.", ["live", "shop", "park"], "live", "State income tax depends on where you live. This Academy practices the federal forms.")
      ]
    },
    3: {
      practice: [
        one("The credit calculator starts with a $120 balance and a $500 limit. What percent is used?", ["24%", "12%", "50%", "120%"], 0, "$120 ÷ $500 = 24%."),
        fill("A card has a $90 balance and a $300 limit. What percent is used?", 30, "$90 ÷ $300 = 30%."),
        match("Match each report part to what it shows.", [["info", "Personal info"], ["acct", "Accounts"], ["pay", "Payment history"]], [["who", "Name and a hidden ID"], ["cards", "Cards, limits, and balances"], ["time", "On time or late"]], { info: "who", acct: "cards", pay: "time" }, "Each part of the report has one job."),
        one("Jordan's pretend report shows a late mark, and Jordan paid on time. What should you do?", ["Check the line and ask about a dispute", "Open five new cards", "Post the report online"], 0, "A line that does not match the facts should be checked."),
        fill("The credit simulation starts at a $150 balance and a $200 limit. What percent is used?", 75, "$150 ÷ $200 = 75%.")
      ],
      check: [
        one("A first credit report at 18 is only a few months old. What is true?", ["The history is still short", "The score can never change", "Age does not matter"], 0, "A short history has less to show. Time and good habits can add to it."),
        fill("Maya uses $210 of a $300 limit. What percent is used?", 70, "$210 ÷ $300 = 70%."),
        match("Match each inquiry to what causes it.", [["hard", "Hard inquiry"], ["soft", "Soft inquiry"]], [["apply", "You apply for credit"], ["look", "A look that does not affect the score"]], { hard: "apply", soft: "look" }, "Applying creates a hard inquiry. A soft inquiry is only a look."),
        one("The credit calculator says pay down to reach 30%. What does that mean?", ["Lower the balance until use is 30% or less", "Raise the balance to 30 dollars", "Close the card today"], 0, "Utilization is the balance divided by the limit. Paying the balance down lowers the percent."),
        bank("Payment history shows whether bills were paid ____.", ["on time", "in cash only", "by a friend"], "on time", "Payment history shows on time or late. A late mark hurts.")
      ]
    },
    4: {
      practice: [
        one("The beneficiary form says shares must add to 100%. Two people are named at 40% and 40%. What is left?", ["20%", "40%", "100%", "0%"], 0, "100 − 40 − 40 = 20%."),
        fill("The heirs calculator starts at $50,000. Person A is 40%. How many dollars is that share?", 20000, "40% of $50,000 is $20,000."),
        match("Match each estate paper to its job.", [["will", "Will"], ["poa", "Power of attorney"], ["ben", "Beneficiary form"]], [["after", "A written plan for after death"], ["alive", "A helper who can act while the person is alive"], ["named", "Names who receives an account"]], { will: "after", poa: "alive", ben: "named" }, "A will is for after death. A power of attorney can work while the person is alive. A beneficiary form names who receives an account."),
        one("A power of attorney ends at death. What paper is the plan for after death?", ["A will", "A pay stub", "A credit card"], 0, "A power of attorney is not a will."),
        fill("The beneficiary simulation splits $1,200. The first share starts at 50%. How many dollars is that?", 600, "50% of $1,200 is $600.")
      ],
      check: [
        one("The will checklist says a plan nobody can find cannot be used. What leak is that?", ["Nobody knows where the papers are kept", "The savings goal is too small", "The paycheck arrived on Friday"], 0, "If nobody knows the place, the plan cannot be used."),
        fill("The heirs calculator total is $50,000. The Family Fund is 20%. How many dollars is that share?", 10000, "20% of $50,000 is $10,000."),
        match("Match each role to the person.", [["exec", "Executor"], ["ben", "Beneficiary"], ["help", "Trusted adult"]], [["carry", "Carries out the will"], ["gets", "Receives what is named"], ["ask", "Helps a young person ask questions"]], { exec: "carry", ben: "gets", help: "ask" }, "Each role has one job."),
        one("The beneficiary simulation starts at 50% and 30%. What percent is left for the third share?", ["20%", "80%", "50%", "30%"], 0, "100 − 50 − 30 = 20%."),
        bank("A contingent beneficiary is the ____ if the first person cannot receive it.", ["backup", "bank", "bill"], "backup", "The contingent name is the backup. It is not a password.")
      ]
    },
    5: {
      practice: [
        one("The declarations page shows a $12 monthly premium. What is the premium?", ["The price to keep the plan", "The repair bill itself", "A credit score"], 0, "The premium is the price of keeping the plan."),
        fill("A pretend plan costs $12 a month. How much is 12 months of premiums?", 144, "$12 × 12 = $144."),
        match("Match each insurance word to its meaning.", [["ded", "Deductible"], ["copay", "Copay"], ["limit", "Coverage limit"]], [["first", "Paid before the plan pays"], ["visit", "A set amount for a covered visit"], ["most", "The most the plan agrees to pay"]], { ded: "first", copay: "visit", limit: "most" }, "Deductible, copay, and limit are three different jobs."),
        one("The declarations page lists an exclusion. What is an exclusion?", ["A loss the plan does not cover", "A gift from the company", "The monthly premium"], 0, "An exclusion is a loss the plan does not cover."),
        fill("The insurance simulation starts at a $12 premium and a $100 deductible. With one $400 repair, what does this plan cost for the year if the plan covers the rest after the deductible?", 244, "$12 × 12 = $144, plus the $100 deductible, is $244.")
      ],
      check: [
        one("The life calculator starts with $45,000 income, 10 years, $15,000 debts, and $5,000 savings. What is the target?", ["$460,000", "$45,000", "$15,000", "$5,000"], 0, "$45,000 × 10 = $450,000, plus $15,000, minus $5,000, is $460,000."),
        fill("A covered repair is $250 and the deductible is $100. If the plan covers the rest, what do you pay first?", 100, "The deductible is paid first. You pay $100 first."),
        match("Match each plan to what it protects.", [["auto", "Auto insurance"], ["rent", "Renters insurance"], ["life", "Life insurance"]], [["car", "A covered car loss"], ["things", "Belongings in a rented home"], ["named", "Money for a named person"]], { auto: "car", rent: "things", life: "named" }, "Different plans protect different things."),
        one("Plan A is $12 a month with a $100 deductible. A $400 repair happens once. What do you compare?", ["A year of premiums plus the deductible", "Only the monthly price", "Only the company logo"], 0, "The monthly price is not the whole cost of a repair."),
        bank("A beneficiary on a life plan is the person ____ to receive the benefit.", ["named", "hidden", "billed"], "named", "The beneficiary is the person named to receive the benefit.")
      ]
    },
    6: {
      practice: [
        one("The prompt lab says a strong prompt names the job and uses pretend numbers. Which prompt is stronger?", ["One-week snack budget, pretend $40, food and bus fare", "Do my money", "Here is my real card number"], 0, "A strong prompt names the job and uses pretend numbers."),
        fill("The time calculator starts at 5 tasks. Each task saves 20 minutes. How many minutes are saved?", 100, "5 × 20 = 100 minutes."),
        match("Match each safe habit to its meaning.", [["prompt", "Clear prompt"], ["priv", "Private"], ["check", "Check"]], [["job", "Name the job"], ["hide", "Keep secrets out"], ["true", "See if the answer is true"]], { prompt: "job", priv: "hide", check: "true" }, "A clear job, private numbers kept out, and a check."),
        one("The prompt lab shows 8 × $7 written as $50. What is the correct total?", ["$56", "$50", "$15", "$8"], 0, "8 × $7 = $56. You check the math."),
        fill("The AI time simulation starts at 15 minutes saved and 4 tasks. How many minutes are saved?", 60, "15 × 4 = 60 minutes.")
      ],
      check: [
        one("A prompt includes a real Social Security number. What comes out before you send it?", ["The Social Security number", "The word budget", "The request for a table"], 0, "A real identity number does not belong in a prompt."),
        fill("AI says 9 × $6 = $50. What is the correct total?", 54, "9 × $6 = $54."),
        match("Match each prompt problem to the fix.", [["weak", "Do my money"], ["leak", "A real card number"], ["wrong", "8 × $7 = $50"]], [["name", "Name the job and pretend dollars"], ["out", "Take the number out"], ["math", "Recalculate. The total is $56"]], { weak: "name", leak: "out", wrong: "math" }, "Name the job, keep private numbers out, and check the math."),
        one("Who makes the final money choice after AI answers?", ["You", "The AI", "The first answer on the screen"], 0, "AI can help. You make the choice."),
        bank("A password or account number should stay ____ of an AI chat.", ["out", "inside", "public"], "out", "Private numbers stay out of the chat.")
      ]
    },
    7: {
      practice: [
        one("The profit calculator starts at 20 units and $25. What is revenue?", ["$500", "$150", "$350", "$25"], 0, "20 × $25 = $500."),
        fill("The print shop doc sells 20 prints at $8. What is revenue?", 160, "20 × $8 = $160."),
        match("Match each business word to its meaning.", [["rev", "Revenue"], ["cost", "Costs"], ["prof", "Profit"]], [["in", "Money that comes in"], ["out", "Money that goes out"], ["left", "What remains"]], { rev: "in", cost: "out", prof: "left" }, "Revenue comes in, costs go out, profit remains."),
        one("The loan sheet says a smaller monthly bill can still cost more. Why?", ["The loan can last more months", "The monthly bill is the total", "Interest is always zero"], 0, "Total cost is the monthly bill times the number of months."),
        fill("The profit calculator costs start at $150. Revenue is $500. What is net profit?", 350, "$500 − $150 = $350.")
      ],
      check: [
        one("The print shop simulation starts at 20 prints and $8, with $70 costs. What is profit?", ["$90", "$160", "$70", "$8"], 0, "20 × $8 = $160. $160 − $70 = $90."),
        fill("Costs are $70. Each print sells for $8. How many prints cover the costs? Use the smallest whole number.", 9, "8 × $8 = $64, which is still short. 9 × $8 = $72."),
        match("Match each loan word to its meaning.", [["apr", "APR"], ["total", "Total paid"], ["min", "Minimum payment"]], [["year", "The yearly rate"], ["all", "Monthly bill times the months"], ["trap", "Paying only this can stretch the debt"]], { apr: "year", total: "all", min: "trap" }, "APR, total paid, and the minimum payment are different ideas."),
        one("Loan A is $40 for 6 months. Loan B is $35 for 12 months. Which costs less in total?", ["Loan A, $240", "Loan B, $420", "They cost the same"], 0, "$40 × 6 = $240. $35 × 12 = $420."),
        bank("Profit is revenue ____ costs.", ["minus", "plus", "times"], "minus", "Profit is what remains after costs.")
      ]
    },
    8: {
      practice: [
        one("The monthly plan starts with take-home pay. Why not gross pay?", ["A plan can only use money that arrives", "Gross pay is always smaller", "Take-home pay is a tax"], 0, "A plan starts with money that actually arrives."),
        fill("The goal calculator starts with a $1,000 goal and $150 saved. How many dollars are still needed?", 850, "$1,000 − $150 = $850."),
        match("Match each river picture to the topic.", [["dam", "Dam"], ["wall", "Seawall"], ["wheel", "Waterwheel"]], [["tax", "Taxes and withholding"], ["ins", "Insurance"], ["ai", "AI engine"]], { dam: "tax", wall: "ins", wheel: "ai" }, "The dam is taxes, the wall is insurance, and the wheel is AI."),
        one("A card has a $150 balance and a $500 limit. What percent is used?", ["30%", "15%", "50%"], 0, "$150 ÷ $500 = 30%."),
        fill("The goal simulation starts with $900 and $180 saved. How many dollars are still needed?", 720, "$900 − $180 = $720.")
      ],
      check: [
        one("Gross pay is $480 and $72 is held back. A helper says take-home is $480. What do you trust?", ["The stub. Take-home is $408.", "The helper, because it answered fast", "A year-to-date line from a different year"], 0, "$480 − $72 = $408."),
        fill("The goal calculator monthly save starts at $100. $850 is still needed. How many months does the goal take?", 9, "$850 ÷ $100 = 8.5, so the goal takes 9 months."),
        match("Match each first-paycheck check to the careful move.", [["stub", "Read the stub"], ["card", "Check card use"], ["helper", "Check the helper"]], [["tax", "See what was held back"], ["use", "See the percent of the limit"], ["math", "See if the answer matches"]], { stub: "tax", card: "use", helper: "math" }, "Read the stub, check the card, and check the helper."),
        one("A phone plan is $10 a month with a $75 deductible. A crack costs $200. What should you compare?", ["The yearly premium plus the deductible", "Only the monthly price", "Only the color of the phone"], 0, "The monthly price is not the whole cost of a repair."),
        bank("Day 1 You and Week 8 You is a comparison with ____.", ["yourself", "a stranger", "a score promise"], "yourself", "The comparison is you against your own start.")
      ]
    }
  };
})();
