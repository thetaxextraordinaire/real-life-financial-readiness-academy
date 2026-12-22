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
        fill("hours-total", "Design worked 4 hours Monday, 6 Wednesday and 5 Friday. How many hours should the stub show?", 15, "4 + 6 + 5 = 15 hours."),
        fill("rate-gap", "The stub rate is $12. The agreed rate is $14. How many dollars is the rate short?", 2, "$14 − $12 = $2."),
        match("paycheck-lines", "Match each starter paycheck line.", [["head", "Header"], ["amt", "Amount"], ["acct", "Account number"]], [["who", "Names who is paying"], ["dep", "The net pay in numbers"], ["acctn", "Names the account"]], { head: "who", amt: "dep", acct: "acctn" }, "The header names the payer. The amount is the net pay. The account number names the account."),
        one("budget-split", "A 50/30/20 plan uses $900 take-home. What are needs?", ["$270", "$180", "$450", "$900"], 2, "50% of $900 is $450."),
        fill("save-left", "After saving $75, take-home was $200. How much is left to spend?", 125, "$200 − $75 = $125.")
      ],
      check: [
        one("pay-schedule", "Legacy's Grand River stub covers two weeks. What is that pay schedule called?", ["Weekly", "Biweekly", "Yearly"], 1, "Biweekly pay covers two weeks."),
        one("pay-count", "In 4 weeks, how many checks does weekly pay bring, and how many does biweekly pay bring?", ["4 weekly checks and 2 biweekly checks", "2 weekly checks and 4 biweekly checks", "4 weekly checks and 4 biweekly checks"], 0, "Weekly pay brings 4 checks in 4 weeks. Biweekly pay brings 2."),
        fill("overtime-hours", "Overtime pay is $144 and the overtime rate is $24. How many overtime hours is that?", 6, "$144 ÷ $24 = 6 hours."),
        match("paper-jobs", "Match each paper part to its job.", [["stub", "Pay stub"], ["check", "Paycheck"], ["memo", "Memo"]], [["pay", "The payment itself"], ["math", "The paper that explains the math"], ["note", "A short note on the check"]], { stub: "math", check: "pay", memo: "note" }, "The stub explains the math. The check is the payment. The memo is a short note."),
        bank("pay-period", "The days a stub covers are called the pay ____.", ["period", "bank", "tax"], "period", "The pay period is the days the stub covers.")
      ]
    },
    2: {
      practice: [
        one("gross-hours", "A job pays $16 an hour for 25 hours. What is gross pay?", ["$400", "$16", "$25", "$41"], 0, "16 × 25 = $400."),
        fill("ss-tax", "Social Security is 6.2%. On $500 gross, what is the Social Security tax?", 31, "6.2% of $500 is $31.00."),
        match("form-timing", "Match each federal paper to when you use it.", [["w4", "Form W-4"], ["w2", "Form W-2"], ["f1040", "Form 1040"]], [["start", "When you start a job"], ["year", "After the year, from the employer"], ["file", "The federal return"]], { w4: "start", w2: "year", f1040: "file" }, "The W-4 starts withholding. The W-2 reports the year. Form 1040 is the federal return."),
        one("two-w2", "Design worked for two employers this year. How many W-2 forms should he expect?", ["Two, one from each", "One for both jobs", "None, because tax was held"], 0, "Each employer sends its own W-2."),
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
        one("own-look", "You look at your own credit report. Which kind of inquiry is that?", ["Soft", "Hard", "A late mark"], 0, "Looking at your own report is a soft inquiry."),
        fill("inquiry-count", "Jordan has 2 hard inquiries in March and 3 in May. How many is that?", 5, "2 + 3 = 5 hard inquiries."),
        match("report-parts", "Match each report part to what it shows.", [["info", "Personal info"], ["acct", "Accounts"], ["late", "Late mark"]], [["who", "Name and a hidden ID"], ["cards", "Cards, limits, and balances"], ["hurt", "A month that was not on time"]], { info: "who", acct: "cards", late: "hurt" }, "Each part of the report has one job."),
        one("longer-history", "One account opened in 2019 and one in 2025. Which shows the longer history?", ["The 2019 account", "The 2025 account", "They opened in the same year"], 0, "The 2019 account has been open longer."),
        fill("account-count", "A report lists 3 cards and 1 car loan. How many accounts is that?", 4, "3 + 1 = 4 accounts.")
      ],
      check: [
        one("unknown-account", "A report shows an account you never opened. What is the careful move?", ["Ask about a dispute and gather your records", "Ignore the account", "Post the report online"], 0, "Ask about a dispute and gather the records that show what happened."),
        fill("late-count", "A report shows 12 payments. 9 were on time. How many were late?", 3, "12 − 9 = 3 late payments."),
        match("score-habits", "Match each habit to its usual effect.", [["ontime", "On-time pay"], ["highuse", "High card use"], ["manyapps", "Many new applications"]], [["help", "Can help the report"], ["hurt", "Can pull a score down"], ["inq", "Can add hard inquiries"]], { ontime: "help", highuse: "hurt", manyapps: "inq" }, "On-time pay can help. High use and many applications can hurt."),
        one("limit-meaning", "On a card, the limit is what?", ["The most the card lets you use", "The bank name", "A late fee"], 0, "The limit is the most the card lets you use."),
        bank("report-word", "A month that was not paid on time can show as a late ____.", ["mark", "logo", "raise"], "mark", "A late mark shows a month that was not on time.")
      ]
    },
    4: {
      practice: [
        one("missing-share", "Three shares are 25%, 25%, and 30%. What percent is still missing?", ["20%", "30%", "80%", "0%"], 0, "100 − 25 − 25 − 30 = 20%."),
        fill("share-dollars", "A pretend asset is $40,000. One share is 25%. How many dollars is that share?", 10000, "25% of $40,000 is $10,000."),
        match("estate-papers", "Match each estate paper to its job.", [["will", "Will"], ["poa", "Power of attorney"], ["benform", "Beneficiary form"]], [["after", "A written plan for after death"], ["alive", "A helper who can act while the person is alive"], ["named", "Names who receives an account"]], { will: "after", poa: "alive", benform: "named" }, "A will is for after death. A power of attorney can work while the person is alive. A beneficiary form names who receives an account."),
        one("poa-ends", "A power of attorney ends at death. What does that mean for the helper?", ["The helper can no longer act under that paper", "The helper becomes the executor", "The paper turns into a pay stub"], 0, "A power of attorney can work while the person is alive. It ends at death."),
        one("known-folder", "A family keeps the will in a labeled folder. What does that help them do?", ["Find the papers when they are needed", "Raise a credit score", "Change the hourly rate"], 0, "A plan that nobody can find cannot be used.")
      ],
      check: [
        one("contingent", "The primary beneficiary cannot receive an account. Who is next?", ["The contingent beneficiary", "The store clerk", "The bus driver"], 0, "The contingent name is the backup."),
        one("contacts-job", "Why keep emergency contacts with the family papers?", ["So someone knows who to call", "So the hourly rate goes up", "So a card limit disappears"], 0, "Emergency contacts say who to call if something happens."),
        match("estate-roles", "Match each paper place to its job.", [["folder", "Labeled folder"], ["contacts", "Emergency contacts"], ["helper", "Trusted adult"]], [["find", "Where the family can find the papers"], ["call", "Who to call if something happens"], ["ask", "Helps a young person ask questions"]], { folder: "find", contacts: "call", helper: "ask" }, "The folder holds the papers. Contacts are who to call. A trusted adult helps with questions."),
        one("update-form", "A person marries, but the old form still names someone else. What is the careful move?", ["Update the beneficiary form", "Leave the old name", "Hide the form"], 0, "The form should name the person who should receive the account now."),
        bank("ask-adult", "A young person should ask a trusted ____ before signing a real form.", ["adult", "store", "bus"], "adult", "A real form needs a qualified adult.")
      ]
    },
    5: {
      practice: [
        one("read-first", "Which document do you read first to see what a plan covers?", ["The declarations page", "A bus pass", "A credit score"], 0, "The declarations page lists what the plan covers."),
        fill("three-copays", "A covered visit has a $25 copay. What is the total for three visits?", 75, "3 × $25 = $75."),
        match("insurance-words", "Match each insurance word to its meaning.", [["ded", "Deductible"], ["copay", "Copay"], ["limit", "Coverage limit"]], [["first", "Paid before the plan pays"], ["visit", "A set amount for a covered visit"], ["most", "The most the plan agrees to pay"]], { ded: "first", copay: "visit", limit: "most" }, "Deductible, copay, and limit are three different jobs."),
        one("stolen-laptop", "A laptop is stolen from a rented room. Which plan is meant for belongings in that room?", ["Renters insurance", "Auto insurance", "A credit card"], 0, "Renters insurance can protect belongings in a rented home. Auto insurance is for a covered car loss."),
        fill("repair-left", "A covered repair is $90. The plan pays $60. How many dollars are left for the person?", 30, "$90 − $60 = $30.")
      ],
      check: [
        one("life-target", "Income to replace is $30,000 for 8 years. Debts are $4,000 and savings are $2,000. What is the target?", ["$242,000", "$30,000", "$4,000", "$2,000"], 0, "$30,000 × 8 = $240,000, plus $4,000, minus $2,000, is $242,000."),
        fill("deductible-back", "Design paid $40 first on a covered repair, and the plan paid the rest. What was the deductible?", 40, "The amount paid first is the deductible."),
        match("plan-types", "Match each plan to what it protects.", [["auto", "Auto insurance"], ["rent", "Renters insurance"], ["life", "Life insurance"]], [["car", "A covered car loss"], ["things", "Belongings in a rented home"], ["named", "Money for a named person"]], { auto: "car", rent: "things", life: "named" }, "Different plans protect different things."),
        one("exclusion", "The declarations page lists an exclusion. What is an exclusion?", ["A loss the plan does not cover", "A gift from the company", "The monthly premium"], 0, "An exclusion is a loss the plan does not cover."),
        bank("wall-word", "Insurance is a ____ for money emergencies.", ["wall", "stub", "score"], "wall", "Insurance is a wall for money emergencies.")
      ]
    },
    6: {
      practice: [
        one("clear-prompt", "What does a clear prompt include?", ["The job, pretend numbers, and the shape of the answer", "A real password", "A guess with no job named"], 0, "A clear prompt names the job, uses pretend numbers, and says how to show the answer."),
        fill("time-saved", "A helper saves 12 minutes on each of 6 tasks. How many minutes are saved?", 72, "6 × 12 = 72 minutes."),
        match("draft-fixes", "Match each draft problem to the fix.", [["weak", "Do my money"], ["gap", "The bus fare is left out"], ["draft", "A first draft with no example"]], [["name", "Name the job and pretend dollars"], ["add", "Put the bus fare in"], ["ask", "Ask for one example"]], { weak: "name", gap: "add", draft: "ask" }, "Name the job, put the bus fare in, and ask for one example."),
        one("follow-up", "A draft budget has no example. What can a follow-up ask for?", ["One pretend example of a weekly cost", "A real password", "A guess with no numbers"], 0, "A follow-up can ask for the missing example."),
        fill("missing-detail", "A snack plan lists food at $20. The missing bus fare is $8. What is the new total?", 28, "$20 + $8 = $28.")
      ],
      check: [
        one("trusted-adult", "When should you ask a trusted adult about an AI money draft?", ["Before a real account, a signature, or a money choice", "Only after you paste a password", "Never, because AI decides"], 0, "A real account, a signature, or a money choice needs a trusted adult."),
        fill("hours-saved", "72 minutes were saved. How many hours is that?", 1.2, "72 ÷ 60 = 1.2 hours."),
        match("ai-roles", "Match each helper step to its meaning.", [["draft", "Start order"], ["adult", "Trusted adult"], ["decide", "Missing detail"]], [["make", "Name the job before the pretend numbers"], ["ask", "Ask before a real signature"], ["you", "Put a left-out number in"]], { draft: "make", adult: "ask", decide: "you" }, "Name the job first, ask a trusted adult before a real signature, and put a left-out number in."),
        one("short-follow", "The first draft is too long to use. What is a good follow-up?", ["Ask for a shorter version with the same numbers", "Paste a real password", "Use the long draft with no change"], 0, "A follow-up can ask for a shorter version with the same numbers."),
        bank("draft-word", "The first version AI writes is called a ____.", ["draft", "password", "receipt"], "draft", "The first version AI writes is a draft.")
      ]
    },
    7: {
      practice: [
        one("cost-or-revenue", "On the shop list, which item is a cost and which is revenue?", ["Paper is a cost. Print sales are revenue.", "Print sales are a cost. Paper is revenue.", "Both are the credit score."], 0, "A cost is money that goes out. Revenue is money that comes in."),
        fill("still-owed", "A loan is 8 payments of $25. Five payments are made. How much is still owed?", 75, "3 payments are left. 3 × $25 = $75."),
        match("cost-timing", "Match each shop cost to when it happens.", [["printer", "Used printer"], ["paper", "Paper"], ["rent", "Shop rent"]], [["once", "Paid once"], ["month", "Paid each month"], ["year", "Paid once a year"]], { printer: "once", paper: "month", rent: "year" }, "Some costs happen once. Some repeat."),
        one("price-rise", "The shop raises the print price and costs stay the same. What happens to profit?", ["Profit can go up", "Profit must go down", "The printer disappears"], 0, "A higher price can leave more profit when costs stay the same."),
        fill("price-back", "Revenue is $96 from 12 sales. What was the price of one sale?", 8, "$96 ÷ 12 = $8.")
      ],
      check: [
        one("stock-count", "A shop has 10 prints and sells 4. How many prints are left?", ["6", "4", "10"], 0, "10 − 4 = 6 prints left."),
        fill("break-even-gap", "Costs are $48. Seven cards at $6 bring in $42. How many more dollars are needed to cover the costs?", 6, "$48 − $42 = $6."),
        match("shop-words", "Match each shop word to its meaning.", [["sale", "One sale"], ["stock", "Items on hand"], ["left", "Amount left"]], [["price", "Money from that sale"], ["count", "What the shop can sell"], ["remain", "What is still on the shelf"]], { sale: "price", stock: "count", left: "remain" }, "A sale brings money in. Stock is what can be sold. The amount left is still on the shelf."),
        one("units-sold", "A shop sells 5 prints on Monday and 3 on Tuesday. How many prints is that?", ["8", "5", "3"], 0, "5 + 3 = 8 prints."),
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
        fill("wants-left", "Take-home is $300. Needs are $150 and savings are $60. How much is left for wants?", 90, "$300 − $150 − $60 = $90."),
        match("first-steps", "Match each first-paycheck step to its place.", [["read", "Read the stub"], ["plan", "Split take-home"], ["save", "Save a set amount"]], [["first", "First"], ["second", "Second"], ["third", "Third"]], { read: "first", plan: "second", save: "third" }, "Read the stub, split take-home, then save a set amount."),
        one("file-claim", "A covered phone crack happens. What should you file so the plan can help?", ["A claim", "A password", "A credit score"], 0, "A claim asks the plan to help with a covered loss."),
        bank("growth-compare", "Day 1 You and Week 8 You compares you with ____.", ["yourself", "a stranger", "a score promise"], "yourself", "The comparison is you against your own start.")
      ]
    }
  };
})();
