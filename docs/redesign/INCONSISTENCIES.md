# Inconsistencies

Compared: the running screens, the week data files, `content/LEXI_Chatbot_Training_Package.md`, and Adriane’s two reference pictures (a home dashboard and a winding episode map). The Product Bible is not in the repo. `data/core.js` points at Bible v5.1. The LEXI training file points at Bible v5.4. Later week files mention week bibles that were not committed. Where those differ, the notes below say what the app actually shows.

## Episode names

The live titles, after each week file loads, are:

| # | Title the app shows | Topic the app shows | Subtitle the app shows (`so`) |
| --- | --- | --- | --- |
| Pre-Game | Every River Has a Beginning | — | So You Can See Where You're Going, Why It Matters, and Who You'll Become |
| 001 | The River Begins With You | Your First Paycheck | So You Don't Have to Compare Yourself to Anyone Else Again |
| 002 | The Current That Pulls You Backward | Credit and Debt | So Borrowed Money Never Quietly Takes Away Your Freedom |
| 003 | One River. Multiple Streams. | Business, Entrepreneurship, Income and Ownership | So You Never Have to Depend on Just One Paycheck |
| 004 | What Lies Beneath the Surface | Housing, Assets, Liabilities and Ownership | So You Calculate the True Cost Before You Commit |
| 005 | When the Storm Comes | Insurance, Protection, Estate Planning and Legacy | So You Protect What You Build |
| 006 | The Bridge to Opportunity | Opportunities, Contracts, Negotiation and Ownership | So You Evaluate the Deal Before You Cross |
| 007 | What Happens at the Dam? | Taxes, Recordkeeping and Financial Responsibility | So You Know What You Can Keep |
| 008 | Become the Architect of Your River | AI, Technology, Financial Independence and Digital Asset Ownership | So You Build What You Know |
| Graduation | Ownership and Legacy — The End Is Only the Beginning | — | So You Can See How Far You've Come and Keep Building What Lasts |

`data/weeks.js` and `data/weeks2.js` still contain older topic lines, subtitles, and deliverable names for weeks 4–8. Later files overwrite them with `Object.assign`. The older lines never appear on screen, but they are still in the repo. Examples of what got replaced:

- Week 4 topic was “Housing and Ownership.” Live topic is “Housing, Assets, Liabilities and Ownership.” Deliverable was “Independent Living and Ownership Playbook.” Live deliverable is “My True Cost of Living and Ownership Plan.”
- Week 5 subtitle was “So One Bad Day Doesn't Wash Away Everything You Built.” Live subtitle is “So You Protect What You Build.”
- Week 6 subtitle was “So You Know What an Offer Really Costs Before You Sign.” Live subtitle is “So You Evaluate the Deal Before You Cross.”
- Week 7 topic was “Paying Taxes.” Live topic is “Taxes, Recordkeeping and Financial Responsibility.” Deliverable was “Tax Readiness Playbook.” Live deliverable is “My Tax Readiness Plan.”
- Week 8 topic was “Build Your Own Technology.” Live topic is “AI, Technology, Financial Independence and Digital Asset Ownership.” Subtitle was “So You Build the Tools That Solve Your Own Problems.” Live subtitle is “So You Build What You Know.”

Weeks 1–3 were not overwritten, so their long subtitles remain.

The reference map used short labels: Paycheck, Credit, Business, Housing, and “Episode 001 Your First Paycheck” through “008 AI & Your Financial Future.” Those are topic ideas, not the episode titles. “Your First Paycheck” is the Week 1 topic and also the age-13 life-stage name (`My First Paycheck`). The episode title is “The River Begins With You.”

## Home and the Journey list

- The reference home has a day streak, “Episodes 0/8,” and a progress percent. The app has none of those fields.
- The reference shows only this week’s 7 days (done, today, locked). The app draws all 56 day numbers on Home.
- The reference river preview uses a winding path and short names. The app uses a straight list of full titles.
- A current, unlocked episode has no status words. The small line is only “Week N: {topic}”. Finished says “Complete.” Locked says “Locked.” There is no “Next milestone” string anywhere in the app. The empty status is what reads like a placeholder.
- Home’s next-step box and the gold button can point at different moments than the map highlight, because the map does not mark “current.” Only `nextStep()` knows the next route.
- Bonus rows on Home include “$46 if bought alone ($146 value).” The LEXI training answer also says the Academy is $496. Lesson cards and price cards share one list.
- The on-screen motto is “Come Build With Us.” “Find the leak. Fix the plan. Build the legacy.” is a book quote (`RLRA.quotes.leak`), used on the pledge and in the credits. “Earn, keep, grow and protect” appears in the LEXI training answer for “What is this Academy?” and is not a home headline.

## Locks and completion

- Episode lock, day lock, and graduation lock match `weekOpen`, `dayOpen`, and `finOpen`. The reference locks match that idea.
- An episode becomes done on the trailer (“Finish the episode”), not when mastery is passed. A learner can pass the check and still show the episode as open.
- The certificate comment says every Knowledge Check and every Captain’s Challenge must be at 80%. The code looks for scene type `quiz` and scene type `challenge` or `mastery`. Episodes 001–008 use `mastery`, not `quiz`. A week can have no `quiz` scene, so that part of the written rule does not fire for those episodes.
- Graduation copy says four bonuses are on the Home screen and names them. The names match `data/bonuses.js`. Their unlock weeks are 5, 3, 8, and 2, which is easy to miss because Home lists them as a block.

## LEXI

- The app has one LEXI image (`art/lexi.webp`) and written lines. It does not have welcoming, teaching, thinking, encouraging, or celebrating states.
- A floating “Ask LEXI” button (`lx-fab`) sits on top of screens. The top bar also has ?. Help is a third door.
- During checks, the script already tells LEXI to stay quiet (`R.lexi.quiet`). The chat bubble is still on screen, so a learner can open a free-text chat during an assessment. The prompt tells LEXI not to give answers. The layout does not stop the tap.

## Other copy clashes

- Age ranges on the learner form are 13–17, 18–22, and so on. Life-stage titles (`RLRA.stageTitles`) use different names, such as “My First Paycheck” at 13 and “Moving Out on My Own” at 23. Both show, in different places.
- `RLRA.config.version` still says “Tryout preview · v5.3 · Dec 2026” while the cache query on the scripts is 5.9.17.
- Week 1’s file header still says some scenes were drafted from Bible v5.1. The Grand River files replaced those scenes. The header was not updated.
- Design is named with “he” in some Week 1 lines and with “Design’s” without a pronoun in later episodes. Legacy is “she” in the week-file comment and “a key” on screen.

## Decisions to make before building

1. Map labels: full episode titles (recommended, they are what the lessons use) or the short topic words from the reference picture.
2. Which line leads the home strip: “Come Build With Us.”, “EARN. KEEP. GROW. PROTECT.”, or “Find the Leak. Fix the Plan. Build the Legacy.”
3. What “Progress %” counts: episodes finished out of 8, daily lessons out of 56, or both.
4. What a day streak counts. The app does not store one yet.
5. Where bonus episodes live first: Toolkit, with a marker on the river, or on the river as side stops.
6. Whether the LEXI chat stays available during a mastery check, given that it must not hint.
