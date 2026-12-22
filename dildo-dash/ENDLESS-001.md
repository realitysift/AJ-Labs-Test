# DD-ENDLESS-001-A • 22 December 2026

Private developer checkpoint. Independent review pending. Base R20 aa2a79ce285167fd90a1b93b8b64ae92b64bdd41 (#33).
HTML SHA-256 596e8a6117debba36e4940680c15ddf0e0d2bc20c6c93516251c32ba8d0f42c7
Test SHA-256 ac51833c7b98e103c1ead4e657ef16d2c6115a3a57156a5e2dc541cdf2fdccf3

## Design
Win 200 to reveal After Hours on the map. A pre-existing level 200 star counts. Campaign levels remain replayable. Generation v1 rotates six objectives over ten-stage blocks. Depth increases for the first 160 stages then plateaus. Stage number selects a campaign template, then up to six fresh deterministic openings. Require at least three moves and a successful unassisted engine hint simulation of nine or more moves. A shorter path is allowed in play. Revalidate a known fallback if needed. Fail closed with a retry. Retries repeat the same board. No network, additional assets or altered refill odds. The solver, RNG and template definitions are version dependencies. Keep these frozen for v1. The limit is Number.MAX_SAFE_INTEGER minus one. Generated puzzles can repeat.

Only a frontier and five recent ratings are added to the save. DD1 import remains supported. After the first Endless win DD2.1 wraps the campaign payload and adds the frontier and recent ratings. Older builds cannot read DD2. Preserve old backups. The active round restarts on exit.

Jay requested a separate visual pass. The pink, green and red toys have paired rounded bases. Blue has a flared foot. Their bodies scale from 1.43 to 1.08 horizontally. Gold and purple keep their width. Enlarged labels, map, hints and menus. Short landscape uses a scrollable key. Small phones may need scrolling. First passes failed landscape height, small portrait controls, transfer fit, level button zoom and blue width. Adjusted spacing, base, grid and compact help. Kept level 200 replay and added unlock text. No changes to campaign scoring, swaps or rainbow rules.

## Reproduction
Run in dildo-dash/ with Node and set CHROMIUM for Playwright (tested headless Chromium 131).
- BASELINE=/path/to/R20.html node endless-test.cjs compares every campaign configuration, opener and frame-end snapshot after each hint move for attempt zero. Matched SHA-256 ec8263d17c8c09f6f7955e3873e7b42abcaba2b395bc915b7b44e6af9b9e9358. Six engine, balance, coach, curve, hint and profiles outputs matched R20. The production campaign function bodies are unchanged.
- TRACE=1 node endless-test.cjs prints level, template, attempt seed and zero-based move witnesses. 10,000 structural samples and 1,004 solved stages including 201–1200, 10000, 100000, 4294967497 and max. No invalid openings. Two fallback uses after candidate exhaustion. Across runs config and board digest 3c48bf868e2233d84e56ffd003034e072939dfa13db95d1412501d2399204219. Node sample median 1.6 ms, p95 4.7 ms, max 13.9 ms. No phone latency guarantee.
- MOBILE=1 node endless-test.cjs tests 199 locked and 200 cleared, offline input, forced loss, identical retry, real win, next level, DD2 decode and reload. Engine fast-forward 202–300 in 1496 moves including duplicate completion calls. Level 100000 fits three viewport widths. Campaign browser suite with CAMPAIGN=1 MATRIX=1 gave 3316 turns, 21 losses, 600 landscape openings, no page errors. Also checked save/transfer, input, sign, Duet, world, shape, radar, render, effects, flash and sound during development. Map reflow 320 cases passed including enlarged spacing.
- BOTS=1 node endless-test.cjs uses 100 template assignments × 32 alternative seeds per policy. BOTS=1 LIVE=1 uses the exact shipped 201–300 once per policy. No boosters.

|Policy|Alternative wins /3200|Within five|Live wins /100|Within five|Live median winning turns|
|---|---:|---:|---:|---:|---:|
|Random|183|0|10|0|19|
|Beginner|931|16|35|0|18|
|Greedy|1884|60|60|0|15|
|Casual|2253|62|74|1|16|
|Planner|2750|60|92|5|14|
|Hint|2585|86|100|0|15|

Zero one-move wins in these samples. Hint success is built into selection. Independent QA should use another strategy. Difficulty trends remain noisy. No guarantee of a monotonic curve or proof of unique content.

## Independent review requested
Use held-out IDs and attempt seeds. Verify campaign equality, stability across reloads, original DD1 and DD2 tamper handling, stale tabs and quota errors. Recheck narrow text, level 200, colour symbols and landscape controls on Android. Measure cold and warm browser latency and long-session memory. No physical device, human balance, sustained performance or independent acceptance claimed. No publication or automation restart.
