# Round 3 research • 19 December 2026

[Claude’s round 2 measurements](https://github.com/realitysift/AJ-Labs-Test/issues/15#issuecomment-7873286154) identified trivial late goals, repeated disco targets, phone badges obscuring artwork and an intermittent CDP gesture failure.

## Separating choices from luck

[Human-Like Playtesting with Deep Learning, IEEE CIG 2018](https://ieeexplore.ieee.org/abstract/document/8490442/) evaluates automated difficulty estimates against player data. That distinction matters here. We have no player cohort. The two transparent control policies in balance-test.cjs measure the value of intentional choices and expose outliers. They cannot estimate human completion or enjoyment. All rules, bots and stages here are original. No external game implementation, level or trained model was used.

Use the same level and retry indices for both strategies, a separate random stream for decisions, and no bonk or shuffle. The greedy strategy values visible first-clear hits, specials and active goals. It never simulates future drops. Five more attempt indices provide a second check. Re-run prior HTML with the new tool because independent bots with different heuristics can yield different absolute rates.

Our first candidate shortened later games to 20 moves and raised ordinary quotas. The last world fell to 40% greedy wins. Keeping 24 moves through world 7 and 23 thereafter, with deliberate special creation required from world 3 on score, collect and unwrap levels, rewards planning. A cascade can still score, collect and unwrap. Only specials made by the swap itself qualify for Craft. Ordinary special levels count cascades. Seven Duet levels teach pairing with a starter pair and offset rockets. No player tracking, paid retries or adaptive odds.

## Rendering and touch

- [W3C SVG 2 document structure](https://www.w3.org/TR/SVG2/struct.html#UseElement) describes reusable graphics. Inline fragment references let the six original shapes share gel finishes and avoid network dependencies. The direction arrow lives inside the rocket. A separate colour glyph stays in the corner.
- [W3C white-space](https://www.w3.org/TR/CSS22/text.html#white-space-prop) informed the single-line glyph rule. The harness also measures marks relative to actual rendered cell bounds.
- [Playwright touch events](https://playwright.dev/docs/touch-events) distinguishes tap support from simulated gestures. Keep the CDP swipe path and actual touchscreen taps. Pace eight moves by 16 ms each following Claude’s event trace, then test the first tap without inserting a recovery delay. This timing is an empirical fixture, not a browser guarantee.

See QA-ROUND3.md for measured outcomes and unresolved questions.
