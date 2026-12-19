# Round 6 · Developer verification

19 December 2026 UK · DD-OVERNIGHT-DEV-R6 · private dildo-dash-trial

R5 parent 89fa11aa6cb91d415ab81ef00799b6f2a5c10b70. [Claude #18](https://github.com/realitysift/AJ-Labs-Test/issues/18#issuecomment-7875832022) confirmed the improved hints, winning save timing and engine. Damaged saves, Craft bias, pacing and Duet clarity remained open. R6 independent review pending at write time.

R6 playable Dildo-Dash.html SHA-256 `3abfa59b9dee512966dbc402a05bb3e661b244f30c054a2c975290d77f4adcf2`. Node 24.24.0 and headless Chromium 131 via Playwright. Run commands from dildo-dash/ with CHROMIUM set to the browser executable if needed.

## Save safety and browser results

- Reproduced S1 in R5. After loading truncated JSON and tapping sound the primary reset to level 1 with no backup. R6 preserved the exact raw string at dildoDash.v1.bak before replacing the primary.
- PASS `node save-test.cjs`. Six malformed roots, partial recovery, occupied and exhausted backup slots, quota failures on both writes and retry, dropped backup writes, changed primary, blocked reads. Backups occupy .bak through .bak.7. Recovery of raw content is manual.
- PASS `CAMPAIGN=1 node browser-test.cjs` and `PACED=1 node browser-test.cjs`. Tap, swipe, invalid move, cancellation, keyboard, boosters, map, Duet, Craft, fast winning reload, quota warning and SVG checks. Six viewport sizes for board marks and four for Duet replay and booster fit, including 320×568 and 667×375. No page errors. First paced attempt timed out on a scaling hint. After moving the animation to the SVG, paced input passed without force.
- The reduced-motion run also exercised all 200 victories, 2,895 turns, 24 losses and at most two retries against R5's recorded 5,353 turns, 118 losses and six retries. The accelerated loop used the real engine, hints and result writer twice per outcome, skipping animations and manual taps. All 200 star and best entries survived reload.
- PASS `node ui-logic-test.cjs` (DOM shim) and `node engine-test.cjs`. 200 reproducible distinct legal openings, 22,400 adjacent edges, 200 rollbacks, 200 first-clear predictions, 3,487 stable turns, 1,065 cascades, maximum chain 8. Includes forced deadlock, compounds, disco, seals, Craft urgency and refill consistency on L43 attempt 1.

## H1 · Matched hint-follower games

Each offset starts five attempts per level. Wins are out of 1,000. Each failure category covers only the 600 games requiring Craft. Goal misses have Craft complete. Craft misses have goal complete. Each cell gives R5 → R6.

|Offset|Wins|Goal misses|Craft misses|Missed both|L142 / 146 / 178 wins out of five|
|---|---|---|---|---|---|
|160|685 → 879|123 → 35|25 → 30|84 → 30|1 / 4 / 0 → 5 / 5 / 4|
|400|695 → 866|127 → 47|23 → 34|100 → 27|0 / 0 / 1 → 4 / 2 / 4|
|500|683 → 870|130 → 39|27 → 38|80 → 27|1 / 3 / 2 → 4 / 4 / 3|
|600|702 → 883|129 → 46|32 → 29|68 → 26|4 / 2 / 3 → 5 / 5 / 3|

The first candidate won 879 and 856 at 160 and 400 with 32 and 39 Craft-only misses. The selected version gave up some goal-only performance against that candidate to reduce Craft-only losses. Against R5, Craft-only misses rose in three batches. No level went winless in these four R6 batches. A playable Duet pair survived 45/48, 48/50, 44/48 and 50/53 setup moves respectively. Refills can disrupt the setup.

Reproduce with `OFFSET=160 node hint-test.cjs`, repeating for the other offsets. Append the parent HTML path for the control. The harness rejects calls to the live RNG during hints and checks state stability. Default offset 120 produced 863 wins. Hints outperform greedy play, so these results cannot be used as unaided difficulty estimates.

## Balance

PASS deterministic reruns of engine, balance, profiles and hint commands matched the four JSON files byte for byte. `node balance-test.cjs` gave 215 random and 659 greedy wins per 1,000. `node profiles-test.cjs` at default offset 40 gave 134 random, 218 beginner, 420 greedy, 493 casual and 547 planner wins per 600.

Run `ATTEMPTS=5 OFFSET=500 node profiles-test.cjs`, then offset 600. Append parent HTML for R5. Each world has 100 games per policy and batch.

|Offset|Greedy W4 / W5 before → after|Casual W4 / W5 before → after|Greedy W9 / W10|Casual W9 / W10|
|---|---|---|---|---|
|500|70 / 73 → 75 / 73|91 / 77 → 93 / 77|46 / 46|59 / 58|
|600|74 / 77 → 78 / 77|88 / 83 → 89 / 83|48 / 38|56 / 64|

PARTIAL. W4 gained one move. Watch casual W5 and W6, late-world reversals, Duet learning, Craft-only misses and unlimited hint power. Results describe deterministic bots. Human learning, fun, difficulty, real device audio, storage longevity, Android process death, WebView and APK remain UNVERIFIED. In-progress boards do not resume. No release.
