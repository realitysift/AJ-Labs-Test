# R15 · Developer verification

RUN=DD-DAY2  
ROUND=15  
Task DD-DAY2-DEV-R15 · 20 December 2026 · private dildo-dash-trial

Parent 75ef5d8fd3fa1959d7b8299bc6e1370df96abd95, HTML SHA-256 89d6f9568a5f5956d4e0ee5f212b212c7439aa0c3f9dc1829dd76466efca896f. [Claude #27](https://github.com/realitysift/AJ-Labs-Test/issues/27#issuecomment-7882589104) approved R14 for private release candidacy within headless Chromium limits. Confirmed the corresponding Concord report. Jay authorised further changes today. The optional Radar copy now explains Off from level 101.

Candidate Dildo-Dash.html SHA-256 cde954b45cb57264b49c3e56cd5d7f86ddcbf444d7264f77255211cf070736a3. This record covers developer tests. Independent DD-DAY2-QA-R15 is pending. The register records the source checkpoint. The native job and review issue identify the final tip including the register.

## What changed on a phone

I compared screenshots at 390 × 844. Glossy highlights, saturated colours, alternating blue recesses and wider silhouettes leave the corner symbols and rocket directions visible. The first mint inlet markers were too close to the artwork, so I moved them into the gaps. Human recognisability remains unverified.

| Board | Cell width in CSS px | Ordinary SVG width range in CSS px |
| --- | ---: | ---: |
| R14 Level 1 | 40.38 | 17.59–19.43 |
| R15 Level 1 | 41.25 | 28.07–31.92 |
| R15 Level 2 Marquee | 47.44 | 32.48–36.94 |
| R15 Level 3 Waist | 47.42 | 32.48–36.96 |
| R15 Level 4 Funnel | 47.42 | 32.48–36.96 |
| R15 Level 6 Pocket | 55.67 | 38.37–43.65 |

## Regression evidence

Node 24.24.0, Playwright 1.62.1 and headless Chromium 131.0.6778.0. Separate ephemeral browser profiles, loopback and offline file tests. No real player storage. Test commands run from dildo-dash with CHROMIUM pointing to the local executable. R14 below stands for a path to the exact archived HTML.

- PASS engine-test.cjs. 200 distinct seeded starts, 22,400 adjacent edges checked against a full scan, 200 rollbacks and 200 first-wave forecasts. 3,592 stable turns, 1,080 cascades, maximum chain 8. Existing square-only injected effects and deadlock fixtures use L1 because L2 now has missing corners. Full-square tests still require a 64-cell double disco.
- PASS shape-test.cjs. In addition to 50,000 unfiltered raw draws, 10,000 real starts at offsets 150000–150049, minimum three legal choices. Checked 1,664 void edges both ways and with an adjacent disco, 2,173 invalid Bonks, deterministic Wiggles, five forced deadlocks, 80 ordered special pair tests, segmented gravity, beam clipping and 2,799 further turns following boosters.
- PASS shape-browser-test.cjs R14. 16 mask and viewport combinations at 320×568, 390×844, 568×320 and 873×393. 128 empty positions and 1,248 seams, blocked swipes into gaps, 16 real emulated touch swipes and corresponding tap pairs, focus navigation and disabled hidden positions. R14 save and DD1 code loaded with settings and progress intact. Zero HTTP requests or page errors. Set SHOTS to an existing scratch directory to regenerate screenshots.
- PASS browser-test.cjs with PACED=1 and separately CAMPAIGN=1 MATRIX=1. All 200 wins saved and reloaded, 3,167 turns, 28 losses, maximum two retries versus R14’s 2,903/26/2. Campaign advances engine and persistence without waiting for animation. 600 offline landscape openings. The SVG fixture first selects the square layout and the matrix samples a visible cell. Nine viewport checks, guide, touch, boosters, keyboard, interrupted cascades, quota warnings and reload passed.
- PASS ui-logic-test.cjs, input-test.cjs, radar-test.cjs, save-test.cjs and transfer-test.cjs. Includes 42,561 sampled points on square layouts, 386 seam checks, practice, guide focus and Off behaviour, 200-level DD1 transfer, 20 rejection cases, 12 merges, 17 paste variants, stale tab and storage faults. Clipboard mocked.
- PASS render-test.cjs on both builds with 4× CPU throttling. Selection / animation p95 in ms was 2.3 / 6.9 on R14 and 1.9 / 7.0 here. 100/100 sampled SVG nodes reused in each run. Different lengths of the Level 1 trace (18 vs 88 frames) and environment noise preclude a performance claim.
- PASS balance, profiles, hint and coach scripts. Their corresponding results JSON and engine-results.json are fresh stdout. Standard profile wins per 600 in random, beginner, greedy, casual and planner order were 145/271/426/491/545. Standard hint sweep won 854/1,000 with no level at zero in five. Coach opening-three, spaced-three and spaced-five produced 754/755/777 wins per 1,000.

## Paired held-out attempts

Run OFFSET=21678 ATTEMPTS=3 node day2-bots.cjs with and without the R14 path. Each cell compares R14 → R15, 600 games per policy per build. One- and five-turn columns count wins within the threshold. Medians use all turns and winning attempts respectively. Policies share the existing functions. They use visible moves or independent hypothetical drops, with no paid or free boosters. These are proxies for styles of play.

| Policy | ≤1 | ≤5 | Eventual wins | Median turns | Win median |
| --- | ---: | ---: | ---: | ---: | ---: |
| Random | 0 → 0 | 9 → 2 | 134 → 150 | 22 → 22 | 18 → 18 |
| Beginner | 2 → 0 | 13 → 9 | 222 → 269 | 22 → 22 | 18 → 18 |
| Greedy | 2 → 0 | 42 → 32 | 388 → 397 | 19 → 19 | 14 → 15 |
| Casual | 4 → 1 | 45 → 38 | 472 → 478 | 15 → 15 | 12.5 → 13 |
| Planner | 4 → 1 | 56 → 50 | 552 → 549 | 13 → 13 | 12 → 13 |
| Hint | 4 → 1 | 63 → 61 | 518 → 517 | 13 → 13 | 12 → 12 |

Fewer short wins across profiles. Eventual random wins worsened by 16/600. Hint wins by world out of 60 were 60, 59, 55, 57, 51, 56, 50, 50, 41, 38. Levels 146 and 197 had no hint wins in these three trials. A follow-up on attempts 34570–34669 produced 63/100 and 79/100, so neither is blocked. Carry these checks into R16.

STUDY=1 node day2-bots.cjs R14 reproduced seven first-move wins in 27 on Level 1 and the study’s five-move hint results exactly. Live R14 gave 99/99/99, score-only 83/60/53 and simulated sign 21/8/1 per 100 on levels 1–3. On R15 live, Level 1 first board gave 0/27 instant wins. Across the study attempts, one-turn wins were 1/0/0, five-turn wins 83/22/4 and eventual wins 100/100/99. Level 1 remains too short. No claim of calibrated campaign difficulty.

## Limits

Pending independent review, human play, physical Android/WebView, device performance, actual clipboard permission prompts, TalkBack, device audio, vibration and APK. A different file origin can require manual DD1 transfer. R15 changes shapes and readouts on replay while retaining previous records. Release notes for R14 apply to that frozen checkpoint only.
