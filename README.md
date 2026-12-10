# Real Life Readiness Academy · Tryout app

**Building Wealth and Legacy With AI**, by Adriane Mayes and Enyka Gaines. *Come Build With Us.*

A static, phone-first tryout of the Academy. It uses fictional data only. There are no accounts and no server, and nothing is sent anywhere. Progress is saved on the learner's own device (browser localStorage).

## Run it

Pick one:

- **Open the file.** Double-click `index.html`.
- **Serve the folder** (closest to the live site):
  ```
  python3 -m http.server 8000
  ```
  Then open http://127.0.0.1:8000/
- **Deploy.** This is a plain static site. `index.html` sits at the repo root, so Vercel, Netlify or GitHub Pages need no build step: framework "Other", no build command, output directory `.`.

## Edit it in Claude Code

1. Clone the repo and open the folder in Claude Code.
2. Ask in plain words. For example: "In Week 3, change the LEXI line in snippet 05 to …" or "Add a calculator for …".
3. Check your change: serve the folder (see above) and click through, then run the checks below.

Where things live:

| What | File |
|---|---|
| Titles, questions, quotes, LEXI lines, disclaimer, settings (`RLRA.config`) | `data/core.js` |
| Life stages, 16 age ranges, "at your stage" lines | `data/stages.js` |
| Calculators and 2025 tax tables | `data/calcs.js` |
| Credit report and Form 1040 labs | `data/labs.js` |
| Weeks 1–3 scenes | `data/weeks.js` |
| Weeks 4–8 scenes and Days 22–56 | `data/weeks48.js` (plus `data/weeks48_reused.js` for the approved Knowledge Checks and challenges it reuses) |
| Week 4–8 headers (titles, power questions, before/after) | `data/weeks.js`, `data/weeks2.js` |
| Daily lessons, Days 1–21 | `data/daily.js` |
| Bonuses 01–04 | `data/bonuses.js` |
| Scoring key for the 12 questions | `data/key.js` |
| Screens and flow | `js/app.js` |
| Saved progress, versions and migration | `js/store.js` |
| Scoring (Knowledge Checks, challenges, 12 questions) | `js/score.js` |
| Sound (river sound, made on the device, no audio files) | `js/audio.js` |
| Ask LEXI chat and Contact the Team | `js/lexi-live.js`, `css/lexi-live.css`, `api/` |
| Moving water, before/after wipes, character motion | `js/motion.js`, `css/motion.css` |
| Look and layout | `css/app.css` |
| Characters (Design, Legacy, LEXI) | `art/*.webp` |

After you change a file in `js/`, `css/` or `data/`, raise the `?v=` number on its tag in `index.html`. That makes phones load the new copy.

## Checks

```
cd tests && npm install          # once: installs playwright-core (it uses your installed Chrome)
node validate_content.cjs        # content check: should end with "ISSUES 0"
BASE=http://127.0.0.1:8000/index.html AGE=13 node walk_v55.mjs          # full click-through at phone size
BASE=http://127.0.0.1:8000/index.html AGE=63 RM=1 node walk_v55.mjs     # another age, with reduced motion
BASE=http://127.0.0.1:8000/index.html node probe_v55.mjs                # re-checks the code-review fixes
```

From the repository root, the live chat and contact form have their own checks (they do not replace the ones above):

```
npm install
npm test                         # /api/lexi and /api/contact with Anthropic and Resend stubbed
npm run test:client              # phone-size browser run of Ask LEXI and Contact the Team
```

The walk scripts expect Chrome at `/usr/bin/google-chrome`. Change `executablePath` in them if yours is elsewhere.

## How the tryout behaves

- **Mastery.** Knowledge Checks and Captain's Challenges target 80%. Learners always see their score and can keep going. A retake is offered right away. The **certificate** needs every week finished, the graduation 12 questions, and 80% or better on every weekly Knowledge Check and Captain's Challenge. If anything is short, the certificate step lists what to retake, with a button for each.
- **Answers.** The 12-question assessment never shows right or wrong. Knowledge Checks and challenges show ✔ or "Not yet" per question, never the answer, so a retake still measures learning.
- **Tester tools.** "Unlock all weeks" is on the **About** screen, under Tester tools. A certificate opened this way is stamped "Tester preview · not earned".
- **Saved progress.** The saved data carries a schema version (`RLRA.config.schemaVersion`). Older saves are migrated. If a week's scenes change, that week's answers are cleared and it starts from the first scene, with a friendly notice. Finished weeks stay finished. Unreadable data starts fresh with a notice and is never a blank page.
- **Sound.** A calm river sound is made on the device. It is off by default, starts only after a tap, and the speaker button turns it on or off and remembers the choice.
- **Motion.** The water moves on every screen: calm in Pause, Calm Waters and Proceed, choppy in Find the Leak, stormy after a costly choice. Characters float, bounce on right answers and shake their heads on "Not yet". Before/after moments open with a gold wipe. With the device's Reduce Motion setting (or Settings › Reduce motion), everything is still.
- **Feedback.** The Give Feedback button opens the Vouchfully form (`RLRA.config.feedbackUrl`).

## Tryout limits

- In-lesson LEXI lines stay prewritten. The floating Ask LEXI button is a separate chat. It is hidden during the 12 questions, Knowledge Checks and Captain's Challenges.
- Contact the Team is on the Help screen. With `RESEND_API_KEY` set it emails the team. Without that key it shows a mailto link.
- The chat and the form call `/api` on this same site. `ANTHROPIC_API_KEY` and `RESEND_API_KEY` live in Vercel environment variables, never in the repo. See `INTEGRATION.md`.
- The scoring key ships inside the page. A production build would score on a server.

## Version

v5.6 (Dec 10, 2026). Ask LEXI chat and Contact the Team, on top of v5.5 (see `CODE_REVIEW.md`).
