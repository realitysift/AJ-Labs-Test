# Round 14 · Final developer checks

20 December 2026 UK · DD-OVERNIGHT-DEV-R14 · private dildo-dash-trial

Parent 9c593a86f07963ba50f3f232a5f84986be6dc162. [Claude #26](https://github.com/realitysift/AJ-Labs-Test/issues/26#issuecomment-7881853793) found no P1–P4 defects, flagged the optional guide issue and recommended freezing gameplay. All 23 R13 checksums matched before editing. R14 independent review pending at this checkpoint.

Dildo-Dash.html · 79,161 bytes · SHA-256 `89d6f9568a5f5956d4e0ee5f212b212c7439aa0c3f9dc1829dd76466efca896f`. The only HTML change is line 766 in dismissGuide. DD1, persistence, levels, difficulty, rendering and engine are unchanged. The radar test now taps See how and closes it on level 101 under each saved radar choice before requesting a hint.

## Guide comparison

Local scratch probe, same file-origin test against both versions. Seven Duets × three radar settings × two checkbox states × tap or Escape × 320×568 or 568×320. Each case begins with no prior hint. Counts below are demonstrations on guide dismissal.

|Condition|R13|R14|Expected|
|---|---:|---:|---:|
|61 and 81, lesson checked|24/24|24/24|24|
|61 and 81, lesson unchecked|0/24|0/24|0|
|Later, Off|40/40|0/40|0|
|Later, Hearts|40/40|40/40|40|
|Later, Full|40/40|40/40|40|

PASS 168/168 R14 cases. All returned focus to See how without spending a move. Little nudge worked after all 64 suppressed demonstrations. No page errors or HTTP(S) requests in either pass.

## Reproducible regression

From dildo-dash/ with Node 24.24.0, Playwright 1.62.1 and CHROMIUM pointing to headless Chromium 131.0.6778.0. Keep test-origin.cjs alongside browser tests.

```bash
set -eo pipefail
for suite in engine balance profiles hint coach
do
  node "$suite-test.cjs" | cmp - "$suite-results.json"
done
for suite in ui-logic input save transfer radar render
do
  node "$suite-test.cjs"
done
PACED=1 node browser-test.cjs
CAMPAIGN=1 MATRIX=1 node browser-test.cjs
```

- PASS five byte-identical JSON comparisons. 200 distinct reproducible boards with legal openings, 22,400 adjacent edges, 200 rollbacks, 3,498 stable turns, special combinations and deadlock recovery.
- PASS UI shim, touch and keyboard tests, 42,561 sampled points, 386 seam checks and six short layouts. Radar suite passed guide, practice, focus, exit, retry, next level, loss recap and Off checks.
- PASS save and transfer. Six invalid roots, quota and backup tests, stale tab, 12 merges, 17 paste variants, 20 rejections, reload and file memory fallback. Clipboard mocked.
- PASS paced browser and accelerated campaign/matrix, no page errors. 600 offline landscape openings. All 200 wins and scores present after reload. 2,903 turns, 26 losses, maximum two retries. The hint campaign runs engine turns directly and skips presentation. Touch and swipe paths are separate checks.
- Rendering sample only. First R14 4× CPU-throttled selection / animation p95 was 2.4 / 9.3 ms. Three alternating R13 and R14 repeats gave animation p95 ranges of 6.9–11.4 and 4.3–11.9 ms respectively. The sampled SVG node was reused in 100/100 iterations each. No phone performance conclusion.

## Balance

Default random and greedy wins were 211 and 667 per 1,000. The separate random, beginner, greedy, casual and planner profiles scored 133, 226, 422, 489 and 545 per 600. Unlimited hints scored 865/1,000 and five spaced hints 764/1,000 on different attempt ranges. Duet cue-following Off / Hearts / Full scored 0 / 217 / 369 per 420 across offsets 5100, 5200 and 6000, then 0 / 70 / 113 per 140 at 7100. These policies do not open the guide. Unassisted Duets remain hard for this bot. Human progression is unverified.

## Extra scratch checks

- PASS 35 scripted losses across the seven Duets. Used Off, Hearts, Full, Hearts → Off → Hearts and Off → Full, switching after five moves. Preferred setups, otherwise picked a non-special swap to ignore ready pairs. 148 ignored opportunities in Off left no miss. The 26 visible recaps matched the last eligible move in Chromium’s accessibility tree. All 35 Escape exits returned to Continue.
- PASS DD1 across unlocks 1–200. Per save, tested plain text, soft hyphens, nested quote wraps, tabs and CRLF, zero-width spaces, nonbreaking spaces, brackets and BOM with trailing prose punctuation. 1,600 exact round trips. Rejected 1,600 malformed inputs covering appended characters, truncation, duplicate codes, DD2, bad delimiters, duplicated rows, altered checksum and oversize. This checksum has no authentication role.
- PASS three fresh offline Chromium processes. In the first, tap Continue, request hints and tap the highlighted pairs to earn level 2 with 4,370 points and three stars on level 1. Read the resulting code from the UI. Restore via preview and confirmation in two fresh processes using a differently named copy. Both reproduced the exact code and entered level 2. Reload kept the unlock with working storage here. Simulated blocked storage warned of memory-only progress and correctly lost it on reload. No HTTP(S) requests or page errors. Text passed via the harness, without OS clipboard access.

Physical Android, WebView lifecycle, OS clipboard prompt, TalkBack, device audio and haptics, human play and APK remain UNVERIFIED. No adb or attached USB device here. Local file storage behaviour varies. Keep a separate save code. No public release.
