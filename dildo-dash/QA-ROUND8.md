# Round 8 · Developer verification

20 December 2026 UK · DD-OVERNIGHT-DEV-R8 · private dildo-dash-trial

Parent 5a36f40fe0a416e51e0734c2f0de56264ac88d00. [Claude #20](https://github.com/realitysift/AJ-Labs-Test/issues/20#issuecomment-7877545433) confirmed R7 idle guidance, W10 pacing, stale-tab protection and the campaign. T1 failed on file reloads, and short landscape screens clipped play. R8 independent review pending.

Dildo-Dash.html SHA-256 `59730d0a2715f1d832a1fbcf02c1104ec1a172a2729b85e9a95cf2e2e38df729`. Node 24.24.0, Playwright and headless Chromium 131.0.6778.0. Run in dildo-dash/ with CHROMIUM set to the browser executable.

## Storage and touch

- PASS 10 consecutive `node save-test.cjs` invocations over temporary loopback HTTP. Each damaged fixture is seeded once with a fragment removed before interaction. Reload checks compare the complete key/value snapshot. Claude’s R7 control was 2/10 on file and 10/10 over HTTP. My previous environment gave 10/10 on file. Treat direct-file persistence as unreliable. The local test server returned 200 for the game and 404 for POST, a different file and a query suffix.
- PASS `CAMPAIGN=1 MATRIX=1 node browser-test.cjs` and `PACED=1 node browser-test.cjs`. Zero page errors. Both checked a standalone file swap with network disabled and no HTTP requests. Separate HTTP tests checked idle hint opt-out and opt-in across reloads, stale text removal, six-second cue, keyboard, touch, swipe, cancellation, quota, mid-win reload and boosters. The accelerated campaign earned and saved all 200 victories over 2,911 turns, 26 losses, worst two retries. R7 took 2,906 turns with the same losses and worst retry count. Campaign bypasses most manual input and animation.
- PASS nine layout sizes for special marks, including actual L198 touch swaps at the three new sizes. Separate offline matrix checked board and control fit, minimum sizes and hint message overflow on all 200 openings at each short size. The parent comparison used the same dimensions, first attempts and visible advice. Board and all buttons fitted together in 0/600 parent cases and 600/600 R8 cases.

|CSS viewport|Board bottom R7 → R8 (px)|Boosters bottom R7 → R8 (px)|Minimum R8 tile side (px)|
|---|---|---|---|
|568×320|738 → 296|804 → 255|32.95|
|640×340|772 → 332|845 → 255|37.55|
|640×360|772 → 332|845 → 255|37.55|

Minimum non-tile control side increased from 34 to 44 px. Tiles remain under 44 px. L61 geometry measured with the guide closed. Status warnings, phone cutouts and large system fonts need further device checks.

## Engine and balance

PASS `node engine-test.cjs` and `node ui-logic-test.cjs` (DOM shim). 200 unique legal deterministic boards, 22,400 adjacent edges, 200 rollbacks, 3,477 stable turns, 1,061 cascades, 100 teaching openings and 200 first-clear predictions. Default engine, balance, profiles, hint and coach JSON reruns matched byte for byte. Random vs greedy at offset 0 won 222 vs 661 per 1,000. Default profiles at offset 40 won 136 random, 222 beginner, 417 greedy, 489 casual and 545 planner per 600. Unlimited hints at 120 won 865/1,000.

Run `OFFSET=1200 ATTEMPTS=5 node profiles-test.cjs` and `OFFSET=1200 node coach-test.cjs`. Repeat at 1300, 1400 and 1500. Append the parent HTML path for matched R7 controls. Worlds contain 100 games per policy and offset.

|Offset|Spaced five wins per 1,000|Spaced five W9 / W10|Planner W9 / W10|Casual W3 / W4|Five-hint levels without a win|
|---|---|---|---|---|---|
|1200 R7|778|58 / 41|78 / 67|91 / 89|163, 190, 196|
|1200 R8|788|61 / 49|79 / 68|93 / 89|None|
|1300 R7|773|59 / 41|80 / 70|89 / 91|160, 188, 197|
|1300 R8|790|61 / 50|80 / 75|92 / 91|None|
|1400 R8 holdout|777|55 / 53|82 / 81|91 / 86|141, 170|
|1500 R8 holdout|783|60 / 49|88 / 73|95 / 90|148, 173, 182, 185|

R8 adds one move to W3, late W8 unwrap, W9 collect, W10 unwrap and longer W10 combos. The W10 score trough gained three. At 1200 then 1300, L188 won 5 and 3, L190 won 1 and 2, L196 won 3 and 4, L197 won 3 and 2 out of five. Greedy W9 / W10 was 40 / 34, 43 / 35, 46 / 32 and 35 / 34 respectively. PARTIAL across seeds. Other winless levels remain on holdout. The five-hint budget is simulated only.

UNVERIFIED physical Android, WebView process death and storage flush, device audio, accessibility with assistive technology, APK and human enjoyment. No mid-board resume. Stale-tab progress is memory-only. No release.
