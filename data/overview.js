/* The public 8-week map. Loaded last so Home, Journey, Stop, Learn, and Daily cards use one order. */
(function () {
  const R = window.RLRA;
  R.overview = [
    { n: 1, short: "Money", title: "Money: Paystub and Paycheck", outcomes: ["Tell active pay from passive pay.", "Read a pay stub and a paycheck.", "Find gross pay, deductions, and net pay."] },
    { n: 2, short: "Taxes", title: "Taxes: The Dam and the Forms", outcomes: ["See withholding as a gate.", "Walk through I-9, W-4, MI-W4, and DW-4.", "Find take-home pay."] },
    { n: 3, short: "Systems", title: "Systems: Channels and Credit", outcomes: ["Give each dollar a job.", "Read a pretend credit report.", "Spot an error and a utilization leak."] },
    { n: 4, short: "Estate", title: "Estate Planning: The Bridge", outcomes: ["Name a will and a beneficiary.", "Know where important papers are kept.", "Ask a trusted adult the right questions."] },
    { n: 5, short: "Insurance", title: "Insurance: The Protection Wall", outcomes: ["Tell a premium from a deductible.", "Compare two pretend plans.", "See what coverage does and does not pay."] },
    { n: 6, short: "AI", title: "AI: The Engine", outcomes: ["Give AI a clear job.", "Keep private numbers out.", "Check the answer before you use it."] },
    { n: 7, short: "Business", title: "Business: Build Your Own Channel", outcomes: ["Find profit from revenue and costs.", "Compare two pretend loans.", "See how credit changes borrowing."] },
    { n: 8, short: "River", title: "Put It All Together", outcomes: ["Use all six topics on one paycheck.", "Retake the same 12 questions.", "Compare Day 1 You with Week 8 You."] }
  ];
  const daily = {
    1: ["Where money comes from", "Read the stub", "Where you live and work", "Check the hours", "Give every dollar a job", "Save on purpose", "You vs You"],
    2: ["The dam", "Withholding", "Form W-4", "Michigan and Detroit", "Take-home pay", "Keep the papers", "You vs You"],
    3: ["Give dollars a job", "Money channels", "Read the report", "Credit use", "Spot the error", "Hard and soft looks", "You vs You"],
    4: ["The bridge", "What a will is", "Beneficiary", "A trusted helper", "Where papers live", "Family questions", "You vs You"],
    5: ["The wall", "Premium", "Deductible", "Coverage", "Two plans", "After a repair", "You vs You"],
    6: ["The engine", "A clear prompt", "Private info", "Check the math", "A safer prompt", "You decide", "You vs You"],
    7: ["Your channel", "Revenue and costs", "Profit", "Break-even", "Cost of borrowing", "Credit and loans", "You vs You"],
    8: ["One river", "First paycheck", "Tax held back", "Credit use", "A protection choice", "Check the helper", "You vs You"]
  };
  R.overview.forEach((row) => {
    const w = R.weeks && R.weeks[row.n - 1];
    if (!w) return;
    w.title = row.title;
    w.short = row.short;
    w.topic = row.title;
    w.outcomes = row.outcomes.slice();
    w.daily = daily[row.n].slice();
    if (R.lessons && R.lessons[row.n]) {
      R.lessons[row.n].title = row.title;
      R.lessons[row.n].short = row.short;
    }
  });
  R.bonusShort = { fafsa: "FAFSA", business: "Stream", estate: "Inherit", ai: "Engine" };
})();
