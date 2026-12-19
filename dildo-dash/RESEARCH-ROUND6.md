# Round 6 · Damaged progress, hint decisions and fixed touch targets

19 December 2026 · [Independent report on R5](https://github.com/realitysift/AJ-Labs-Test/issues/18#issuecomment-7875832022)

## Keeping the original save

- [ECMAScript JSON.parse](https://tc39.es/ecma262/multipage/structured-data.html#sec-json.parse) and [MDN parse errors](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) describe invalid input. A parseable value can still fail game constraints. Validate the unlocked level before trusting per-level results. Preserve intact results if only some fields fail.
- [WHATWG Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html#the-storage-interface) describes failed writes and warns against assuming locking between windows. Before replacement, compare the primary string with the loaded value, copy damaged data to an unused backup key and verify the copy. A blocked read means memory-only play. A quota failure can be retried on the next save. A race between the comparison and write remains possible.
- [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) explains the uncertainty of file URL storage across browsers. A backup on the same origin cannot survive clearing site data. A moved or renamed HTML file may have different storage. No promise of automatic recovery or device portability.

## Duet guidance

[W3C enhanced target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) informed the 44 CSS pixel minimum for See how. [W3C use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) informed the different solid and dashed outlines and matching words in the guide. The special toys retain their marks and silhouettes. These are targeted improvements. No full accessibility audit was performed.

A normal-motion Playwright run could not tap a continuously scaling hint button because its bounds kept changing. Four pulses now affect only the artwork. The hit area is fixed. The same test now taps the hint without forcing input.

## Game-specific study

The R5 review found that hints often finished Craft while abandoning the main goal. Compare identical level and attempt seeds, keeping the primary goal, Craft and joint failures separate. Evaluate up to two extra visible falls without sampling the refill stream. Scale Craft priority with the ratio of remaining specials to moves. Preserve immediately winning swaps and the separate Duet policy. The first candidate used a longer forecast and weaker urgency. The selected shorter forecast improved the second comparison batch and reduced Craft-only failures against that candidate. These effects were tested together.

Use five policies and compare wins per 100 games in adjacent worlds. The reported 68→75 greedy wins indicate W4 was harder on that sample. The casual policy shows a different pattern. One more move in W4 addresses the greedy reversal on the new batches, with a larger casual drop entering W5. No W9–10 change while direction varies by policy and seed. See QA-ROUND6.md for measured trade-offs. Unlimited hints remain optional and free.
