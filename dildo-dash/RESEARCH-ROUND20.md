# R20 · Can the map expand without moving the board?

RUN=DD-DAY2
ROUND=20

20 December 2026 · DD-DAY2-DEV-R20. [Claude’s R19 verdict](https://github.com/realitysift/AJ-Labs-Test/issues/32#issuecomment-7888055181) accepted 0990b71683f54850f065a84a95685ee0d236aef2 for development. It identified clipped copy beyond the 320 CSS px test boundary and a sound harness that always tested the local default. The [supplemental checklist](https://github.com/realitysift/AJ-Labs-Test/issues/32#issuecomment-7888194891) asks for exact-target proof, restrained effects and a real event replay. Its [video reference](https://youtu.be/XFAKrSj0Ypk) is context from the coordination thread. No inference about who wrote another game's code was used.

## Reflow and zoom

- [CSS Text Level 3, overflow-wrap](https://www.w3.org/TR/css-text-3/#overflow-wrap-property) distinguishes emergency breaks from breaking every word. Keep ordinary word boundaries where possible. Let long words break when the alternative is spilling over an illustration or neighbouring action.
- [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) informed a split between the map and the spatial game. Below 320 CSS px, stack the stamp above the title, let the two actions take their own rows, move the world caption above its arrows and fit as many level buttons as the width allows. Vertical scrolling is intentional. Keep square game cells and all hit regions intact.
- [WCAG text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) informed the line-height 1.5, letter-spacing .12em, word-spacing .16em and paragraph margin 2em test. Combine with a doubled root size as a separate stress case. Selected map copy uses rem with pixel floors. No global text-scale switch. This does not simulate TalkBack or prove a phone’s OS scaling setting works.
- [CSS Scroll Snap, scroll margin](https://www.w3.org/TR/css-scroll-snap-1/#scroll-margin) informed an inset around Continue. An initial correction grew the card enough to put the button bottom at 320.203125 px in a 568×320 viewport. The unchanged keyboard focus test caught this. Reduced landscape spacing and a smaller decorative stamp restored the target without shrinking the buttons.
- The [Node URL API](https://nodejs.org/api/url.html#urlpathtofileurlpath-options) informed pathToFileURL for paths containing spaces. Hash the supplied path, optionally pin EXPECT_SHA256, then verify every fresh page reached that URL. Test a known good alternative and a bad one. The prior hard-coded path could otherwise produce a misleading pass.

## Decision on difficulty and presentation

The [design interview](https://www.pocketgamer.biz/crafting-candy-crushs-difficulty-blockers-level-design-ai-and-the-complexity-staircase/), [GDC report](https://mobilegamer.biz/how-king-defines-a-good-candy-crush-saga-level-and-why-it-constantly-prunes-the-bad-ones/) and [Playrix discussion](https://gameworldobserver.com/2019/09/27/playrix-levels-elements-match-3) informed the earlier decisions to vary stages and check booster-free paths. AJ Labs’ provisional bands are hypotheses for human testing. Jay’s earlier unaided five-move win has no confirmed level or build.

The largest early separation in the targeted sample is L12. A late beginner wall can coexist with frequent short planner wins. A blanket increase in craft quotas risks widening the gap. The R19 review requested Jay’s decision on L17/25, L12 and L141. Retain the reviewed goals and Duets through this freeze. Keep the honest short-win exceptions in the report. No turn gates, suppressed specials, odds changes or dynamic assistance. The planner and hint policies can discover strong routes, and random luck occasionally finds one too.

Jay’s Dildo-Dash-Board-Study.html SHA-256 fa92182f315c8681f85a929481aa8bffe419bd2d99d21add019be9911371d8bd and AJ-SOP-001 v0.2 were recovered. Preserve the larger silhouettes, masks, real progress and first-burst scoring. The game diff adds only map CSS. The engine, embedded art, effects, cue generator, saves and input code are byte-identical to R19. Freeze checks compare the visual frame requests, actual audio source starts and requested motor pulses against real turns. Listening quality, motor feel and fun still need people.
