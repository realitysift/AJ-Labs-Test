# Round 10 · Developer evidence

20 December 2026 UK · DD-OVERNIGHT-DEV-R10 · private dildo-dash-trial

Parent 10d547d0e9d929376de22e8c6943b0bfdb9cbd29. [Claude R9](https://github.com/realitysift/AJ-Labs-Test/issues/22#issuecomment-7879002528) verified core, HTTP saves, campaign, seams and keyboard without P1/P2 findings. World 2 random wins, copy, pointer echo and offline recovery remained open. R10 independent review pending.

Dildo-Dash.html SHA-256 `e4bcd94383f7cdeb8a4497bdc12b5f211a73f95617732877bd8af17599214563`. Run from dildo-dash/ with Node 24.24.0, Playwright 1.62.1 and CHROMIUM set to headless Chromium 131.0.6778.0.

## Saves and controls

- PASS `node transfer-test.cjs`. R9 lacked a transfer route. R10 exported a 1,776-character 200-level fixture, previewed a merge, preserved higher local results and preferences and survived reload. Rejected 13 inputs including unsupported version, truncation, oversize, invalid stars, noncanonical values, unsafe integers and 201 levels. Edited previews required rechecking. A second tab changing storage before confirmation stopped the merge. Occupied backup preserved, exhausted slots and quota failure left current progress intact. Highest accepted attempt count remained valid after a simulated loss. A blocked-storage offline file took the full code in memory, exported it intact and opened L200. Checked dialog fit at 320×568 and 568×320. Clipboard success and denial were simulated, including selection fallback.
- PASS `node save-test.cjs`. Invalid roots, partial recovery, collisions, exhaustion, readback failures, quota retry, stale and blocked storage.
- PASS `node input-test.cjs`. At 568×320 and 360×640 a tap followed by a zero-detail click left one selection. Space immediately deselected. A delayed zero-detail activation worked. Bonk exposed both states. Keyboard navigation, cancel, 386 synthetic seam taps and eight sampled touch taps passed. All 20 W2 openings matched the starter rule. L21 names three specials, unwrap tips mention stripes and no message clipped at 568×320.

## Balance

Run `ATTEMPTS=5 OFFSET=1600 node profiles-test.cjs` with each offset below. For comparison pass the earlier HTML path as first argument. R8 tip eda6971421d2320b15bf85fce1d532bd4723c3ac. Results are bot wins per 100 games per world. Four fixed batches informed tuning. The last two were additional checks of the chosen rule.

|Offset|W2 random R8 / R9 / R10|R10 greedy W2 / W3 / W4|W2 greedy lead|Beginner W3 R8 / R10|
|---|---|---|---|---|
|1600|60 / 69 / 61|89 / 89 / 77|28|54 / 54|
|1700|58 / 65 / 56|91 / 90 / 82|35|58 / 58|
|2000|55 / 63 / 56|89 / 89 / 74|33|58 / 58|
|2100|55 / 68 / 56|89 / 85 / 77|33|57 / 57|
|2200|— / — / 56|85 / 83 / 74|29|— / 59|
|2300|— / — / 54|85 / 83 / 73|31|— / 44|

PASS on all four requested random caps, greedy world ordering and beginner W3 floors. W2 random wins fell from 265 to 229 per 400. Greedy held at 358 versus 364 previously. Restoring quotas alone gave 248 random wins. Stopping every starter after L30 gave 228 random and 356 greedy. PARTIAL on the 30-win margin. It missed by two at 1600 and by one at 2200. Beginner bots still won zero of 35 unaided Duets in each batch. No human difficulty inference.

## Regression

- PASS `node engine-test.cjs` and `node ui-logic-test.cjs` (DOM shim). All 200 unique reproducible boards had legal openings and invalid rollback. Checked 22,400 edges, 3,480 stable turns, 1,074 cascades, special interactions and forced deadlock recovery.
- PASS byte comparisons against the five matching *-results.json files. Run node with engine-test.cjs, balance-test.cjs, profiles-test.cjs, hint-test.cjs and coach-test.cjs at defaults. Balance random / greedy 221 / 665 per 1,000. Profiles random, beginner, greedy, casual and planner won 140, 222, 417, 490 and 545 per 600. Unlimited hints won 865/1,000, spaced five 763/1,000.
- PASS `CAMPAIGN=1 MATRIX=1 node browser-test.cjs` and `PACED=1 node browser-test.cjs`. Nine viewport checks, 600 offline landscape openings, standalone swap, tap, swipe, boosters, saves and reload. Accelerated hint campaign saved 200 wins in 2,913 turns with 26 losses and at most two retries. R9 took 2,883 turns with the same losses. Campaign skips presentation and manual input. No page errors.
- `node render-test.cjs` single 4× CPU-throttled run. Selection / animation p95 was 2.0 / 7.7 ms on R9 and 2.2 / 6.9 ms on R10. All 100 measured frames reused the sampled SVG in each case. Timing is noisy.
- UNVERIFIED physical Android, WebView restarts, actual clipboard permission prompts, TalkBack, device audio, packaging and human play. Direct-file storage varies. Only finished rounds transfer. Simultaneous browser writes may race. No public release.
