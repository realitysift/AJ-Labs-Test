# R17 · Developer checks and remaining risks

RUN=DD-DAY2
ROUND=17

20 December 2026 · DD-DAY2-DEV-R17. Parent b94fda8e2a3feb4fb9da39b444ec321d1c1fd60d passed [independent R16 review](https://github.com/realitysift/AJ-Labs-Test/issues/29#issuecomment-7885340267) and Concord agreed. Preserved R14 75ef5d8fd3fa1959d7b8299bc6e1370df96abd95. HTML SHA-256 325e8ef80a42438649a1c21c5ebbb432a80864e3eae9511347b693627284a663. The register records the source commit. Concord and the review assignment identify the exact register-inclusive tip. DD-DAY2-QA-R17 pending.

## Verdict

Developer regression passed in Node 24.24.0 and Playwright 1.62.1 with headless Chromium 131.0.6778.0. Fresh isolated contexts, local loopback or offline files. No device, human play, screen-reader, audio, haptic, photosensitivity, APK or release verification. R18 should retain a quiet mode and test the extra work of sound with the visual effects active.

- Improved. Seven special swaps now use traced effects. The formerly empty clear frame carries hit and formation feedback. The Craft track is decorative for accessibility, leaving the visible count readable once.
- Improved. Across 1,400 held-out Duets, five-turn hint wins fell from 841 to 168. Eventual hint wins fell slightly from 1,258 to 1,247. Unguided beginner wins rose from 1 to 181. The task is still hard for this profile.
- Mixed. Longer median animation lockout, one 50 ms frame interval, lower planner wins by 15/6,400. Beginner separation is still narrower on Funnel and Marquee. More testing needed for L91 and late levels including 192, 195 and 200.
- Unchanged. The board study’s original swap 26 ↔ 34 still gives 4,370 points, 7 bulbs and one Craft without winning. R16 and R17 study outputs are identical. No change to DD1, seeded refill logic, starter layouts or purchases.

## Motion and interaction

Run node effects-test.cjs with no argument on R17 and each prior HTML path separately for comparison. Seven injected special pairs use actual emulated taps. Five more moves come from legal openings for a plain three, four in each direction, cross and five. Timing run at 390 × 844, 2× scale, no screenshots. The tap-to-callback measurement starts at the second pointerup. It does not measure screen presentation. Busy includes cascades through first unlocked frame. Small samples and headless scheduler variance limit comparisons.

|Build|Frame intervals|Median / p95 / max ms|Over 34 ms|Pointer to next callback median / max ms|Busy median / max ms|Compound busy median ms|
|---|---|---|---|---|---|---|
|R14|549|16.7 / 16.7 / 16.8|0|13.2 / 14.9|679 / 1248|964|
|R16|549|16.7 / 16.8 / 16.8|0|14.3 / 19.0|682 / 1248|964|
|R17|578|16.7 / 16.7 / 50.0|1|14.7 / 17.6|782 / 1198|980|

R17 checked real canvas pixels and event traces, 4,552 movement paths on 200 seeded boards, masked landscape, a tap during lock, a Duet link, four-wave sign chain, rainbow Bonk, shuffle, interruption, rotation, motion preference switch, missing Canvas/animate APIs and victory versus loss. Victory setup injected near-complete goals. No page errors, browser warnings or HTTP requests in final effects runs. Compared scratch screenshots, including the same disco laser on R16 and R17. To capture, set SHOTS to an existing scratch directory. The test samples a separate canvas because repeated getImageData on the game canvas generated a performance warning. Isolated the fallback fixture after finding earlier victories changed its attempt seed.

Early reduced-motion build failed sign-browser-test at the L2 result by activating the next stage. Restored a timer yield and protected terminal touches. A touch-cancel check also failed under load and passed in isolation. Added a touchcancel fallback. Both original suites passed concurrently on final code.

## Regression log

Run node on each .cjs below from dildo-dash with CHROMIUM pointed to the executable. For shape-browser-test pass the R14 HTML path. All six committed *-results.json files equal the respective stdout.

- PASS engine-test. 200 distinct reproducible boards, 22,400 adjacent edges, 200 rollbacks and forecasts, 3,587 stable turns, 1,084 cascades up to chain 8. Two pairs alone leave Craft pending. A real hint sequence then finishes the fixture.
- PASS shape-test. 50,000 raw draws, 10,000 playable starts with at least three swaps, 1,664 void edges, 2,173 void Bonks, 80 ordered pairs, five forced deadlocks. PASS shape-browser-test. 1,248 seams, 16 swipes, R14 save and DD1. Widths at 390 px remain 28.07–31.92 on L1 and 38.37–43.65 on L6 versus 17.59–19.43 on R14.
- PASS sign-test. 41 sign levels, 246 starts, 3,649 turns, 1,819 cascaded turns, 979 crafts. PASS sign-browser-test. 984 checks, L1–3 hinted finishes in 9/6/9 turns with reload.
- PASS browser-test separately with PACED=1 and CAMPAIGN=1 MATRIX=1. Nine viewports, tap, swipe, keyboard, boosters, leave, interruption, storage and guide checks. Campaign simulated moves, recorded real results and reloaded all 200 saves. 3,309 turns versus 3,258 on R16, 25 losses and at most three retries on both. 600 offline landscape openings. Campaign bypasses animation.
- PASS input-test, ui-logic-test, radar-test, save-test and transfer-test. 42,561 sampled points, keyboard and cancellations, practice and recap, all radar modes, no obsolete partner cue while Craft is pending, storage failure recovery, 200-level transfer, 20 rejections, 12 merges, 17 paste variants. Clipboard mocked.
- PASS balance-test, profiles-test, hint-test, coach-test and curve-test. Standard random/greedy 145/711 per 1,000. Standard five profiles 102/276/443/483/544 per 600. Hint 854/1,000 with no stage unbeaten. Opening/spaced 3/spaced 5 coaching 765/775/767 per 1,000. L91/146/186/197 hinted 83/80/84/79 per 100 at offset 490000.
- PASS render-test. 4× CPU slowdown, reduced motion, reused SVG in all 100 samples. Selection / frame-render p95 ms were 3.0/9.0, 2.3/5.0 and 1.8/4.6 respectively on R14, R16 and R17. This measures DOM work separately from the effects run.

## R16 findings checked again

Run node duet-test.cjs with each HTML. Reproduced the seven R16 short hint counts on 760000–760099 as 83/77/46/79/49/50/54 versus 5/5/13/7/18/12/15 now. Same older batch at L91/191/199 gave 69/46/46 → 72/58/68. L91 still misses 75 there. Added three turns and lowered the L91 target by one. Added two turns on each late Pocket outlier.

The table uses fresh OFFSET=913150 ATTEMPTS=200 on each level. Each entry is R16 → R17. First-wave previews agree, including newly crafted neighbours. No boosters.

|Level|Hint wins by five|Hint wins eventually|Beginner wins eventually|
|---|---|---|---|
|61|164 → 26|193 → 183|1 → 23|
|81|154 → 16|187 → 189|0 → 22|
|101|85 → 26|170 → 169|0 → 29|
|121|146 → 22|189 → 175|0 → 24|
|141|87 → 29|173 → 179|0 → 29|
|161|98 → 27|174 → 178|0 → 28|
|181|107 → 22|172 → 174|0 → 26|
|91|0 → 0|140 → 157|—|
|191|0 → 0|97 → 130|—|
|199|0 → 0|103 → 137|—|

The fresh L91 point estimate is 78.5%, with approximate 95% Wilson bounds of 72–84%. The lower bound is below 75%. Independent seeds matter. On the separate 32-attempt sweep the beginner missed every attempt on L101, 104, 148, 172, 192, 195 and 200. This qualifies the 200-attempt Duet improvement.

## Study replication and campaign comparison

STUDY=1 node day2-bots.cjs with the R14 reference reproduced 7/27 instant L1 wins, first hint 1,010 → 2,570 → 3,650 → 4,370 against 2,200 and the original five-turn counts of 99/99/99, 83/60/53 and 21/8/1 per 100 for live, higher scores and prototype sign. R16 and R17 live 8/0/0 and eventual 100/99/91 on 1000–1099. Both use 64/64/60, Craft 1/2/2 and 18/18/17 moves. At offset 490000 one versus two crafts on L2 gives random 51 → 31 and planner 100 → 100. Keep two.

OFFSET=963200 ATTEMPTS=32 node day2-bots.cjs with each HTML. New matched attempts, identical policy definitions, no boosters. No one-turn wins observed in the candidate. The largest shape ratio difference versus Square is Funnel +0.0450, close to the 0.05 watch threshold. The narrower beginner gap persists. These results describe bots.

All triples run R14 / R16 / R17. Each policy played 32 attempts on each of 200 stages (6,400 games per build). Medians are moves. Losses count toward the all-game median. Never won counts stages still unbeaten after those attempts.

|Policy|Won on turn 1|Won by turn 5|Total wins|All median|Win median|Never won|
|---|---|---|---|---|---|---|
|random|7/0/0|73/6/5|1443/1034/1029|22/22/22|18/19/19|42/27/28|
|beginner|5/0/0|151/63/65|2297/2810/2846|22/21/21|17/18/18|15/13/7|
|greedy|11/0/0|396/242/229|4338/4577/4632|18/18/17|14/15/15|0/0/0|
|casual|26/0/0|567/348/254|5160/5099/5114|15/16/16|13/14/14|0/0/0|
|planner|26/0/0|660/418/307|5840/5860/5845|13/13/13|12/12/13|0/0/0|
|hint|37/0/0|763/442/337|5594/5539/5544|13/14/14|12/13/13|0/0/0|

Shape cohorts use the R17 assignment even for R14, which was square throughout. Ratio is random wins divided by planner wins. Gap is planner win percentage less beginner win percentage in percentage points.

|Shape|Games per build|Ratio|Gap|R17 beginner %|R17 planner %|
|---|---|---|---|---|---|
|Square|3744|0.2278/0.1703/0.1704|58.8/54.1/52.6|40.4|92.9|
|Marquee|672|0.3194/0.1929/0.1929|47.2/37.4/37.4|54.5|91.8|
|Waist|672|0.2933/0.1735/0.1735|53.0/49.7/49.7|37.8|87.5|
|Funnel|672|0.2721/0.2161/0.2154|50.7/31.7/31.2|57.9|89.1|
|Pocket|640|0.2115/0.1572/0.1533|51.4/35.2/36.9|50.8|87.7|

R17 eventual wins per world out of 640 per policy.

|Policy|1|2|3|4|5|6|7|8|9|10|
|---|---|---|---|---|---|---|---|---|---|---|
|random|232|193|188|166|78|51|44|26|29|22|
|beginner|460|424|386|335|291|227|224|177|178|144|
|greedy|590|561|535|531|491|432|427|361|365|339|
|casual|607|601|583|558|530|495|476|428|419|417|
|planner|630|628|633|614|603|598|580|537|528|494|
|hint|621|607|610|606|559|567|540|494|473|467|

SHA-256 of raw comparison stdout including newline

    671aeaa85308b688c3511ca3da92078d869234eabcd109fe194f7e87c35737bd  b14.json
    9651b48417a1a3f2506e8b1dd0fe08197c81b21bb3f74a432f32c986b8cde330  b16.json
    c9b39c0c5dfb0250522a607c59d2e339fbee7ef07fbd9df8b3e13241ab7a7d9b  b17.json
