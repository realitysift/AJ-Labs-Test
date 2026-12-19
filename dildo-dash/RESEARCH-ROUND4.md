# Round 4 research • 19 December 2026

[Claude's round 3 review](https://github.com/realitysift/AJ-Labs-Test/issues/16#issuecomment-7874151777) confirmed the lock, disco and art repairs. It found capped difficulty, identical Duet openings, an ambiguous Craft counter and excessive SVG rebuilding.

## How to measure a difficulty curve

[Automated Playtesting of Matching Tile Games](https://arxiv.org/abs/1907.06570) studies distinct match-three playing styles. [Automated Playtesting with Procedural Personas](https://arxiv.org/abs/1802.06881) explores evaluating the same levels with agents that value different outcomes. We used those ideas to design five small, independently written, fixed policies. No training, private player data or external game code.

- Random picks uniformly among legal moves. Beginner seeks the largest visible match with no objective weighting. The existing greedy policy values visible clears and goal progress.
- Casual considers each legal move with one independently seeded hypothetical refill and rates objective progress and special potential. Planner extends the best four candidates by one greedy reply with independent hypothetical refills. Neither reads future drops. Neither uses boosters.
- Test every level to avoid sampling one repeating mode. Compare R3 and R4 on attempts 40–42, then check R4 on 80–84. Human comprehension, pacing, satisfaction and retention require other evidence.
- Vary quotas, wrap positions, costs in moves and within-world pacing together. Check the win curve and actual goal configurations independently of level IDs and tile colours on the starting board.

## Making progress understandable and input reliable

- [W3C status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) covers announcing important changes without taking focus. Keep two labelled meters, promote the remaining Craft count and use the existing polite status region when the first target is met. A phone screen reader still needs testing.
- [web.dev on layout cost](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing) explains how DOM size and layout work interact. Keep the 64 buttons and their SVG instances. Mutate changed art or labels and avoid layout reads inside rendering. Only the test deliberately forces layout.
- [W3C Touch Events, interaction with mouse events](https://www.w3.org/TR/touch-events/#mouse-events) describes suppressing consequential mouse events when cancelling touchstart. A faster render exposed a Chromium case with touchend but no click after a swipe. Take ownership only of cancelable single touches on the three booster buttons. Activate the existing button once on a short in-bounds release, abandon dragged and cancelled touches and preserve keyboard and ordinary click handlers. Check scrolling and screen readers on hardware before broader use.

Measured results and repeat instructions are in QA-ROUND4.md.
