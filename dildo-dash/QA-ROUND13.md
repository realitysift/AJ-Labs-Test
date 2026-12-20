# Round 13 · Developer verification

20 December 2026 UK · DD-OVERNIGHT-DEV-R13 · private dildo-dash-trial

Parent 5ff069076ed5bcaa2ddb11787e0d4ab5e47a78c4. [Claude #25](https://github.com/realitysift/AJ-Labs-Test/issues/25#issuecomment-7881201963) found no P1–P3 defects, with two P4 issues concerning result focus and unwanted Off-mode coaching. Independent R13 review pending.

Dildo-Dash.html SHA-256 `8c5345390bcd421d5ceb5349aa3885e043dca071c9ff6dd488ea1c448573b250` · 79,154 bytes. Run from dildo-dash/ with Node 24.24.0, Playwright 1.62.1 and CHROMIUM set to headless Chromium 131.0.6778.0.

## Before and after

Same disposable file-origin probe at 320×568, with a teaching pair and one remaining move for the loss cases.

|Action|R12|R13|
|---|---|---|
|Escape from result|Body|Continue|
|Tab then Enter on Back to map|Body|Continue|
|Retry|Body|First tile|
|Escape from first automatic Duet guide|Body|First tile|
|Close user-opened guide|See how|See how|
|Close rehearsal|Practice|Practice|
|Ignore a ready pair with radar Off|Recap shown|No recap|

- PASS `node radar-test.cjs`. Covered keyboard and touch returns, quit and stay, retry and next level, automatic and manual guide, rehearsal, saved radar choices, recent and earlier recaps, and clearing a miss across Off → Full. The earlier missed-pair result retained its Chromium accessibility description. Tested result paths in portrait and landscape. No human assistive technology pass.
- PASS additional local focus sweep. Open each of 200 boards and display a simulated loss, then activate Back to map. At 280×653, 320×568, 568×320, 873×393 and 393×873 all 1,000 first tiles and 1,000 Continue buttons held focus, fit the viewport and received the centre hit test. This bypasses actual play. Startup left focus on the document.
- Radar bot wins reproduced at 5100, 5200 and 6000 ×20. Off / Hearts / Full scored 0 / 217 / 369 per 420 and 0 / 70 / 113 per 140 at 7100. These are cue-following measurements.

## Regression on final HTML

- PASS `node engine-test.cjs`, `node ui-logic-test.cjs` (DOM shim) and `node input-test.cjs`. 200 legal, distinct reproducible boards and rollbacks, 22,400 adjacent edges, 3,498 stable turns, 1,079 cascades, special interactions and forced deadlock recovery. Keyboard, touch cancellation, seams and echo suppression passed.
- PASS unchanged engine, save and transfer source sections compared with R12. Reran engine, balance, profiles, hint and coach at defaults. All five outputs matched their checked-in JSON byte for byte. Random / greedy 211 / 667 per 1,000. Profiles 133 / 226 / 422 / 489 / 545 per 600. Unlimited hints 865 and spaced five 764 per 1,000.
- PASS `node save-test.cjs` and `node transfer-test.cjs`. HTTP reload, blocked file storage, stale-tab guard, quotas, backups, repair, 12 consecutive merges and mocked clipboard. Accepted 17 paste variants and rejected 20 negatives plus multiple codes. Repeated the R12 scratch sweep across 200 unlock counts. All 800 wrapped notes returned the same code and all 1,200 corrupt or duplicate variants were rejected.
- PASS `CAMPAIGN=1 MATRIX=1 node browser-test.cjs` and `PACED=1 node browser-test.cjs`. Nine viewport checks, 600 offline landscape openings, standalone swap and zero page errors. Accelerated hint campaign saved all 200 victories in 2,903 turns with 26 losses and worst two retries. The campaign loop skips manual input and most presentation.
- `node render-test.cjs` single 4× CPU-throttled comparison. Selection / animation p95 was 1.9 / 5.7 ms on R12 and 3.0 / 6.1 ms on R13. Both reused the sampled SVG in 100/100 frames. This noisy sample does not establish phone FPS or a sustained slowdown.
- See RELEASE-NOTES.md for known limits. No adb or attached USB device here. Physical Android, WebView, device audio, TalkBack, OS clipboard prompts, APK and human acceptance remain UNVERIFIED. No public release.
