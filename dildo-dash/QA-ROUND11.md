# Round 11 · Developer evidence

20 December 2026 UK · DD-OVERNIGHT-DEV-R11 · private dildo-dash-trial

Parent a55e4fe7757a8e70b2c58c26c7a7ff184721137a. [Claude #23](https://github.com/realitysift/AJ-Labs-Test/issues/23#issuecomment-7879742547) passed R10 regressions but reproduced the eight-backup ceiling, fragile paste and W2 random inflation. R11 independent review pending.

Dildo-Dash.html SHA-256 `c0ab3bb3813c65ee0cdaac51a5fec5081d717c1de212fc8e465242056623fd07`. From dildo-dash/ use Node 24.24.0, Playwright 1.62.1 and CHROMIUM set to headless Chromium 131.0.6778.0.

## Save recovery

- PASS same disposable file-origin probe on both builds. After each finished L1 round, merge a code with a higher best score. R10 saved 8/12 and accepted 0/6 wrapped codes. R11 saved 12/12 and accepted 6/6. A separate newline sweep succeeded at all 1,211 positions in a sparse 200-row fixture.
- PASS `node transfer-test.cjs` and `node save-test.cjs`. Real engine results between 12 dialog imports. Repaired a broken destination after exhaustion while preserving the previous merge snapshot. Confirmed old backups intact, stale tabs stopped, quota and silent writes detected. Latest cleared row now unlocks its successor, capped at 200. Seven paste variants accepted, 13 previous negatives and a double paste rejected. Includes HTTP reload, blocked file storage, clipboard mocks and denied-copy selection.
- Limits remain. Readback cannot prevent a simultaneous racing write. The two overflow keys each retain one latest snapshot. No automatic backup browsing or authentication. Real device storage eviction and OS clipboard prompts unverified.

## W2 experiment

Training only at offset 1000, 500 games per policy. The scratch sweep restricted profiles-test.cjs to W2 and its first three policies.

|Craft quota on non-combo levels|Extra moves|Random|Beginner|Greedy|
|---|---:|---:|---:|---:|
|R10 none|0|302|324|443|
|1|0|249|324|445|
|1|1|266|338|452|
|1 then 2|1|227|327|449|
|1 then 2, chosen|2|236|341|454|
|2|2|192|337|448|
|2|3|205|351|461|

The chosen rule introduces a single craft before asking for two. It kept the W2 random rate between W1 and W3 and improved deliberate play. Validation uses the complete five policies. All four R11 outputs matched byte for byte on the final HTML. Run `OFFSET=2400 ATTEMPTS=5 node profiles-test.cjs` with the parameters below and optionally append the parent HTML path.

|Offset × attempts|Games per world|Random W2 R10 → R11|Greedy W2 R10 → R11|R11 lead in points|Greedy W3 / W4|Beginner W2 R10 → R11|
|---|---:|---|---|---:|---|---|
|2400 × 5|100|69 → 51|91 → 92|41|90 / 80|65 → 69|
|2500 × 5|100|63 → 58|88 → 90|32|84 / 79|62 → 71|
|3000 × 20|400|239 → 183|353 → 366|45.75|352 / 314|273 → 292|
|4100 × 20, fresh|400|239 → 189|357 → 369|45|346 / 308|242 → 271|

PASS ≥30 point gap and greedy W2 ≥ W3 ≥ W4 throughout. W2 random 610 → 481 and greedy 889 → 917 per 1,000. Beginner W3 unchanged. Casual W2 still trails W3 by three wins at 4100. No claim about every seed or human play.

## Duet teaching and regressions

- PASS `node radar-test.cjs`. Same largest-match beginner except when following an indicated swap. Unaided versus radar wins at offsets above were 0 → 27 of 35, 0 → 30 of 35, 0 → 118 of 140 and 1 → 120 of 140. Overall 1 → 295 of 350. Of 476 setup cues, 442 left a ready pair. This measures following cues, not learning or retention. Planner rule unchanged. Optional rehearsal at 320×568 and 568×320 left saves unchanged. Checked radar opt-out reload, numbered setup, pair swap, loss recap and retry. The initial test wrongly assumed L81 had an immediate follow-up. It now verifies no cue there and a real follow-up on L121. A separate eight-viewport check found all 56 Duet openings fit with both controls at least 44 px.
- PASS `node engine-test.cjs`, `node ui-logic-test.cjs` (DOM shim), `node input-test.cjs`. 200 unique reproducible legal openings, 22,400 adjacent edges, 200 rollbacks, 3,498 stable turns, 1,079 cascades, specials and forced deadlock recovery. Keyboard, touch echo, seam and W2 message checks passed.
- PASS regenerated engine, balance, profiles, hint and coach JSON matched a second run byte for byte. Default balance random / greedy 211 / 667 per 1,000. Five profiles won 133, 226, 422, 489 and 545 per 600. Unlimited hints won 865/1,000. Spaced five won 764/1,000.
- PASS `CAMPAIGN=1 MATRIX=1 node browser-test.cjs` and `PACED=1 node browser-test.cjs`. Accelerated hint campaign saved all 200 victories in 2,903 turns with 26 losses and worst two retries. R10 took 2,913 turns. This skips manual input and most presentation. Nine viewport checks, 600 offline landscape openings and standalone swap. Zero page errors. `node render-test.cjs` at 4× CPU throttling measured 1.8 ms selection and 6.4 ms animation p95 in one noisy run.
- UNVERIFIED physical Android, WebView restarts, TalkBack, device audio, APK, human difficulty and comedy. No public release.
