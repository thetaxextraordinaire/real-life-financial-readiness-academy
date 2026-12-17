/* RLRA tryout — core content (editable). Source: RLRA Product Bible v5.1. All money is pretend. */
window.RLRA = window.RLRA || {};
RLRA.config = {
  version: "Tryout preview · v5.3 · Dec 2026",
  feedbackUrl: "https://www.vouchfully.com/form/9fdfbd11-3225-42ed-898b-a2a2ded375b6", /* Adriane, Dec 9 (t261) */
  soundDefault: false,
  storageKey: "rlra_tryout_v1",   /* kept so testers keep their progress; the saved data carries its own schema version */
  schemaVersion: 2,               /* bump when the SHAPE of saved progress changes; js/store.js migrates older versions */
  masteryTarget: 80,              /* approved 80% bar for Knowledge Checks and Captain's Challenges */
  days: 56,                       /* 8 weeks x 7 daily lessons */
  historyMax: 120,                /* Back-button history depth */
  maxLen: { name: 20, line: 90, ask: 120, note: 240, log: 160, appName: 30, comment: 280 }
};
/* One place for developer-facing logging. User-facing problems are shown on screen by the engine. */
RLRA.log = { warn: function () { try { console.warn.apply(console, ["[RLRA]"].concat([].slice.call(arguments))); } catch (e) { /* console unavailable */ } },
  error: function () { try { console.error.apply(console, ["[RLRA]"].concat([].slice.call(arguments))); } catch (e) { /* console unavailable */ } } };
RLRA.art = { lexi: "art/lexi.webp?v=5.7.0", design: "art/design.webp?v=5.7.0", legacy: "art/legacy.webp?v=5.7.0" };

RLRA.lanes = [
  { id: "money", name: "Money Ready", project: "My Money Management System", proof: "Budget, savings target, spending tracker, emergency response" },
  { id: "tax", name: "Tax Ready", project: "My Tax Readiness System", proof: "Paycheck decoder, pretend tax records tracker, document checklist, routine" },
  { id: "systems", name: "Systems Ready", project: "My Personal Operating System", proof: "Calendar, goal tracker, repeatable workflow, review routine" },
  { id: "protection", name: "Protection Ready", project: "My Protection Plan", proof: "Risk inventory, response checklist, protection comparison" },
  { id: "legacy", name: "Legacy Ready", project: "My Legacy Blueprint", proof: "Purpose, pretend ownership list, document questions, family conversation" },
  { id: "ai", name: "AI Ready", project: "My AI Wingman Toolkit", proof: "Verified prompt library, privacy rules, research workflow, prototype blueprint" }
];

/* 16 age ranges in 6 groups (Bible Part 10.4) */
RLRA.groups = [
  { id: 0, name: "Foundation", ages: [13, 18, 23], scale: "first-job money", who: "you and your first money moves" },
  { id: 1, name: "Independence", ages: [28, 33, 38], scale: "household money", who: "your household" },
  { id: 2, name: "Growth", ages: [43, 48, 53], scale: "peak-earning money", who: "your family and your future" },
  { id: 3, name: "Transitions", ages: [58, 63, 68], scale: "retirement-planning money", who: "the switch to retirement" },
  { id: 4, name: "Preservation", ages: [73, 78, 83], scale: "fixed-income money", who: "protecting what you built" },
  { id: 5, name: "Living Legacy", ages: [88], scale: "legacy money", who: "the people who come after you" }
];
RLRA.stageTitles = { 13: "My First Paycheck", 18: "My First Major Financial Opportunity", 23: "Moving Out on My Own", 28: "Building a Family and Buying a Home", 33: "Starting a Business", 38: "Making More but Keeping Less", 43: "Designing My Second Half", 48: "Closing the Retirement Gap", 53: "What Happens to My Business?", 58: "Preparing for Retirement", 63: "Replacing My Paycheck", 68: "Protecting What I Built", 73: "Teaching the Next Generation", 78: "Getting My Affairs in Order", 83: "Maintaining Independence and Dignity", 88: "My Life Is My Legacy", 93: "My Life Is My Legacy" };
/* 16 age ranges (Adriane, Dec 9, t261). Each range is stored as its first age. */
RLRA.ages = [13, 18, 23, 28, 33, 38, 43, 48, 53, 58, 63, 68, 73, 78, 83, 88];
RLRA.ageLabel = (a) => a == null ? "" : a >= 88 ? "88–93+" : a + "–" + (a + 4);
RLRA.motto = "EARN. KEEP. GROW. PROTECT.";
RLRA.mindset = "Find the Leak. Fix the Plan. Build the Legacy.";
RLRA.titles = { pregame: "Every River Has a Beginning", pregameFull: "Pre-Game · Every River Has a Beginning", gradFull: "Graduation · Ownership and Legacy — The End Is Only the Beginning", pregameSo: "So You Can See Where You're Going, Why It Matters, and Who You'll Become",
  grad: "Ownership and Legacy — The End Is Only the Beginning", gradSo: "So You Can See How Far You've Come and Keep Building What Lasts" };
RLRA.disclaimer = { title: "Educational purposes only", lines: [
  "The Real Life Readiness Academy gives general education only. It is not legal, tax, financial, insurance or investment advice.",
  "You use the Academy at your own risk. You release Building Wealth and Legacy With AI, Being the Change LLC, Adriane Mayes and Enyka Gaines from liability for decisions you make from it.",
  "For your own situation, talk with a qualified professional." ] };

/* Book quotes by the co-authors (permission given Dec 8). Page = book page. No famous-person quotes. */
RLRA.quotes = {
  wealthGap: { by: "Adriane Mayes", page: 10, text: "The wealth gap is not a talent gap. It is an information gap and information can be changed." },
  mindset: { by: "Enyka Gaines", page: 20, text: "Every wealth journey begins with mindset, not money. If mindset is broken, the money will leak. If the mindset is strong, even five cents can turn into a blueprint to build upon." },
  knowBetter: { by: "Enyka Gaines", page: 28, text: "When you know better, you build better. Let’s build together." },
  preparation: { by: "Adriane Mayes", page: 33, text: "Your preparation is never wasted. Every credential, every detour, every season when you showed up without an audience - it was all building the person who could answer the call when it actually comes." },
  house: { by: "Enyka Gaines", page: 40, text: "Your house is more than a roof. It is leverage. It is generational stability. Fight for it like it matters - because it does." },
  giving: { by: "Enyka Gaines", page: 55, text: "Giving is not optional in a wealth journey. It is alignment. And when you build a nonprofit structure around your generosity, that legal structure allows you to serve, sustainably and powerfully - long after you are gone." },
  documentation: { by: "Adriane Mayes", page: 60, text: "The person you trust with your documentation is the person you trust with your freedom. Choose them with the same seriousness you would choose a partner." },
  credit: { by: "Enyka Gaines", page: 66, text: "Your credit score is built on habits, not luck. And habits can be changed in ninety days if you are intentional. Start today." },
  practical: { by: "Enyka Gaines", page: 77, text: "I did not come to AI because I was technical. I came because I was practical. It saved $440 a month for a woman who bakes cakes. What could it save for you?" },
  expert: { by: "Adriane Mayes", page: 91, text: "AI does not replace the expert. It makes the expert more efficient." },
  rulebook: { by: "Adriane Mayes", page: 103, text: "Sports helped get me the degree. The degree got me in the room. What I did in the room was up to me. Nobody hands you the rulebook. You have to know enough to ask for it." },
  map: { by: "Enyka Gaines", page: 114, text: "Everything hard you walk through becomes someone else’s map. Your story is not just yours - it belongs to everyone who needs to see that it is possible to pass that way and keep on moving." },
  leak: { by: "Adriane Mayes", page: 121, text: "Find the leak. Fix the plan. Build the legacy." },
  victorious: { by: "Adriane Mayes", page: 120, text: "I can. I will. I am victorious. Let’s go!" }
};

/* The 12-question Real Life Readiness Check (RLRC-12 v1). Wrong choices and "I'm not sure yet" approved Dec 8. */
RLRA.questions = [
  { id: 1, lane: "money", type: "num", q: "You have $500. You spend $125 on food, $75 on transportation and $100 on bills. How much money is left?" },
  { id: 2, lane: "money", type: "one", q: "You have $200. A $150 bill is due tomorrow. You also want a $180 item. What should you do?", opts: ["Buy the $180 item now and pay the bill later", "Pay the bill and keep $50", "Skip the bill this month", "I'm not sure yet"] },
  { id: 3, lane: "tax", type: "one", q: "True or false: Gross pay is your pay before anything is taken out.", opts: ["True", "False", "I'm not sure yet"] },
  { id: 4, lane: "tax", type: "num", q: "You earn $600. Taxes are $90 and other deductions are $30. What is your take-home (net) pay?" },
  { id: 5, lane: "systems", type: "many", q: "Which tools help you stay organized? Tap all that apply.", opts: ["A calendar", "A bill tracker", "A secure folder for important papers", "A sticky note with all your passwords on it"] },
  { id: 6, lane: "systems", type: "order", q: "You get a bill that doesn't look right. Tap the steps in the order you would do them.", opts: ["Confirm the correct amount", "Pay the amount you checked", "Contact the company using its official phone number or website", "Read the bill carefully"] },
  { id: 7, lane: "protection", type: "one", q: "True or false: Insurance pays for every kind of loss.", opts: ["True", "False", "I'm not sure yet"] },
  { id: 8, lane: "protection", type: "one", q: "A text that says it's from your bank asks for your password. What should you do?", opts: ["Reply with your password", "Tap the link in the text", "Contact your bank yourself using the number on your card or its official website", "I'm not sure yet"] },
  { id: 9, lane: "legacy", type: "one", q: "True or false: Legacy is only for rich people.", opts: ["True", "False", "I'm not sure yet"] },
  { id: 10, lane: "legacy", type: "many", q: "Which actions help build a legacy? Tap all that apply.", opts: ["Write down family stories", "Teach a skill to someone", "Organize important records", "Keep family plans a secret from everyone"] },
  { id: 11, lane: "ai", type: "one", q: "True or false: AI always gives correct answers.", opts: ["True", "False", "I'm not sure yet"] },
  { id: 12, lane: "ai", type: "one", q: "Which prompt gives AI the clearest job for making a budget?", opts: ["\"Make me a budget.\"", "\"Help me with money.\"", "\"Act as a budget coach. Make a one-month budget for a pretend teen who earns $400 a month and spends $150 on food and $50 on bus fare. Show it as a table.\"", "\"Tell me how to get rich.\""] }
];
RLRA.bands = [[0, 5, "Opportunity to Grow"], [6, 8, "Developing Readiness"], [9, 10, "Building Momentum"], [11, 12, "Strong Foundation"]];

/* LEXI prewritten library (Bible 6.9) */
RLRA.lexi = {
  welcomeBack: "Welcome back, {name}! You were on {step}. Ready to keep going?",
  quiet: "This part is all you. I'll be right here when you're done.",
  notYet: "Not yet, and that's okay. Look at the hint and try again.",
  gotIt: "You got it.",
  private: "Let's keep that private. Use pretend numbers here. Never share real account numbers or passwords online.",
  bigDecision: "That's a big real-life decision. Talk with a trusted adult or a qualified professional. I can help you write your questions.",
  under18: "At your age, a parent or guardian needs to be part of this. Want a list of questions to bring them?",
  safety: "I'm an AI, so I can't help with this the way a person can. Please talk to a trusted adult right now. If you're in danger, call 911. You can also call or text 988.",
  weekDone: "Episode done! I Can. I Will. I Am Victorious."
};
RLRA.help = [
  { q: "What do I do next?", a: "Read the bold line near the bottom. It tells you the one thing to do on this screen. Then tap the big black button." },
  { q: "Is this real money?", a: "No. Everything here is pretend. Never type real account numbers, passwords or your full name." },
  { q: "I feel upset or unsafe", a: "I'm an AI, so I can't help with this the way a person can. Please talk to a trusted adult right now. If you're in danger, call 911. You can also call or text 988." }
];

/* LEXI's six modes (Week 2 production bible Part 8). In the tryout these are rules for prewritten responses, not live AI. */
RLRA.lexiModes = { teach: "Teaching", opening: "Teaching", kc: "Coaching", choice: "Simulation", calc: "Simulation", credit: "Simulation", leak: "Simulation", baseline: "Assessment", quiz: "Assessment", challenge: "Assessment", reflect: "Reflection", calm: "Reflection", rules: "Builder", builder: "Builder", lexi: "Coaching" };
RLRA.lexiRules = ["Use the You vs. You framework and the river analogy.", "Adapt to the learner's life stage. No shame.", "Never promise score increases, aid eligibility, approval, forgiveness or outcomes.", "Never request Social Security numbers, passwords, tax returns or account numbers.", "Use fictional examples and point to official sources or qualified professionals.", "Assessment mode: no hints or feedback before submission.", "Builder mode uses only the learner's confirmed responses."];
