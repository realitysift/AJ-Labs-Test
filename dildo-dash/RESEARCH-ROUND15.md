# R15 · A bigger toy drawer with real gaps

20 December 2026 · DD-DAY2 · AJ-SOP-001 v0.2 · Private research

Jay’s Dildo-Dash-Board-Study.html (SHA-256 fa92182f315c8681f85a929481aa8bffe419bd2d99d21add019be9911371d8bd) supplied the artwork direction, four masks and difficulty experiment. R14 and the preceding candidate are the same build for this round. The study is a reference. Only Dildo-Dash.html is the executable.

## Decisions informed by primary sources

- [W3C CSS Grid, line-based placement](https://www.w3.org/TR/css-grid-1/#line-placement) lets the visible buttons occupy explicit tracks even when adjacent elements are hidden. Keep the eight-wide coordinate system internally and render six, seven or eight tracks. Derive gap hits from those tracks, since either corner can be absent.
- [WAI APG, keyboard interaction for grids](https://www.w3.org/WAI/ARIA/apg/patterns/grid/#keyboardinteraction) informed row Home/End, whole-board Ctrl+Home/End and arrows. Navigate to the next existing cell along an axis. A focus jump across a gap cannot perform a swap. Retain the labelled group of native buttons with one tab stop. This is a keyboard design reference, not a screen reader certification.
- [W3C SVG coordinates and transformations](https://www.w3.org/TR/SVG2/coords.html#TransformProperty) informed the centred transform on each ordinary toy. Widen it 1.43× and tilt each design separately. Keep the controls and colour-independent glyphs upright and rockets axis-aligned. Adapt the study’s five saturated gels and use a sixth coral gel. Measure SVG bounds in the browser alongside screenshots, since a rotated bounding box includes some empty pixels.

## What makes a shape playable?

Fresh raw draws from the live generator with the minimum disabled for this experiment only. Each family uses a repeatable five-colour stream, no blockers and no free specials. Sampling differs from the original study. Each sample has 10,000 boards.

| Layout | Row widths | Tiles | Study mean legal swaps | R15 mean | Zero | Below three | Campaign levels |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Square | 8 × 8 | 64 | 19.32 | 19.3299 | 0 | 0 | 117 |
| Marquee | 3/5/7/7/7/7/5 | 41 | 10.83 | 10.8879 | 0 | 14 | 21 |
| Waist | 7/7/5/3/5/7/7 | 41 | 8.78 | 8.8378 | 4 | 87 | 21 |
| Funnel | 7/7/7/5/5/3/3 | 37 | 8.94 | 8.9048 | 3 | 93 | 21 |
| Pocket | 4/6/6/6/6/4 | 32 | 7.88 | 7.8911 | 6 | 181 | 20 |

The Waist has the same number of toys as the Marquee and about 19% fewer choices. Apply a three-swap minimum to every new attempt. Gaps interrupt runs and gravity. Mark fresh inlets below gaps with mint arrows. Lasers cross gaps and hit only playable positions. Limit wrapped quotas on small shapes to 28% of their area, rounded down, plus three spare wraps. Keep Duets on the full board to preserve their starting pairs and teaching sequences.

## Comparing prototypes

For the calibration sweeps the unit is wins per 1,000 attempts for each policy. R14 gave 211 random, 667 greedy and 865 hint. Giving all compact boards five colours and broad goal discounts produced 289/753/907. Using six after the introduction produced 199/597/792. Both trials retained the old opening targets. The final mix uses five on Waist and Pocket, six on larger Marquee and Funnel boards after the introduction, plus fixed goal adjustments. Score-only levels 1–3 now use the study’s 9,000/11,000/13,000 as an interim comparison.

Attempts 610–629 on all 83 masked levels exposed hint bottlenecks on Funnels 146, 153, 171 and 179, each below ten wins in twenty. A fixed two extra moves for Funnels from world four and one more unit of relief on their combo targets removed those four failures on the calibration sample. The final sweep gave 236/686/854. Eventual random wins remain above R14. No individual odds adjustment, paid boosts, streak logic, or adaptive intervention. See QA-ROUND15.md for separate held-out results.

## Next decision for R16

With the original R14 first suggestion, the score after each wave was 1,010 → 2,570 → 3,650 → 4,370 against a 2,200 target. The suggested swap still scores 4,370 here. A score increase alone leaves Level 1 very short. On attempts 1000–1099 the off-engine sign experiment on the new boards produced 21/1/1 five-turn hint wins and 100/99/93 eventual hint wins on levels 1–3. With one required craft on level 2 that level gave 0 and 100 respectively. Advice responded to required crafts but did not know the simulated bulb target. The simulation changes objectives and stops at 18/18/17 moves while retaining the game's existing urgency clock. Implement the actual visible sign, then retest with new cases. Keep cascade fireworks and sound work for their later slots. No inference about human enjoyment or retention from simulations.
