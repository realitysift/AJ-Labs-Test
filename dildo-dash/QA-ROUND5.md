# Round 5 • Developer QA • 19 December 2026

Parent 6c3621de716ca7692921cb416f5dfa10ab63694b on dildo-dash-trial. R4 [independent review](https://github.com/realitysift/AJ-Labs-Test/issues/17#issuecomment-7874988984) passed core logic, input, rendering and retry semantics. The main failures were objective-blind hints, Duet discovery and saving after the animation. HTML SHA-256 110ecf87d95cd908d538e10926edccecc34fe189976aa7fab9a73bc7d1a73fb1.

## D6 • Goal-aware hints

PASS on bot acceptance. Run node hint-test.cjs from dildo-dash/ for attempts 120–124 and OFFSET=140 node hint-test.cjs for attempts 140–144. Run with the parent HTML path as the first argument for the control. Each set covers 1,000 games, 35 Duets. All use legal swaps without boosters. A test guard throws on any hint access to the live refill RNG and checks the state has not changed.

|Attempts|R4 hint wins|R5 hint wins|R5 beginner wins|R4 Duets|R5 Duets|Visible setups that left a pair after all cascades|
|---|---|---|---|---|---|---|
|120–124|222|691|346|16|32|46/46|
|140–144|236|680|347|16|31|49/52|

The R5 HTML with only the R4 hint function substituted locally also won 222/1000 in the first set. The gains were chiefly from the hints. Unknown drops can disturb a setup. Hints still failed every retry at L162 and L178 in set one, L138 and L179 in set two.

The beginner policy picks the largest immediate match. It won 0/35 Duets in each set, including 0/5 at each unpaired start. R5 hint wins on L101, L141, L161 and L181 respectively were 5, 3, 4 and 5 in set one, then 5, 5, 4 and 3. A bot cannot learn from the new lesson. Human discovery is unverified.

## Balance • partial

Run OFFSET=120 ATTEMPTS=5 node profiles-test.cjs and repeat with OFFSET=140. Pass the R4 HTML path for matching controls. Values are wins per 100 games per world. These policies never use the new hint.

|Offset and policy|W1|W2|W3|W4|W5|W6|W7|W8|W9|W10|
|---|---|---|---|---|---|---|---|---|---|---|
|120 random|81|52|29|19|11|8|2|1|2|2|
|120 greedy|93|89|83|73|84|68|50|50|41|41|
|120 casual|96|94|96|93|82|80|80|61|64|60|
|120 planner|100|99|98|98|94|95|91|82|80|83|
|140 random|81|56|35|21|16|7|2|2|6|1|
|140 greedy|95|86|78|73|72|64|57|41|49|47|
|140 casual|98|93|94|91|84|82|81|68|74|57|
|140 planner|99|100|99|93|97|95|86|91|81|77|

World 6 gained one move, World 7 lost its positive pacing bonus, L161 gained two moves and the tighter World 9–10 Craft stages gained one. R4 W6→W7 greedy was 59→51 and 62→59, casual 80→80 and 78→82. The casual reversal is now a small decline in set two and still a tie in set one. Strict monotonicity is not established. W5 and W9 bumps remain. Planner cleared every level at least once per set. Casual failed all five attempts on L197 and L199 in set one and L189 in set two. Test more unseen offsets before further tuning.

## Execution evidence

Node 24.24.0, local HTML, Playwright and headless Chromium 131.0.6778.0. Set CHROMIUM to the browser executable if needed.

- PASS node engine-test.cjs. 200 legal, distinct deterministic openings, 22,400 adjacent edges, 200 rollbacks, 3,482 stable turns and 1,065 cascades. All 200 recommended first clears matched the observed score, progress, Craft, locks and surviving tile positions. All four unpaired openings offered setup moves. Separate Craft fixtures verified direct creation when available.
- PASS node ui-logic-test.cjs, node balance-test.cjs and node profiles-test.cjs. Outputs matched committed evidence. Default balance attempts 0–4 gave 214/1000 random and 656/1000 greedy. The smoke-test bot differs from both.
- PASS node browser-test.cjs three paced runs and three SWIPE_GAP=0 runs. Zero page errors. Includes six viewports, keyboard, touch cancel, immediate hint, leave, tutorial replay, L61 guided completion, quota failure and mid-cascade reload. Inspected 320×568 and 393×873 mobile images. The Duet tutorial fits at 320 and the boosters end at about 552 px. Measured 667×375 and 873×393 landscape bounds.
- D7 reproduced in R4 using L5 one collection short, winning swap 2/10. Before animation finished the saved unlock and reload remained at 5. R5 stored 6 immediately and restored 6, 3 stars and attempt 1 after reload. The test injects starting progress only. A forced QuotaExceededError displayed the warning.
- PASS CAMPAIGN=1 node browser-test.cjs. Starting with cleared game storage in a disposable browser context, the actual engine and hint policy earned all 200 victories over 5,353 turns and 118 losses. Worst level needed six retries. The accelerated campaign calls the normal result writer twice per outcome to check idempotence, bypassing manual taps and visual delays. Reload restored 200 star entries, 200 best scores and the fully unlocked last world.
- node render-test.cjs measured selection p95 1.8 ms and animation p95 6.1 ms for synchronous render plus forced layout under 4× desktop CPU throttle. This excludes compositing and physical phone performance.

Independent R5 QA pending. Physical Android, WebView, device file storage longevity, assistive technology, audio quality, human comprehension and APK remain unverified. No installation or release. See RESEARCH-ROUND5.md for the proposed hardware checks.
