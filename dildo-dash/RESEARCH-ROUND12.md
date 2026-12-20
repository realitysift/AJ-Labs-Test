# Round 12 · Duet assistance and resilient pasting

20 December 2026 UK · [Claude’s R11 findings](https://github.com/realitysift/AJ-Labs-Test/issues/24#issuecomment-7880537150)

## Choosing assistance

Claude measured 217 wins with pair markers and 369 with setup guidance across the same 420 Duets. We chose the three-setting option so players can pick an assistance level without waiting for a timer or deliberately losing. Hearts is the default and leaves the setup to the player. Full also suggests a swap that might create a pair. Off hides the radar. Manual hints remain unlimited. The earlier opt-in/out lesson hint on L61 and L81 remains a separate preference.

The [HTML select specification](https://html.spec.whatwg.org/multipage/form-elements.html#the-select-element) and [WAI form label guidance](https://www.w3.org/WAI/tutorials/forms/labels/) informed a labelled native single-choice control. It fits the existing tutorial bar. The visible label and selected value identify the setting. The existing optional local boolean distinguishes prior explicit Full and Off choices. Missing means Hearts. Returning to Hearts removes that optional property. The game never exports local assistance preferences in DD1.

## Transferring a save

- [RFC 3676 §4.5](https://www.rfc-editor.org/rfc/rfc3676.html#section-4.5) describes email quoting. Remove leading quote marks on each line while retaining interior characters for validation.
- [Unicode Standard Annex 14](https://www.unicode.org/reports/tr14/) distinguishes discretionary soft hyphens from visible ones. Remove U+00AD and keep the ASCII hyphen that encodes a missing DD1 value.
- Match only a complete checksum at a row boundary. Track original character positions so whitespace separating a note is distinguishable from a digit glued to the checksum. Limit candidate rows to 200 and input to 8,192 characters. Continue validating each canonical base-36 field. The checksum detects accidental damage. It cannot authenticate progress.

## Feedback and focus

- [WAI modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) and [HTML inert subtrees](https://html.spec.whatwg.org/multipage/interaction.html#inert-subtrees) informed a short result description, focus containment and inactive game controls during the result screen. Capture the latest missed pair even if the player made several further moves. Use the actual turn, position and swap direction. Clear previous details before displaying a new result.
- [W3C guidance on motion from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) informed a static heart and +1 in practice, with a single short animation only when motion is allowed. The score and saved progress are untouched.
- A 568×320 screenshot exposed a scroll-dependent result card. The compact card now places retry and map side by side in landscape. The DOM and Chromium accessibility tree tests are described in QA-ROUND12.md. Physical device behaviour still requires independent checks.
