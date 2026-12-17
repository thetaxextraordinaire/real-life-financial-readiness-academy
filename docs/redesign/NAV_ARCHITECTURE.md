# Proposed navigation

Five tabs on the bottom. One profile menu at the top right. Every current screen still exists. This document is the plan. It is not built into the live app.

The clickable sample is `prototype/index.html`. It uses sample progress and does not read or write `rlra_tryout_v1`.

## The five tabs

| Tab | Job | Primary action on that tab |
| --- | --- | --- |
| Home | Today. Greeting, three stats, LEXI, one next step, this week’s 7 days, a short river preview, four toolkit shortcuts. | Continue my journey |
| Journey | The whole path. Winding map plus the 56 daily lessons under the current episode. | Open the current episode |
| Toolkit | Tools, sorted by kind. Lessons stay separate from price. | Open one category |
| My GPS | The learner’s own records and plans. | Open one record |
| LEXI | The companion. Five moods, then the existing chat. | Ask LEXI |

Bottom labels are Home, Journey, Toolkit, My GPS, and LEXI. Each target is at least 44px tall. Labels are at least 14px.

## Profile menu

A round avatar button at the top right (first initial). It opens a sheet that stops above the bottom bar so it never covers the tabs or the main button. Contents, in order:

1. Learner name and age range (sample only in the prototype).
2. Switch learner, when the household has more than one.
3. Bigger text.
4. Sound.
5. Reduce motion.
6. Feedback (the in-app rating, and the existing Vouchfully form).
7. About and disclaimer.
8. Sign out.

Tester “unlock all weeks” stays inside About, not on Home.

Settings, Aa, the mute icon, the ? icon, and Sign out leave the top bar. They are not deleted.

## Where every current screen goes

Nothing is removed. “Home” in the old link list is replaced by a tab or a profile row.

| Today | New home |
| --- | --- |
| `disc` disclaimer | Still the first gate, before tabs. Also linked from Profile → About. |
| `intro` | Still plays once, before Home. Profile does not repeat it. |
| `pg` Pre-Game beats | Journey → Pre-Game. Home’s next button opens the unfinished beat. |
| `qa`, `qreview`, `qconf` pre | Journey → Pre-Game → Navigation Station. |
| `res` starting point, lanes, GPS v1, LeakFinder | My GPS → Assessments, after they are earned. The first run still happens in order inside Pre-Game. |
| `home` river list | Journey map. Home keeps only a 4-stop preview. |
| `home` 56 day dots | Journey, inside the open episode, 7 days at a time. Home shows only this week’s 7. |
| `wk` episode scenes | Journey → that episode. Back returns to the map. |
| `day` daily lesson | Journey → that episode → that day. |
| `docs` | Toolkit → Documents. |
| Calculators inside episodes | Stay inside the episode. Toolkit → Calculators lists them for practice after the episode has introduced them. |
| `sim` | Toolkit → Simulators. |
| `own` | Toolkit → Ownership. |
| `gloss` | Toolkit → Glossary. |
| `bonus` four episodes | Toolkit → Bonus lessons. A small “optional stream” marker can sit on the Journey map after the week that unlocks each one, using the same `after` rule. |
| `stub`, `w4` | Toolkit → Documents, and still inside Episode 001. |
| `yb` | My GPS → Yearbook. |
| `rec` | My GPS → Records. |
| `fin` growth report | My GPS → Growth report. The first run still follows Graduation on the map. |
| `fin` final GPS, 90-day plan | My GPS → Financial plans. |
| `fin` certificate | My GPS → Certificate. |
| Family conversation prompts (Bonus 01 and Episode 005 reflections) | My GPS → Family legacy conversations. |
| `settings`, Aa, sound, reduce motion | Profile menu. |
| `help` and the LEXI chat bubble | LEXI tab. The floating bubble is retired so it cannot cover the main button. |
| `fb`, `fbout`, Vouchfully link | Profile → Feedback. |
| `about`, footer disclaimer | Profile → About and disclaimer. A one-line disclaimer can stay under the tabs in small type. |
| `resume` | Home, with the same “Keep going” action. |
| Account: sign in, email link, who is learning, learner form, parent OK, lock screen | Still a full-screen gate before tabs. Not a tab. |
| Switch learner, Sign out | Profile menu. |
| Contact the Team | LEXI tab, secondary button. |
| Start over on this device | Profile → About, at the bottom, still a two-tap confirm. |

## Back and Home

The rule stays: Back and Home are always reachable.

- Home is the Home tab. It is visible on every tab, including a lesson, a calculator, and an assessment.
- Back is a text button at the top left of any screen that is not the root of a tab. It uses the same history list `go()` already keeps.
- The root of each tab has no Back button. The Home tab is the safe stop.
- Docs leaves the top bar because Documents is inside Toolkit. A lesson that needs a document still has a text button in the lesson, not a global icon.
- During a 12-question check or a mastery scene, the bottom tabs stay visible but LEXI’s line is encouragement only. The tab does not reveal choices.

## Lesson chrome

```text
[ Back ]                         [ Avatar ]
        one lesson title
        one idea
        [ one black primary button ]
[ Home | Journey | Toolkit | My GPS | LEXI ]
```

The primary button is black. Gold is a thin rule, a completed node, and the small tagline. That keeps gold near 5% of the screen.

The Vercel feedback control, if the host injects it, must sit in the profile sheet or in a gap below the tabs (`padding-bottom` at least 88px plus the safe area). It must not overlay the primary button.

## Journey map rules

The map shows 10 stops, in order:

1. Pre-Game · Every River Has a Beginning
2. Episode 001 · The River Begins With You
3. Episode 002 · The Current That Pulls You Backward
4. Episode 003 · One River. Multiple Streams.
5. Episode 004 · What Lies Beneath the Surface
6. Episode 005 · When the Storm Comes
7. Episode 006 · The Bridge to Opportunity
8. Episode 007 · What Happens at the Dam?
9. Episode 008 · Become the Architect of Your River
10. Graduation · Ownership and Legacy — The End Is Only the Beginning

States use the functions that already exist:

- Completed: `preDone`, or `weeks[n].done`, or graduation finished.
- Current: the first open stop that is not done (`nextStep()`).
- Locked: `weekOpen` or `finOpen` is false. The button does not navigate. It says which episode must finish first.

Opening a current or completed episode shows that week’s 7 daily lessons (days `7*(n-1)+1` through `7*n`) with done, today, and locked from `dayOpen` and `S.days`.

## Migration risks

- Home today is also the index of the whole product. Moving links into tabs will make the walk tests and any screenshot diffs fail even when the lessons are unchanged. Update `tests/walk_v55.mjs` in the same change that moves Home.
- `nextStep()` assumes Home’s button is the way forward. The new Home button must call the same function, not a new path.
- Hiding the top bar’s Home icon is safe only if the Home tab cannot be covered by a modal. The profile sheet and LEXI chat must leave the tab bar tappable.
- Guest mode and the enrollment lock are gates. The new Home must not render behind the lock screen.
- Progress percent is not stored. Computing it on the fly from `weeks` and `days` is safe. Storing a new field is not required and should wait.
- A streak is not stored. Showing one before the rule is defined would invent progress. The prototype labels its streak as sample data.
- Bonus price lines ($46, $146 value, and the $496 Academy line in the LEXI prompt) must not move onto the lesson cards. Keep them out of Toolkit’s lesson list.
- Certificate logic must stay in `certGaps()`. A prettier certificate screen cannot mark a week passed.

## What this phase does not do

It does not change `js/app.js`, scoring, the database, or production. The prototype is a separate file.
