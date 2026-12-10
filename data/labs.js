/* Week 2 fictional credit report and Week 7 fictional 2025 Form 1040 lab (editable). All names, companies and numbers are made up. */
RLRA.creditReport = {
  owner: "Design Owl (fictional)",
  sections: [
    { name: "Personal information", what: "Who the report is about: name, addresses, employer. Check that every line is really you.",
      lines: [["Name", "Design Owl"], ["Address 1", "14 Riverbend Ct, Detroit, MI"], ["Address 2", "902 Palm Way, Tampa, FL"], ["Employer", "Riverside Bike Shop"]],
      q: "Design has never lived in Florida. Is something wrong here?", opts: [{ t: "Yes: Address 2 is an error. Dispute it.", ok: true, why: "A wrong address can be a mix-up or a sign someone used your name." }, { t: "No, everything is fine", ok: false, why: "Look again at Address 2." }] },
    { name: "Accounts", what: "Every credit account: cards (revolving) and loans (installment). Limit, balance and status.",
      lines: [["River Bank card", "Limit $1,000 · Balance $700 · Open"], ["Cardinal Auto Loan", "Borrowed $8,000 · Balance $6,200 · Open"], ["Lakeside Store Card", "Limit $500 · Balance $0 · Open"]],
      q: "These match Design's own records. Is anything here an error?", opts: [{ t: "No error: these are his real accounts", ok: true, why: "Right. Not everything on a report is a problem." }, { t: "Yes: the store card is an error", ok: false, why: "He opened it. It's his." }] },
    { name: "Payment history", what: "Month by month: on time, or late. This is the biggest part of a score (35%).",
      lines: [["River Bank card", "On time: 23 months · Late 30 days: March"], ["Cardinal Auto Loan", "On time: 18 months"], ["Design's proof", "Bank receipt: March card payment made on time"]],
      q: "Design has a receipt showing March was paid on time. What should he do?", opts: [{ t: "Dispute the late mark and send the receipt", ok: true, why: "Proof turns a mistake into a fix." }, { t: "Nothing, late marks can't change", ok: false, why: "Mistakes can be disputed." }] },
    { name: "Balances and utilization", what: "How much of your card limits you're using. Lower is better; many aim under 30%.",
      lines: [["Card balances", "$700 + $0 = $700"], ["Card limits", "$1,000 + $500 = $1,500"], ["Utilization", "About 47%"]],
      q: "Is 47% an error or a habit to fix?", opts: [{ t: "A habit to fix: pay it down", ok: true, why: "It's accurate, just high. Paying down the $700 lowers it." }, { t: "An error to dispute", ok: false, why: "The numbers are correct." }] },
    { name: "Inquiries", what: "Who checked your credit. Hard inquiries happen when you apply. Soft ones (like checking your own) don't hurt.",
      lines: [["Hard inquiry", "River Bank: card application (Design applied)"], ["Hard inquiry", "QuickCash Loans (Design never applied)"], ["Soft inquiry", "Design checked his own report"]],
      q: "Which one is a red flag?", opts: [{ t: "QuickCash Loans", ok: true, why: "He never applied. That could be identity theft." }, { t: "River Bank", ok: false, why: "He applied for that card." }, { t: "His own check", ok: false, why: "Checking your own report doesn't hurt." }] },
    { name: "Public records and collections", what: "Debts sent to a collector, and some public records. These can hurt a score for years.",
      lines: [["Collection", "Galaxy Gym · $240 · Unpaid"]],
      q: "Design never had a gym membership. What should he do?", opts: [{ t: "Dispute it with the credit bureau and the company", ok: true, why: "Not his debt, not his problem, once it's fixed." }, { t: "Pay it to make it go away", ok: false, why: "Don't pay a debt that isn't yours. Dispute it." }] }
  ]
};
/* Fictional 2025 Form 1040 — single, not a dependent, W-2 wages + 1099-INT interest, standard deduction, 2025 Tax Table.
   Sources: 2025 Form 1040 (irs.gov/pub/irs-prior/f1040--2025.pdf); 2025 Instructions for Form 1040 incl. Tax Table (irs.gov/pub/irs-pdf/i1040gi.pdf).
   'expect' = Bible v5.1 fixture, checked by tests/verify.mjs. */
RLRA.lab1040 = {
  profiles: {
    design: { name: "Design", wages: 48000, interest: 120, withheld: 4200, employer: "Riverside Bike Shop (fictional)", bank: "River Bank (fictional)", expect: { agi: 48120, taxable: 32370, tax: 3647, refund: 553 } },
    legacy: { name: "Legacy", wages: 56000, interest: 250, withheld: 5000, employer: "Keystone Studio (fictional)", bank: "Lakeside Credit Union (fictional)", expect: { agi: 56250, taxable: 40500, tax: 4625, refund: 375 } }
  },
  extraFixtures: [
    { name: "Jordan (mastery)", wages: 41000, interest: 60, withheld: 3000, expect: { agi: 41060, taxable: 25310, tax: 2801, refund: 199 } },
    { name: "Practice: owes", wages: 52000, interest: 0, withheld: 4000, expect: { agi: 52000, taxable: 36250, tax: 4115, refund: -115 } }
  ],
  officialRows: [[25300, 2801], [32350, 3647], [36250, 4115], [40500, 4625]],
  steps: [
    { line: "1a", label: "Wages (W-2, box 1)", key: "wages", src: "w2", help: "Find box 1 on the W-2." },
    { line: "1z", label: "Total wages", key: "wages", auto: true, help: "With one W-2 and nothing else, 1z = 1a." },
    { line: "2b", label: "Taxable interest (1099-INT, box 1)", key: "interest", src: "int", help: "Find box 1 on the 1099-INT." },
    { line: "9", label: "Total income", key: "agi", help: "Add line 1z and line 2b." },
    { line: "10", label: "Adjustments to income", key: "zero", auto: true, help: "None in this lab." },
    { line: "11a", label: "Adjusted gross income (AGI)", key: "agi", help: "Line 9 minus line 10." },
    { line: "12e", label: "Standard deduction (single, 2025)", key: "std", src: "std", help: "Open the standard deduction card." },
    { line: "13a–13b", label: "QBI and Schedule 1-A deductions", key: "zero", auto: true, help: "None in this lab." },
    { line: "14", label: "Total deductions", key: "std", auto: true, help: "12e + 13a + 13b." },
    { line: "15", label: "Taxable income", key: "taxable", help: "Line 11a minus line 14." },
    { line: "16", label: "Tax (2025 Tax Table, Single column)", key: "tax", src: "table", help: "Find the row that contains line 15. Read the Single column." },
    { line: "24", label: "Total tax", key: "tax", auto: true, help: "No credits or other taxes in this lab, so 24 = 16." },
    { line: "25a", label: "Federal tax withheld (W-2, box 2)", key: "withheld", src: "w2", help: "Find box 2 on the W-2." },
    { line: "33", label: "Total payments", key: "withheld", auto: true, help: "Only withholding in this lab." },
    { line: "34 / 35a", label: "Refund (line 33 minus line 24)", key: "refund", help: "If 33 is bigger than 24, the difference is your refund." }
  ]
};
