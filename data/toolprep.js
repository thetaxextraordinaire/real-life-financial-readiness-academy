/* Why, then how, before every calculator. Definitions only. Not quiz answers. */
(function () {
  const p = (whyTitle, why, story, howTitle, bits, example, take, visual) => ({ whyTitle, why, story, howTitle, bits, example, take, visual });
  RLRA.toolPrep = {
    emergency: p(
      "Why save for a surprise",
      "An emergency fund is money saved only for surprises, like a car repair or losing a job.",
      "Design's phone breaks. The repair costs $300. With $300 saved, he pays and keeps going. With $0 saved, he has to borrow or go without the phone.",
      "How the emergency fund tool works",
      [["Monthly must-pay bills", "Rent, food, and the other bills you must pay. Design's example is $1,000."], ["Months to cover", "How many months of those bills you want saved. Many people use 3 to 6. Design's example is 3."], ["Already saved", "Money already set aside. Design's example is $500."], ["Saving per week", "What you can add each week. Design's example is $50."]],
      "$1,000 × 3 months = $3,000. He already has $500, so he still needs $2,500. At $50 a week, that is 50 weeks.",
      "The target is the cushion. The weekly amount shows how long it takes to get there.",
      "phone"
    ),
    emharbor: p(
      "Why plan for a surprise bill",
      "An emergency fund is money saved only for surprises, so a repair does not become a new debt.",
      "A $2,400 repair hits. Design has $1,000 saved, so he is $1,400 short. A cushion would have covered more of it.",
      "How the emergency harbor tool works",
      [["Must-pay costs a month", "The example starts at $2,000."], ["Months to cover", "The example uses 3 months. People often use 1, 3, or 6."], ["Already saved", "The example starts at $1,000."], ["Saving each month", "The example adds $250 a month."]],
      "$2,000 × 3 = $6,000. With $1,000 saved, $5,000 is still needed. At $250 a month, that is 20 months.",
      "Insurance can help with some losses. It does not replace money you set aside."
    ),
    b503020: p(
      "Why give every dollar a job",
      "A 50/30/20 plan splits take-home pay into needs, wants, and savings before you spend it.",
      "Design's take-home pay is $640. If he spends it with no plan, the money is gone before the next bill.",
      "How the 50/30/20 tool works",
      [["Take-home pay", "The money that actually reaches you. Design's example is $640."]],
      "$640 × 0.50 = $320 for needs. $640 × 0.30 = $192 for wants. $640 × 0.20 = $128 for savings. $320 + $192 + $128 = $640.",
      "Needs, wants, and savings should add up to take-home pay. This is a practice plan, not a rule you must follow."
    ),
    netpay: p(
      "Why check a pay stub",
      "Gross pay is what you earn. Net pay is what you take home after deductions.",
      "Design works 40 hours at $20. That is $800 gross. $160 comes out. He takes home $640.",
      "How the pay stub check works",
      [["Pay per hour", "The example starts at $20."], ["Hours", "The example starts at 40."], ["Taxes and deductions", "The example starts at $160."]],
      "40 × $20 = $800 gross. $800 − $160 = $640 net.",
      "If the stub's net does not match this math, ask payroll."
    ),
    credit: p(
      "Why read a credit report",
      "A credit report is a file about how you have borrowed and paid. Read each part before you trust it.",
      "Design opens a pretend report and looks for a loan he never opened.",
      "How this report is built",
      [["Sections", "The pretend report has six parts. Each part has a short meaning."], ["The error", "One line in each part does not belong. You spot it."]],
      "Read the section, then tap the line that does not belong. The report uses pretend names only.",
      "In real life, get free reports at AnnualCreditReport.com. This practice never uses a real Social Security number."
    ),
    f1040: p(
      "Why practice a tax form",
      "Form 1040 is the form people use to figure the federal income tax for the year. This lab is a training copy.",
      "Design has a pretend W-2 and a pretend 1099-INT. The lab copies those numbers onto the form.",
      "How the practice form works",
      [["Each line", "You enter the number from the pretend paper, or watch it fill in."], ["The tax table", "Tax comes from a table, not a guess."]],
      "The lab uses one pretend worker, the single filing status, and the practice numbers on the papers.",
      "There is no file or send button. This is practice only."
    ),
    builder: p(
      "Why build a tiny tool",
      "A first version does one job: put in pay, take out deductions, and show what is left.",
      "Design's pretend app once showed the wrong net pay. He tests it before he trusts it.",
      "How the builder works",
      [["Name", "Give the pretend app a name."], ["Amounts", "Add at least two months of pretend dollars."], ["Tests", "Try a normal number, an edge, and a bad entry."]],
      "The practice goal is a tool that subtracts deductions from gross pay.",
      "Use pretend numbers only. Never type a real Social Security number."
    )
  };
})();
