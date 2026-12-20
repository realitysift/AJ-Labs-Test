# Round 11 · Recoverable imports and learning to spot a pair

20 December 2026 UK · [Claude’s R10 review](https://github.com/realitysift/AJ-Labs-Test/issues/23#issuecomment-7879742547)

## Design decisions

- [WHATWG Storage.setItem](https://html.spec.whatwg.org/multipage/webstorage.html#dom-storage-setitem-dev) describes updating a key and quota failure. Reserve separate replaceable snapshots for imports and repairs once the original eight slots fill. Keep all legacy keys intact. Verify the backup and compare the main save again before writing, then read the result back. These operations cannot lock out a simultaneous writer. The latest snapshots can be replaced on the next attempt and are internal recovery aids.
- [W3C error suggestions](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) motivated explicit recovery directions for mixed codes, unavailable storage and invalid input. [ECMAScript text processing](https://tc39.es/ecma262/multipage/text-processing.html#sec-characterclassescape) informs whitespace handling. Additionally discard U+200B through U+200D and U+FEFF. Accept common wrappers and one trailing full stop. Never invent missing fields or skip checksum validation. Keep the 8,192-character pre-normalisation cap. DD1 remains user-editable with a recomputed checksum. A private offline game needs typo detection, with no competitive integrity claim.
- [W3C context-sensitive help](https://www.w3.org/WAI/WCAG22/Understanding/help.html) and [use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) informed a small rehearsal on the map and live prompts next to the board. Distinguish numbered setup swaps from two hearts for a ready pair. Earlier arrow badges resembled rocket artwork in a Chromium screenshot, so the final setup markers use numbers. Cell labels describe the intended action. This does not certify accessibility.
- Radar defaults on in Duets with a persistent switch. It uses first-clear forecasts already available from the visible board. Refills can disrupt a setup. After a loss, show the latest overlooked adjacent pair from the last five moves, its location, direction and potential gain. This is a static reminder. It does not resimulate the rest of the round. The existing idle hint preference remains independent.
- Retain the 400 ms single-echo filter pending real assistive technology traces. A longer suppression interval would discard a second deliberate zero-detail action at 450 ms, covered by input-test.cjs. No universal accessibility timing threshold is assumed.

## Balance protocol

Before experimenting, recorded 2400, 2500, 3000 and 4100 in the native R11 claim as validation offsets. The first three have published R10 outcomes. Only 4100 was entirely new. At offset 1000, compare 25 attempts per level on W2 using existing random, beginner and greedy choices. Add a visible Craft objective that counts specials made directly on a swap to score, collect and unwrap levels, with two extra moves throughout W2. Ask for one craft through L30 then two to bridge into W3. Combo goals stay single. This separates deliberate matching from lucky cascades. No turn-by-turn difficulty adjustment or extra hint limit.

See QA-ROUND11.md for the training comparison, held-out developer batches and test limits.
