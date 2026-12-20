# Round 12 · Developer evidence and known limits

20 December 2026 UK · DD-OVERNIGHT-DEV-R12 · private dildo-dash-trial

Parent 1460496661a6edb1fc7ea264b489276d18090a40. [Claude #24](https://github.com/realitysift/AJ-Labs-Test/issues/24#issuecomment-7880537150) confirmed R11 saves, regressions and W2 on fresh seeds. Review flagged excessive setup assistance, quoted pastes, missing recaps and practice feedback. Independent R12 review pending.

Dildo-Dash.html SHA-256 `a1d198f717569b2127f5e44a3c1b301657151c59c3ddd2f2309711a5e25d2657` · 78,782 bytes. Run from dildo-dash/ using Node 24.24.0, Playwright 1.62.1 and CHROMIUM pointing to headless Chromium 131.0.6778.0.

## Duet choices

PASS `node radar-test.cjs`. For each set, seven Duet boards × 20 attempts per policy. The largest-match beginner follows visible radar cues when available. No timed lessons, hints or boosters in these bot runs. All three original totals match Claude's R11 comparison. The policy changes what the player sees. Engine outcomes for the same moves stay unchanged.

|Offset|Off|Hearts, new default|Full, old default|Full setups landing|
|---|---:|---:|---:|---:|
|5100|0|66|127|187/202|
|5200|0|82|122|180/192|
|6000|0|69|120|189/211|
|Total / 420|0|217|369|556/605|
|7100 fresh / 140|0|70|113|170/185|

- PASS reload of all three choices, manual hint override, ready pair and setup taps. The new default hides both L101 setup badges. Full restores them. Radar and help controls measured at least 44 CSS pixels in both dimensions on 168 combinations of eight viewports, seven levels and three modes.
- PASS rehearsal kept saves unchanged at 280×653, 320×568 and 568×320. Verified animation and reduced-motion styles separately. Final heart and +1 remain visible in both.
- PASS a deliberate L121 loss after missing a pair on move 1 of 24. R11 omitted that recap. R12 gave the correct earlier move in the Chromium accessibility description. Also checked recent loss, retry, win clearing old recap, Tab and Shift+Tab containment, and removal of background inertness. Four loss titles × eight viewports fit the compact result card without scrolling. A separate scratch probe ignoring pairs showed a recap in 7/7 losses versus 6/7 on R11. Claude's particular move sequence differed.

## DD1 and storage

- PASS `node transfer-test.cjs` and `node save-test.cjs`. The seven new paste examples improved from 0/7 to 7/7 in a same-input file probe. In the committed suite 17 paste variants round-tripped, and 20 negatives plus two multiple-code cases were rejected. Retested a wrapped maximum-value 200-row save, 12 successive merges with play between, repair, stale-tab refusal, quota errors, silent writes, HTTP reload, blocked file storage and clipboard mocks.
- Extra scratch sweep for unlocked counts 1–200. Each row used stars cycling 2/3/1, best score equal to row × unlocked × 317, and attempts equal to row + unlocked. Wrapped at widths 13, 40, 59 and 80 with soft hyphens, quote marks and a dated note. All 800 round trips matched. Suffixes a, 6, Z, underscore, .3_1_2 and a second save all rejected across 1,200 attempts.
- Format frozen. Same DD1 export structure, checksum, local storage keys and preference types as R11. No forced migration.

## Full regression on final HTML

- PASS `node engine-test.cjs` and `node ui-logic-test.cjs` (DOM shim). All 200 unique reproducible boards had legal openings and invalid rollback. 22,400 adjacent edges, 3,498 stable turns, 1,079 cascades, special interactions and forced deadlock recovery.
- PASS default engine, balance, profiles, hint and coach test stdout matched all five R11 JSON files byte for byte. Random / greedy 211 / 667 per 1,000. Five profiles won 133, 226, 422, 489 and 545 per 600. Unlimited hints won 865/1,000 and spaced five won 764/1,000. No difficulty changes.
- PASS `node input-test.cjs`, `CAMPAIGN=1 MATRIX=1 node browser-test.cjs` and `PACED=1 node browser-test.cjs`. 42,561 sampled points, 386 synthetic seam taps, eight Chromium touch samples, nine viewports, 600 offline landscape openings and standalone file swap. Accelerated campaign saved all 200 victories over 2,903 turns with 26 losses, at most two retries. This loop uses hints and skips presentation. No page errors.
- `node render-test.cjs` at 4× CPU throttling. Initial selection / animation p95 was 2.8 / 8.5 ms. In three further runs per build, animation p95 ranged from 8.0 to 8.8 ms on R11 and 4.4 to 10.3 ms on R12. Sampled SVG reuse 100/100. Timing too variable to claim a speedup.

## Known limits · no release approval

- Chromium emulation only. Physical Android, WebView restarts, actual clipboard permission prompts, TalkBack, device audio, haptics, APK packaging and human play remain UNVERIFIED. No attached device or adb here.
- Bot response to cues does not prove learning. Off remains difficult for this beginner policy. Manual hints are unlimited. The separate L61 and L81 tutorial can give hints even when radar is off.
- DD1 checks accidental corruption only. A recomputed check can forge progress. A valid checksum followed by separated prose is interpreted as a note. Finished rounds transfer, current boards do not. Local file storage can be evicted or isolated. Concurrent writes can still race. After eight legacy slots, only the latest original per overflow purpose is retained. Copy a code to independent storage before changing files.
