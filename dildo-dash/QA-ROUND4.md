# Developer QA • R4 • 19 December 2026

Reviewed parent e1e789254a53db561ef9edb018acd5725368bf5d on dildo-dash-trial. R3 results in [issue 16](https://github.com/realitysift/AJ-Labs-Test/issues/16#issuecomment-7874151777) and DD-OVERNIGHT-QA-R3. HTML SHA-256 a00c6b7b938fb084c0a4ab6dcf9a14067ab5919e24daac4f4fc23398eaccdc6f.

## Progression and Duets

For each policy, wins per 100 games in each world on R4 attempts 80–84. All 200 stages included, 5,000 games total. Exact command from dildo-dash/ is OFFSET=80 ATTEMPTS=5 node profiles-test.cjs.

|Strategy|W1|W2|W3|W4|W5|W6|W7|W8|W9|W10|Total / 1000|
|---|---|---|---|---|---|---|---|---|---|---|---|
|Random|81|60|28|19|14|9|11|4|4|0|230|
|Beginner|77|64|52|38|26|26|26|20|10|10|349|
|Greedy|91|89|81|68|65|56|57|42|53|31|633|
|Casual|100|96|94|88|92|82|72|62|57|50|793|
|Planner|100|100|98|96|97|89|82|87|75|77|901|

For a paired comparison, run node profiles-test.cjs with the R3 HTML path, then without an argument for R4. The default attempts 40–42 give 60 games per world per policy. R4 counts and level exceptions are in profiles-results.json.

|Strategy|R3 W3 → W10|R4 W3 → W10|R3 → R4 wins out of 600|
|---|---|---|---|
|Random|8 → 6|21 → 1|131 → 130|
|Beginner|23 → 22|34 → 3|240 → 214|
|Greedy|46 → 43|53 → 26|443 → 408|
|Casual|52 → 54|53 → 40|535 → 484|
|Planner|59 → 57|58 → 45|583 → 541|

**Partial pass on D5.** The curve now separates early and late worlds. W10 planner hit the proposed 70–80% in both batches. Casual was 66.7% in the smaller batch and 50% in the larger. Random exceeded 10% in W7 of the larger batch. Difficulty fluctuates. Planner won each level at least once in each batch. Casual lost all five attempts on L195 in the larger batch. These are policy tests, not human odds or proof that all seeds are winnable.

Using mode, moves, target, required crafts, palette size, relevant collection colour, exact blocker mask and starter specials gives 145 distinct configurations on R3 and 200 on R4. This definition includes layouts and differs from Claude’s earlier count of 75. It excludes level number, seed and ordinary toy distribution.

**D4 pass in developer checks.** Seven different Duet coordinate sets. Only 61, 81 and 121 offer an adjacent opening pair. The initial crossfire leaves all four reserves outside its first hit. Hints prefer a legal pair. Planner won 31/35 Duets on attempts 80–84, casual 27/35, beginner 0/35. Teaching how gravity brings two specials together remains a priority.

## Regression evidence

Run with Node 24.24.0 and Playwright using CHROMIUM set to the Chromium 131.0.6778.0 headless executable. These tests run against local HTML.

- node engine-test.cjs passed all 200 unique legal deterministic boards, 22,400 opening edges, 200 rollbacks, 3,459 stable turns, 1,059 cascades, deadlock recovery and special fixtures. The simpler smoke bot won 122/200 on attempt zero. node ui-logic-test.cjs passed against ui-results.txt.
- node balance-test.cjs on attempts 0–4 gave 216/1000 random and 648/1000 greedy. Greedy failed all five on levels 153, 178, 182, 183, 191 and 198. No retries for sale. See balance-results.json.
- node browser-test.cjs passed three paced runs and three SWIPE_GAP=0 runs. Earlier in development the immediate hint failed four times with 16 ms pacing. A trace showed no click after touchend. The repaired test checks one activation, keyboard Enter, cancelled and dragged booster touches, tap rollback, swipe, bonk, shuffle, win and reload, six layout sizes, Duet hints, SVG state after a compound and leave/cancel/replay. No page errors.
- C1 passed on injected score, collect and unwrap completion states at 320×568. Both meters had the expected proportions. The remaining Craft goal was shown in large text with a prompt. Screenshots inspected at 320×568, 393×873 and 873×393. The latter board grew from approximately 283 to 315 px. The orange tile now has a rounded, curved tip. Human recognition remains open.
- Map and Escape open a confirmation. Unfinished exits restart the same opening, and completed rounds advance the retry seed. No mid-level save. Tests include leaving during a normal-speed animation.
- node render-test.cjs with the R3 HTML path and then the R4 default used the same 18-frame level 1 sequence at 4× Chromium CPU throttling. After 10 warmups, 100 synchronous render plus forced layout samples gave selection p95 45.3 → 3.5 ms, animation p95 74.1 → 8.4 ms. Cell zero retained its SVG in 100/100 samples versus 0/100. Timing varies by host and excludes paint and compositing. No physical FPS claim.

**Unverified** independent R4 assessment, real Android and WebView, offline file persistence across device restarts, audio quality, APK, assistive technology and human difficulty. Next review should probe first-tap reliability, leave semantics, outlier levels, Craft guidance, Duet discovery and small phone performance.
