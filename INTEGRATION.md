# Live LEXI: how to merge it into the app

This folder adds two things to the Academy app, without touching the lessons:

1. **Ask LEXI**, a separate chat that uses the Claude API (floating button + full chat screen).
2. **Contact the Team**, a short form that emails thetaxextraordinaire@gmail.com.

In-lesson LEXI lines stay prewritten. The chat is hidden during the 12 questions, Knowledge Checks and Captain's Challenges.

## 1. Copy these files (site is static at the repository root)

| From (this folder) | To (repository root) |
|---|---|
| `client/lexi-live.css` | `css/lexi-live.css` |
| `client/lexi-live.js` | `js/lexi-live.js` |
| `api/` (whole folder: `lexi.js`, `contact.js`, `_lib/`, `_lexi/`) | `api/` |
| `package.json` | `package.json` (no runtime dependencies; Playwright is only for tests) |
| `vercel.json` | `vercel.json` |
| `content/` and `scripts/` | `content/` and `scripts/` (only needed to rebuild the prompt) |
| `lexi-tests/` | `lexi-tests/` (optional; the old `tests/` folder is not touched) |
| `.gitignore` | merge into the root `.gitignore` |

Do **not** copy `screens/` or `backup_orig/`.

## 2. Add 2 lines to `index.html`

In the `<head>`, after the other stylesheets:

```html
<link rel="stylesheet" href="css/lexi-live.css?v=5.6.0">
```

At the end of the `<body>`, after the `js/app.js` script:

```html
<script src="js/lexi-live.js?v=5.6.0"></script>
```

That is all that is required. The script starts itself. No change to the Content-Security-Policy is needed (it already allows `connect-src 'self'` and `img-src 'self'`; the chat only calls `/api/lexi` and `/api/contact` on the same site). `app.js` is not changed.

## 3. Optional lines in `js/app.js` (recommended)

**a) A Contact the Team button on the Help screen.** In `SCREENS.help`, add one property to the returned object:

```js
links: [{ label: "Contact the Team", fn: () => RLRA_LEXI.openContact() }],
```

(Put the same line in `SCREENS.about` if you also want it there.)

**b) Start over also forgets the parent OK.** In `SCREENS.settings`, change `ST.clear();` to:

```js
ST.clear(); try { localStorage.removeItem("rlra_lexi_ok_v1"); } catch (e) {}
```

**c) Setting names (Bible 3.9).** Rename the labels: `"Larger text"` to `"Bigger Text"` and `"River sound"` to `"Sound"` (header buttons and the Settings screen).

**d) Bonus cards (Bible 9.6).** Change "$146 if bought alone" to "$46 if bought alone ($146 value)".

## 4. Vercel setup

1. Import the repo as a new project. Framework: **Other**. No build command. Output directory: `.`
2. Add these **environment variables** (Project, Settings, Environment Variables). Never put keys in the code or in GitHub.

| Name | Needed? | What it does |
|---|---|---|
| `ANTHROPIC_API_KEY` | **Yes** (chat) | Your key from console.anthropic.com. Without it, chat shows a friendly fallback and a Contact the Team button. |
| `LEXI_MODEL` | Optional | Default `claude-haiku-5-5` (fastest, lowest cost). Another model id works too. |
| `LEXI_DAILY_CAP` | Optional | Max chat messages per day (UTC) per server instance. Default 2000. |
| `LEXI_RATE_MAX` / `LEXI_RATE_WINDOW_MIN` | Optional | Per-person limit. Default 20 messages per 10 minutes. |
| `LEXI_THINKING` | Optional | `disabled`, `between_tools` or `none`. Default is picked from the model (Haiku: disabled). |
| `LEXI_TIMEOUT_MS` | Optional | Default 22000. |
| `RESEND_API_KEY` | **Yes** (form) | From resend.com. Without it the form shows an email link instead (mailto:thetaxextraordinaire@gmail.com). |
| `CONTACT_FROM` | Optional | Default `Academy Contact <onboarding@resend.dev>`. Use an address on a domain you verified in Resend once you have one. |
| `CONTACT_TO` | Optional | Default thetaxextraordinaire@gmail.com. |
| `CONTACT_RATE_MAX` / `CONTACT_RATE_WINDOW_MIN` | Optional | Default 5 per 60 minutes per person. |

3. In the Anthropic Console, set a **monthly spend limit**. The daily cap and rate limits live in each server's memory, so they are a speed bump, not a hard ceiling. The Console limit is the real cap.
4. Resend note: the test sender `onboarding@resend.dev` only delivers to the email address of the Resend account itself. Sign up to Resend with thetaxextraordinaire@gmail.com, or verify the ailegacycircle.com domain and set `CONTACT_FROM`.

## 5. Changing LEXI's brain

Edit `content/LEXI_Chatbot_Training_Package.md` (Section 1, the system prompt) or `content/lexi_kb.json`, then run:

```
node scripts/build_prompt.mjs
```

That rewrites `api/_lexi/prompt.js` (the file Vercel runs). It refuses to build if the prompt contains banned text or lacks the $46 price and VIP link. The master copies live in /workspace/rlra-chatbot.

## 6. Test it

```
npm install
npm test                       # server functions with Anthropic and Resend stubbed (23 checks)
npm run test:client            # phone-size browser run against a stub server (41 checks; needs Chrome)
ANTHROPIC_API_KEY=sk-ant-... npm run test:live   # the package's 18 test prompts plus 2 extras on the real model
```

The live test prints every reply. A person should read them against Section 4 of the training package before each release.

## What the pieces do (so Claude Code can change them safely)

| File | Job |
|---|---|
| `api/lexi.js` | POST `{messages:[{role,content}]}`. Keeps the last 10 turns, 800 characters per message, masks emails/phones/numbers, calls Anthropic with fetch, 400 max tokens, per-person rate limit and daily cap, same-origin only, never logs message text. |
| `api/contact.js` | POST `{name,email,topic,message,isAdult,website}`. Validates, honeypot (`website`), rate limit, sends one email through Resend, stores nothing. 503 with a mailto link if no key. |
| `api/_lib/common.js` | Shared helpers (privacy mask, rate limiter, same-origin check). |
| `api/_lexi/prompt.js` | Generated system prompt with the knowledge base inside. |
| `client/lexi-live.js` | Floating button, age and parent-OK gate, chat screen, Contact the Team steps. Public API: `RLRA_LEXI.open()`, `RLRA_LEXI.openContact()`, `RLRA_LEXI.close()`. |
| `client/lexi-live.css` | Modern Legacy styling. Every rule starts with `.lx-`. |

To hide the button on other screens, edit `BLOCK_ROUTES` and `BLOCK_KICKER` at the top of `lexi-live.js`.
