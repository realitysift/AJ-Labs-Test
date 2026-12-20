# R20 · Private freeze candidate

RUN=DD-DAY2
ROUND=20

20 December 2026 · DD-DAY2-DEV-R20. Parent 0990b71683f54850f065a84a95685ee0d236aef2, [R19 accepted for development](https://github.com/realitysift/AJ-Labs-Test/issues/32#issuecomment-7888055181) and matching Concord report. HTML SHA-256 `a09f3ff918f2a92bad07371d244f41cb4ed6bd31d1377c90d93a3f0bf2c65a17`. The register names the source and evidence commit. The canonical issue and native task identify the final commit including the register.

**Developer verdict.** The two identified fixes pass on the tested Chromium build. Keep the candidate frozen for DD-DAY2-QA-R20. Independent acceptance and release readiness are unverified. No physical device, TalkBack, human difficulty, listening, vibration or APK verification. Jay owns release approval.

## Corrections and negative controls

- The entire game diff adds 38 CSS lines. Removing that block exactly restores R19. The test target can now be supplied explicitly. All game resources are inside Dildo-Dash.html. No network dependencies or new permissions.
- PASS. freeze-test.cjs exercised all ten maps at widths 195, 220, 260, 300, 320, 360, 390 and 568. Four settings were standard, spacing overrides, 200% root, and both. R19 had 60 Continue and 196 destination overflow flags across the 320 cases. This conservative measure includes line-box overhang as well as horizontal clipping. R20 had zero flags, including minimum 44 px map buttons. CSS viewport emulation does not prove OS text scaling.
- Compared labelled screenshot pairs in scratch at 195/260 px with spacing and at 390 px with defaults. The old W8 title collided with the stamp at 195 and Continue crossed its edge. R20 stacks the illustration and actions and keeps the words visible. Narrow maps require extra vertical scrolling. Reproduce in separate archives with CAPTURE pointing at an existing scratch directory and AUDIT=1 for the R19 control. Output names include the exact HTML hash. The art comparison used shape-browser-test.cjs with SHOTS and R14 as the reference. No new intermediate download.
- A provisional layout clipped the keyboard focus target at 568×320 by 0.203125 px. The original radar-test.cjs caught it. The final spacing fix passed the unchanged test. The provisional suite flagged a hash change during the fix and was discarded and all checks were rerun against the frozen file.
- PASS. sound-test.cjs [target.html] resolves the actual path and reports SHA-256. With the new harness R18 failed the FX OFF label assertion, as did a scratch copy named “broken label.html” with a deliberately incorrect name. R19 passed when pinned to its SHA. A stale R19 digest supplied for R20 failed before browser startup. R20 passes FX OFF, FX ON and FX 0%, including reload.
- PASS. CUES=1 node freeze-test.cjs [target.html] on R18, R19 and R20. An invalid swap rolled back. The two real playbacks gave 28 valid swaps, 45 clears, 45 falls and one victory animation. L1 attempt 3251015 won in five at 14,770 points. L200 attempt 0 lost in 23 at 9,940 points. Engine-only replays agreed after each move. Feedback dispatches on each build included 23 pops, six crafts, 13 cascades, two jets, one pair, one miss, one win and one loss. Recorded actual audio source starts for miss, pair, win and loss. Requested motor durations were 9/14/22/24 ms for craft, jet, pair and win. The rapid reduced-motion run coalesces some events by design. Haptics were mocked, audio calls were instrumented. Normal motion is covered separately.

## Broad held-out comparison

OFFSET=3251000 ATTEMPTS=32 node day2-bots.cjs [target.html]. Six profiles × 200 levels × 32 attempts × three builds = 115,200 games, no boosters. Hint takes the first suggestion each turn. The other policies use no hints. R19 and R20 produced byte-identical complete outputs, including short paths. These are scripted strategies, not estimates of human win rates.

R20-profiles.csv includes 3,600 per-level rows and 90 shape rows. All win and attempt counts reconcile. R14 only had full boards and is grouped by R20 level assignments. Median includes losses, winMedian uses successful games. Retry bins count consecutive losses immediately before each win. Trailing losses have no subsequent win in the window and are retained separately. Each level starts a fresh sequence.

| Build | Policy | Within 1 | Within 5 | Wins / 6400 | Win % | Median | Win median | No-win levels |
|---|---|---|---|---|---|---|---|---|
| 14 | random | 2 | 79 | 1437 | 22.45 | 22 | 18 | 45 |
| 14 | beginner | 8 | 163 | 2303 | 35.98 | 22 | 17 | 15 |
| 14 | greedy | 12 | 400 | 4230 | 66.09 | 19 | 14 | 0 |
| 14 | casual | 30 | 558 | 5166 | 80.72 | 15 | 13 | 0 |
| 14 | planner | 31 | 663 | 5833 | 91.14 | 13 | 12 | 0 |
| 14 | hint | 33 | 742 | 5560 | 86.88 | 13 | 12 | 0 |
| 19 | random | 0 | 1 | 927 | 14.48 | 22 | 19 | 24 |
| 19 | beginner | 0 | 17 | 2808 | 43.88 | 21 | 18 | 3 |
| 19 | greedy | 0 | 106 | 4570 | 71.41 | 18 | 15 | 0 |
| 19 | casual | 0 | 126 | 5083 | 79.42 | 16 | 14 | 0 |
| 19 | planner | 0 | 148 | 5885 | 91.95 | 14 | 13 | 0 |
| 19 | hint | 0 | 154 | 5497 | 85.89 | 15 | 13 | 0 |
| 20 | random | 0 | 1 | 927 | 14.48 | 22 | 19 | 24 |
| 20 | beginner | 0 | 17 | 2808 | 43.88 | 21 | 18 | 3 |
| 20 | greedy | 0 | 106 | 4570 | 71.41 | 18 | 15 | 0 |
| 20 | casual | 0 | 126 | 5083 | 79.42 | 16 | 14 | 0 |
| 20 | planner | 0 | 148 | 5885 | 91.95 | 14 | 13 | 0 |
| 20 | hint | 0 | 154 | 5497 | 85.89 | 15 | 13 | 0 |

### R20 wins out of 640 by world

| Policy | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| random | 182 | 168 | 174 | 154 | 50 | 61 | 52 | 24 | 33 | 29 |
| beginner | 444 | 371 | 407 | 318 | 277 | 244 | 217 | 183 | 185 | 162 |
| greedy | 591 | 542 | 545 | 507 | 447 | 434 | 426 | 370 | 374 | 334 |
| casual | 608 | 589 | 576 | 553 | 514 | 490 | 482 | 432 | 420 | 419 |
| planner | 634 | 625 | 629 | 622 | 593 | 587 | 570 | 552 | 543 | 530 |
| hint | 615 | 610 | 603 | 593 | 565 | 540 | 538 | 477 | 492 | 464 |

### R20 shape checks

| Shape | Attempts each | random | beginner | greedy | casual | planner | hint | Random / planner |
|---|---|---|---|---|---|---|---|---|
| Square | 3584 | 510 | 1425 | 2550 | 2948 | 3362 | 3170 | 0.1517 |
| Marquee | 736 | 118 | 380 | 521 | 545 | 668 | 594 | 0.1766 |
| Waist | 768 | 114 | 292 | 523 | 596 | 680 | 646 | 0.1676 |
| Funnel | 672 | 93 | 371 | 489 | 489 | 598 | 531 | 0.1555 |
| Pocket | 640 | 92 | 340 | 487 | 505 | 577 | 556 | 0.1594 |

The Funnel ratio exceeds Square by 0.0038, inside the 0.05 watch band in this sample. Shape groupings include different objective mixes.

### Short wins by objective

| Goal | Attempts each | random | beginner | greedy | casual | planner | hint |
|---|---|---|---|---|---|---|---|
| sign | 1312 | 0 / 253 | 0 / 946 | 4 / 1135 | 4 / 1178 | 8 / 1294 | 2 / 1206 |
| collect | 1632 | 0 / 259 | 0 / 724 | 5 / 1143 | 9 / 1226 | 5 / 1426 | 10 / 1347 |
| combo | 1280 | 1 / 102 | 10 / 582 | 33 / 820 | 38 / 952 | 47 / 1163 | 41 / 1090 |
| unwrap | 1632 | 0 / 236 | 2 / 419 | 42 / 1146 | 49 / 1257 | 61 / 1502 | 62 / 1363 |
| duet | 224 | 0 / 20 | 5 / 29 | 21 / 129 | 22 / 185 | 19 / 198 | 30 / 199 |
| score | 320 | 0 / 57 | 0 / 108 | 1 / 197 | 4 / 285 | 8 / 302 | 9 / 292 |

Cells give short wins / all wins. Duets account for only seven stages yet give 30 of the 154 short hint wins. The beginner policy won 29 of 224 Duet attempts, five of them within five turns. This pattern deserves a check with the actual practice guide and Radar. None of the 1,312 beginner Sign attempts ended in a short win. The split argues for reviewing how pairs are taught before increasing targets across the campaign.

### R20 retry distribution

| Policy | No loss | One loss | Two losses | 3+ losses | Trailing losses |
|---|---|---|---|---|---|
| random | 235 | 181 | 115 | 396 | 2010 |
| beginner | 1654 | 547 | 261 | 346 | 615 |
| greedy | 3452 | 759 | 204 | 155 | 86 |
| casual | 4193 | 652 | 156 | 82 | 54 |
| planner | 5467 | 356 | 51 | 11 | 20 |
| hint | 4807 | 564 | 91 | 35 | 36 |

### Targeted trials

R19 and R20, OFFSET=3317000 ATTEMPTS=200 POLICIES=beginner,hint,planner with LEVELS set to the table below. Each cell gives wins / wins within five / median winning turns. A short win is counted once among the wins.

| Level | Objective | Beginner | Planner | Hint |
|---|---|---|---|---|
| 1 | sign | 192 / 0 / 14 | 200 / 12 / 8 | 200 / 6 / 9 |
| 2 | sign | 184 / 0 / 15 | 200 / 1 / 10 | 199 / 1 / 11 |
| 3 | sign | 154 / 0 / 15 | 200 / 2 / 11 | 196 / 0 / 12 |
| 8 | unwrap | 141 / 4 / 15 | 200 / 11 / 9 | 200 / 19 / 8 |
| 12 | unwrap | 46 / 1 / 19 | 197 / 27 / 9 | 185 / 22 / 10 |
| 17 | combo | 134 / 5 / 15.5 | 197 / 14 / 10 | 192 / 16 / 11 |
| 21 | combo | 120 / 0 / 18 | 195 / 11 / 11 | 189 / 17 / 10 |
| 25 | combo | 139 / 3 / 19 | 198 / 14 / 11 | 190 / 14 / 11 |
| 40 | unwrap | 79 / 1 / 17 | 193 / 10 / 12 | 179 / 12 / 12 |
| 65 | combo | 78 / 0 / 19 | 186 / 8 / 13 | 189 / 6 / 12 |
| 92 | unwrap | 88 / 1 / 17 | 190 / 10 / 11 | 172 / 10 / 12 |
| 132 | unwrap | 12 / 0 / 16 | 179 / 10 / 12 | 156 / 8 / 14 |
| 141 | duet | 29 / 4 / 13 | 164 / 24 / 12 | 168 / 33 / 9 |
| 143 | collect | 15 / 0 / 20 | 141 / 0 / 15 | 147 / 0 / 16 |
| 151 | collect | 53 / 0 / 18 | 155 / 0 / 15 | 163 / 0 / 15 |
| 164 | unwrap | 36 / 0 / 18 | 187 / 7 / 12 | 164 / 3 / 13 |
| 172 | unwrap | 37 / 0 / 19 | 177 / 3 / 13 | 140 / 0 / 16 |
| 180 | unwrap | 32 / 0 / 18 | 190 / 5 / 12 | 158 / 2 / 13 |
| 192 | unwrap | 21 / 0 / 20 | 183 / 4 / 12 | 160 / 3 / 14 |
| 195 | collect | 31 / 0 / 19 | 136 / 0 / 16.5 | 166 / 0 / 16 |
| 200 | unwrap | 12 / 0 / 20 | 180 / 3 / 13 | 151 / 5 / 14 |

The opening win is accessible to the beginner proxy (192/200) but its 14-turn median exceeds Jay’s provisional intro band. The planner’s median is eight. L12 is a clear difficulty spike, with 46 versus 197 wins. L17/25 short finishes and L141/161 Duets need human judgement. Watch L132/143 and the last world. L164/180 now give 36/32 beginner wins out of 200 each. L152/183/200 went 0/32 for beginner, then 13/13/14 out of 200 each in a separate sample starting at 3459000. The independent R19 feedback asked for a human decision before altering these trade-offs.

### Inspected short paths

- Random L29 attempt 3251001 was the only short random win. In zero-based slots, 18↔26 twice, 19↔27, 27↔35 and 1↔9. Two first-wave crafts and secondary falls reached five specials. Luck can still help.
- Beginner L17 attempt 3251021 used 36↔44, 3↔4, 44↔52, 35↔43, 41↔42. Five direct crafts in five turns. The profile did not use a hint.
- Casual L1 attempt 3251015 used 12↔20, 22↔30, 20↔21, 27↔35 twice. First-wave progress 7/13/23/32/71, ending with a disco-laser. The visual counter caps at 64. Planner L1 attempt 3251000 finished in four via a disco-burst. Short wins are possible without a direct-answer hint. 
- Hint L1 attempt 3251002 used two disco-colour clears and three direct crafts. A hint can find an efficient route. No forced turn minimums or refill changes were introduced.

## Regression record

Linux, Node 24.24.0, Playwright 1.62.1, Chromium 131.0.6778.0. Set CHROMIUM to the executable. Run from dildo-dash/ in isolated archives with fresh storage. Default target is the adjacent HTML unless stated. All four reference files matched private GitHub byte for byte.

- PASS. node engine-test.cjs, balance-test.cjs, profiles-test.cjs, coach-test.cjs, hint-test.cjs, curve-test.cjs. All six captured stdout files exactly match the existing JSON. 200 distinct repeatable openers, 22,400 opening edges, 200 invalid rollbacks, 3,684 turns. Greedy fixed sweep 136 wins. R20’s broad planner sample found booster-free wins on all levels.
- PASS. shape-test.cjs, sign-test.cjs and duet-test.cjs. 50,000 unfiltered layouts plus 10,000 live openings with at least three swaps, five forced deadlocks, 1,781 void edges, 2,288 void Bonks, 80 ordered special pairs. Signs count only first-wave positions. All seven Duets preserved.
- PASS on retry. One parallel Chromium startup in shape-browser-test.cjs failed before opening its page. Two separate runs with the R14 path then matched byte for byte. 16 swipes, 128 holes, 1,248 seams, old save and DD1. L1 spans improved from 17.59–19.43 of 40.38 px in R14 to 28.07–31.92 of 41.25 at 390 px. L2 spans 32.48–36.94 of 47.44.
- PASS. sign-browser-test.cjs, input-test.cjs, ui-logic-test.cjs (DOM shim), radar-test.cjs, save-test.cjs and transfer-test.cjs. 984 sign checks, touch and keyboard, lessons, exit and return, 200-level DD1 round trip, 20 invalid imports rejected, repair and quota paths. Clipboard mocked.
- PASS. PACED=1 node browser-test.cjs and CAMPAIGN=1 MATRIX=1 node browser-test.cjs. Nine viewports, 600 landscape openings, no reported page errors. The campaign bypasses animation and uses real hint moves, unlocks and saves. 200 wins in 3,316 turns with 21 losses and a maximum three retries.
- PASS. world-test.cjs verified 800 previews across four viewport sizes, world-end transitions, badges, current progress and accessibility names. Sampled minimum contrast 4.88 to 1. effects-test.cjs covered 4,540 paths, interruptions and reduced motion. 12 input samples, median 14.5 and p95 20.7 ms to next frame, three frame gaps over 34 ms with an 83.4 ms maximum during concurrent work. flash-test.cjs passed 12 isolated samples, which cannot certify photosensitivity safety. sound-test.cjs tested 14 nonmusical effects, three-voice overlap, missing and denied APIs, mute and zero volume.
- PASS. render-test.cjs against R14, R19 and R20. Selection medians 1.4/1.0/0.9 ms and animation medians 4.3/2.1/1.8 ms. Short host-dependent observations.
- STUDY=1 node day2-bots.cjs with each HTML. R14 reproduced seven instant L1 wins from 27 choices and a 4,370 first hint against 2,200. Hint L1–3 wins within five at attempts 1000–1099 were 99/99/99 live, 83/60/53 score-only and 21/8/1 with the study signs. R19 and R20 had zero instant L1 wins, 1,130 first hint points, and 8/0/0 short wins with 64/64/60 bulbs, 1/2/2 crafts in 18/18/17 moves. At offset 490000 one versus two crafts on L2 yielded 93 versus 89 beginner wins per 100, both 100 for hint, no short wins on that comparison.

## Timing controls

Interleaved timing.cjs at fourfold CPU throttling, SOUND=0 and SOUND=1, 30 moves per pass across L12/47/88/133/176. Pass 1 overlapped other tests and is reported separately. Use passes 2–4 as the comparison. Same scripts and device profile. R14 had different levels, so its score sequence is expected to differ. The HTML digests below were recorded before execution.

| Build | Reference | HTML SHA-256 |
|---|---|---|
| 14 | 75ef5d8fd3fa1959d7b8299bc6e1370df96abd95 | 89d6f9568a5f5956d4e0ee5f212b212c7439aa0c3f9dc1829dd76466efca896f |
| 16 | b94fda8e2a3feb4fb9da39b444ec321d1c1fd60d | 6aaa8af961751fb4e1f7933ff5cc5f7a79c2a6055e3978a6222adef8bf5e10d4 |
| 18 | 76d630441a2ed5641a06fd1d9292b69076380cb8 | 0cadc9c165e6f8ad2fa2a2201ddad1e0832ca49156e0a7e632ec3e2ab345e6f1 |
| 19 | 0990b71683f54850f065a84a95685ee0d236aef2 | b5497640146e40ad52aa187bebce2b14911551f64a74625a8ce5351405b13ad4 |
| 20 | See register and canonical issue | a09f3ff918f2a92bad07371d244f41cb4ed6bd31d1377c90d93a3f0bf2c65a17 |

| Build | FX | Pass 1 >34 | Frames | >34 ms | >50 ms | p95 ms | Peak ms | Busy median ms |
|---|---|---|---|---|---|---|---|---|
| 14 | off | 21 | 856/900/917 | 21/10/9 | 9/6/7 | 33.3/16.8/16.8 | 300/99.9/83.3 | 393.1/395.3/387.8 |
| 14 | on | 22 | 922/907/918 | 7/9/6 | 4/7/4 | 16.8/16.8/16.8 | 100/166.6/83.5 | 401.2/394.9/402.8 |
| 16 | off | 18 | 944/1045/1038 | 34/7/10 | 22/1/7 | 33.4/16.8/16.8 | 266.6/83.4/133.3 | 691.9/671.6/673.8 |
| 16 | on | 8 | 1030/1037/1033 | 8/6/8 | 3/5/4 | 16.8/16.8/16.8 | 266.6/133.4/133.3 | 672.5/673.1/675.3 |
| 18 | off | 15 | 1017/1019/1028 | 6/9/2 | 4/7/2 | 16.8/16.8/16.8 | 133.4/133.4/149.9 | 620/624.5/621.1 |
| 18 | on | 8 | 1023/1025/1007 | 4/2/9 | 1/2/4 | 16.8/16.7/16.8 | 83.4/100/116.6 | 624.4/622.5/625 |
| 19 | off | 10 | 1007/1025/1015 | 8/3/4 | 3/1/2 | 16.8/16.8/16.8 | 100/50.1/183.3 | 620.7/620.3/621.2 |
| 19 | on | 8 | 1013/1022/1016 | 5/7/4 | 1/5/3 | 16.8/16.8/16.8 | 150.1/150/116.7 | 622.4/626.7/624.8 |
| 20 | off | 19 | 1001/1014/1018 | 13/3/5 | 9/1/4 | 16.8/16.8/16.8 | 166.6/116.7/100.1 | 621.4/620.4/619.4 |
| 20 | on | 16 | 1022/1011/1016 | 4/2/2 | 1/2/0 | 16.8/16.8/16.8 | 50.1/166.7/50 | 621.7/622.6/627 |

At 4× CPU the three comparison passes gave >34 ms gaps of R20 muted 13/3/5 versus R19 8/3/4, R20 sound 4/2/2 versus R19 5/7/4. R20 p95 16.8 ms throughout those passes, worst gap 166.7 ms. The initial concurrent pass is reported separately. The muted runs had more outliers and the sound-enabled runs had fewer. The scripts match exactly. These measurements do not identify a cause.

Frame gaps are sampled while input is locked. The zero-stall aspiration remains unmet. Timings on a shared headless machine cannot establish physical display latency or sustained device frame rate. Prioritise a real Android Chrome session with TalkBack, OS text size, speaker and vibration, plus unaided human play in worlds 1–2. No publication or purchase.
