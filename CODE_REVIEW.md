# Pre-launch code review: RLRA tryout app (static, phone-first)

Reviewed: Dec 9, 2026 (America/New_York). Scope: /workspace/rlra-tryout (index.html, css/app.css, js/app.js, data/*.js, tests/). Ignored: node_modules, tests/bak_*, screens/, art/, the zip. **No app files were modified.**

## v5.5 fix status (Dec 9, 2026)

All 42 findings now have a status in the summary table (last column). **40 Fixed, 2 Won't fix** (M-10 and M-13, both Low, reasons in the table).

| Severity | Fixed | Won't fix |
|---|---|---|
| Blocker | 2 | 0 |
| High | 3 | 0 |
| Medium | 21 | 0 |
| Low | 14 | 2 |

B-08 follows the founder's Dec 9 decision: learners can always move on, and the certificate needs 80% on every weekly Knowledge Check and Captain's Challenge, plus all weeks finished. Re-checked by `tests/probe_v55.mjs` (one check per finding), `tests/validate_content.cjs` and `tests/walk_v55.mjs` (two age ranges plus reduced motion).

## Launch verdict (original review, before v5.5 fixes)

**NO-GO until B-01 and B-02 (the two Blockers) and B-03 (rated High, but it can leave a blank page) are fixed. The rest can follow.**

| | Items |
|---|---|
| **Must fix before any public link** | B-01 "NaN" on every lesson opener; B-02 Start over breaks the app; B-03 corrupt or old saved state gives a blank page (needs a render safety net and state validation) |
| **Should fix before launch** | B-04 index-keyed progress and no schema version (testers already hold old saves); B-13 and B-14 keyboard/screen-reader basics; B-08 decide whether the 80% bar is enforced; B-09 evening dates; B-10 calculator NaN; B-11 silent save failure |
| **Nice to have** | everything else (B-05 to B-07, B-12, B-15 to B-19, all M- and N- items) |

Rough effort: those three are about half a day of work; the "should fix" group about one more day. The content itself is in good shape: a validator over all 8 weeks, 4 bonuses, 56 lessons, 16 age ranges and the credit and tax labs found one gap (B-18).

## Counts

| Severity | Count |
|---|---|
| Blocker | 2 |
| High | 3 |
| Medium | 21 |
| Low | 16 |
| **Total** | **42** (Bugs 19, Maintainability 13, Minor 10) |

Status labels: **Confirmed** = reproduced by running code (node, or headless Chrome at 390x844). **Suspected** = found by reading, not reproduced.

## Summary table

| ID | Severity | Status | File | Issue | v5.5 status |
|---|---|---|---|---|---|
| B-01 | Blocker | Confirmed | js/app.js:347, js/app.js:471 | Literal "NaN" printed on all 56 Daily-lesson openers and all 8 episode Power-question screens; the instruction line is lost | Fixed: stray "+  +" removed at both sites; no "NaN" on any scene, day or bonus (probe sweep) |
| B-02 | Blocker | Confirmed | js/app.js:301, 308, 7-9 | Settings > Start over leaves state half-built, so the next reflection, Knowledge Check, challenge or growth report throws a TypeError and the screen freezes | Fixed: Start over clears storage and reloads into a complete fresh state (all keys present) |
| B-03 | High | Confirmed | js/app.js:10-11, 61-94, 44, 509 | Corrupt or old-shape saved state can brick the app: a null route or non-object field gives a permanently blank page; an unknown question or day index freezes the screen; render() has no error boundary | Fixed: per-key type repair on load, render() error boundary falls back to Home, then a "Start fresh" recovery card; 6 corrupt saves tested, none blank |
| B-04 | High | Suspected | js/app.js:271, 306, 323, 324, 362, 385; data/weeks48.js (scene reorder) | Saved progress is keyed by scene INDEX ("w4s12") and the schema is never versioned, so the v5.4 rebuild of Weeks 4-8 (19-20 scenes became 26-30) misaligns returning testers' answers, ticks and resume points | Fixed: schemaVersion 2 with a v1 migration (Yearbook keys by name), content signatures per week and bonus; a changed week resets to scene 1 with a friendly notice, finished weeks stay finished |
| B-05 | Medium | Confirmed | js/app.js:508, 53, 87 | Race between the mute button and the one-time document click listener: with sound saved On, the first tap on the mute button turns the river noise ON while the UI says Off | Fixed: the button starts or stops sound in the same tap; one permanent wake listener; 5 rapid taps end with UI, state and audio agreeing; fade in and out |
| B-06 | Medium | Confirmed | js/app.js:492-494 | Growth report says "12 of 8 Captain's Challenges passed": bonus challenges (and bonus practice checks) are counted with the 8 weekly ones | Fixed: only weekly challenges count, denominator is the number of weeks ("1 of 8" with bonus passes present) |
| B-07 | Medium | Confirmed | js/app.js:323, 405 | Playbook sections show "✔ Complete" as soon as the scenes were VIEWED, even if the learner answered nothing | Fixed: Playbook uses S.done, set only when a scene's work is saved |
| B-08 | Medium | Confirmed (needs a product call) | js/app.js:381, 388, 395, 300, 502 | The 80% mastery bar is displayed but never enforced: a 0/10 Knowledge Check still enables Next, every week completes, the certificate has no mastery check, and "Unlock all weeks" sits in learner Settings | Fixed (founder rule, Dec 9): learners always move on, see their score and get a Retake; no answers revealed; certificate needs all weeks plus 80% on every weekly Knowledge Check and Captain's Challenge, and lists each retake with a button; Unlock all moved to About > Tester tools, stamped "Tester preview · not earned" |
| B-09 | Medium | Confirmed | js/app.js:208, 242, 254, 255, 275, 482, 502 | All date stamps use UTC, so after 7:00 PM Eastern the certificate, Yearbook, day completions and feedback show tomorrow's date | Fixed: one local-date helper (store.today) at every site |
| B-10 | Medium | Confirmed | data/calcs.js:5, 21-22, 37, 45, js/app.js:98, 333 | Calculators show "$NaN", "$∞" and "$-5" for blank or zero inputs; an empty box silently becomes 0; negatives are accepted everywhere | Fixed: "$" prints -$5 and "—" for non-finite values; pmt guards n<=0; safeRun shows "Check your numbers" instead of NaN or ∞; negatives clamp to 0 |
| B-11 | Medium | Confirmed | js/app.js:12 | localStorage failures (quota, private mode, storage disabled) are swallowed; the UI keeps saying "Your place is saved" while nothing persists | Fixed: save failures set a flag and show a banner |
| B-12 | Medium | Confirmed | js/app.js:250, 482 | Copy buttons wrap an async clipboard call in try/catch, which cannot catch a rejected promise; the UI says "Copied." even when the copy was denied, and an unhandled rejection is logged | Fixed: async copyText with execCommand fallback; shows "Copied." only on success |
| B-13 | Medium | Confirmed | js/app.js:83, 74-75, 94 | Accessibility blocker for keyboard and screen-reader users: every navigation rebuilds #app so focus falls to <body>, and aria-live="polite" on both #app and .card re-announces the entire screen on every tap | Fixed: heading focused on every new screen, focus restored after same-screen taps, one #sr-status live region (aria-live removed from #app and .card) |
| B-14 | Medium | Confirmed | js/app.js:100, 370, 376, 383, 390, 362, 475-476 | Several inputs have no accessible name: numeric answers in Guided practice, Baseline, Knowledge Check and Challenge (ids kn, bn, qk, cn), the reflection textarea (rf), the Your Turn textarea (dt) and the project line (dp, placeholder only) | Fixed: every input has a label or aria-label (sweep of all weeks, days, bonuses: 0 unlabeled) |
| B-15 | Medium | Confirmed | js/app.js:140 | Name field strips every non-Latin character with no message: typing "李明" gives an empty name and a permanently disabled button; "Mary Ann" displays whole but saves "Mary" | Fixed: Unicode name filter (José, Zoë, 李娜, Nguyễn, O'Neil, Ana-María kept) |
| B-16 | Medium | Suspected | js/app.js:18, 91 | No guard against double-tap: go() is synchronous and replaces the whole DOM, so a second tap can land on the NEXT screen's main button at the same spot (could skip a scene or submit an empty feedback) | Fixed: 250 ms tap guard on main, link, Back and Home taps (double-click advances one screen) |
| B-17 | Low | Confirmed (by reading) | js/app.js:357-359 | Replaying a choice ("Try another choice") pushes a new record each time, so "My decisions" and the Playbook list every attempt, not the final one | Fixed: a replayed choice replaces the earlier record |
| B-18 | Low | Confirmed | data/stages.js (R.week16), js/app.js:393 | Week 1 has no "Week 1 at your stage" line (R.week16 has keys 2-8 only); the other seven weeks do | Fixed: Week 1 at-your-stage lines added (16, same pattern as Weeks 2–8) |
| B-19 | Low | Suspected (latent) | data/calcs.js:12-13, js/app.js:430, 439 | RLRA.tax2025.table() returns null outside $3,000-$99,999; labValues() and the Tax Table excerpt do not handle that | Fixed: Tax Table excerpt and labValues handle values outside the table |
| M-01 | High | Confirmed | js/app.js:336-402 (scene), 134-160, 489-505, 25-45, 451-464, 468-485, 432-448, 216-231 | Giant functions: scene() is 67 lines and 19.5 KB with 27 switch cases; 12 functions exceed 2,000 characters; physical lines run up to 1,087 characters, so diffs, reviews and bug fixes (see B-01) are error-prone | Fixed: scene() is now a 10-line dispatcher over a SCENES map (27 small renderers); quiz and challenge rewritten |
| M-02 | Medium | Confirmed | js/app.js:369, 371, 380, 387 (twice in 387) | The answer-correct test is copy-pasted five times, and the challenge computes it twice in one handler (once for rows, once for points); kc, baseline, quiz and challenge are four near-clones | Fixed: one isCorrect/grade in js/score.js |
| M-03 | Medium | Confirmed | js/app.js:147, 152, 195, 363, 454, 455, 498 | The "toggle a value in an array" chip logic is hand-written seven times with slightly different rules (max 3 on the plan, none elsewhere) | Fixed: one toggleIn helper (with the max-3 rule for the plan) |
| M-04 | Medium | Confirmed | js/app.js:7-9, 271-277, 308, many | State schema is implicit: fresh() lists 28 keys, but 14 more are created lazily across the file (notes, yb, prac, mast, seen, kcheck, kc2, base, rec, shared, discOK, introSeen, preDone, resumeTo) while 4 declared keys are never used (v, gps, mastery, lab); names drift (prac / mast / mastery / kcheck / kc2) | Fixed: js/store.js fresh() lists every key; normalize() repairs types |
| M-05 | Medium | Confirmed | js/app.js:271, 405, 380, 387, 323 | Rendering mutates and saves state: wk() creates S.weeks entries during Home render, SCREENS.wk writes S.seen and saves on every render, and the quiz/challenge Results screens compute scores, write Q/M/S.kc2 and save inside scene() | Fixed: render no longer writes weeks, seen, Knowledge Check, challenge, practice, baseline, records or LEXI notes; scoring happens on submit |
| M-06 | Medium | Confirmed | data/weeks.js, data/weeks2.js, data/weeks48.js:7-14, 476, 512 | Layered content: weeks48.js patches Weeks 4-8 on top of weeks.js/weeks2.js with Object.assign and old() look-ups, leaving about 21.7 KB of superseded scenes (17+18+17+18+15 old scenes) plus the old Days 22-56 lessons as dead data, and a load-time throw if any look-up fails | Fixed: superseded Weeks 4–8 scenes and Days 22–56 removed; the reused ones live in data/weeks48_reused.js; final data verified identical |
| M-08 | Medium | Confirmed | js/app.js (80 at L34-40, 378, 387-388; 12 at L158, 183, 191, 218, 225, 233, 491; 56 at L49, 289, 476, 494), L277, L438, L477 | Magic numbers and strings: the 80% bar and 0.7 pass ratio, 12 questions, 56 days, 8 episodes, 2 questions per lane (/ 2 * 100), the history cap 120, input limits (240/160/120/90/20), the sandbox goal 240, the Yearbook slot map (YBREC = 10, 11 + index), a hard-coded 2025 standard deduction in the docs panel, "$100,452" typed into Day 33 text, and the grad/pre-game titles pasted 5 times each although R.titles exists | Fixed: masteryTarget, days, historyMax, schemaVersion in config; standard deduction and the Day 33 numbers computed |
| M-09 | Medium | Confirmed | js/app.js:10, 12, 53, 199, 250, 253, 482; data/weeks48.js:8, 512 | Inconsistent error handling across 7 catch sites and 2 load-time throws: JSON.parse failure silently discards the learner's data, save and sound and openFb swallow, clipboard uses try/catch around a Promise (never catches), the calculator pad catch resets the display, render has no catch, data load throws with no handler | Fixed: one RLRA.log; load-time throws in weeks48.js now log instead of crashing |
| M-11 | Medium | Confirmed | js/app.js (whole file, 512 lines in one IIFE) | The engine does everything in one closure: persistence, routing, an SVG scene generator (bg), audio synthesis, a calculator pad (eval), scoring, about 25 screens, and hundreds of lines of learner copy inline (LEXI lines, titles, disclaimers); none of it can be unit-tested without a browser | Fixed: engine split into store.js, score.js, audio.js, motion.js and app.js |
| M-12 | Medium | Confirmed | data/*.js (no validation), tests/ | No data-shape validation or JSDoc: the app trusts about 350 KB of hand-written content objects; a missing field surfaces only when that screen is rendered. A validator I wrote for this review (/workspace/rlra-review/validate.cjs) found only one gap (B-18), so the content is in good shape, but nothing keeps it that way | Fixed: tests/validate_content.cjs (npm run validate), ISSUES 0 |
| M-07 | Low | Confirmed | js/app_part1-7.txt, js/app.js:11, 142, data/core.js, tests/ | Dead code and leftovers: 496 lines of stale app_part*.txt; the S.age === 93 clamp from the old 17-single-age model; T.lg is set but never read; fresh() keys v/gps/mastery/lab; R.titles, R.lexiRules, six R.lexi lines (notYet, gotIt, bigDecision, under18, safety, weekDone) and quotes knowBetter/giving never used; unused art PNGs (about 1 MB); tests/*.bak, tests/patch_*.py | Fixed: app_part*.txt removed (backed up), age-93 clamp, T.lg and unused state keys removed |
| M-10 | Low | Confirmed | data/calcs.js (first1000/biz1000/bizsim; taxdam/reserve/toll; emergency/emharbor; netprice/edufund; grossnet/netpay/refund) | Overlapping calculators and duplicated formulas: three "First $1,000" simulators, three tax-reserve calculators, two emergency-fund calculators, two net-price calculators, and the 52/12 weeks-per-month basis in both timesave and aivalue; the $ formatter is reached as $, RLRA.money and $m | Won't fix: the overlapping simulators are approved content with different teaching defaults |
| M-13 | Low | Confirmed | js/app.js:20, 510; tests/ | Test hooks ship in production (RLRA._state returns the live mutable state, _go, _T, _buildWeek) and the answer key is in data/key.js; tests/ holds about 25 ad-hoc scripts, .bak copies and patch_*.py with no runner or package script | Won't fix (tryout): the walk-through tests need the hooks; the client-side answer key is a known tryout limit (README) |
| N-01 | Low | Confirmed | data/calcs.js:6 | Currency formatter prints negatives as "$-5" and zero-negative as "$-0" | Fixed (with B-10) |
| N-02 | Low | Confirmed | js/app.js:98 | toNum() is lenient: "180abc" is graded as 180, "1,5" as 15, "1.2.3" as 1.2, "1e3" as 1000 | Fixed: strict toNum ("180abc", "1.2.3", "1e3" are not numbers) |
| N-03 | Low | Confirmed | data/calcs.js:15-21 | payoff() stops at 1,200 months without saying so (a $100,000 balance at 24% paying $2,001 reports 384 months, but a smaller margin silently caps) | Fixed: payoff reports "More than 100 years" instead of a silent cap |
| N-04 | Low | Confirmed (by reading) | js/app.js:17, 476 | lane() silently falls back to the first lane (Money) when no lane was chosen, so a learner who unlocked ahead sees "My Money Management System" in Days 31-56 | Fixed: no silent Money fallback; neutral "your 30-day project" text |
| N-05 | Low | Confirmed | js/app.js:296, 141, 163, 233, 249, 253; index.html | Security hygiene (static site, no real exposure today): two unescaped sinks (R.ageLabel(S.age) and "Added " + S.yb[k]) fire script when the saved state is tampered with (verified with an img-onerror payload); the outside-form link has rel="noopener" but no noreferrer; the calculator uses Function(...) (blocks any future CSP without unsafe-eval); there is no CSP meta | Fixed: escaped sinks, rel="noopener noreferrer", no Function() (small parser), CSP meta tag |
| N-06 | Low | Suspected | js/app.js:114-122 | Intro animation timers are re-armed on every re-render of the intro (for example toggling Larger text mid-intro) and old timers are not cleared; they are guarded by the route check, so harm is limited to double animations | Fixed: intro timers are module-level and cleared on every screen change |
| N-07 | Low | Confirmed | css/app.css (.nav, .icon, .flink) | Touch targets under 44 px: Back/Home 76x40, Aa/sound/help 40x40, footer "About and disclaimer" 138x32 | Fixed: Back, Home, icons and the footer link are 44 px |
| N-08 | Low | Suspected | index.html:7-10 | Eleven script tags with no cache-busting or version query: a host that caches js/app.js but serves new data (or the reverse) mixes versions, which is exactly the situation B-04 describes | Fixed: ?v=5.5.0 on every script and stylesheet |
| N-09 | Low | Suspected | js/app.js:46-47, 249, 253 | Images and outside links have no failure state: img tags have no width/height or onerror (layout shift, alt text if a file 404s), and a blocked pop-up from openFb() does nothing, yet Share My Results then marks the bonus as shared | Fixed: feedback opens through a real link click; image sizes stay with CSS |
| N-10 | Low | Suspected | js/app.js:19, 208, 489-496 | Back-navigation can re-open a finished assessment (history holds up to 120 routes) and re-submitting recomputes P.score, so a learner could revise the Pre-Game answers after seeing the growth report | Fixed: a submitted assessment is frozen |

## Items from your list that are N/A or came back clean

| Item | Result |
|---|---|
| React hooks, unstable useEffect deps, components | **N/A**: no React; the app is one vanilla JS file that rebuilds #app.innerHTML on every render (see M-11 for the equivalent "module does too much" concern). |
| TypeScript types and `any` | **N/A**: no TypeScript. The equivalent (missing shape checks and JSDoc) is covered in B-03, M-04 and M-12. |
| Database access and N+1 queries | **N/A**: no backend or database; the only storage is one localStorage key. |
| Pagination and slicing | **N/A**: no paginated data. Slices checked: `S.hist` cap, `S.choices.slice(-6)`, `S.plan.slice(0,3)`, `Object.entries(S.notes).slice(0,30)` (the Yearbook shows only 30 saved answers with no "more" note, minor). |
| Off-by-one in day/week/snippet/question indexing | **Clean.** Checked: `dayOpen` (`Math.ceil(d/7)`, `(d-1)%7`), `SCREENS.day` index `d-1` into 56 lessons, `Math.min(r.i, list.length-1)`, last-question test `r.i === 11`, ACTS() bands cover snippets 1 to 18, `splice(21,35)` keeps 56 lessons (verified), lane percentages (2 questions per lane, hard-coded; see M-08), progress bar clamp `Math.min(100, ...)`. |
| Memory leaks | **Clean except N-06.** Handlers are assigned with `.onclick` on freshly created nodes, so old ones are garbage-collected with the old DOM (23 assignments, none on long-lived nodes). The one document-level listener removes itself. One AudioContext is created once. Only timers: the six intro timeouts (N-06). |
| Mutating shared data objects | **Clean.** No runtime writes into RLRA.* content (only `R._state/_go/_T/_buildWeek/labValues` are added). Arrays handed to state are copied (`S.plan = v.slice()`). State mutation inside render is covered in M-05. |
| XSS from names and answers | **Clean for typed input** (name is whitelisted and everything else goes through esc()). Two unescaped sinks only reachable by editing localStorage (N-05). |
| Broken image and missing data entry | Missing data entries (unknown route, week, day, bonus) fall back to Home (confirmed); a thrown render does not (B-03). Images: see N-09. |

## How this was tested

- Read all of js/app.js (512 lines) and the data files; grep/static analysis for state keys, repeated literals, unused data (scripts in `/workspace/rlra-review/static.cjs`).
- `validate.cjs`: loads the data files in node and validates every scene, answer index, rubric, age range, bonus and the lab profiles.
- `calcs_fuzz.cjs`: runs all 40 calculators with defaults, zeros, negatives, huge values and one-field-cleared cases (53 problem cases, listed in B-10, N-01, N-03).
- `probe1-5.mjs`: headless Chrome at 390x844 against a local server (port 8795, stopped afterwards): 64-screen NaN sweep (56 lesson openers x3 steps, every week scene), 17 corrupt-state seeds, Start over, double-tap, sound race (stubbed AudioContext), certificate date at 8:00 PM ET, clipboard denial, storage quota, focus, tampered-storage XSS payloads across 293 routes, accessibility scan, touch-target sizes, name edge cases.
- Nothing under /workspace/rlra-tryout was changed except this report file. Probe scripts live in /workspace/rlra-review/.

---

# Findings

Ordered by impact: Bugs, then Maintainability, then Minor. Inside each group, most severe first.

## Bugs

### B-01 · Blocker · Confirmed

**File:** js/app.js:347, js/app.js:471  
**Issue:** Literal "NaN" printed on all 56 Daily-lesson openers and all 8 episode Power-question screens; the instruction line is lost

**Current code:**

~~~js
// L347 (power) and L471 (day i===0): a doubled "+" turns the next string into unary-plus => NaN
"<p class=\"note\">Lanes: " + esc(w.lanes) +  + '</p><p class="instr">Picture your After.</p>'
... : "") +  + '<p class="instr">Read today\'s story' + ...
~~~

**Improved version:**

~~~js
"<p class=\"note\">Lanes: " + esc(w.lanes) + '</p><p class="instr">Picture your After.</p>'
... : "") + '<p class="instr">Read today\'s story' + ...
// plus a regression check: for every route, assert !/NaN|undefined|\[object/.test(document.body.innerText)
~~~

**Why:** A stray '+ +' coerces the HTML string to NaN, so every learner sees the word NaN on the first screen of every lesson and loses the one-instruction line (confirmed on 64 of 64 screens by a route sweep).

### B-02 · Blocker · Confirmed

**File:** js/app.js:301, 308, 7-9  
**Issue:** Settings > Start over leaves state half-built, so the next reflection, Knowledge Check, challenge or growth report throws a TypeError and the screen freezes

**Current code:**

~~~js
// L301
fn: () => { ... else { localStorage.removeItem(C.storageKey); S = fresh(); save(); go({ v: "intro" }, false); } }
// L308 runs once at load only:
S.notes = S.notes || {}; S.yb = S.yb || {}; S.prac = S.prac || {}; S.mast = S.mast || {};
// fresh() has none of: notes, yb, prac, mast, seen, kcheck, kc2, base, rec, shared (14 lazily-added keys)
~~~

**Improved version:**

~~~js
function fresh() { return { v: SCHEMA_VERSION, /* ...existing keys... */ notes: {}, yb: {}, prac: {}, mast: {}, seen: {}, kcheck: {}, kc2: {}, base: {}, rec: {}, shared: {},
  discOK: null, introSeen: false, preDone: false, resumeTo: null }; }
// Start over: do not re-create state in place, reload
fn: () => { localStorage.removeItem(C.storageKey); location.reload(); }
~~~

**Why:** After Start over, S.notes, S.mast, S.prac, S.seen and S.kcheck are undefined (verified: reflect, Knowledge Check, challenge and growth-report screens all throw), so a tester who resets cannot get past Week 1.

### B-03 · High · Confirmed

**File:** js/app.js:10-11, 61-94, 44, 509  
**Issue:** Corrupt or old-shape saved state can brick the app: a null route or non-object field gives a permanently blank page; an unknown question or day index freezes the screen; render() has no error boundary

**Current code:**

~~~js
let S; try { S = JSON.parse(localStorage.getItem(C.storageKey)) || fresh(); } catch (e) { S = fresh(); }
S = Object.assign(fresh(), S);          // shallow merge, no type checks
function render() { ... const fn = SCREENS[S.route.v] || SCREENS.home; SCR = fn(S.route) || SCREENS.home({}); ... }  // no try/catch
// verified: {route:null} => blank page on every load; {weeks:"x"} => blank; {hist:"x"} => throws on first tap;
// {route:{v:"qa",i:99}} => "Keep going" on the resume screen throws (q is undefined)
~~~

**Improved version:**

~~~js
function loadState() {
  const d = fresh(); let raw = null;
  try { raw = JSON.parse(localStorage.getItem(C.storageKey)); } catch (e) { console.warn("RLRA: unreadable saved state, starting fresh", e); }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return d;
  const s = Object.assign(d, raw);
  for (const k of Object.keys(fresh())) {                 // type-check each top-level key against the default
    const want = fresh()[k], got = s[k];
    if (typeof want !== typeof got || Array.isArray(want) !== Array.isArray(got) || (want && !got)) s[k] = want;
  }
  if (!s.route || typeof s.route.v !== "string") s.route = { v: "home" };
  return s;
}
function render() {
  try { renderUnsafe(); }
  catch (err) {
    console.error("RLRA render failed", S.route, err);
    S.route = { v: "home" }; S.hist = []; save();
    try { renderUnsafe(); } catch (err2) { showResetScreen(); }   // card with one "Start over" button that clears storage and reloads
  }
}
~~~

**Why:** The key rlra_tryout_v1 has been reused across every rebuild, so testers carry old-shape state into new code; one bad field now means a blank page they cannot fix without clearing site data.

### B-04 · High · Suspected

**File:** js/app.js:271, 306, 323, 324, 362, 385; data/weeks48.js (scene reorder)  
**Issue:** Saved progress is keyed by scene INDEX ("w4s12") and the schema is never versioned, so the v5.4 rebuild of Weeks 4-8 (19-20 scenes became 26-30) misaligns returning testers' answers, ticks and resume points

**Current code:**

~~~js
const key = "w" + r.n + "s" + i;             // scene() key: index in buildWeek() output
S.seen["w" + r.n + "s" + i] = 1;               // L405
S.notes[key], S.mast[key], S.prac[key], S.kcheck[key]
fresh() => { v: 1, ... }                        // v is never read; storageKey still "rlra_tryout_v1"
~~~

**Improved version:**

~~~js
// 1) give every scene a stable id in the data ({ id: "w4-leak-rent", t: "leak", ... }) and key state by it
const key = sc.id || ("w" + r.n + "s" + i);
// 2) version the saved blob and migrate or reset on mismatch
const SCHEMA_VERSION = 3;                       // bump on any data/scene reorder
if (raw.v !== SCHEMA_VERSION) raw = migrate(raw) || null;
~~~

**Why:** Not reproduced against a real v5.2 save, but the index shift is certain from the data: any reorder or insert changes which prompt a saved answer, Complete tick or resume position points to.

### B-05 · Medium · Confirmed

**File:** js/app.js:508, 53, 87  
**Issue:** Race between the mute button and the one-time document click listener: with sound saved On, the first tap on the mute button turns the river noise ON while the UI says Off

**Current code:**

~~~js
if (S.sound) document.addEventListener("click", function once() { sound(true); document.removeEventListener("click", once); });
// button handler runs first: S.sound = false; sound(false)  (audio is still null, nothing to suspend)
// document handler then runs: sound(true)  => AudioContext created and playing; header shows muted
// verified with a stubbed AudioContext: events ["created"] and S.sound === false
~~~

**Improved version:**

~~~js
document.addEventListener("click", function once() {
  document.removeEventListener("click", once);
  if (S.sound) sound(true);          // re-read the CURRENT preference at the time of the first gesture
});
~~~

**Why:** The listener acts on the value of S.sound from page load instead of its current value, so the first tap can start audio the learner just turned off.

### B-06 · Medium · Confirmed

**File:** js/app.js:492-494  
**Issue:** Growth report says "12 of 8 Captain's Challenges passed": bonus challenges (and bonus practice checks) are counted with the 8 weekly ones

**Current code:**

~~~js
const mast = Object.values(S.mast).filter((m) => m.total); const passed = mast.filter((m) => m.pass).length;
... passed + " of 8 Captain's Challenges passed" ...      // S.mast also has keys like "bestate23"; verified 12 records => "12 of 8"
prac = sumObj(S.prac)                                     // same leak for guided practice
~~~

**Improved version:**

~~~js
const WEEKLY = /^w\d+s\d+$/;
const weekly = (o) => Object.entries(o || {}).filter(([k]) => WEEKLY.test(k)).map(([, v]) => v);
const mast = weekly(S.mast).filter((m) => m.total), passed = mast.filter((m) => m.pass).length;
... passed + " of " + R.weeks.length + " Captain's Challenges passed" ...
~~~

**Why:** Bonus scene keys ("b"+id+index) share S.mast and S.prac with weekly keys, so the learner's headline mastery number can exceed its own denominator.

### B-07 · Medium · Confirmed

**File:** js/app.js:323, 405  
**Issue:** Playbook sections show "✔ Complete" as soon as the scenes were VIEWED, even if the learner answered nothing

**Current code:**

~~~js
S.seen["w" + r.n + "s" + i] = 1;                          // set on render, L405
const done = (nos) => nos.every((no) => list.every((s, i) => s.no !== no || seen["w" + w.n + "s" + i]));
// verified: Week 2 finale after only opening scenes => 10 of 11 sections "Complete"
~~~

**Improved version:**

~~~js
// record completion when the learner leaves a scene via its main button, and only if the scene's own rule is met
const next = () => { if (sceneIsSatisfied(sc, key)) S.done[key] = 1; save(); advance(); };
const done = (nos) => nos.every((no) => list.every((s, i) => s.no !== no || S.done["w" + w.n + "s" + i]));
~~~

**Why:** The Playbook claims to be "built only from your confirmed responses", but Complete currently means "scrolled past", which misstates the learner's work on the deliverable.

### B-08 · Medium · Confirmed (needs a product call)

**File:** js/app.js:381, 388, 395, 300, 502  
**Issue:** The 80% mastery bar is displayed but never enforced: a 0/10 Knowledge Check still enables Next, every week completes, the certificate has no mastery check, and "Unlock all weeks" sits in learner Settings

**Current code:**

~~~js
main: { label: "Next", fn: next }, links: Q.met ? [] : [{ label: "Try again", ... }]        // L381: Next is always enabled
// verified: Week 2 Knowledge Check 0 of 10 (0%) => Next enabled
tg("unlockAll", "Unlock all weeks")                                                    // L300 in Settings for every user
~~~

**Improved version:**

~~~js
const MASTERY_TARGET = 80;                  // one named constant, used by data and engine
main: { label: Q.met ? "Next" : "Try again", fn: Q.met ? next : retry }       // or allow "Continue anyway" with a flag stored for the report
// show the unlockAll toggle only when location.search includes "review=1"
~~~

**Why:** The approved design says 80% is the bar, and the certificate wording says "completed", so either the engine enforces (or at least records) the bar or the copy should stop implying it.

### B-09 · Medium · Confirmed

**File:** js/app.js:208, 242, 254, 255, 275, 482, 502  
**Issue:** All date stamps use UTC, so after 7:00 PM Eastern the certificate, Yearbook, day completions and feedback show tomorrow's date

**Current code:**

~~~js
new Date().toISOString().slice(0, 10)       // 7 sites
// verified in America/New_York with the clock at 2026-12-09 8:00 PM: certificate prints 2026-12-10
~~~

**Improved version:**

~~~js
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
// replace all 7 call sites with today()
~~~

**Why:** toISOString() is always UTC, so an evening learner in Detroit gets a certificate dated the next day.

### B-10 · Medium · Confirmed

**File:** data/calcs.js:5, 21-22, 37, 45, js/app.js:98, 333  
**Issue:** Calculators show "$NaN", "$∞" and "$-5" for blank or zero inputs; an empty box silently becomes 0; negatives are accepted everywhere

**Current code:**

~~~js
function pmt(P, ratePct, n) { const i = ratePct / 100 / 12; return i === 0 ? P / n : P * i / (1 - Math.pow(1 + i, -n)); }
const toNum = (s) => { const n = parseFloat(String(s).replace(/[$,%\s]/g, "")); return isNaN(n) ? null : n; };
el.oninput = () => { const x = toNum(el.value); st[k] = x == null ? 0 : x; ... }
// node fuzz: loan[n=0] "Payment $∞", loan[all 0] "$NaN", mortgage[years=0] "$∞", rentbuy[all 0] "$NaN a month",
//            incomegap[all 0] "Covered, with $-0 to spare", most calcs[neg] "$-320"
~~~

**Improved version:**

~~~js
function pmt(P, ratePct, n) { if (!(n > 0) || !(P >= 0)) return NaN; const i = ratePct / 100 / 12; return i === 0 ? P / n : P * i / (1 - Math.pow(1 + i, -n)); }
const $ = (n) => !Number.isFinite(n) ? "—" : (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: Math.abs(n % 1) > 0.0001 ? 2 : 0, maximumFractionDigits: 2 });
// in calcBlock: clamp with per-input min/max from the data ([key, label, default, {min:0,max:...}]) and, if the result text
// contains NaN/Infinity, render "Check your numbers" instead of the formatted result
const safeRun = (c, st) => { const r = c.run(st); return /NaN|Infinity|∞/.test(r.main + r.lines.join()) ? { main: "Check your numbers", lines: [] } : r; };
~~~

**Why:** A learner who clears a field (a normal thing to do while typing) sees broken currency strings instead of a prompt, and the text reads as a bug in a finance product.

### B-11 · Medium · Confirmed

**File:** js/app.js:12  
**Issue:** localStorage failures (quota, private mode, storage disabled) are swallowed; the UI keeps saying "Your place is saved" while nothing persists

**Current code:**

~~~js
const save = () => { try { localStorage.setItem(C.storageKey, JSON.stringify(S)); } catch (e) {} };
// verified with setItem stubbed to throw QuotaExceededError: no message anywhere in the UI
~~~

**Improved version:**

~~~js
let saveFailed = false;
const save = () => {
  try { localStorage.setItem(C.storageKey, JSON.stringify(S)); saveFailed = false; }
  catch (e) { if (!saveFailed) console.warn("RLRA: could not save progress", e); saveFailed = true; }
};
// in render(): if (saveFailed) h = '<p class="fb-no" role="alert">This device is not saving your progress. Keep this tab open.</p>' + h;
~~~

**Why:** The titlecard promises "Stop anytime; your place is saved", so a silent failure to save turns into lost learner work with no explanation.

### B-12 · Medium · Confirmed

**File:** js/app.js:250, 482  
**Issue:** Copy buttons wrap an async clipboard call in try/catch, which cannot catch a rejected promise; the UI says "Copied." even when the copy was denied, and an unhandled rejection is logged

**Current code:**

~~~js
try { navigator.clipboard.writeText(el.value); } catch (e) { try { document.execCommand("copy"); } catch (x) {} } T.copied = 1; render();
// verified with a rejecting clipboard: "Copied." shown, unhandledrejection NotAllowedError
~~~

**Improved version:**

~~~js
async function copyText(text, el) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) { try { if (el) el.select(); return document.execCommand("copy"); } catch (e2) { return false; } }
}
fn: async () => { T.copied = (await copyText(el.value, el)) ? 1 : -1; render(); }      // -1 => "Select the text and copy it yourself."
~~~

**Why:** A learner pasting feedback for the Academy would paste nothing and never know the copy failed.

### B-13 · Medium · Confirmed

**File:** js/app.js:83, 74-75, 94  
**Issue:** Accessibility blocker for keyboard and screen-reader users: every navigation rebuilds #app so focus falls to <body>, and aria-live="polite" on both #app and .card re-announces the entire screen on every tap

**Current code:**

~~~js
<div id="app" aria-live="polite"> ... '<section class="card" aria-live="polite">' ...
app.innerHTML = h;        // focus is lost; verified: activeElement is BODY after pressing Enter on the main button
~~~

**Improved version:**

~~~js
// index.html: <div id="app"></div><div id="sr-status" class="sr-only" role="status" aria-live="polite"></div>
// render(): after app.innerHTML = h
const routeChanged = key !== prevKey;
if (routeChanged) { const h = app.querySelector("h1, h2") || app.querySelector("main"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } document.getElementById("sr-status").textContent = sc.title || ""; }
~~~

**Why:** Without moving focus to the new screen's heading, a keyboard or VoiceOver user must tab through the header again after every tap and hears the whole card re-read on every chip toggle.

### B-14 · Medium · Confirmed

**File:** js/app.js:100, 370, 376, 383, 390, 362, 475-476  
**Issue:** Several inputs have no accessible name: numeric answers in Guided practice, Baseline, Knowledge Check and Challenge (ids kn, bn, qk, cn), the reflection textarea (rf), the Your Turn textarea (dt) and the project line (dp, placeholder only)

**Current code:**

~~~js
numInput("kn", a)            // label omitted => <input class="txt" id="kn"> with no <label>/aria-label
'<textarea class="txt" id="rf" rows="3" maxlength="240">'   // follows a plain <p>, not a <label>
~~~

**Improved version:**

~~~js
function numInput(id, val, label) {
  return '<label class="f' + (label ? "" : " sr-only") + '" for="' + id + '">' + esc(label || "Your answer") + '</label><input class="txt" id="' + id + '" inputmode="decimal" autocomplete="off" value="' + esc(val == null ? "" : val) + '">';
}
// reflect: '<label class="f" for="rf">' + esc(sc.q) + '</label><textarea ...>'
~~~

**Why:** Screen readers announce these as "edit text" with no question, so a blind learner cannot tell what they are answering (found by a DOM scan across all week scenes).

### B-15 · Medium · Confirmed

**File:** js/app.js:140  
**Issue:** Name field strips every non-Latin character with no message: typing "李明" gives an empty name and a permanently disabled button; "Mary Ann" displays whole but saves "Mary"

**Current code:**

~~~js
v = v.split(/\s+/)[0].replace(/[^A-Za-z\u00C0-\u024F'\-]/g, "").slice(0, 20); S.name = v; ...
// verified: "李明" => S.name "", Continue disabled, warning text empty
~~~

**Improved version:**

~~~js
v = v.split(/\s+/)[0].replace(/[^\p{L}\p{M}'’\-]/gu, "").slice(0, 20);          // any language
root.querySelector("#nmw").textContent = bad ? R.lexi.private + " First name only." : (!v && el.value.trim() ? "Please use letters only." : "");
el.value = v;                                                                         // show what will be saved
~~~

**Why:** A learner whose name is not in Latin letters is silently blocked at step 2 of the Pre-Game, and everyone else is shown text different from what is stored.

### B-16 · Medium · Suspected

**File:** js/app.js:18, 91  
**Issue:** No guard against double-tap: go() is synchronous and replaces the whole DOM, so a second tap can land on the NEXT screen's main button at the same spot (could skip a scene or submit an empty feedback)

**Current code:**

~~~js
const mb = document.getElementById("mainBtn"); if (mb && sc.main) mb.onclick = () => sc.main.fn();
// Playwright double-clicks advanced only one screen in 3 trials, so this is not reproduced; it depends on the two screens' button positions
~~~

**Improved version:**

~~~js
let lastNavAt = 0;
function guard(fn) { return () => { const now = performance.now(); if (now - lastNavAt < 350) return; lastNavAt = now; fn(); }; }
if (mb && sc.main) mb.onclick = guard(sc.main.fn);
~~~

**Why:** On a phone, a fast double-tap is common and the app has no debounce, so a mis-tap on Save my feedback or Finish the episode is one frame away.

### B-17 · Low · Confirmed (by reading)

**File:** js/app.js:357-359  
**Issue:** Replaying a choice ("Try another choice") pushes a new record each time, so "My decisions" and the Playbook list every attempt, not the final one

**Current code:**

~~~js
onOpt(root, (j) => { T.pick = j; ... S.choices.push({ id: sc.id, week: ..., label: ... }); save(); render(); })
~~~

**Improved version:**

~~~js
S.choices = S.choices.filter((c) => c.id !== sc.id);      // one record per scene
S.choices.push({ id: sc.id, week: w ? w.n : 0, pick: j, tag: c.tag, label: ... });
~~~

**Why:** The Home screen shows the last six decisions, so one replayed scene can push four other real decisions off the list.

### B-18 · Low · Confirmed

**File:** data/stages.js (R.week16), js/app.js:393  
**Issue:** Week 1 has no "Week 1 at your stage" line (R.week16 has keys 2-8 only); the other seven weeks do

**Current code:**

~~~js
(R.week16 && R.week16[w.n] ? '<p class="note"><b>Week ' + w.n + " at your stage:</b> " ... : "")     // silently omitted for week 1
~~~

**Improved version:**

~~~js
// add R.week16[1] (16 entries) in data, and fail loudly in the content validator:
for (const w of R.weeks) if (!R.week16[w.n] || R.week16[w.n].length !== R.ageGroups16.length) errors.push("week16 missing/short for week " + w.n);
~~~

**Why:** The age-range personalization is inconsistent on the first episode every learner sees.

### B-19 · Low · Suspected (latent)

**File:** data/calcs.js:12-13, js/app.js:430, 439  
**Issue:** RLRA.tax2025.table() returns null outside $3,000-$99,999; labValues() and the Tax Table excerpt do not handle that

**Current code:**

~~~js
table(ti) { if (ti < 3000 || ti >= 100000) return null; ... }
tax = Tx.table(taxable)  ...  refund: p.withheld - tax              // null => 0, silently wrong
R.tax2025.table(lo).toLocaleString()                                 // TypeError if a row is within 50 of the limit
~~~

**Improved version:**

~~~js
const tax = Tx.table(taxable);
if (tax == null) throw new Error("Lab profile outside supported Tax Table range: " + taxable);   // fail at load/test time
// excerpt: const t = R.tax2025.table(lo); ... (t == null ? "—" : t.toLocaleString())
~~~

**Why:** Both lab profiles are in range today (taxable $32,370 and $40,500), so this only bites when someone edits the profiles, but it would then fail quietly or crash mid-lesson.

## Maintainability

### M-01 · High · Confirmed

**File:** js/app.js:336-402 (scene), 134-160, 489-505, 25-45, 451-464, 468-485, 432-448, 216-231  
**Issue:** Giant functions: scene() is 67 lines and 19.5 KB with 27 switch cases; 12 functions exceed 2,000 characters; physical lines run up to 1,087 characters, so diffs, reviews and bug fixes (see B-01) are error-prone

**Current code:**

~~~js
function scene(sc, ctx) {        // L336-402
  switch (sc.t) { case "titlecard": ... case "recap": ... case "power": ... /* 27 cases, each 300-1,000 chars per line */ }
}
// sizes (chars): scene 19,548 | SCREENS.pg 7,672 | SCREENS.fin 7,408 | bg 6,032 | builderScene 5,827 | SCREENS.day 5,126 | labScene 4,699 | SCREENS.res 4,462
~~~

**Improved version:**

~~~js
const SCENES = { titlecard: sceneTitlecard, recap: sceneRecap, power: scenePower, teach: sceneTeach, leak: sceneLeak, quiz: sceneQuiz, challenge: sceneChallenge, /* ... */ };
function scene(sc, ctx) {
  const view = makeBase(sc, ctx);                              // kicker, env, head
  return (SCENES[sc.t] || sceneFallback)(sc, ctx, view);       // each handler <= 40 lines
}
// build HTML with small helpers (h1(), p(cls, text), table(rows)) instead of 1,000-char string concatenations
~~~

**Why:** By physical lines only scene() breaks the 50-line limit, but each of the twelve large functions packs more than 50 statements into long lines, which is exactly how the doubled "+ +" in B-01 went unnoticed.

### M-02 · Medium · Confirmed

**File:** js/app.js:369, 371, 380, 387 (twice in 387)  
**Issue:** The answer-correct test is copy-pasted five times, and the challenge computes it twice in one handler (once for rows, once for points); kc, baseline, quiz and challenge are four near-clones

**Current code:**

~~~js
const okNow = sub && (it.type === "num" ? toNum(a) === it.ans : a === it.ans);              // kc
const a = Q.ans[j], ok = it.type === "num" ? toNum(a) === it.ans : a === it.ans;                // quiz
... sc.items.forEach((it, j) => { const a = M.ans[j], ok = it.type === "num" ? toNum(a) === it.ans : a === it.ans; ...  // challenge (again)
~~~

**Improved version:**

~~~js
const isCorrect = (it, a) => it.type === "num" ? toNum(a) === it.ans : a === it.ans;
function gradeItems(items, ans) {
  return items.map((it, j) => ({ it, ok: isCorrect(it, ans[j]) }));
}
const graded = gradeItems(sc.items, M.ans), c = graded.filter((g) => g.ok).length, pts = graded.reduce((s, g) => s + (g.ok ? g.it.pts || 0 : 0), 0);
~~~

**Why:** Scoring rules (for example tolerance for decimals) would have to change in five places today; one helper makes the rule single-sourced.

### M-03 · Medium · Confirmed

**File:** js/app.js:147, 152, 195, 363, 454, 455, 498  
**Issue:** The "toggle a value in an array" chip logic is hand-written seven times with slightly different rules (max 3 on the plan, none elsewhere)

**Current code:**

~~~js
const v = b.dataset.chip, a = S[field]; const j = a.indexOf(v); if (j >= 0) a.splice(j, 1); else a.push(v); save(); render();
~~~

**Improved version:**

~~~js
function toggleIn(arr, v, max) { const j = arr.indexOf(v); if (j >= 0) arr.splice(j, 1); else if (!max || arr.length < max) arr.push(v); return arr; }
const bindChips = (root, arr, max) => root.querySelectorAll("[data-chip]").forEach((b) => b.onclick = () => { toggleIn(arr, b.dataset.chip, max); save(); render(); });
~~~

**Why:** One tested helper replaces seven edits-in-lockstep and gives one place to fix things like the max-3 rule.

### M-04 · Medium · Confirmed

**File:** js/app.js:7-9, 271-277, 308, many  
**Issue:** State schema is implicit: fresh() lists 28 keys, but 14 more are created lazily across the file (notes, yb, prac, mast, seen, kcheck, kc2, base, rec, shared, discOK, introSeen, preDone, resumeTo) while 4 declared keys are never used (v, gps, mastery, lab); names drift (prac / mast / mastery / kcheck / kc2)

**Current code:**

~~~js
fresh() => { v:1, ..., mastery: {}, gps: [], lab: null, ... }     // never read
S.kcheck = S.kcheck || {};  S.base = S.base || {};  S.seen = S.seen || {};  S.kc2 = S.kc2 || {};   // scattered lazy init
// route params: { v:"wk", n } = week number, but { v:"rec", n } = record index
~~~

**Improved version:**

~~~js
/** @typedef {{v:number,name:string,age:?number,route:{v:string},hist:object[],weeks:Object<number,{i:number,done:boolean}>,
 *   notes:Object<string,*>,mast:Object<string,{score:number,total:number,pass:boolean}>,prac:Object<string,Object>,kcheck:Object,kc2:Object,seen:Object,yb:Object,rec:Object}} State */
/** @returns {State} */ function fresh() { /* every key, once, with its real default */ }
// rename: mast -> challenges, prac -> practice, kcheck -> knowledgeChecks, kc2 -> kcSummary; route { v:"rec", n } -> { v:"rec", idx }
~~~

**Why:** The missing defaults are the direct cause of B-02 and B-03, and a typedef gives editors and reviewers one place to see the shape.

### M-05 · Medium · Confirmed

**File:** js/app.js:271, 405, 380, 387, 323  
**Issue:** Rendering mutates and saves state: wk() creates S.weeks entries during Home render, SCREENS.wk writes S.seen and saves on every render, and the quiz/challenge Results screens compute scores, write Q/M/S.kc2 and save inside scene()

**Current code:**

~~~js
SCREENS.wk = (r) => { ... wk(r.n).i = i; S.seen = S.seen || {}; S.seen["w" + r.n + "s" + i] = 1; save(); const out = scene(...)  }
... Q.score = c; Q.total = ...; Q.pct = pct; Q.met = pct >= tgt; S.kc2[w.n] = { pct, met: Q.met }; save();   // inside the render of the results screen
~~~

**Improved version:**

~~~js
// pure view: scene(sc, ctx) returns a screen description only
// commit step on the action that causes the change:
function submitQuiz(key, sc) { const r = gradeQuiz(sc, S.kcheck[key].ans); Object.assign(S.kcheck[key], r); S.kc2[w.n] = { pct: r.pct, met: r.met }; save(); }
fn: () => { submitQuiz(key, sc); T.k = k + 1; render(); }
~~~

**Why:** Toggling Larger text on a results screen re-runs scoring and re-saves; with the render in charge of state, any future re-render trigger (timer, resize) silently rewrites progress.

### M-06 · Medium · Confirmed

**File:** data/weeks.js, data/weeks2.js, data/weeks48.js:7-14, 476, 512  
**Issue:** Layered content: weeks48.js patches Weeks 4-8 on top of weeks.js/weeks2.js with Object.assign and old() look-ups, leaving about 21.7 KB of superseded scenes (17+18+17+18+15 old scenes) plus the old Days 22-56 lessons as dead data, and a load-time throw if any look-up fails

**Current code:**

~~~js
const old = (n, f) => { const s = W(n).snips.find(f); if (!s) throw new Error("Week " + n + ": scene not found"); return s; };
Object.assign(W(4), { ..., snips: [ ... ] });   // replaces the old snips array wholesale
R.daily.lessons.splice(21, 35, ...)             // overrides days 22-56 in place
// measured: old scenes not in the final data: W4 4.1 KB, W5 4.9, W6 4.7, W7 4.9, W8 3.0
~~~

**Improved version:**

~~~js
// 1) move the 8 scenes still reused via old() into weeks48.js as plain objects, delete Weeks 4-8 from weeks.js/weeks2.js
// 2) rename weeks48.js to weeks_4_8.js or split into one file per week (data/weeks/w4.js ...)
// 3) final-shape check at load, not a throw:
const problems = validateContent(RLRA); if (problems.length) console.error("RLRA content problems", problems);
~~~

**Why:** Two sources of truth for Weeks 4-8 means an edit in the wrong file does nothing (silently), and a rename in an old scene breaks page load.

### M-08 · Medium · Confirmed

**File:** js/app.js (80 at L34-40, 378, 387-388; 12 at L158, 183, 191, 218, 225, 233, 491; 56 at L49, 289, 476, 494), L277, L438, L477  
**Issue:** Magic numbers and strings: the 80% bar and 0.7 pass ratio, 12 questions, 56 days, 8 episodes, 2 questions per lane (/ 2 * 100), the history cap 120, input limits (240/160/120/90/20), the sandbox goal 240, the Yearbook slot map (YBREC = 10, 11 + index), a hard-coded 2025 standard deduction in the docs panel, "$100,452" typed into Day 33 text, and the grad/pre-game titles pasted 5 times each although R.titles exists

**Current code:**

~~~js
const YBREC = 10, ybBonus = (id) => 11 + R.bonuses.findIndex((b) => b.id === id);      // depends on the order of the YB array
'<b>2025 standard deduction</b><br>Single: $15,750 ...'                                   // stdSingle already in calcs.js
"$100 a month for 30 years is $36,000 put in. A pretend 6% growth could make it about $100,452 ..."   // duplicates calcs.grow
const p = Math.round(sc.lanes[l.id] / 2 * 100)                                                // 2 = questions per lane
~~~

**Improved version:**

~~~js
RLRA.config = Object.assign(RLRA.config, { masteryTarget: 80, challengePassRatio: 0.7, questionCount: 12, questionsPerLane: 2, days: 56, weeks: 8, historyMax: 120, maxLen: { note: 240, log: 160, line: 120, text: 90, name: 20 } });
const ybIndex = (key) => YB.findIndex((r) => r.key === key);        // Yearbook rows carry a key: "records", "bonus:estate"
'<b>2025 standard deduction</b><br>Single: ' + $m(R.tax2025.stdSingle) + ' ...'
// use R.titles.grad / R.titles.pregame everywhere; compute the Day 33 example from R.calcs.grow.run(...)
~~~

**Why:** The 80%, 12 and 56 figures appear in code, data and user-facing copy, so changing one product decision means hunting through many places and missing at least one.

### M-09 · Medium · Confirmed

**File:** js/app.js:10, 12, 53, 199, 250, 253, 482; data/weeks48.js:8, 512  
**Issue:** Inconsistent error handling across 7 catch sites and 2 load-time throws: JSON.parse failure silently discards the learner's data, save and sound and openFb swallow, clipboard uses try/catch around a Promise (never catches), the calculator pad catch resets the display, render has no catch, data load throws with no handler

**Current code:**

~~~js
L10  catch (e) { S = fresh(); }          // swallow, and the corrupt blob is then overwritten by the next save()
L12  catch (e) {}                         // swallow
L53  catch (e) {}                         // swallow (audio promise rejections are never caught at all)
L199 catch (x) { e = ""; }                // swallow, reset display
L250 try { navigator.clipboard.writeText(...) } catch (e) { try { execCommand } catch (x) {} }   // ineffective, swallow
L253 try { window.open(...) } catch (e) {}                                                      // swallow
data/weeks48.js:8,512  throw new Error(...)                                                      // hard fail at load
~~~

**Improved version:**

~~~js
const log = { warn: (...a) => console.warn("[RLRA]", ...a), error: (...a) => console.error("[RLRA]", ...a) };
const safe = (label, fn, fallback) => { try { return fn(); } catch (e) { log.warn(label, e); return typeof fallback === "function" ? fallback(e) : fallback; } };
// storage: safeStorage.get/set (see B-03, B-11); async: await inside try/catch (see B-12); render: boundary (see B-03)
// rule: user-visible failure => message in the UI; developer-only failure => log.warn; never an empty catch
~~~

**Why:** The same kind of failure is handled five different ways, and the two that matter most to learners (lost progress, failed copy) are the ones that fail silently.

### M-11 · Medium · Confirmed

**File:** js/app.js (whole file, 512 lines in one IIFE)  
**Issue:** The engine does everything in one closure: persistence, routing, an SVG scene generator (bg), audio synthesis, a calculator pad (eval), scoring, about 25 screens, and hundreds of lines of learner copy inline (LEXI lines, titles, disclaimers); none of it can be unit-tested without a browser

**Current code:**

~~~js
(function () { "use strict"; const R = window.RLRA ... /* state, router, art, audio, 25 SCREENS, scoring, labs, builder */ })();
~~~

**Improved version:**

~~~js
js/store.js     // fresh/load/save/migrate  (pure, node-testable)
js/router.js    // go/back/hist, route guards
js/score.js     // scoreOf, gradeItems, bands (pure)
js/ui.js        // esc, opts, chips, numInput, say, pic, bg
js/screens/*.js // pg.js, qa.js, week.js, day.js, fin.js ...
data/*.js       // all copy (move the inline LEXI lines into R.lexi)
~~~

**Why:** Splitting the pure parts (store, scoring) out is what makes the regression tests that would have caught B-01 to B-03 cheap to write.

### M-12 · Medium · Confirmed

**File:** data/*.js (no validation), tests/  
**Issue:** No data-shape validation or JSDoc: the app trusts about 350 KB of hand-written content objects; a missing field surfaces only when that screen is rendered. A validator I wrote for this review (/workspace/rlra-review/validate.cjs) found only one gap (B-18), so the content is in good shape, but nothing keeps it that way

**Current code:**

~~~js
// no check that: every leak/aavd has an ok option; every quiz/challenge item's ans is inside opts; rubric points sum to 100;
// stageScenes[week][group] exist and have 2 choices (the "Try the other choice" button uses 1 - o); week16 has 16 entries; order steps <= 6 (T.shuf list)
~~~

**Improved version:**

~~~js
// tests/validate_content.cjs, run in CI and before every zip:
for (const w of R.weeks) for (const s of w.snips) {
  if ((s.t === "leak" || s.t === "aavd") && !s.opts.some((o) => o.ok)) err(w.n, s, "no correct option");
  if (s.t === "order" && s.steps.length > 6) err(w.n, s, "order scene longer than the 6-slot shuffle");
  if (s.t === "challenge" && s.items.some((i) => i.pts) && s.items.reduce((a, i) => a + i.pts, 0) !== 100) err(w.n, s, "rubric != 100");
}
~~~

**Why:** Content is where most of the changes are made (nine rounds so far), and a cheap script catches unsolvable questions and short arrays before a learner does.

### M-07 · Low · Confirmed

**File:** js/app_part1-7.txt, js/app.js:11, 142, data/core.js, tests/  
**Issue:** Dead code and leftovers: 496 lines of stale app_part*.txt; the S.age === 93 clamp from the old 17-single-age model; T.lg is set but never read; fresh() keys v/gps/mastery/lab; R.titles, R.lexiRules, six R.lexi lines (notYet, gotIt, bigDecision, under18, safety, weekDone) and quotes knowBetter/giving never used; unused art PNGs (about 1 MB); tests/*.bak, tests/patch_*.py

**Current code:**

~~~js
S = Object.assign(fresh(), S); if (S.age === 93 || S.age > 88) S.age = 88;
if (S.age >= 63 && T.lg == null) { T.lg = 1; }        // T.lg never read
~~~

**Improved version:**

~~~js
S = Object.assign(fresh(), S); if (S.age > MAX_AGE_BAND) S.age = MAX_AGE_BAND;      // const MAX_AGE_BAND = 88
// delete: js/app_part*.txt, T.lg line, unused data keys, art/*.png, tests/bak_* (keep in git history, not in the shipped folder)
~~~

**Why:** Dead files and keys invite edits in the wrong place (the README already warns that app_part*.txt is out of date) and inflate the shipped zip.

### M-10 · Low · Confirmed

**File:** data/calcs.js (first1000/biz1000/bizsim; taxdam/reserve/toll; emergency/emharbor; netprice/edufund; grossnet/netpay/refund)  
**Issue:** Overlapping calculators and duplicated formulas: three "First $1,000" simulators, three tax-reserve calculators, two emergency-fund calculators, two net-price calculators, and the 52/12 weeks-per-month basis in both timesave and aivalue; the $ formatter is reached as $, RLRA.money and $m

**Current code:**

~~~js
first1000 (price/sales/exp)   biz1000 (goal/price/vc/fixed/mins)   bizsim (price/vc/fixed/sales)   // same idea, 3 shapes and 3 sets of rounding
~~~

**Improved version:**

~~~js
const WEEKS_PER_MONTH = 52 / 12;
const reserve = (profit, pct) => r2(profit * pct / 100);          // shared by taxdam, reserve, toll
// merge: first1000 + biz1000 -> bizsim with optional "goal" and "minutes" fields; emharbor = emergency with a months input
~~~

**Why:** Three copies of the same math means a rounding or wording fix lands in one and not the others, and learners can meet different answers to the same question.

### M-13 · Low · Confirmed

**File:** js/app.js:20, 510; tests/  
**Issue:** Test hooks ship in production (RLRA._state returns the live mutable state, _go, _T, _buildWeek) and the answer key is in data/key.js; tests/ holds about 25 ad-hoc scripts, .bak copies and patch_*.py with no runner or package script

**Current code:**

~~~js
R._state = () => S; R._go = go;      R._T = () => T; R._buildWeek = buildWeek; /* test hooks (read-only) */   // not read-only
~~~

**Improved version:**

~~~js
if (new URLSearchParams(location.search).has("test")) { R._state = () => structuredClone(S); R._go = go; R._buildWeek = buildWeek; }
// package.json: "scripts": { "test": "node tests/validate_content.cjs && node tests/walk_v54.mjs" }
~~~

**Why:** Anyone can type RLRA._state().unlockAll = true in the console; harmless for a tryout, but it should be a deliberate choice before a public launch.

## Minor

### N-01 · Low · Confirmed

**File:** data/calcs.js:6  
**Issue:** Currency formatter prints negatives as "$-5" and zero-negative as "$-0"

**Current code:**

~~~js
const $ = (n) => "$" + Number(n).toLocaleString("en-US", {...});   // "$-320", "$-0"
~~~

**Improved version:**

~~~js
const $ = (n) => { const v = Math.round(n * 100) / 100 || 0; return (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", {...}); };
~~~

**Why:** "-$320" is the form people expect, and "|| 0" removes the "-0" in the income-gap result.

### N-02 · Low · Confirmed

**File:** js/app.js:98  
**Issue:** toNum() is lenient: "180abc" is graded as 180, "1,5" as 15, "1.2.3" as 1.2, "1e3" as 1000

**Current code:**

~~~js
const toNum = (s) => { const n = parseFloat(String(s).replace(/[$,%\s]/g, "")); return isNaN(n) ? null : n; };
~~~

**Improved version:**

~~~js
const toNum = (s) => { const t = String(s).replace(/[$,\s]/g, "").replace(/%$/, ""); return /^-?\d*\.?\d+$/.test(t) ? parseFloat(t) : null; };
~~~

**Why:** Assessment answers should be strict about what counts as a number; today typos such as "180abc" are accepted.

### N-03 · Low · Confirmed

**File:** data/calcs.js:15-21  
**Issue:** payoff() stops at 1,200 months without saying so (a $100,000 balance at 24% paying $2,001 reports 384 months, but a smaller margin silently caps)

**Current code:**

~~~js
while (bal > 0.005 && m < 1200) { ... }  return { months: m, interest: r2(interest) };
~~~

**Improved version:**

~~~js
const MAX_MONTHS = 1200;  ...  if (bal > 0.005) return { capped: true, months: MAX_MONTHS };   // UI: "More than 100 years"
~~~

**Why:** A capped result would be shown as if it were a real payoff date.

### N-04 · Low · Confirmed (by reading)

**File:** js/app.js:17, 476  
**Issue:** lane() silently falls back to the first lane (Money) when no lane was chosen, so a learner who unlocked ahead sees "My Money Management System" in Days 31-56

**Current code:**

~~~js
const lane = () => R.lanes.find((l) => l.id === S.lane) || R.lanes[0];
~~~

**Improved version:**

~~~js
const lane = () => R.lanes.find((l) => l.id === S.lane) || null;      // callers show "your lane project" when null
~~~

**Why:** Showing a lane the learner never picked is misleading content.

### N-05 · Low · Confirmed

**File:** js/app.js:296, 141, 163, 233, 249, 253; index.html  
**Issue:** Security hygiene (static site, no real exposure today): two unescaped sinks (R.ageLabel(S.age) and "Added " + S.yb[k]) fire script when the saved state is tampered with (verified with an img-onerror payload); the outside-form link has rel="noopener" but no noreferrer; the calculator uses Function(...) (blocks any future CSP without unsafe-eval); there is no CSP meta

**Current code:**

~~~js
"<td>" + (S.yb && S.yb[k] ? "Added " + S.yb[k] : "Not finished yet") + "</td>"
'<a href="' + esc(C.feedbackUrl) + '" target="_blank" rel="noopener">'
const v = Function("return (" + e.replace(...) + ")")();
~~~

**Improved version:**

~~~js
"Added " + esc(S.yb[k])          // and esc() around every R.ageLabel(...) that can carry user state
'target="_blank" rel="noopener noreferrer"'
// replace Function() with a 20-line shunting-yard evaluator for + - × ÷
// <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'">
~~~

**Why:** The names and answers a learner types are escaped everywhere I could reach (a payload in every text field only fired through those two sinks), so this is hardening, not a live hole.

### N-06 · Low · Suspected

**File:** js/app.js:114-122  
**Issue:** Intro animation timers are re-armed on every re-render of the intro (for example toggling Larger text mid-intro) and old timers are not cleared; they are guarded by the route check, so harm is limited to double animations

**Current code:**

~~~js
tl.forEach(([t, f]) => timers.push(setTimeout(() => { if (S.route.v === "intro" && document.getElementById("intro")) f(); }, t)));   // timers is local to each bind()
~~~

**Improved version:**

~~~js
let introTimers = [];                                   // module scope
const clearIntro = () => { introTimers.forEach(clearTimeout); introTimers = []; };   // call at the top of render() when leaving or re-rendering
~~~

**Why:** Timers owned by a single render call cannot be cancelled by the next render.

### N-07 · Low · Confirmed

**File:** css/app.css (.nav, .icon, .flink)  
**Issue:** Touch targets under 44 px: Back/Home 76x40, Aa/sound/help 40x40, footer "About and disclaimer" 138x32

**Current code:**

~~~js
.nav { ... height: 40px }  .icon { width: 40px; height: 40px }  .flink { ... }
~~~

**Improved version:**

~~~js
.nav, .icon, .flink { min-height: 44px; min-width: 44px; }
~~~

**Why:** WCAG 2.5.5 and common mobile guidance want 44 px for the most-used buttons, and this app's learners include ages 63 to 93+.

### N-08 · Low · Suspected

**File:** index.html:7-10  
**Issue:** Eleven script tags with no cache-busting or version query: a host that caches js/app.js but serves new data (or the reverse) mixes versions, which is exactly the situation B-04 describes

**Current code:**

~~~js
<script src="data/core.js"><\/script> ... <script src="js/app.js"><\/script>
~~~

**Improved version:**

~~~js
<script src="data/core.js?v=5.4.0"><\/script> ...  <!-- or content-hash filenames from a tiny build step; set Cache-Control: no-cache for *.js -->
~~~

**Why:** Testers who reload after an update can otherwise run a half-old, half-new app.

### N-09 · Low · Suspected

**File:** js/app.js:46-47, 249, 253  
**Issue:** Images and outside links have no failure state: img tags have no width/height or onerror (layout shift, alt text if a file 404s), and a blocked pop-up from openFb() does nothing, yet Share My Results then marks the bonus as shared

**Current code:**

~~~js
function openFb() { try { window.open(C.feedbackUrl, "_blank", "noopener"); } catch (e) {} }
~~~

**Improved version:**

~~~js
function openFb() { if (!C.feedbackUrl) return false; const w = window.open(C.feedbackUrl, "_blank", "noopener,noreferrer"); if (!w) location.assign(C.feedbackUrl); return true; }   // popup blocked => same-tab fallback
~~~

**Why:** A silent no-op tells the learner nothing and records a share that never happened.

### N-10 · Low · Suspected

**File:** js/app.js:19, 208, 489-496  
**Issue:** Back-navigation can re-open a finished assessment (history holds up to 120 routes) and re-submitting recomputes P.score, so a learner could revise the Pre-Game answers after seeing the growth report

**Current code:**

~~~js
fn: () => { const sc = scoreOf(P.ans); P.score = sc; P.done = true; ... }       // always overwrites
~~~

**Improved version:**

~~~js
fn: () => { if (!P.done) { P.score = scoreOf(P.ans); P.done = true; P.date = today(); } save(); go(...); }      // freeze once submitted
~~~

**Why:** The growth report compares Pre vs Post ("You vs. You"), so the baseline should be immutable.
