/* Single source for the eight episode titles and the three things each week teaches.
   Loaded last so later week files cannot leave a different title on screen. */
(function () {
  const R = window.RLRA;
  R.overview = [
    { n: 1, short: "Paycheck", title: "The River Begins With You", outcomes: ["Read your money story.", "Give every dollar a job.", "Find one money leak."] },
    { n: 2, short: "Credit", title: "The Current That Pulls You Backward", outcomes: ["Read borrowing terms.", "Calculate the real cost.", "Make a safer borrowing decision."] },
    { n: 3, short: "Business", title: "One River. Multiple Streams.", outcomes: ["Discover your valuable skill.", "Create a simple offer.", "Know what you really keep."] },
    { n: 4, short: "Housing", title: "What Lies Beneath the Surface", outcomes: ["See the full price of living.", "Compare renting and owning.", "Test what you can afford."] },
    { n: 5, short: "Protection", title: "When the Storm Comes", outcomes: ["Know what protection does.", "Understand coverage costs.", "Prepare before a surprise."] },
    { n: 6, short: "Opportunity", title: "The Bridge to Opportunity", outcomes: ["Explain the value you bring.", "Read terms before signing.", "Calculate the real opportunity."] },
    { n: 7, short: "Taxes", title: "What Happens at the Dam?", outcomes: ["Follow the money.", "Understand different tax responsibilities.", "Plan for what you may owe."] },
    { n: 8, short: "AI/Architect", title: "Become the Architect of Your River", outcomes: ["Choose one problem to solve.", "Build and test with AI.", "Map your next 90 days."] }
  ];
  R.overview.forEach((row) => {
    const w = R.weeks && R.weeks[row.n - 1];
    if (!w) return;
    w.title = row.title;
    w.short = row.short;
    w.outcomes = row.outcomes.slice();
  });
  R.bonusShort = { fafsa: "FAFSA", business: "Stream", estate: "Inherit", ai: "Engine" };
})();
