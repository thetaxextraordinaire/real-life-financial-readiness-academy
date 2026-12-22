# Academy UI audit

This is a read of the app as it works today on the preview branch. Nothing in this note changes the product. The Product Bible file is not in the repository. `data/core.js` says the content started from RLRA Product Bible v5.1. `content/LEXI_Chatbot_Training_Package.md` cites Bible v5.4. The week files cite later week bibles that are also not stored here. The running app is the source of truth for this audit.

## What the learner sees

The app is one phone-shaped page. A route object (`S.route`, with a `v` name and sometimes `n`, `i`, `d`, `id`, or `ph`) picks the screen. `go()` saves that route and pushes the old one onto a history list (up to 120 steps). Back uses that list. There is no URL per screen.

Every screen is drawn by `SCREENS` in `js/app.js`, except week and bonus scenes, which use `SCENES`. Episode 001–008 scenes are drawn by `js/grandriver.js`, `current.js`, `streams.js`, `depth.js`, `levee.js`, `bridge.js`, `dam.js`, and `architect.js`.

A fixed top bar sits on every screen: Back, Home, Docs, a title, sound, bigger text (Aa), and Ask LEXI (?). A footer repeats “Educational purposes only” and links to About. Home then adds a long list of underlined links under the main button.

Signed-in adults also pass through `js/account.js` before the lesson. That gate can replace the whole screen with Sign in, Check your email, Who is learning, The learner, or Not unlocked yet.

## Routes and screens

| Route | What it is |
| --- | --- |
| `disc` | Disclaimer. Must be accepted before anything else. |
| `intro` | Opening film. “Start the journey.” |
| `pg` | Pre-Game, 13 beats: meet LEXI, name, age, crew, river map, why, who, before, after, picture, quotes, pledge, then the 12 questions. |
| `qa` | The 12 questions. `ph` is `pre` or `post`. |
| `qreview` | Gold dots to change an answer before submit. |
| `qconf` | “How ready do you feel?” 1 to 5. Not scored. |
| `res` | Starting-point score, six lanes, lane pick, Day 30 project, LeakFinder, Personal Readiness GPS, cliffhanger, then Episode 001. |
| `home` | Greeting, next step, river list, all 56 day dots, bonuses, and the link directory. |
| `wk` | One episode. `n` is the week (1–8). `i` is the scene index. Place is saved in `S.weeks[n].i`. |
| `day` | One 10-minute daily lesson. `d` is 1–56. |
| `docs` | Financial Document Library, Weeks 1–8. |
| `sim` | Grand River Life Simulator. |
| `own` | “Are You Ready for Ownership?” scored practice. |
| `gloss` | Glossary by week, then one word. |
| `bonus` | Four optional episodes. |
| `yb` | Personal Legacy Yearbook. |
| `rec` | Records and Documentation Playbook, one row per week. |
| `fin` | Graduation: 12 questions again, growth report, final GPS, 90-day plan, yearbook, river map, credits, certificate. |
| `settings` | Bigger text, sound, reduce motion, start over. |
| `help` | Short LEXI answers, plus Contact the Team. |
| `fb` / `fbout` | In-app star rating. The long feedback form opens in a new tab. |
| `about` | About, disclaimer, tester “unlock all weeks.” |
| `resume` | “Keep going” after a return visit. |
| `stub`, `w4` | Standalone pay-stub and W-4 lessons. Also reachable inside episodes. |
| Account gate | Sign in, email link sent, who is learning, learner name and age, parent OK for ages 13–17, or the lock screen when the email has no enrollment. |

Week scenes include title cards, teaching, checks, calculators, mastery, and a trailer. The trailer marks the episode done. A daily lesson is separate and does not by itself finish the episode.

## Home, as built

Home shows LEXI, “Welcome back, {name}!”, the age-stage line, one “Your next step” box, and one gold button, “Continue my journey.” Under that, JavaScript injects:

- the full river list (Pre-Game, eight episodes, Graduation)
- all 56 daily-lesson dots
- four bonus rows, each with a price line (“Included with the Academy · $46 if bought alone”)
- recent decisions, if any

The link directory under the button is: Financial Document Library, Grand River Life Simulator, Are You Ready for Ownership?, My Yearbook, My Records and Documentation Playbook, Glossary, Give Feedback, Quick rating, About and disclaimer, Settings, plus Switch learner and Sign out when an account is active.

There is no streak, no “episodes x/8” card, and no progress percent. The current episode’s small line is blank. Locked episodes say “Locked.” Open finished ones say “Complete.”

## Navigation that stacks

The top bar already has Back and Home. Home is also the main button’s usual destination. Docs is a third top-bar destination and a home link. LEXI is the ? button, the chat bubble (`js/lexi-live.js`, class `lx-fab`), and the Help screen. Sound and Aa are both in the top bar and in Settings. About is in the footer, the home links, and the About screen. Sign out is a home link, not a header control. There is no top-right avatar and no “Learner” button in the bar. Learner switching is the text link “Switch to {first name}.”

The chat bubble and the Vercel feedback widget are fixed to the screen. On a phone they can sit on top of the main button or the last lines of a lesson. The top bar is also fixed, so content starts below it.

## Progress and completion

All of this lives in one JSON state object.

- Pre-Game is done when `S.preDone` is set, after the cliffhanger, not when the 12 questions are submitted.
- Episode `n` opens when the tester unlock is on, or episode 1 after Pre-Game, or when episode `n - 1` has `done`.
- An episode is done when its trailer is finished (`S.weeks[n].done`). Passing mastery does not by itself finish the episode.
- Day `d` opens when its week is open and the previous day in that week is done (or it is day 1 of that week).
- Graduation opens when episode 8 is done.
- The certificate looks for every episode done, every `quiz` scene at the mastery target, every `challenge` or `mastery` scene passed, and the graduation 12 questions done (`S.post.done`). Episodes 001–008 use `mastery` scenes, not `quiz` scenes. See `docs/redesign/INCONSISTENCIES.md`.
- Bonuses never block graduation. A bonus opens after its `after` week is done (`estate` after 5, `business` after 3, `ai` after 8, `fafsa` after 2).
- “Your next step” walks Pre-Game, then the first open unfinished episode, then Graduation, then the certificate.
- Scores kept apart: 12-question pre and post, confidence 1–5, knowledge checks (`S.kcheck`), guided practice (`S.prac`), mastery (`S.mast`). The growth report does not show which answers were right.

There is no day-streak counter in the state.

## What is saved, and where

On the device (`localStorage` unless noted):

| Key | Holds |
| --- | --- |
| `rlra_tryout_v1` | The whole learner state. Schema version 2. |
| `rlra_tryout_v1_unreadable_backup` | A copy if a save could not be read. |
| `rlra_auth_session` | Magic-link access and refresh tokens. |
| `rlra_current_learner` | Which learner profile is active. |
| `rlra_learner_{id}` | A cache of that learner’s state. |
| `rlra_merged_{id}` | A flag so device progress is merged once. |
| `rlra_lexi_ok_v1` | LEXI chat consent. |
| `rlra_link_sent` | sessionStorage. The email waiting on a sign-in link. |

The state shape (`js/store.js` `fresh()`) includes name, age, why, who, before, after, pledge, pre, post, lane, weeks, days, dayData, choices, calcs, feedback, large, sound, rm, unlockAll, route, hist, bonus, plan, build, life, notes, yb, prac, mast, done, kcheck, kc2, base, rec, shared, sigs, discOK, introSeen, preDone, and resumeTo.

In Supabase project `srgubknzyucpyxirvyqj`, the account path uses:

| Table | Role |
| --- | --- |
| `profiles` | The signed-in adult. `learner_for` is `self` or `student`. `is_parent` cannot be updated by the signed-in user. |
| `households`, `household_members` | The adult’s household. |
| `learner_profiles` | First name and age band only. Age band is the start of a range: 13, 18, 23 … 88. |
| `learner_progress` | One JSON state per learner. |
| `consents` | Parent OK for a minor learner. |
| `enrollments` | Active enrollment unlocks lessons for that user. |

Learner rows are not sent to a CRM. Guest and preview fallback (when the cloud save fails, or the preview email has no enrollment) keep progress on the device and skip the account gate by setting `window.RLRA_GUEST`.

## Visual system today

White background, black type, gold `#B69A45` used for the main button, completed stops, and rules. Cards are lightly rounded. LEXI, Design, and Legacy art live in `art/lexi.webp`, `art/design.webp`, and `art/legacy.webp`. LEXI on screen is one still image plus a speech line. There are no welcoming, teaching, thinking, encouraging, or celebrating poses. Motion is a few fades. Reduce motion is a setting.

Type is generally at least 16px on body copy. Tap targets on options are at least 44px. The top-bar icon buttons are smaller than 44px. The 56 day dots are small. There are no dropdowns. The home list is long on a phone.

## What a redesign can reuse

- The route names, `go()` / Back history, and `nextStep()`.
- `weekOpen`, `dayOpen`, `finOpen`, and `certGaps`. Do not invent a new lock rule.
- The state object and `rlra_tryout_v1`. A new home can read `name`, `age`, `weeks`, `days`, `preDone`, and `post`.
- Real episode titles, topics, and daily titles from the live week objects (after the later files overwrite weeks 4–8).
- LEXI art, the say-bubble pattern, calculators, and the document library.
- Account screens. They should stay a gate in front of Home, not a sixth tab.
- Grade 5–6 copy, one main action, and the rule that LEXI does not hint during a check.

## What should not move in a visual pass

Scoring math, mastery at 80%, certificate rules, curriculum order, age bands, pricing numbers, and the database. Those stay until a later phase is approved.
