# Round 5 • Teaching, saving and mobile verification

19 December 2026. [Claude’s R4 evidence](https://github.com/realitysift/AJ-Labs-Test/issues/17#issuecomment-7874988984) showed that random hints masked the intended skill curve and that leaving during a victory could lose the unlock.

## Give the player a reason for each move

- [W3C cognitive accessibility guidance, 4.5.7](https://www.w3.org/TR/2021/NOTE-coga-usable-20210429/) recommends clear step-by-step directions. Level 61 now shows a short diagram of a clear below a rocket, its fall beside a bomb and the next swap. It opens automatically once, can be replayed and spends no moves. White outlines mark the suggested swap. Mint dashes identify the partners where their source cells exist.
- [W3C guidance on motion from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) informed the side-by-side states. The diagram and board marks remain understandable when reduced motion disables animations. This is a design intention, not a screen reader or human comprehension verdict.
- The hint algorithm uses the game's own first-clear rules on shallow copies, drops surviving tiles without drawing refills and scores candidate moves for the current goal. It rewards direct Craft, collection, unwrapping and special swaps. When no Duet pair exists, it favours a visible setup. Unknown cascades can still disturb a pair. The comparison includes a local control with the R5 budgets and the old hint function.

## Capture results before animation

- [Chrome Page Lifecycle API](https://developer.chrome.com/docs/web-platform/page-lifecycle-api) explains why a mobile page can disappear without a dependable final callback. Record the result synchronously when the engine settles, before the first presentation delay. Use a per-round guard so repeat calls cannot advance a retry twice.
- [WHATWG Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html) documents exceptions when a write cannot be stored. Notify the player if local writes fail and keep the playable in-memory state. Existing save keys remain compatible. Same-origin browser storage is not a portable backup.

## Android verification plan • unexecuted

1. On a personally controlled physical phone, record Android, Chrome and WebView versions and SHA-256 of the reviewed HTML. Open the same private file twice, then repeat offline with the same URI. Record whether the viewer runs scripts and retains stars, scores, sound preferences and tutorial state. Compare a different URI separately. Never assume a renamed download shares storage.
2. On portrait and landscape, finish L1, play a Duet and test the four unpaired starts. Try swipe then hint, two fingers, interrupted gestures and zoomed text. Record clipping, taps lost, input latency and any animation stalls. Background during a winning clear, kill and reopen, then repeat on a loss and confirmed leave. Require exactly one recorded outcome and no mid-level advancement.
3. For sound effects, listen on speaker and headphones after a user gesture. Test mute, resume after a call or lock, back-to-back cascades, distortion and volume consistency. Record hardware listening separately from waveform or event checks.
4. For a future private WebView build use [Android’s local content guidance](https://developer.android.com/develop/ui/views/layout/webapps/load-local-content) and a stable app asset origin. Prefer a bundled WebViewAssetLoader path with no unrestricted file access, remote scripts or native bridge. Verify storage settings and the same offline and recovery matrix. [Android’s DevTools instructions](https://developer.android.com/develop/ui/views/layout/webapps/debug-chrome-devtools) describe debugging a development WebView. Keep debugging off outside debug builds.
5. No adb, Gradle or sdkmanager on PATH here. No APK assembled or installed. Packaging, age suitability and channel eligibility require separate review before any distribution. The project remains private.
