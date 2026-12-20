# R18 · Sound, timing and deliberate wins

RUN=DD-DAY2
ROUND=18

20 December 2026 · DD-DAY2-DEV-R18 · private development only. Parent e340af25bf8172d80e354ad11f66ae7f3a1d70f0 accepted for development by [Claude #30](https://github.com/realitysift/AJ-Labs-Test/issues/30#issuecomment-7886315632) and corroborated in Concord. One P3 for frames over 34 ms, plus shape and late-level watch items. Candidate HTML SHA-256 0cadc9c165e6f8ad2fa2a2201ddad1e0832ca49156e0a7e632ec3e2ab345e6f1. Exact enclosing commits belong to the register and DD-DAY2-QA-R18 issue. Independent verdict pending.

## Developer results

- Improved. Fourteen short nonmusical effects with mute, volume and independent opt-in vibration. Fewer repeated bright sweeps, fewer early automatic wins. The revised early goals leave short wins possible.
- Mixed. Beginner wins fell from 44.6% to 42.4% on the broad sample. The biggest change is in special-making levels. L192/195/200 improved on the targeted sample, yet remain difficult without planning. See the separate time series below for the slow CPU target.
- Unchanged. Duet rules, scores and seeded refills, first-burst sign accounting, keyboard/touch, practice, DD1 and saves. A fresh install is muted. Existing valid preferences take precedence.
- Unverified. Actual difficulty for people, enjoyment, screen-reader use, physical phone performance, sound quality, vibration and photosensitivity conformance. No APK, device or release claims.

## Held-out campaign

Run from the game directory with Node 24.24.0. Use the same R18 day2-bots.cjs on each HTML. R14 is 75ef5d8fd3fa1959d7b8299bc6e1370df96abd95. R17 is the parent. R18 is this candidate. See RESEARCH-ROUND18.md for the baseline study and discarded pilots. Run STUDY=1 separately. Full sample used the same engine bytes as the final HTML. Only the sound cache identifier changed after that run to avoid a collision with the effects harness. Optional level and policy selectors were added for focused reruns. Reran all 38,400 R18 games on the final HTML with the final harness. Results and traces matched byte for byte.

```sh
OFFSET=1649000 ATTEMPTS=32 node day2-bots.cjs Dildo-Dash.html
STUDY=1 node day2-bots.cjs Dildo-Dash.html
OFFSET=1702200 ATTEMPTS=200 LEVELS=1,2,3,5,7,8,9,12,17,21,25,33,40,44,65,91,92,109,191,192,195,199,200 POLICIES=beginner,hint,planner node day2-bots.cjs Dildo-Dash.html
```

Per profile per build, 6,400 attempts across 200 stages. No boosters. Random selects a legal swap, beginner favours the most visibly matched pieces, greedy scores the first clear, casual evaluates a simulated outcome and planner looks further using independent hypothetical drops. Hint uses the game's answer each turn. No bot learns between attempts. Counts below are R14 / R17 / R18. Short includes one-turn wins. Eventual means within that attempt's move budget. Initial losses sum losses before the first win on each stage, capped at 32 even for unbeaten stages.

| Profile | 1 turn | ≤5 turns | Wins | Median all | Median wins | Initial losses | No wins, levels |
|---|---|---|---|---|---|---|---|
| random | 7 / 0 / 0 | 79 / 3 / 0 | 1406 / 1027 / 905 | 22 / 22 / 22 | 18 / 19 / 20 | 2197 / 2062 / 2150 | 39 / 31 / 31 |
| beginner | 12 / 0 / 0 | 157 / 62 / 21 | 2362 / 2855 / 2716 | 22 / 21 / 21 | 17 / 18 / 18 | 929 / 574 / 585 | 11 / 3 / 3 |
| greedy | 14 / 0 / 0 | 409 / 222 / 112 | 4253 / 4591 / 4531 | 19 / 17 / 18 | 14 / 15 / 15 | 129 / 105 / 107 | 0 / 0 / 0 |
| casual | 25 / 0 / 0 | 571 / 243 / 116 | 5166 / 5082 / 5053 | 14 / 16 / 16 | 13 / 14 / 14 | 56 / 72 / 74 | 0 / 0 / 0 |
| planner | 25 / 0 / 0 | 691 / 328 / 169 | 5828 / 5875 / 5868 | 12 / 13 / 14 | 12 / 13 / 13 | 16 / 27 / 31 | 0 / 0 / 0 |
| hint | 34 / 0 / 0 | 763 / 313 / 163 | 5581 / 5502 / 5493 | 13 / 14 / 15 | 12 / 13 / 13 | 39 / 53 / 53 | 0 / 0 / 0 |

R18-profiles.csv contains all 1,200 R18 level/profile rows and 90 shape/profile summaries for the three builds. For R14 the strata are matched by later level number, since all its boards were square. priorLosses:frequency counts completed runs of consecutive losses ending with a win, including zero losses. The remaining losses at each stage boundary are counted separately as trailingLosses. A blank winning median means no win. Per row, wins plus the weighted losses and trailing losses reconcile to attempts. The full script output also contains level rows for both references and up to two short-win histories per stage and policy.

### R18 wins per 640 attempts in each world

| Profile | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| random | 169 | 179 | 177 | 149 | 54 | 59 | 42 | 21 | 26 | 29 |
| beginner | 446 | 366 | 391 | 306 | 269 | 233 | 200 | 190 | 170 | 145 |
| greedy | 573 | 530 | 537 | 493 | 473 | 439 | 410 | 354 | 373 | 349 |
| casual | 608 | 587 | 583 | 555 | 512 | 513 | 466 | 401 | 431 | 397 |
| planner | 630 | 631 | 618 | 616 | 596 | 590 | 566 | 536 | 553 | 532 |
| hint | 619 | 609 | 608 | 590 | 558 | 551 | 523 | 467 | 493 | 475 |

### Shape checks

Compare random wins divided by planner wins on each matching shape cohort. The last column is planner minus beginner in percentage points on R18.

| Shape | Attempts | R17 ratio | R18 ratio | R18 gap pp |
|---|---|---|---|---|
| Square | 3744 | 0.1667 | 0.1433 | 55.6 |
| Marquee | 672 | 0.2042 | 0.1748 | 38.4 |
| Waist | 672 | 0.1497 | 0.1392 | 48.8 |
| Funnel | 672 | 0.2094 | 0.1916 | 37.1 |
| Pocket | 640 | 0.1835 | 0.1763 | 37.0 |

Funnel is about 0.0483 above Square, inside Claude's +0.05 watch band by a narrow margin. Layout, goal and level difficulty are confounded. This single sample cannot settle shape parity.

### Targeted confirmation

Fresh 200 attempts per policy per stage. Each cell gives R17 → R18 as wins / short wins / median winning turns. A median of 13 on the opening level for beginners and 8 for planners shows the efficiency gap. L2 and L3 take beginners longer than the introductory aspiration. The bands are hypotheses, never a turn gate.

| L | Shape | Beginner | Planner | Hint |
|---|---|---|---|---|
| 1 | Square | 195/0/13 → 195/0/13 | 200/22/8 → 200/22/8 | 200/7/9 → 200/7/9 |
| 2 | Marquee | 179/0/15 → 179/0/15 | 200/1/10 → 200/1/10 | 198/0/11 → 198/0/11 |
| 3 | Waist | 154/0/15 → 154/0/15 | 199/2/11 → 199/2/11 | 187/0/12 → 187/0/12 |
| 5 | Square | 181/5/12 → 150/0/17 | 200/65/7 → 200/13/9 | 200/71/6 → 200/18/9 |
| 7 | Marquee | 168/8/11 → 157/1/15 | 199/50/7 → 198/7/11 | 200/58/7 → 198/5/11 |
| 8 | Square | 155/10/12 → 142/2/16 | 200/93/6 → 200/9/9 | 200/88/6 → 199/18/8 |
| 9 | Waist | 95/7/13 → 94/2/15 | 190/31/8 → 193/4/11 | 182/28/10 → 184/7/12 |
| 12 | Square | 60/1/17.5 → 60/1/17.5 | 196/37/8 → 196/37/8 | 188/24/10 → 188/24/10 |
| 17 | Square | 164/18/14 → 111/1/21 | 197/58/7 → 195/9/12 | 197/63/7 → 190/10/12 |
| 21 | Square | 172/47/11 → 114/2/20 | 200/101/5 → 193/10/13 | 198/107/5 → 191/14/11 |
| 25 | Square | 174/47/10 → 108/0/18.5 | 199/94/6 → 193/9/12 | 198/99/5.5 → 193/14/11 |
| 33 | Marquee | 167/25/13 → 146/11/17 | 199/56/8 → 198/24/11 | 187/51/10 → 185/19/13 |
| 40 | Square | 36/0/19 → 36/0/19 | 193/15/10 → 193/15/10 | 180/18/11.5 → 180/18/11.5 |
| 44 | Square | 60/0/20 → 60/0/20 | 199/22/9 → 199/22/9 | 191/22/10 → 191/22/10 |
| 65 | Square | 138/12/14.5 → 85/0/20 | 198/38/8 → 193/2/13 | 196/55/8 → 182/6/12 |
| 91 | Funnel | 117/0/23 → 117/0/23 | 170/0/18 → 170/0/18 | 165/0/19 → 165/0/19 |
| 92 | Square | 2/0/20 → 2/0/20 | 188/3/12 → 188/3/12 | 154/1/13 → 154/1/13 |
| 109 | Funnel | 112/7/14 → 94/4/17 | 183/15/12 → 176/7/14 | 153/8/13 → 141/2/13 |
| 191 | Pocket | 24/0/19 → 24/0/19 | 130/0/17 → 130/0/17 | 144/0/16 → 144/0/16 |
| 192 | Square | 12/0/19 → 19/0/20 | 145/0/15 → 173/2/14 | 111/0/14 → 150/0/14 |
| 195 | Waist | 17/0/17 → 35/0/19 | 115/0/16 → 160/0/17 | 120/0/16 → 161/0/16 |
| 199 | Pocket | 28/0/19.5 → 28/0/19.5 | 119/0/17 → 119/0/17 | 142/0/17 → 142/0/17 |
| 200 | Square | 12/0/17 → 16/0/17 | 153/1/15 → 177/3/14 | 123/0/15 → 150/2/15 |

On L8 the separate developer holdout of 200 hinted games saw 18 short wins instead of 88. The smaller campaign slice saw 9 of 32 instead of 21. Sample choice matters. L21 and L25 are slower for beginners but remained solvable with visible choices. L12, L40, L92 and later wraps are conspicuously hard for a profile that ignores stripes. The 32-attempt beginner sweep had no wins at L61, 164 and 181 in either version. The planner, greedy, casual and hint profiles all cleared every stage at least once. This cannot prove that every particular deal is solvable.

Three R18 examples from the full sweep, using zero-based cell IDs and attempt numbers.

- L1 hint 1649011 reached 5, 40, 53, 59, 65 bulbs. A disco-laser on move two hit 35 positions. A single scoring cascade could not finish the sign.
- L8 hint 1649001 used 2↔10, 36↔37, 44↔52, 43↔51, 8↔9. A seven-wave disco cleared the wrap goal on turn three. Two more deliberate crafts were still needed. It is a fast guided win, not evidence of human strategy.
- L136 beginner 1649019 cleared seven stripes on turn one, including four from falls, then finished with a third craft on turn five. Luck still contributed. No minimum moves or altered refill odds. Retry with genuinely new attempts, especially wraps, L33 and Duets.

## Performance

Pixel 7 emulation, no reduced motion, offline Chromium 131.0.6778.0, Playwright 1.62.1. Run node timing.cjs with each HTML path and SOUND=1 for the R18 sound rows. Two sequential passes at CDP 4× slowdown, six hint moves each on L12, 47, 88, 133 and 176. R16 is b94fda8e2a3feb4fb9da39b444ec321d1c1fd60d. Gap measurements span consecutive locked animation callbacks. Busy includes the full move. The same scores are a workload check, not a GPU benchmark.

| Build | Run | Gaps | p95 ms | Max ms | >34 | >50 | Busy median | Busy max |
|---|---|---|---|---|---|---|---|---|
| R16 | 1 | 1049 | 16.8 | 66.7 | 7 | 5 | 671.7 | 1285.1 |
| R16 | 2 | 1053 | 16.8 | 66.7 | 1 | 1 | 670.7 | 1254.4 |
| R17 | 1 | 857 | 33.4 | 133.4 | 36 | 24 | 622.6 | 1202.4 |
| R17 | 2 | 881 | 33.4 | 83.3 | 32 | 12 | 621.9 | 1244.5 |
| R18 | 1 | 1022 | 16.8 | 66.7 | 2 | 2 | 621 | 1216.3 |
| R18 | 2 | 1029 | 16.7 | 33.4 | 0 | 0 | 620.2 | 1182.4 |
| R18 FX on | 1 | 1024 | 16.8 | 66.6 | 1 | 1 | 620.9 | 1191.7 |
| R18 FX on | 2 | 1020 | 16.8 | 66.7 | 2 | 1 | 622.6 | 1188.3 |

Both R18 modes improved the tail over R17 in this environment. The zero-over-34-ms target was missed. R16 also showed outliers here. Audio ran through a live Web Audio context. Compare the sound and mute rows as whole-application timings, since the measurements cannot isolate audio thread CPU usage. Keep the P3 for independent review. Phase lengths were left unchanged.

At normal speed effects-test recorded 580 locked intervals, 16.7 ms p95 and 16.8 ms maximum. Twelve pointer-to-next-animation callbacks had median 14.5 and max 15.7 ms. Median move lock 781.1 ms, compound median 980.4 ms. Render microbenchmark selection / frame-render p95 in ms at 4× was 4.1/13.2 on R14, 2.2/5.9 on R17 and 1.9/7.0 on R18. The latter frame-render metric worsened by 1.1 ms in that run. All three reused the SVG in 100/100 recorded samples per condition.

## Regression log

Use CHROMIUM to point to a compatible local headless binary. Run the scripts below inside dildo-dash/ in isolated profiles. Capture stdout from the first six separately to compare with the committed JSON files. All six matched byte for byte, including unchanged curve-results.json.

```sh
for t in engine balance hint profiles coach curve shape sign duet ui-logic input sign-browser radar save transfer sound flash effects render; do node "$t-test.cjs" || exit 1; done
node shape-browser-test.cjs "$R14"
PACED=1 node browser-test.cjs
CAMPAIGN=1 MATRIX=1 node browser-test.cjs
node flash-test.cjs "$R17"
node render-test.cjs "$R14"
node render-test.cjs "$R17"
for ref in "$R16" "$R17" Dildo-Dash.html; do node timing.cjs "$ref"; done
SOUND=1 node timing.cjs
```

- PASS engine. 200 distinct reproducible boards and rollbacks, 22,400 opening edges, 3,699 stable turns, special activation and compounds. Shape suite reran 50,000 unfiltered five-colour samples. Dead starts by Square, Marquee, Waist, Funnel, Pocket were 0, 0, 4, 3, 6 before filtering. The 10,000 actual starts had at least three swaps each. Checked 1,664 void edges, 2,173 void Bonks, 80 ordered pairs and five forced deadlock recoveries.
- PASS sign and Duet. 41 signs, 246 sign openings, 3,649 turns. The original L1 swap 26↔34 still yields 4,370 points, seven bulbs and a craft, without winning. Browser sign sweep covered 984 layout cases with L1–3 finishes in 9/6/9 turns. Duet short hints ranged from 5 to 18 per 100. Separate default L91 samples disagree at 72/100 and 83/100. Compare the fresh 165/200 and watch it.
- PASS browser. Both modes, including the 200-level campaign with 3,374 hint-selected turns, 24 losses and at most three retries. It fast-forwards presentation and records actual outcomes through the save layer. Nine viewports and 600 landscape openings. Input, cancellation, keyboard and practice/radar passed. The touch-to-Space check had failed initially, with no browser-generated click after Space. Explicitly handle that key once, ignoring repeat. It passed unchanged input tests. Sign-browser stalled once during a concurrent run, was stopped and passed twice in separate runs. No failures were removed from the fixtures.
- PASS shape browser. 1,248 seams, 128 holes, 16 swipes. L1 widths at 390 px were 28.07–31.92 px against R14's 17.59–19.43. L6 Pocket was 38.37–43.65. Reviewed L8 in 320 × 568 and 568 × 320 and checked the landscape mixer. Board and boosters fit, with the longer footer below the fold on short portrait screens.
- PASS save, transfer and UI. Old R14 save and DD1, 200-level transfer, 20 rejected inputs, 12 merges, quota, recovery, stale tabs, clipboard mock, practice and offline file operation. No live player data.
- PASS balance, profiles, hints and coach. Default random/greedy 126/697 wins per 1,000. Five profiles 91/269/439/482/544 per 600. Hint 849 per 1,000. Coach opening-three / spaced-three / spaced-five 761/774/762 per 1,000. These defaults use other attempts than the held-out comparison.
- PASS effects. Seven combinations and 4,552 paths, rotation and reduced-motion interruptions, no network or page errors. The first run exposed a collision between the audio buffer cache and the existing harness's global samples array. Renamed the production cache to fxBuffers and reran the original test. Sound tests now verify source identity during debounce because a cached buffer can exist without playing.
- PASS sound in the measured browser. Fourteen distinct nonempty buffers. Three simultaneous sources maximum across 40 rapid triggers, one mock pulse, a real mixed offline render with peak about 0.439. Verified keyboard, focus, settings fit at three sizes, mute on first load, volume including zero, reload, DD1 retention, suspend and resume after simulated visibility change, no-API and rejected operations, real game win and loss dispatch. Vibration was mocked, no audible listening test.
- PASS internal flash screen only. Real burst painter, seconds 0–0.318 with dark reference frames at either side, L1 attempts 0/23/71, both combinations at 60/120 Hz. Track linearised relative luminance swings ≥0.10 with darker value below 0.8. Flag eight or more alternating changes, plus conservative saturated-red crossings at ratio 0.8. The latter ignores chromaticity distance and does not model red-to-red transitions. No red flags in this sample. Worst 48-pixel patch below 1% in R18, zero burst calls under reduced motion. A static backdrop, idealised spacing, patch size and isolated burst cannot measure the full composited one-second sequence or the actual field of view. Full WCAG verdict unverified.

## Handoff

Claude should independently compare exact R18 with R17 and R14, check R16 as a timing control, and examine the slow-frame tail, interruptions, mute and haptics, natural short wins, retry difficulty and shape differences on unseen attempts. Preserve this checkpoint. R19 needs the actual response before work advances to the ten worlds. No live release authorised.
