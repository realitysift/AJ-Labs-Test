# Developer QA • R3 • 19 December 2026

Parent 4b67961eff8237d80c50756aaa3c87f916eb8c5e on dildo-dash-trial. R2 independent verdict in issue #15 and Concord DD-OVERNIGHT-QA-R2. Core fixes passed. Difficulty, secondary disco target, phone badge and the committed browser test failed. Art partial. R3 playable SHA-256 078cb49503b4817282e4d198a65b8bd179e1a521f9ef0729958f5118d9533902.

## Local execution

Run from dildo-dash/ using Node 24.24.0.

- PASS node engine-test.cjs reproduced engine-results.json. All 200 unique deterministic openings playable, 22,400 adjacent opening edges checked against a full scan, 200 rollback checks, 3,495 stable turns including 1,103 cascades. The simpler smoke bot won 135/200 on attempt zero. Includes deadlock recovery, lock rejection and bonk, Duet, Craft exclusion of cascade creation, bounded compounds and an extra rainbow where the primary colour is also dominant.
- PASS node ui-logic-test.cjs matched ui-results.txt. This uses a DOM shim.
- PASS CHROMIUM=/path/to/headless node browser-test.cjs three consecutive times with Playwright and cached headless Chromium 131.0.6778.0. The installed system wrapper lacked its binary. R2 zero-gap also passed once here, so the intermittent failure was not independently reproduced. R3 paces moves and checks the first hint tap. No page errors. Legal tap, invalid rollback, swipe, both boosters, level win, reload unlock and Duet pair tested. The Craft counter was checked on level 42.
- PASS measured no horizontal overflow, visible tutorial boosters and non-wrapping special marks in six viewports at 320×568, 360×640, 393×873, 412×915, 873×393 and 1280×720. Special examples were injected after normal progression. Inspected screenshots at 320, 393 and 873 wide. At 320×568 the booster bottom moved from y=584.36 to 548.27. New six silhouettes and special shapes visible. Jay’s subjective art acceptance is open.
- PASS node balance-test.cjs reproduced balance-results.json. Run node balance-test.cjs /path/to/R2.html for the matched baseline. OFFSET=5 node balance-test.cjs tests the second batch. Five attempts per level per policy in each batch, 100 games per world per policy. No booster use or future-drop inspection. All greedy levels won at least once within each R3 batch. This does not establish that each seed is winnable.

## World win percentages

|World|R2 random|R2 greedy|R3 random|R3 greedy|R3 random retries 5–9|R3 greedy retries 5–9|
|---|---|---|---|---|---|---|
|1|95|100|81|93|81|88|
|2|87|98|46|82|51|83|
|3|80|97|21|76|16|70|
|4|78|100|19|75|16|68|
|5|70|96|24|72|27|73|
|6|73|88|11|76|16|73|
|7|63|90|16|68|7|78|
|8|70|91|6|70|9|69|
|9|62|85|12|69|10|72|
|10|53|81|9|66|13|67|
|Overall|73.1|92.6|24.5|74.7|24.6|74.1|

**Partial balance pass.** Random ≤30% from W3 and late greedy 60–85% met. Random ≤10% in every late world missed W9 in the first batch and W10 in the second. Progression still varies. Duets deserve attention with only 18/35 greedy wins in the first batch. Avoid fitting individual seeds. R2 and R3 disco plus row mean first hits fell from 54.425 to 36.35, disco plus bomb from 50.8125 to 35.3375 over 80 fixtures each. Four satellite activations plus the original pair preserve the full-colour clear. Secondary discos exclude the guaranteed primary colour.

**Unverified.** Independent R3 review pending. Human difficulty, enjoyment and art, physical Android input and frame rate, sound quality, WebView, device file persistence and APK remain open. No installation or release. Check Craft comprehension, repeated taps and cancelled gestures, accidental map exit and retry behaviour in subsequent reviews.
