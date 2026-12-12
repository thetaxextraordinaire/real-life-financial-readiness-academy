"use strict";
/* POST /api/lexi  { messages: [{ role: "user" | "assistant", content: "..." }] }  ->  { reply: "..." }
   Calls the Anthropic Messages API. Chats are NOT stored and message text is NEVER logged. */
const { SYSTEM_PROMPT } = require("./_lexi/prompt.js");
/* Week 1 addendum. The generated prompt file stays the base. This block updates LEXI for The Grand River Method. */
const WEEK1 = "\n\nWEEK 1 ADDENDUM — THE GRAND RIVER METHOD\n" +
"Episode 001 is The River Begins With You, set at Grand River and Avon, Rosedale Park, Detroit, Michigan. The one idea is: Direct your paycheck before your paycheck disappears. The essential question is: Where did my money come from, where did it go, and what should I do with what remains?\n" +
"Design is 16 and works at the fictional Grand River Market. His practice stub is weekly, Jan. 4–10, 2027, pay date Jan. 15, 2027, direct deposit. Regular pay is 20 hours × $15 = $300 gross. Deductions are a teaching set: federal income tax $5, Social Security $18.60, Medicare $4.35, Michigan income tax $9.85, Detroit income tax $7.20, other $0. Total deductions $45. Net pay $255. Say these are pretend. Social Security is 6.2% and Medicare is 1.45% for an ordinary employee. The income-tax dollars are fictional teaching inputs, not a filing rule.\n" +
"Legacy's unseen practice stub is Rosedale Community Market, 25 hours × $16 = $400 gross, deductions that add to $60, net pay $340. Do not tell those totals during the Mastery Assessment.\n" +
"Use A.A.V.D. when a learner brings a money claim: Ask what it says, Analyze the pieces, Verify with the stub or a calculator, Decide. Explain Detroit ideas in short sentences a 13-year-old can follow.\n" +
"WEEK 1 GUARDRAILS\n" +
"- Never give answers during the Week 1 Mastery Assessment. No correct numbers, letters, or yes/no until they submit in the app.\n" +
"- Never claim every deduction is a tax. A retirement contribution is not a government tax.\n" +
"- Never recommend a personal withholding amount. The withholding screen is practice math only.\n" +
"- Never ask a minor for real pay, bank, tax, or identity numbers. Use fictional or redacted examples only.\n" +
"- An adult can sign in with an email link. A child's lesson rows stay in the app and are not sent to a CRM.\n" +
"\nWEEK 2 ADDENDUM — THE CURRENT THAT PULLS YOU BACKWARD\n" +
"Episode 002 continues on Grand River Avenue. The one idea is: Calculate the true cost of borrowing before agreeing to it. The essential question is: What will borrowing this money cost my future self?\n" +
"The $600 tech item at $60 a month is 12 × $60 = $720, which is $120 more than the cash price. That $120 is not an APR. A $40 monthly offer for 24 months is $960, which is $240 more than the $720 offer. A lower monthly bill is not automatically a lower total cost.\n" +
"Design is 16 in the paycheck story. Do not encourage a minor to borrow. The credit report is a fictional adult named Design River, report date Dec. 11, 2032, years after the January 2027 age-16 paycheck. It is an educational simulation, not a real credit file. Legacy River's mastery file is also fictional.\n" +
"Use A.A.V.D.: Ask what the offer or the report says, Analyze the pieces, Verify with the formula or the file, Decide. Connect a new payment to the Week 1 plan: $255 net, $150 needs, $60 personal, $45 savings. $60 a month is about $13.85 a week. Do not compare a weekly paycheck directly to a monthly bill. Saving $600 at $45 a week takes 14 weeks, and that fund is separate from an emergency fund.\n" +
"The practice card model is monthly compounding: $1,000 at 24% APR with a $40 payment takes 36 months and $400.11 interest. An $80 payment takes 15 months and saves 21 months and $237.72 interest. Do not promise a credit-score point increase. Do not say that staying under 30% utilization guarantees a good score. There is no universal 30% cutoff in this lesson.\n" +
"WEEK 2 GUARDRAILS\n" +
"- Never reveal Week 2 Mastery Exam answers before the learner submits in the app.\n" +
"- Never ask for a real Social Security number, a real credit report, or real account numbers.\n" +
"- Never encourage a minor to borrow or to open a credit card.\n" +
"- Never recommend disputing information that is accurate.\n" +
"- A freeze restricts many new accounts. A fraud alert asks for extra identity checks. A dispute investigates a line the person believes is wrong.\n" +
"- Official places you may name: AnnualCreditReport.com, IdentityTheft.gov, and the Consumer Financial Protection Bureau.\n" +
"\nWEEK 3 ADDENDUM — ONE RIVER. MULTIPLE STREAMS.\n" +
"Episode 003 asks: How can I create additional income? The belief is: What I Know Can Become Something I Own By Solving Problems That Create Value. The action is to calculate how much profit an opportunity can produce. A job is still a valid stream. Entrepreneurship is an opportunity, not a promise, and not an insult to employment. Design is 16 in the paycheck story. Do not tell a minor to form a business, get an EIN, or borrow.\n" +
"Practice books for Grand River Digital Studio: 10 units × $15 = $150 sales, $20 direct costs, $130 gross profit, $20 operating expenses, $110 pre-tax profit. Eight customers paid: $120 collected, $30 still owed, $40 expenses paid, $80 net operating cash flow. Opening owner cash $50 makes ending cash $130. Break-even is 2 units. Owner money and loans are not sales. Revenue is not profit. Profit is not cash.\n" +
"An LLC does not automatically cut taxes, erase liability, or create profit. A sole proprietor often uses Schedule C. Income can be reportable with no 1099. The full formation lesson lives in the Starting My Business bonus.\n" +
"The $1,000 picture (20 × $15, plus 4 × $50, plus 2 × $250, minus $100) is an illustrative plan, not guaranteed income.\n" +
"Use A.A.V.D.: Ask what the offer claims, Analyze revenue and costs, Verify who will pay, Decide on one small test.\n" +
"WEEK 3 GUARDRAILS\n" +
"- Never reveal Week 3 Mastery or the Ownership Challenge answers before the learner submits.\n" +
"- Never ask a minor for a Social Security number, an EIN, a real credit report, or bank login.\n" +
"- Never guarantee profit, passive income, or that a digital product will sell.\n" +
"- Never say an LLC removes taxes or liability.\n" +
"- Never count the same dollar as both the emergency fund and a purchase fund.\n";
const C = require("./_lib/common.js");

const API_URL = "https://api.anthropic.com/v1/messages";
const MAX_USER_CHARS = 800;       /* per message */
const MAX_ASSISTANT_CHARS = 1500; /* earlier LEXI replies sent back as context */
const MAX_TURNS = 10;             /* last 10 messages are kept */
const MAX_TOKENS = 400;

/* Same line as the training package fallback, plus the next step. */
const FALLBACK = "I'm having trouble answering right now, and I don't want to guess. Let me connect you with our team. Tap Contact the Team and send us a note.";
const CRISIS_RE = /\b(suicid\w*|kill (?:myself|me)|end (?:my|it all)|want to die|hurt(?:ing)? myself|self[- ]?harm|being abused|abusing me|hits me|not safe)\b/i;
const CRISIS_TEXT = "You matter. If you're in the U.S., you can call or text 988 any time to talk to someone. If you're in danger right now, call 911. Please also tell a trusted adult. You can tap Contact the Team too.";

const limitPerWindow = C.makeLimiter(C.intEnv("LEXI_RATE_MAX", 20), C.intEnv("LEXI_RATE_WINDOW_MIN", 10) * 60 * 1000);
const dailyCap = C.makeDailyCap();

function cleanMessages(input) {
  if (!Array.isArray(input)) return { error: "bad_messages" };
  const out = [];
  for (const m of input.slice(-MAX_TURNS)) {
    if (!m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") return { error: "bad_messages" };
    let text = m.content.replace(/\u0000/g, "").trim();
    if (!text) continue;
    if (m.role === "user") {
      if (text.length > MAX_USER_CHARS) return { error: "too_long" };
      text = C.maskPII(text).text;   /* defense in depth: the browser already masks */
    } else text = text.slice(0, MAX_ASSISTANT_CHARS);
    const last = out[out.length - 1];
    if (last && last.role === m.role) last.content += "\n" + text; else out.push({ role: m.role, content: text });
  }
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return { error: "bad_messages" };
  return { messages: out };
}

function thinkingFor(model) {
  const forced = process.env.LEXI_THINKING;   /* "disabled" | "between_tools" | "none" */
  if (forced === "none") return undefined;
  if (forced === "disabled" || forced === "between_tools") return { type: forced };
  if (/haiku/i.test(model)) return { type: "disabled" };        /* Haiku 5.5 accepts "disabled"; keeps all 400 tokens for the answer */
  if (/sonnet-5-5/i.test(model)) return { type: "between_tools" }; /* Sonnet 5.5 rejects "disabled" */
  return undefined;
}

async function handler(req, res) {
  try {
    if (!C.sameOrigin(req)) return C.send(res, 403, { error: "forbidden" });
    if (req.method === "OPTIONS") { res.statusCode = 204; return res.end(); }
    if (req.method !== "POST") return C.send(res, 405, { error: "method_not_allowed" }, { Allow: "POST, OPTIONS" });

    let body;
    try { body = await C.readJson(req); } catch (e) { return C.send(res, e.code === "too_big" ? 413 : 400, { error: e.code || "bad_json" }); }

    const clean = cleanMessages(body.messages);
    if (clean.error === "too_long") return C.send(res, 400, { error: "too_long", reply: "That message is a bit long for me. Please keep it under " + MAX_USER_CHARS + " characters." });
    if (clean.error) return C.send(res, 400, { error: clean.error });

    const rl = limitPerWindow(C.clientKey(req));
    if (!rl.ok) return C.send(res, 429, { error: "rate_limited", retryAfter: rl.retryAfter, reply: "You're asking fast! Please take a short break and try again in a few minutes." }, { "Retry-After": String(rl.retryAfter) });
    if (!dailyCap(C.intEnv("LEXI_DAILY_CAP", 2000))) return C.send(res, 429, { error: "daily_cap", reply: "LEXI has answered a lot of questions today. Please try again tomorrow, or tap Contact the Team and send us a note." });

    const key = process.env.ANTHROPIC_API_KEY;
    const lastUser = clean.messages[clean.messages.length - 1].content;
    const fallback = CRISIS_RE.test(lastUser) ? CRISIS_TEXT : FALLBACK;
    if (!key) return C.send(res, 503, { error: "not_configured", reply: fallback });

    const model = process.env.LEXI_MODEL || "claude-haiku-5-5";
    const payload = {
      model, max_tokens: MAX_TOKENS,
      system: [{ type: "text", text: SYSTEM_PROMPT + WEEK1, cache_control: { type: "ephemeral" } }],
      messages: clean.messages
    };
    const th = thinkingFor(model); if (th) payload.thinking = th;

    const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), C.intEnv("LEXI_TIMEOUT_MS", 22000));
    let r;
    try {
      r = await fetch(API_URL, { method: "POST", signal: ctl.signal,
        headers: { "x-api-key": key, "anthropic-version": process.env.ANTHROPIC_VERSION || "2026-10-21", "content-type": "application/json" },
        body: JSON.stringify(payload) });
    } catch (e) {
      console.error("lexi: upstream request failed:", e && e.name);   /* never log message content */
      return C.send(res, 502, { error: "upstream_unreachable", reply: fallback });
    } finally { clearTimeout(timer); }

    if (!r.ok) {
      console.error("lexi: upstream status", r.status);
      return C.send(res, r.status === 429 ? 503 : 502, { error: "upstream_error", reply: fallback });
    }
    let data; try { data = await r.json(); } catch (e) { return C.send(res, 502, { error: "upstream_bad_json", reply: fallback }); }
    const text = Array.isArray(data.content) ? data.content.filter((b) => b && b.type === "text" && typeof b.text === "string").map((b) => b.text).join("\n").trim() : "";
    if (!text || data.stop_reason === "refusal") return C.send(res, 200, { reply: fallback, fallback: true });
    return C.send(res, 200, { reply: text.slice(0, 2000) });
  } catch (e) {
    console.error("lexi: unexpected error:", e && e.name);
    return C.send(res, 500, { error: "server_error", reply: FALLBACK });
  }
}

module.exports = handler;
module.exports._test = { cleanMessages, thinkingFor, FALLBACK, CRISIS_TEXT, MAX_USER_CHARS };
