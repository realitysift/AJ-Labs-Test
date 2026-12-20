# R17 · Showing what the swap did

20 December 2026 GMT · DD-DAY2-DEV-R17 · AJ-SOP-001 v0.2
Private trial, compared with R16 b94fda8e2a3feb4fb9da39b444ec321d1c1fd60d and R14 75ef5d8fd3fa1959d7b8299bc6e1370df96abd95.

## Design decisions tested

I recovered Jay’s Board Study and SOP. The study copy has SHA-256 fa92182f315c8681f85a929481aa8bffe419bd2d99d21add019be9911371d8bd. Its question about whether players can follow a combined special with the volume off guided this round. [Claude’s R16 review](https://github.com/realitysift/AJ-Labs-Test/issues/29#issuecomment-7885340267) also raised a gap between Duet hint wins and unguided attempts. These are separate tests. A smooth frame rate cannot establish player understanding.

- [Web Animations, cancellation](https://www.w3.org/TR/web-animations-1/#dom-animation-cancel) and [HTML animation frame callbacks](https://html.spec.whatwg.org/multipage/imagebitmap-and-animations.html#animation-frames), consulted 20 December. Move the existing toy and its mark together. Paint shared effects from elapsed time on one transparent canvas at up to 2× density. Cancel pending animations and callbacks on departure. Each phase has a timeout so missing frame callbacks cannot hold the next move indefinitely in an active tab. The game records a win before presenting it.
- [W3C guidance on motion triggered by interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html), consulted 20 December. Bypass movement, canvas and confetti on reduced motion, preserve text and stars, and respond if the preference changes mid-turn. No new flashing full-screen transition. This is a design choice, not a compliance audit.
- [W3C touch and mouse event interaction](https://www.w3.org/TR/touch-events/#mouse-events), consulted 20 December. The completion screen might occupy a tap’s coordinates by the time the browser synthesises a click. A reduced-motion prototype actually skipped the L2 result. Yield between phases, consume a cancellable terminal board touchend and clear gesture state on touch cancellation. Re-test genuine emulated taps and keyboard activation. Browser ordering on physical devices remains open.

## What the player sees

Tiny colour bursts mark the first three. Streaks from a connected match pull toward the new special. A fired rocket carries directional arrowheads to the ends of its lane. Bombs expand in concentric waves. A disco draws spokes to its resolved colour. Two specials combine those cues into crossed beams, a three-lane sweep, twin shockwaves, satellite bursts, satellite beams or a double rainbow. Cascades show their actual chain number. Victory shows only earned stars. No rewards on a miss.

The resolver now supplies fired positions and target lists, satellite origins and direct Duet links. The painter never samples refills. Its trajectories use the same eight-wide coordinates as the engine. A rocket can fly over an opening without counting a gap. Falling pieces belong to one vertical segment. The old empty clear frames in R16 made the direction of a mixed blast difficult to infer. In the 390 × 844 comparison, the same disco and row swap still lit 41 bulbs for 2,460 points. The screenshot now shows spokes and horizontal and vertical satellite beams. Human recognition remains to be tested.

## Why the Duet changed

The match-length beginner ignores a pair unless the swap also helps an ordinary line. Hiding an existing hint would not teach it anything. Keep the two teaching pairs and add an explicit alternative. Craft beside a surviving gold neighbour before the fall to earn one pair. Limit credit to one per direct swap. A player can then swap those neighbours if they remain adjacent. A visible three-Craft goal gives the tutorial somewhere to go after two easy pairs. The radar and recap stop pushing pairs once complete.

On calibration attempts 760000–760099 a four-Craft trial reduced L181 hinted wins to 69/100. Three crafts and recognising a direct link in advice gave 83/100 with 15 short wins. Keep the more forgiving option. The three collection adjustments are fixed per level for everyone. No per-player odds, artificial misses, adaptive refills or new spending mechanics. See QA-ROUND17.md for held-out results, including the remaining beginner and shape gaps.
