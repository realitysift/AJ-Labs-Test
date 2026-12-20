# R16 · Developer QA and difficulty evidence

RUN=DD-DAY2  
ROUND=16  
DD-DAY2-DEV-R16 · 20 December 2026 · private dildo-dash-trial

Parent e044814a5025d0020881418228393db93aacd954. [Claude #28](https://github.com/realitysift/AJ-Labs-Test/issues/28#issuecomment-7884494541) gave PARTIAL and accepted R15 as the base for R16. Concord agreed. Preserved R14 75ef5d8fd3fa1959d7b8299bc6e1370df96abd95. Candidate HTML SHA-256 6aaa8af961751fb4e1f7933ff5cc5f7a79c2a6055e3978a6222adef8bf5e10d4. The register identifies the source checkpoint. Native completion and the assignment identify the tip including the register. Independent DD-DAY2-QA-R16 pending.

## Findings

- Improved. On study attempts 1000–1099 the hint policy finished L1–3 in five turns or fewer 99/99/99 times per 100 in R14, 83/22/4 in R15, and 8/0/0 here. R16 eventual wins were 100/99/91. The old opening swap 26↔34 still earns 4,370 points. It lights seven bulbs and earns one Craft. It no longer ends the game.
- Improved. Across 6,400 attempts for each profile, random wins fell from 1,543 to 1,046, planner wins changed from 5,854 to 5,863 and no R16 profile had a one-turn win. The largest absolute shape difference against the proposed ratio was 0.0485 on Marquee. This is close to the 0.05 limit.
- Mixed. Beginner wins rose by 82, casual wins fell by 98, hint wins fell by 56. Most of the beginner gain is on Square. World 9 was slightly easier than world 8 for casual and hint agents. The campaign took 25 losses versus 28 on R15, but the worst retry count increased from two to three.
- Bottlenecks. At 490000, L91/146/186 achieved 73/80/84 hint wins per 100 with zero five-turn wins. L197 had 79 and one short win. A separate plain E.hint loop over every level and attempt 550500–550599 without boosters returned 17,262 wins in 20,000, including 1,297 inside five turns. L91/146/186/197 had 74/81/80/70 wins and no short wins. The toughest were 191 (47), 192 (51), 193 (53) and 200 (54). Watch that cluster in independent QA. Finishing the campaign with hints does not guarantee every seed or unaided player can win.

## Executed checks

Node 24.24.0, Playwright 1.62.1, Chromium 131.0.6778.0. Separate temporary contexts and isolated saves. Run from dildo-dash with CHROMIUM pointing to a compatible executable. Supply the archived R14 HTML as argument to shape-browser-test.cjs.

- PASS engine-test.cjs. All 200 unique seeded levels, 22,400 adjacent edges, 200 rollbacks and forecasts, 3,582 stable turns, 1,082 cascades, maximum chain eight. Shape tests passed 50,000 raw draws, 10,000 live openings with minimum three swaps, 80 special pairs, five forced deadlocks, 2,853 further turns, 1,248 browser seams, old save and DD1.
- PASS sign-test.cjs. 41 sign, 51 collect, 51 unwrap, 40 combo, 10 score and seven Duet levels. 246 sign openings, 3,649 turns, 1,819 cascades, 979 direct crafts and 161 special combinations. First-wave previews agree with results. Double disco, Bonk, Wiggle, rollback, score independence and both win conditions checked.
- PASS sign-browser-test.cjs. 984 layout and state checks across six viewports, real emulated taps of the old winning move, then first-board hint wins in 9/6/9 turns with reload into Level 4. No HTTP requests or page errors. Inspected 320 and 390 portrait screenshots and short landscape.
- PASS browser-test.cjs separately with PACED=1 and CAMPAIGN=1 MATRIX=1. 200 wins saved and reloaded in 3,258 turns with 25 losses and at most three retries. Engine and storage run directly for that campaign, without waiting through animations. 600 offline landscape openings. The Duet dialog initially measured 281 pixels of content in a 280-pixel box at 568 × 320 on both parent and candidate here. Reduced short-screen padding and margins and reran the original assertion. The Level 5 interrupted-win fixture now sets both near-complete collection progress and completed Craft before its real cascade.
- PASS ui-logic-test.cjs, input-test.cjs, radar-test.cjs, save-test.cjs and transfer-test.cjs. Updated the smoke loop for the actual turn budget and retained starter checks on new sign levels. Covered practice, focus, Radar Off, 200-level DD1, 20 rejection cases, 12 merges, 17 paste variants and storage faults. Clipboard mocked.
- PASS engine, balance, profiles, hint, coach and curve scripts. The six corresponding results JSON files contain their stdout. Standard balance gave 149 random and 709 greedy wins per 1,000. Standard hints gave 855/1,000 and no zero-win levels across five attempts. Standard five-profile wins per 600 were 104/271/439/482/544. Coach trials gave 760/771/764 per 1,000.
- PASS render-test.cjs. Selection / animation p95 milliseconds at 4× CPU throttling were 3.7/7.0 (R14), 2.0/7.1 (R15), 1.3/4.0 (R16). SVG reuse 100/100. Different traces and concurrent simulations limit comparisons. This is a microbenchmark, not hardware FPS.
- UNVERIFIED. Independent R16 verdict, human difficulty and comprehension, Android/WebView, physical touch, TalkBack, real clipboard prompts, device sound and haptics, and packaging. No APK or publication.

## Comparison on unseen attempts

Run OFFSET=510030 ATTEMPTS=32 node day2-bots.cjs with each HTML path. Each profile played 6,400 attempts per build, no boosters. All triples run R14 / R15 / R16. Counts include losses in the denominator. The two turn medians cover all attempts and wins respectively. Retries count losses preceding the first win on each level, censored at 32 for levels never won. They are separate from the sequential campaign replay.

| Policy | ≤1 | ≤5 | Won | Median | Win median | Retry losses | Never won |
|---|---|---|---|---|---|---|---|
| random | 5 / 4 / 0 | 83 / 31 / 7 | 1405 / 1543 / 1046 | 22 / 22 / 22 | 18 / 18 / 19 | 2063 / 1905 / 1854 | 34 / 30 / 27 |
| beginner | 10 / 1 / 0 | 168 / 96 / 69 | 2359 / 2774 / 2856 | 22 / 22 / 21 | 17 / 17 / 18 | 1083 / 898 / 859 | 14 / 12 / 12 |
| greedy | 15 / 3 / 0 | 414 / 309 / 237 | 4349 / 4417 / 4551 | 18 / 18 / 18 | 14 / 14 / 15 | 120 / 131 / 108 | 0 / 0 / 0 |
| casual | 27 / 4 / 0 | 580 / 464 / 329 | 5191 / 5169 / 5071 | 14 / 15 / 16 | 13 / 13 / 14 | 68 / 75 / 65 | 0 / 0 / 0 |
| planner | 27 / 4 / 0 | 653 / 527 / 416 | 5872 / 5854 / 5863 | 12 / 13 / 13 | 12 / 12 / 13 | 20 / 30 / 34 | 0 / 0 / 0 |
| hint | 36 / 5 / 0 | 764 / 621 / 442 | 5597 / 5535 / 5479 | 13 / 13 / 14 | 12 / 12 / 13 | 40 / 41 / 40 | 0 / 0 / 0 |

## Shape comparison

Each result is five-turn win % / eventual win %. R14 levels are grouped by their later shape assignment for a matched comparison. All R14 levels were square. The final columns give R16 one-turn wins, losses before first win and star counts for 1★ / 2★ / 3★.

| Shape | Policy | N | R14 | R15 | R16 | ≤1 | Retries | Stars |
|---|---|---|---|---|---|---|---|---|
| Square | random | 3744 | 1.1 / 20.4 | 0.6 / 20.4 | 0.2 / 15.7 | 0 | 1132 | 291 / 167 / 131 |
| Square | beginner | 3744 | 2.2 / 34.4 | 1.5 / 34.5 | 1.2 / 41.1 | 0 | 680 | 669 / 473 / 395 |
| Square | greedy | 3744 | 6.4 / 66.1 | 5.9 / 66.3 | 5.0 / 71.8 | 0 | 47 | 555 / 764 / 1370 |
| Square | casual | 3744 | 9.9 / 82.0 | 9.6 / 82.0 | 7.7 / 82.6 | 0 | 27 | 403 / 813 / 1877 |
| Square | planner | 3744 | 11.0 / 93.1 | 10.7 / 93.1 | 9.2 / 94.3 | 0 | 9 | 288 / 747 / 2496 |
| Square | hint | 3744 | 12.5 / 87.3 | 12.3 / 87.6 | 9.9 / 87.7 | 0 | 20 | 361 / 779 / 2145 |
| Marquee | random | 672 | 3.3 / 26.3 | 0.1 / 27.5 | 0.0 / 19.6 | 0 | 182 | 69 / 49 / 14 |
| Marquee | beginner | 672 | 5.4 / 43.6 | 1.8 / 47.6 | 1.3 / 55.2 | 0 | 26 | 121 / 127 / 123 |
| Marquee | greedy | 672 | 10.0 / 73.8 | 3.4 / 64.6 | 2.7 / 70.7 | 0 | 18 | 98 / 169 / 208 |
| Marquee | casual | 672 | 11.6 / 82.3 | 5.1 / 72.5 | 2.5 / 76.3 | 0 | 11 | 90 / 166 / 257 |
| Marquee | planner | 672 | 12.6 / 91.7 | 4.8 / 87.8 | 3.7 / 91.2 | 0 | 4 | 57 / 188 / 368 |
| Marquee | hint | 672 | 14.1 / 89.7 | 7.3 / 81.1 | 3.7 / 85.6 | 0 | 3 | 95 / 199 / 281 |
| Waist | random | 672 | 2.4 / 23.7 | 1.0 / 32.0 | 0.0 / 16.2 | 0 | 210 | 57 / 29 / 23 |
| Waist | beginner | 672 | 3.7 / 40.2 | 0.6 / 55.7 | 0.4 / 39.3 | 0 | 85 | 137 / 82 / 45 |
| Waist | greedy | 672 | 8.0 / 68.3 | 3.9 / 78.3 | 1.3 / 67.9 | 0 | 19 | 134 / 134 / 188 |
| Waist | casual | 672 | 8.2 / 78.0 | 4.9 / 85.7 | 1.8 / 75.6 | 0 | 10 | 141 / 181 / 186 |
| Waist | planner | 672 | 8.8 / 87.6 | 5.1 / 92.9 | 1.8 / 87.5 | 0 | 5 | 131 / 198 / 259 |
| Waist | hint | 672 | 11.3 / 85.1 | 7.0 / 90.5 | 2.4 / 83.0 | 0 | 11 | 121 / 202 / 235 |
| Funnel | random | 672 | 0.3 / 25.4 | 0.0 / 26.5 | 0.0 / 16.7 | 0 | 143 | 41 / 48 / 23 |
| Funnel | beginner | 672 | 2.5 / 43.0 | 1.3 / 54.2 | 1.0 / 55.7 | 0 | 14 | 138 / 121 / 115 |
| Funnel | greedy | 672 | 4.3 / 69.2 | 2.1 / 66.7 | 1.6 / 70.1 | 0 | 11 | 120 / 153 / 198 |
| Funnel | casual | 672 | 6.4 / 81.0 | 2.7 / 72.5 | 1.0 / 71.3 | 0 | 12 | 100 / 162 / 217 |
| Funnel | planner | 672 | 7.7 / 90.5 | 4.3 / 85.0 | 3.3 / 88.1 | 0 | 7 | 85 / 203 / 304 |
| Funnel | hint | 672 | 10.0 / 89.6 | 3.7 / 77.7 | 1.8 / 77.4 | 0 | 4 | 114 / 156 / 250 |
| Pocket | random | 640 | 0.0 / 20.8 | 0.2 / 31.2 | 0.0 / 16.2 | 0 | 187 | 57 / 33 / 14 |
| Pocket | beginner | 640 | 0.9 / 34.4 | 2.2 / 66.4 | 0.9 / 48.4 | 0 | 54 | 136 / 88 / 86 |
| Pocket | greedy | 640 | 3.9 / 70.9 | 4.1 / 82.2 | 1.9 / 71.9 | 0 | 13 | 126 / 153 / 181 |
| Pocket | casual | 640 | 5.2 / 78.3 | 3.0 / 85.8 | 0.9 / 74.7 | 0 | 5 | 131 / 145 / 202 |
| Pocket | planner | 640 | 6.9 / 89.4 | 5.2 / 91.1 | 2.0 / 84.2 | 0 | 9 | 100 / 174 / 265 |
| Pocket | hint | 640 | 9.1 / 86.2 | 5.9 / 90.8 | 3.1 / 84.5 | 0 | 2 | 112 / 166 / 263 |

| Shape | R14 ratio | R15 ratio | R16 ratio | R16 vs Square |
|---|---|---|---|---|
| Square | 0.2194 | 0.2194 | 0.1668 | 0.0 |
| Marquee | 0.2873 | 0.3136 | 0.2153 | 0.0485 |
| Waist | 0.2699 | 0.3446 | 0.1854 | 0.0186 |
| Funnel | 0.2812 | 0.3117 | 0.1892 | 0.0224 |
| Pocket | 0.2325 | 0.3431 | 0.1929 | 0.0261 |

## R16 wins per world out of 640 per policy

| Policy | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| random | 232 | 203 | 190 | 154 | 78 | 57 | 50 | 36 | 25 | 21 |
| beginner | 464 | 428 | 397 | 338 | 289 | 227 | 218 | 186 | 159 | 150 |
| greedy | 591 | 559 | 558 | 524 | 455 | 433 | 404 | 359 | 360 | 308 |
| casual | 604 | 590 | 598 | 577 | 512 | 494 | 474 | 409 | 434 | 379 |
| planner | 628 | 629 | 634 | 628 | 606 | 589 | 588 | 545 | 531 | 485 |
| hint | 614 | 601 | 613 | 605 | 569 | 532 | 535 | 483 | 490 | 437 |

## Opening alternatives

curve-test.cjs, attempts 490000–490099. Each cell gives five-turn and eventual wins per 100. Study means the proposed 40/48/56 on the current shapes. Both Level 2 craft arms use the revised 64 bulbs. See curve-results.json for the one-turn counts, medians and misses.

| Policy | L1 study | L1 live | L2 study | L2 one | L2 two (live) | L3 study | L3 live |
|---|---|---|---|---|---|---|---|
| random | 1 / 80 | 0 / 48 | 0 / 39 | 0 / 51 | 0 / 31 | 0 / 32 | 0 / 27 |
| beginner | 1 / 100 | 0 / 99 | 0 / 95 | 0 / 93 | 0 / 89 | 0 / 81 | 0 / 73 |
| greedy | 30 / 100 | 1 / 100 | 5 / 98 | 0 / 98 | 0 / 97 | 1 / 85 | 0 / 83 |
| casual | 34 / 100 | 4 / 100 | 3 / 99 | 0 / 100 | 0 / 99 | 1 / 91 | 0 / 88 |
| planner | 42 / 100 | 7 / 100 | 6 / 100 | 0 / 100 | 0 / 100 | 1 / 100 | 1 / 99 |
| hint | 38 / 100 | 6 / 100 | 4 / 100 | 0 / 100 | 0 / 100 | 1 / 96 | 0 / 96 |

SHA-256 of raw day2-bots.cjs stdout, including the final newline, at the offsets above

- R14 aabc05d7983455ac33ceda8b237f6125fa6186488ffa62ae9fb336daf7cbc6e7
- R15 8bfb937f1b9403219b80cbe46f3f6cc25f5404833ca0c13bc677dcbbee622142
- R16 da79906b3ec7f29b8e80d93b5f90c80ae89b2f45ff8d5a314710f5677a8b830d
