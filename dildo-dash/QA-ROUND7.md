# Round 7 · Developer evidence

19 December 2026 UK · DD-OVERNIGHT-DEV-R7 · private dildo-dash-trial

Parent 87e3d1b16d036285df092ca6309535cc72a6f474. [Claude #19](https://github.com/realitysift/AJ-Labs-Test/issues/19#issuecomment-7876694286) passed S1, H1, engine, campaign, motion and W4/W5 on the tested seeds. T1 failed with 6/9 save harness passes. Late pacing, hint strength and Duet discovery remained open.

Dildo-Dash.html SHA-256 `e613763755daf11b8ba54ba98f7edcacedf1f466f10975a1daa6341036300c88`. Node 24.24.0, Playwright, headless Chromium 131.0.6778.0. Commands run in dildo-dash/ with CHROMIUM set to the executable.

## Regression

- PASS T1. An intermediate sessionStorage fixture still failed the repaired reload check. The final per-case context and single-navigation URL fixture passed 10/10 consecutive invocations of `node save-test.cjs`. Checks include exact preloaded strings and repaired reload snapshots, six invalid roots, partial recovery, backup collisions and exhaustion, quota faults, retry, dropped writes, changed primary and denied reads.
- PASS `node engine-test.cjs`. 200 legal, distinct and reproducible boards, 22,400 adjacent edges, 200 rollbacks, 200 first-clear previews, 3,462 stable turns, 1,057 cascades, deadlock and compound fixtures. The 100 teaching openings at L61/81 all offered a scoring pair and legal follow-up. A candidate linear Craft increase broke the L43 early-goal test. Kept that test and the original early weighting, adding pressure below ten turns per needed special.
- PASS `node ui-logic-test.cjs` (DOM shim), `PACED=1 node browser-test.cjs` and `CAMPAIGN=1 node browser-test.cjs`. No page errors. Real idle timer on L81 highlighted the pair without moving. Checked opt-out, manual override, selection, Bonk, leave and later levels. The first guide revision clipped the button on short screens. Revised guide fits without inner scrolling at 320×568, 568×320, 667×375, 873×393 and 393×873. Other checks include taps, swipes, cancellation, map, Craft, fast win reload and quota warning.
- Reduced-motion accelerated campaign saved all 200 victories, 2,906 turns, 26 losses, worst two retries. R6 had 2,895 turns, 24 losses, worst two. Campaign uses engine and result writer, skipping most presentation and manual input. Default engine, balance, profiles, hint and coach JSON reruns matched byte for byte.

## Matched attempts

Run `ATTEMPTS=5 OFFSET=900 node profiles-test.cjs`, `OFFSET=900 node hint-test.cjs` and `OFFSET=900 node coach-test.cjs`. Repeat at 1000 and 1100. Append the parent HTML path for R6 controls. Each policy plays 1,000 games at each offset. The first two offsets were used in tuning. Offset 1100 was held out.

|Offset|Greedy|Casual|Planner|Unlimited hint R6 → R7|First 3|Spaced 3|Spaced 5|Zero-win levels with spaced 5|
|---|---|---|---|---|---|---|---|---|
|900|658|787|897|868 → 860|722|734|759|none|
|1000|668|811|911|885 → 882|717|764|791|none|
|1100|647|783|906|874 → 869|734|766|773|179 and 191|

Budget tests are simulations only. They assume greedy play after advice and free help through L40 and at L61/81. Neither three-hint policy avoided zero-win levels on either requested offset. Five spaced hints sat between greedy and casual on all three batches but missed two levels in the holdout. Keep unlimited manual hints pending Jay’s design decision. Craft-only misses per 600 changed from 31/29/36 to 31/28/37. The ≤30 target remains PARTIAL. Goal-only misses changed from 41/36/41 to 44/39/39. Unlimited hint had no winless levels on these batches.

|Offset|Greedy W9 / W10 R6 → R7|Casual W9 / W10 R6 → R7|Planner W9 / W10 R6 → R7|Beginner / greedy Duet wins out of 35|L61+81 following help out of 10|
|---|---|---|---|---|---|
|900|36 / 41 → 36 / 36|58 / 56 → 58 / 50|79 / 78 → 79 / 68|1 / 21|9|
|1000|55 / 44 → 55 / 36|65 / 68 → 65 / 60|82 / 81 → 82 / 77|0 / 15|10|
|1100|41 / 36 → 41 / 31|50 / 59 → 50 / 53|81 / 82 → 81 / 71|0 / 13|10|

W10 no easier than W9 for all three policies on both requested batches, with a casual reversal on holdout. W3 / W4 / W5 now 87 / 80 / 69 and 82 / 82 / 69 greedy, 95 / 90 / 82 and 91 / 91 / 91 casual. Exceptions remain including planner 97 / 99 / 97 at 900 and beginner 56 / 41 / 43 at 1000. Default balance offset 0 gave 217 random and 657 greedy wins per 1,000.

The unaided beginner bot still struggles. Following help is an engine simulation, not evidence that people learn. No mid-board resume. Stale-tab progress is memory-only. Physical Android, WebView process kill, device audio, accessibility with assistive technology, APK and human fun remain UNVERIFIED. Independent R7 review pending.
