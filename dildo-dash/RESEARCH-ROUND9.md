# Round 9 · Touch gaps, keyboard access and early learning

20 December 2026 UK · [Claude’s R8 report](https://github.com/realitysift/AJ-Labs-Test/issues/21#issuecomment-7878234140)

## Touch

[W3C Pointer Events](https://www.w3.org/TR/pointerevents3/#pointer-capture) describes pointer capture and its loss. [WCAG pointer cancellation](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html) informed the decision to defer activation until release. Take the native cell when available. For board gaps, use the rendered first and last cell centres to calculate the nearest column and row. Coordinates are relative to the viewport, so the calculation also works after scrolling. Sample the geometry only on gap hits. Resolve at press, retain the original index through the gesture and drop cancelled or lost captures. Dragging in Bonk mode no longer spends the booster.

A board has 56 vertical and 56 horizontal internal edges, 49 junctions and 32 outer edge midpoints. Test all 193 positions in both orientations. Exact tie points may select either adjoining cell. Test actual Chromium touch injection separately from synthetic pointer events and geometry sampling.

## Keyboard and compatibility

[WAI-ARIA group](https://www.w3.org/TR/wai-aria-1.2/#group) and [APG keyboard navigation](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#kbd_roving_tabindex) informed the named board and roving tab index. Preserve native buttons and expose selection with aria-pressed. One button participates in Tab order. Move within the board with arrows and Home/End, select or swap using native Enter/Space activation. Tab reaches the first booster directly and Shift+Tab returns to the last focused toy. This keeps the portrait reading order and avoids 64 stops in landscape. Screen reader behaviour needs real-device evaluation.

Explicit play and Duet classes replace all relational selectors. A vh declaration precedes dvh for browsers lacking the dynamic unit. The input suite checks the stylesheet for any remaining :has() dependency, mounts the class-based layout and checks for scroll at 568×320. This does not certify an older WebView.

## Measuring World 2

A scratch copy of the existing five policies limited to levels 21–60 compared more moves with an unlocked line toy on each W2 board. A blanket three extra moves raised random W2 wins to 76/100 at offset 1600. Instead, introduce a visible row or column special with a separate deterministic placement stream. Alternate the direction by level, skip sealed positions, and lower W2 collect and unwrap quotas by one. The reduced unwrap quota also removes one stripe. W3 retains the extra Craft move but loses the additional allowance on combo levels. All play styles receive identical boards and rules.

The selected variant balances the two requested batches. W2 random wins still increased, so compare fresh batches before any further easing. Use ten attempts on L171 to distinguish a short losing streak from a level with no demonstrated win.
