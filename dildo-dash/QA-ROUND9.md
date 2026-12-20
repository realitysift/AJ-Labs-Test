# Round 9 · Developer evidence

20 December 2026 UK · DD-OVERNIGHT-DEV-R9 · private dildo-dash-trial

Parent eda6971421d2320b15bf85fce1d532bd4723c3ac. [Claude #21](https://github.com/realitysift/AJ-Labs-Test/issues/21#issuecomment-7878234140) passed HTTP saves, short landscape, idle preference, engine and campaign. No P1/P2 findings. Remaining issues included dead seams, selector compatibility, early pacing and keyboard navigation. Independent R9 review pending.

Dildo-Dash.html SHA-256 `184de1296688c7922314fb04bf341fb9464d8a220014a02c91c9bccec3c2b9b5`. Node 24.24.0 and headless Chromium 131.0.6778.0 with Playwright. Run in dildo-dash/ with CHROMIUM set to the browser executable.

## Input and layout

PASS `node input-test.cjs`. Samples spaced two CSS pixels apart, inset ten pixels from each board edge. The R8 comparison counted positions where elementFromPoint did not find a cell. R9 also resolved those points through its gap handler.

|Viewport|Sampled points|R8 no target|R9 no target|Exact synthetic seam, junction and padding taps|Chromium touch taps|
|---|---|---|---|---|---|
|568×320|18,225|1,625|0|193/193|4/4|
|360×640|24,336|3,072|0|193/193|4/4|

Pointer cancellation, one board Tab stop, arrows without wrapping, Home/End, Ctrl+End, Tab to hint and back, Space and Enter swap, named group, and all 20 unlocked starter placements passed. At 568×320, page overflow for L1/2 fell from 6 px to zero and L61/81/101 from 3 px to zero. No :has() selector remains. Page scrolling to reach the legend on narrow portrait screens remains possible. Selection replaces stale invalid-swap text.

## Regression

- PASS `node engine-test.cjs` and `node ui-logic-test.cjs` (DOM shim). 200 legal, distinct and reproducible openings, 22,400 adjacent edges, 200 rollbacks, 3,428 stable turns, 1,068 cascades, 100 teaching openings. Engine, balance, profiles, hint and coach JSON reruns matched byte for byte.
- PASS `node save-test.cjs` over loopback HTTP, one full invocation this round. PASS `CAMPAIGN=1 MATRIX=1 node browser-test.cjs` and `PACED=1 node browser-test.cjs`. Standalone offline swap, 600 short landscape openings, nine viewport checks, stale invalid text and reload checks passed. Accelerated campaign saved 200 victories over 2,883 turns, 26 losses, worst two retries. R8 used 2,911 turns with the same losses and maximum retries. This loop skips most presentation and manual input.
- `node render-test.cjs` single 4× CPU-throttled comparison. Selection / animation p95 was 2.6 / 11.5 ms on R8 and 1.9 / 8.8 ms on R9, with SVG reuse in 100/100 timed frames of each case. Timing is noisy and does not measure phone FPS.

## Balance

Run `ATTEMPTS=5 OFFSET=1600 node profiles-test.cjs` and repeat for 1700, 1800 and 1900. Append the parent HTML path for matched controls. Each world has 100 games per policy and offset. Holdouts were evaluated after tuning.

|Offset|Greedy W2 / W3 / W4|Casual W2 / W3 / W4|Beginner W3|Random W2|
|---|---|---|---|---|
|1600 R8|84 / 89 / 77|90 / 94 / 92|54|60|
|1600 R9|89 / 89 / 77|94 / 94 / 92|54|69|
|1700 R8|88 / 90 / 82|97 / 96 / 93|58|58|
|1700 R9|93 / 90 / 82|99 / 95 / 93|58|65|
|1800 R9 holdout|93 / 90 / 68|99 / 94 / 91|51|68|
|1900 R9 holdout|94 / 85 / 86|98 / 95 / 94|63|68|

PASS requested batches. PARTIAL across seeds. Greedy W4 exceeded W3 by one win at 1900. Random W2 wins rose in both matched batches. Default random and greedy won 225 and 667 per 1,000, versus 222 and 661 before. The default unlimited hint policy won 865/1,000. No hint cap applied.

`ATTEMPTS=10 OFFSET=1600 node coach-test.cjs` gave 1,514/2,000 with five spaced hints and greedy fallback, no winless levels on either build. A focused replay of that policy on unchanged L171 lost attempts 1600–1605 and won 1606–1609. The original 0/5 becomes 4/10. No L171-specific change.

UNVERIFIED physical Android, WebView compatibility and process death, audio, APK, TalkBack and human learning or comedy. Downloaded-file reload persistence is unreliable. No mid-round resume. Unaided beginner Duet play remains a concern. No release.
