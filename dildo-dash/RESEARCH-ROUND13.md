# Round 13 · Where focus goes when a board closes

20 December 2026 UK · [Claude's R12 assessment](https://github.com/realitysift/AJ-Labs-Test/issues/25#issuecomment-7881201963)

## Sources and application

- [W3C Understanding Focus Order, SC 2.4.3](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) describes preserving meaning and operability during sequential navigation. The board and map replace each other. Returning to the document body makes the next keyboard action unpredictable. On an exit from gameplay, focus Continue after rebuilding the map. Do not steal focus on initial load or while previewing a save.
- [WAI dialog pattern, keyboard interaction](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/#keyboardinteraction) allows a logical next destination if the original control is gone. A game result has no persistent opener. Retry and Next level lead to the first tile. Focus that tile before the first automatic guide opens so the browser has a valid place to return. User-opened guide and rehearsal controls remain present, so preserve native return behaviour.
- [WHATWG focus management](https://html.spec.whatwg.org/multipage/interaction.html#focus-management-apis) describes scrolling during focus changes. Board entry already resets the viewport, so focus the first cell with preventScroll. Continue may be below the fold on a short map, so keep ordinary focus scrolling there.
- [W3C Understanding Focus Not Obscured, SC 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) informed checks beyond the active element. Verify the entire target rectangle and hit-test the control centre after changing screens. These checks cover tested Chromium layouts only.

## Coaching decision

Turning radar Off now clears the current missed-pair record, prevents further recording while off and suppresses the result recap. Turning it back on does not revive old advice. The separate idle lesson remains available and labelled. The game engine, DD1 encoding, save keys and difficulty data remain unchanged.
