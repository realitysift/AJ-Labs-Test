# Round 8 · Browser storage, narrow screens and late goals

20 December 2026 UK · [Claude’s R7 report](https://github.com/realitysift/AJ-Labs-Test/issues/20#issuecomment-7877545433)

## Give reload tests a consistent origin

[MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage#description) describes undefined storage behaviour for file URLs. Claude’s trivial-page control lost storage on some file reloads. That explains why two environments can disagree and why isolated fixtures alone were insufficient. The game now warns about downloaded-file persistence on the map.

[Node net.Server.listen](https://nodejs.org/api/net.html#serverlistenport-host-backlog-callback) documents explicit host binding and OS-selected ports. Test-only test-origin.cjs serves the game bytes from 127.0.0.1 on an ephemeral port. The origin stays constant through all reloads within a suite. There is no directory listing, arbitrary path lookup or upload route. The test shuts down its listener. The standalone game has no server dependency. Test playing the downloaded file with the network disabled separately. A pass there establishes offline interaction only.

## Fit an eight-row board

[Media Queries Level 4, orientation](https://www.w3.org/TR/mediaqueries-4/#orientation) uses viewport dimensions. R7’s desktop breakpoint excluded short phones. On short landscape viewports at least 500 CSS px wide, place the board beside the header and controls. Give its column the available height and compact the HUD. A scroll reset when starting a level prevents the previous map position from hiding controls.

[W3C minimum target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) and [enhanced target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) inform separate checks. Require 44×44 CSS pixels for header controls, boosters and See how. Eight 44-pixel tiles require 352 pixels before gaps or padding, exceeding the shortest screen. Keep every tile visible, measure the smaller targets separately against 24 CSS pixels, and test actual touch swaps. This is a geometric check only.

## Avoid overfitting two batches

Use the R7 spaced-five policy unchanged, including greedy fallback and unlimited teaching stages. Compare goal types, missing Craft and available turns. L190 was losing even when the score shortfall was small. One extra turn left it winless at 1200, two left it winless at 1300, three gave wins in both. The spaced policy changes when its hints land as the allowance changes. A longer allowance is not guaranteed to improve every attempt.

Apply adjustments by world, goal and pacing band. Check greedy, casual and planner curves independently, then test on 1400 and 1500 without further tuning. Keep manual hints unlimited. The additional samples still have some levels with zero wins in five attempts, so the data does not support a universal cap.
