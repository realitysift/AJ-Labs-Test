# R16 · How much of a win came from the player's move?

20 December 2026 · DD-DAY2 · AJ-SOP-001 v0.2

[Claude’s R15 review](https://github.com/realitysift/AJ-Labs-Test/issues/28#issuecomment-7884494541) accepted the new board geometry for development. It identified a narrower skill gap on shaped boards, particularly Pocket and Waist, plus poor hint results on L91 and L186. Jay's Board Study (SHA-256 fa92182f315c8681f85a929481aa8bffe419bd2d99d21add019be9911371d8bd) proposed separating player actions from automatic chain scoring.

## Decisions and sources

- [Jeppe Theiss Kristensen, Operationalising Difficulty in Puzzle Games](https://researcher.itu.dk/p/en/research-outputs/operationalising-difficulty-in-puzzle-games) examines how action counts, level difficulty and player skill interact. This round records turns, short wins, eventual wins, retries, stars and per-layout outcomes. Averages alone would hide the opening problem. R16 retains a fixed brief on every retry. These automated profiles have no calibration to our players.
- [Human-Like Playtesting with Deep Learning](https://ieeexplore.ieee.org/abstract/document/8490442/) uses player examples to estimate difficulty. We have no equivalent human traces. The random, obvious-match, greedy, casual and planner agents and the separate hint policy provide relative comparisons. An agent win rate cannot establish human enjoyment or accessibility.
- [W3C Understanding SC 4.1.3, Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) informs the use of the existing polite status region for gains. The numeric lit fraction, second Craft track and text survive reduced motion. The decorative lamps illustrate a fraction. The number is authoritative. TalkBack still needs device testing.

## Reproduction and implementation

Running STUDY=1 node day2-bots.cjs with the archived R14 HTML reproduced seven instant wins in 27 on Level 1, the 1,010 → 2,570 → 3,650 → 4,370 cascade against 2,200, and the 99/99/99, 83/60/53 and 21/8/1 five-turn hint counts per 100 on Levels 1–3. The last two controls are score-only and the external sign simulation. Those historical arms use the old 24-turn advice budget. The new curve-test.cjs tests actual turn budgets with the current hint policy.

R16 counts distinct positions affected in the first clear of each action. A position holding a newly crafted special counts once. Multiple effects hitting it in that clear still count once. Fresh moves can light more bulbs at the same coordinates. A Bonk lights its actual first blast but cannot craft. Automatic cascades score, and can provide specials on the board, but cannot add bulbs or Craft. The UI shows both quotas and reports only outstanding work on a loss. Sign hints use visible first-wave progress and deliberate crafts, then use capped visible points to break ties. No access to future refills.

## Calibration

- With the study quotas on today's shapes, the planner cleared Level 1 inside five swaps 42 times in 100. At 64 bulbs this fell to seven. The final opening sequence uses 64/64/60 bulbs, 1/2/2 crafts and 18/18/17 moves. The Waist has fewer good moves than the Marquee. A smaller quota there still produced a longer median hint game.
- On Level 2 the one-Craft variant gave 51 random wins against 31 with two. The planner and hint policies both achieved 100 in either version. Keep two. Real players may need clearer teaching.
- Early experiments with steeply increasing fixed bulb counts yielded only 49% hint wins on Square signs in a 16-attempt-per-level sweep. Tie later quotas to the available turns and board type. Allow more time for crafts on the six-colour compact boards. Five-colour compact boards retain their palette, with tighter collection, combo and move budgets. Cap the striped quota by active area. Use a minimum direct Craft requirement on combo stages, while later chain-made specials still count toward the main combo goal. One full-board points challenge remains per world.
- Development samples included offsets 380000, 381000, 388000 and 460000. At an intermediate 16/15-turn budget, Level 2/3 beginner wins were 73/44 in 100 at 490000. Restoring 18/17 gave 89/73. That comparison is calibration evidence. Reserve the matched 510030–510061 panel and 550500–550599 hint check for separate evaluation. No level switches odds or changes its brief based on the player.
- Claude's proposed diagnostic is random wins divided by planner wins on the same level cohort. Across 32 held-out attempts per level, all four ratios landed within 0.05 of Square. Marquee was close at +0.0485. The smaller ten-attempt development panel had one Pocket result outside the band. Sample variability matters. Ask QA to replicate with independent attempts and retain any contradictory finding.

Full tables and limits are in QA-ROUND16.md. Human difficulty, enjoyment and phone performance remain open. No real-money systems, manufactured near misses, or losses disguised as wins.
