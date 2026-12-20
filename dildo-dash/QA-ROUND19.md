# R19 · The world tour

RUN=DD-DAY2
ROUND=19

Private developer record · 20 December 2026 · DD-DAY2-DEV-R19. HTML SHA-256 `b5497640146e40ad52aa187bebce2b14911551f64a74625a8ce5351405b13ad4`. The [R18 comment](https://github.com/realitysift/AJ-Labs-Test/issues/31#issuecomment-7887132354) and Concord accepted 76d630441a2ed5641a06fd1d9292b69076380cb8 for development with P4 findings. The R19 issue identifies the exact register-inclusive commit. Independent R19 review pending.

**Developer verdict.** The ten worlds, navigation, sound label and campaign passed local checks. The beginner bot cleared more puzzles, with one additional short win per 6,400. Hint wins within five stayed at 166 but cluster on particular boards. Keep the Funnel, early specials, late stages and slow frames under review. No human difficulty, accessibility certification, real Android, speaker, vibration, physical GPU, APK or release verdict.

## What changed

Ten illustrated map cards, corresponding board themes, named badges and local jokes replace the shared map treatment. Route marks, shapes, text goals and genuine star totals are derived from game data. FX OFF, FX ON and FX 0% now lead the sound button’s accessible name. The engine changes cover eight levels. Compare the actual final configurations below. Each side gives shape, moves, goal and direct crafts.

| Level | Objective | R18 | R19 |
|---|---|---|---|
| 17, 25 | Make specials | Square 28/29 · 6 · 3 | Square 28/29 · 5 · 4 |
| 40 | Unwrap | Square 24 · 11 · 2 | Marquee 24 · 11 · 2 |
| 92 | Unwrap | Square 22 · 13 · 3 | Waist 22 · 10 · 3 |
| 151 | Collect | Waist 18 · 27 · 4 | Waist 20 · 27 · 3 |
| 164 | Unwrap | Square 22 · 16 · 4 | Waist 22 · 11 · 3 |
| 172 | Unwrap | Square 21 · 17 · 4 | Marquee 23 · 11 · 3 |
| 180 | Unwrap | Square 22 · 18 · 4 | Waist 22 · 11 · 3 |

## Broad comparison

Each row covers 6,400 attempts, 32 per level from 2468000 through 2468031. Same six policies and attempt numbers, no boosters. Hint takes the first suggestion every turn. Other policies act without hints. The 115,200 attempts compare R14 (75ef5d8fd3fa1959d7b8299bc6e1370df96abd95), R18 and R19. These are scripted strategies. They cannot establish how long Jay or a new player will take.

R19-profiles.csv has 3,600 build/level/policy rows and 90 shape summaries. R14 only had square boards, grouped here by R19 level assignments. R18 and R19 use actual shapes. One and five count wins within that many turns. Median includes losses, winMedian excludes them. Retry bins record consecutive losses before each win, with trailing losses separately, reset per level. These simulated sequences cannot measure retention. All counts reconcile to attempts.

| Build | Policy | Within 1 | Within 5 | Wins | Win % | Median | Win median | Levels without a win |
|---|---|---|---|---|---|---|---|---|
| 14 | random | 9 | 76 | 1385 | 21.64 | 22 | 18 | 41 |
| 14 | beginner | 10 | 147 | 2326 | 36.34 | 22 | 17 | 16 |
| 14 | greedy | 13 | 379 | 4298 | 67.16 | 18 | 14 | 0 |
| 14 | casual | 29 | 562 | 5152 | 80.5 | 15 | 13 | 0 |
| 14 | planner | 28 | 620 | 5867 | 91.67 | 13 | 12 | 0 |
| 14 | hint | 37 | 727 | 5628 | 87.94 | 13 | 12 | 0 |
| 18 | random | 0 | 1 | 871 | 13.61 | 22 | 20 | 31 |
| 18 | beginner | 0 | 18 | 2721 | 42.52 | 21 | 18 | 5 |
| 18 | greedy | 0 | 100 | 4544 | 71.0 | 18 | 15 | 0 |
| 18 | casual | 0 | 117 | 5040 | 78.75 | 16 | 14 | 0 |
| 18 | planner | 0 | 134 | 5842 | 91.28 | 14 | 13 | 0 |
| 18 | hint | 0 | 166 | 5524 | 86.31 | 14 | 13 | 0 |
| 19 | random | 0 | 1 | 877 | 13.7 | 22 | 20 | 30 |
| 19 | beginner | 0 | 19 | 2753 | 43.02 | 21 | 18 | 2 |
| 19 | greedy | 0 | 105 | 4566 | 71.34 | 18 | 15 | 0 |
| 19 | casual | 0 | 121 | 5058 | 79.03 | 16 | 14 | 0 |
| 19 | planner | 0 | 135 | 5856 | 91.5 | 14 | 13 | 0 |
| 19 | hint | 0 | 166 | 5532 | 86.44 | 14 | 13 | 0 |

### R19 wins out of 640 per world

| Policy | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| random | 172 | 154 | 161 | 137 | 53 | 53 | 57 | 37 | 26 | 27 |
| beginner | 440 | 409 | 370 | 322 | 282 | 223 | 200 | 177 | 166 | 164 |
| greedy | 569 | 531 | 536 | 511 | 487 | 424 | 409 | 375 | 374 | 350 |
| casual | 591 | 563 | 586 | 575 | 512 | 492 | 482 | 414 | 451 | 392 |
| planner | 630 | 615 | 627 | 625 | 594 | 594 | 572 | 531 | 541 | 527 |
| hint | 619 | 603 | 602 | 591 | 562 | 521 | 542 | 512 | 504 | 476 |

### R19 retries

| Policy | No loss | One loss | Two losses | 3+ losses | Trailing losses |
|---|---|---|---|---|---|
| random | 220 | 149 | 113 | 395 | 1997 |
| beginner | 1583 | 583 | 256 | 331 | 626 |
| greedy | 3447 | 762 | 212 | 145 | 96 |
| casual | 4147 | 672 | 162 | 77 | 66 |
| planner | 5424 | 357 | 60 | 15 | 19 |
| hint | 4864 | 542 | 102 | 24 | 38 |

### Separate targeted attempts

Each cell gives R18 → R19, out of 200 per policy per stage, attempts 2521000–2521199. The columns count eventual wins except for the explicit short columns. Same scope for both builds.

| Level | Beginner | Beginner ≤5 | Planner | Planner ≤5 | Hint | Hint ≤5 |
|---|---|---|---|---|---|---|
| 1 | 198 → 198 | 0 → 0 | 200 → 200 | 15 → 15 | 200 → 200 | 8 → 8 |
| 5 | 169 → 169 | 2 → 2 | 200 → 200 | 16 → 16 | 200 → 200 | 14 → 14 |
| 8 | 143 → 143 | 2 → 2 | 198 → 198 | 6 → 6 | 200 → 200 | 25 → 25 |
| 12 | 61 → 61 | 1 → 1 | 196 → 196 | 38 → 38 | 189 → 189 | 30 → 30 |
| 17 | 111 → 130 | 0 → 2 | 197 → 197 | 9 → 14 | 188 → 185 | 9 → 16 |
| 21 | 109 → 109 | 2 → 2 | 196 → 196 | 7 → 7 | 189 → 189 | 17 → 17 |
| 25 | 108 → 128 | 0 → 1 | 198 → 197 | 7 → 13 | 190 → 191 | 9 → 11 |
| 40 | 23 → 95 | 1 → 0 | 195 → 192 | 16 → 11 | 171 → 179 | 7 → 10 |
| 65 | 82 → 82 | 2 → 2 | 189 → 189 | 8 → 8 | 183 → 183 | 8 → 8 |
| 92 | 17 → 75 | 0 → 2 | 189 → 192 | 7 → 9 | 168 → 171 | 6 → 4 |
| 151 | 25 → 42 | 0 → 0 | 110 → 153 | 0 → 0 | 110 → 161 | 0 → 1 |
| 164 | 17 → 40 | 0 → 1 | 179 → 186 | 3 → 2 | 140 → 170 | 2 → 4 |
| 172 | 11 → 38 | 0 → 0 | 163 → 179 | 0 → 5 | 124 → 154 | 0 → 4 |
| 180 | 5 → 30 | 0 → 1 | 149 → 182 | 0 → 6 | 122 → 161 | 0 → 5 |
| 192 | 24 → 24 | 0 → 0 | 180 → 180 | 4 → 4 | 158 → 158 | 3 → 3 |
| 195 | 26 → 26 | 0 → 0 | 143 → 143 | 0 → 0 | 145 → 145 | 0 → 0 |
| 200 | 14 → 14 | 0 → 0 | 185 → 185 | 2 → 2 | 143 → 143 | 1 → 1 |

L17 and L25 gained 19 and 20 beginner wins. The cost was seven and two additional short hint wins. L21 and L65 were left intact. The easier wrap layouts improved beginner access especially at L40 and L92. L180 rose from 5 to 30 beginner wins. It remains a challenge, as do L192, 195 and 200. At L132 and 143 beginner went 0/32, then 17/200 and 25/200 on a separate check from 2598000. Those numbers warrant testing with people. Jay has the final say on early special quotas.

Across the opening three levels, winning medians were 14/14.5/14 for beginner, 9/10/12 for casual and 8/10/11.5 for planner. Beginners take longer than the provisional introductory band. Beginner wins at L1 reached 31/32 and 198/200 on the two samples. L3 deserves observation at 19/32. The hint result at L12 includes 30 short wins out of 200. Duets also merit watching, especially L141 with 8/32 short hint wins. No change to pairing rules.

### Short paths audited

Zero-based slots, reproduced with the stored engine. The CSV counts every outcome, while the trace collector keeps at most two short examples per policy and level.

- Random L68 attempt 2468030 finished in three. Swaps 27↔35 and 26↔34 created two specials. 34↔35 fired a disco-laser. Luck can find a real combo. This was the only short random win in 6,400.
- Beginner L25 attempt 2468008 finished in five. 29↔37, 21↔22, 38↔46, 3↔11, 53↔61. The third move’s seven waves added a secondary special. The last direct craft was still necessary.
- Casual, planner and hint L1 attempt 2468015 all took 17↔25, 43↔51, 19↔20, 37↔45, 29↔37. Bulbs went 5, 15, 22, 34, 64. A double-bonk closed the level. This route can be found with hints. A strategic outcome alone does not demonstrate unaided player skill.

### Shape parity


R18 random wins divided by planner wins on the 32-attempt sample. Square 0.138, Marquee 0.1504, Waist 0.1612, Funnel 0.2034, Pocket 0.1475.

R19 random wins divided by planner wins on the 32-attempt sample. Square 0.1395, Marquee 0.1543, Waist 0.1512, Funnel 0.2034, Pocket 0.1475.

The R19 gap of 0.0639 exceeds the 0.05 watch line. On the additional R19 sample from 2598000 through 2598199, all 21 Funnel levels gave 672/3707 = 0.1813, and all 112 Square levels gave 3035/20992 = 0.1446. Gap +0.0367. Shapes carry different objectives and difficulty bands. This comparison cannot isolate geometry. Keep it under review. No changes driven solely by this ratio.

## Regressions and reproduction

Node 24.24.0, Playwright 1.62.1, Chromium 131.0.6778.0 on Linux. Export CHROMIUM to the browser executable. Use a disposable working directory, new browser contexts and scratch copies of earlier HTML. Run from dildo-dash/.

- PASS. Run node with engine-test.cjs, balance-test.cjs, profiles-test.cjs, hint-test.cjs, coach-test.cjs and curve-test.cjs. Compare stdout to the six results files. Curve unchanged. 200 distinct deterministic openings, 200 rollbacks, 22,400 opening edges, 3,684 simulated turns. The fixed greedy sweep won 136.
- PASS. shape-test.cjs, sign-test.cjs, duet-test.cjs. 50,000 unfiltered geometry samples, 10,000 playable starts with at least three swaps, 1,781 void edges, 2,288 void Bonks, 80 ordered special pairs, five forced deadlocks. 41 signs, 51 collections, 51 unwraps, 40 special goals, 10 scores, 7 Duets. All 200 have winning routes in the broad planner sweep.
- PASS. ui-logic-test.cjs (DOM shim), input-test.cjs, radar-test.cjs, save-test.cjs and transfer-test.cjs. Keyboard, touch, 20 starter checks, corrupted saves, quota, 200-level DD1 round trip, 20 rejections and 17 paste variants. Clipboard mocked.
- PASS. shape-browser-test.cjs with the R14 file, sign-browser-test.cjs. 1,248 seams, 128 holes, 16 swipes, old save and transfer, 984 sign checks. At 390 px, R14 art spanned 17.59–19.43 px in 40.38 px. R19 spans 28.07–31.92 in 41.25 at L1 and 32.48–36.94 in 47.44 at L2.
- PASS. PACED=1 node browser-test.cjs and CAMPAIGN=1 MATRIX=1 node browser-test.cjs. Nine viewports, 600 landscape openings, move cancellation, offline file swap, lesson, practice, restart and boosters. The separate fast-forward campaign used the hint policy and real engine/save path with presentation bypassed. All 200 cleared in 3,316 turns with 21 losses and a worst run of three retries. No page errors.
- PASS. world-test.cjs. All 200 map silhouettes in each of 320×568, 390×844, 568×320 and 873×393. Ten themes, names, earned progress, 44 px map targets, live status text, board focus and cross-world transitions. Lowest sampled text contrasts by world were 5.49, 5.85, 5.63, 6.44, 5.30, 5.66, 5.31, 4.88, 6.53, 6.62. The map scrolls vertically on short screens.
- PASS. sound-test.cjs. The new visible-label check reproduced the R18 failure on FX OFF and passed all three states on R19, muted default, persistence, 14 distinct offline effects, peak 0.439 on the overlap probe, unavailable and denied API paths. Vibration instrumented. effects-test.cjs exercised 4,540 paths, motion changes and interrupted play. Pointer to next frame median 13.9 ms, p95 16.6 ms. One 116.7 ms frame gap under concurrent load. flash-test.cjs passed 12 isolated samples. This proxy does not assess a whole screen over a full second.
- PASS. render-test.cjs with R14, R18, then R19. Selection medians 1.7/0.8/1.0 ms and animation medians 3.8/2.5/2.9 ms. R19 was a little slower than R18 on this run. Timing is host-sensitive.

### First-board study

STUDY=1 node day2-bots.cjs with each HTML. R14 reproduced 7/27 instant opening wins and a 4,370 first hint against 2,200. Hint wins in five for attempts 1000–1099 on L1–3 were 99/99/99, score-only 83/60/53 and study signs 21/8/1. R18 and R19 gave 0/27 instant wins, 1,130 first-hint points and 8/0/0 short wins on the live rules. L1–3 now need 64/64/60 bulbs and 1/2/2 crafts in 18/18/17 moves. At offset 490000 the live L2 goal with one versus two crafts gave beginner 93 versus 89 wins in 100 and hint 100 versus 100. Neither policy finished in five on that comparison.

For the broad run use OFFSET=2468000 ATTEMPTS=32 node day2-bots.cjs with each HTML path. For spot runs supply LEVELS as the comma-separated table numbers, POLICIES=beginner,hint,planner, OFFSET=2521000 and ATTEMPTS=200. Use separate fresh seeds for Claude.

### Fourfold CPU throttling

Two sequential passes per build with timing.cjs and the matching HTML. SOUND=1 only in the audio arm. R16 control b94fda8e2a3feb4fb9da39b444ec321d1c1fd60d. Each pass uses 30 moves across L12/47/88/133/176. All score sequences match.

| Build | Pass | Frames | Median ms | p95 ms | Max ms | >34 ms | >50 ms | Busy median ms | Busy p95 ms |
|---|---|---|---|---|---|---|---|---|---|
| R16 | 1 | 1042 | 16.7 | 16.8 | 100 | 8 | 5 | 670.3 | 1263.7 |
| R18 | 1 | 1015 | 16.7 | 16.8 | 66.6 | 3 | 1 | 619.6 | 1058.8 |
| R19 | 1 | 1020 | 16.7 | 16.8 | 33.4 | 0 | 0 | 619.5 | 1064 |
| R19 sound | 1 | 1019 | 16.7 | 16.8 | 83.3 | 4 | 1 | 621.7 | 1027.7 |
| R16 | 2 | 1053 | 16.7 | 16.8 | 150 | 1 | 1 | 672.5 | 1255 |
| R18 | 2 | 1020 | 16.7 | 16.8 | 116.7 | 3 | 1 | 619 | 1025.1 |
| R19 | 2 | 1021 | 16.7 | 16.8 | 83.4 | 2 | 1 | 619.9 | 1026.6 |
| R19 sound | 2 | 1008 | 16.7 | 16.8 | 100 | 6 | 3 | 623.6 | 1036.8 |
| R18 sound | 1 | 994 | 16.7 | 16.8 | 200.1 | 12 | 11 | 622.3 | 1031.6 |
| R19 sound | 3 | 1015 | 16.7 | 16.8 | 149.9 | 4 | 4 | 620.7 | 1024.9 |
| R19 sound | 4 | 1017 | 16.7 | 16.8 | 100 | 5 | 4 | 621.4 | 1036.6 |
| R18 sound | 2 | 1010 | 16.7 | 16.8 | 149.9 | 6 | 4 | 621 | 1037.3 |

The first two R19 audio runs showed more long frames than muted runs. The last four rows are an extra R18/R19/R19/R18 comparison with sound enabled. That comparison showed 12/6 long frames for R18 versus 4/5 for R19. These noisy traces do not establish an audio regression or exclude a device-specific problem. The zero-stall aspiration remains unmet. The browser test measures intervals while input is locked. It does not measure a person’s reaction or physical display latency. Ask DD-DAY2-QA-R19 to repeat against the same controls before any further changes.
