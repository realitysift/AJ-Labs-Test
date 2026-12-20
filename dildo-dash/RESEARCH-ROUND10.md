# Round 10 · Taking the drawer with you

20 December 2026 UK · [Independent R9 findings](https://github.com/realitysift/AJ-Labs-Test/issues/22#issuecomment-7879002528)

## From evidence to behaviour

- [WHATWG Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html) describes storage failures and the absence of a cross-process locking guarantee. [MDN on local files](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) explains why opening a fresh download can lose sight of a previous save. Offer a portable text code from the map. Show what the player would keep before merging. Compare the stored snapshot again after backup. This reduces the race window but cannot make concurrent writes atomic.
- [W3C Clipboard API, writeText](https://w3c.github.io/clipboard-apis/#dom-clipboard-writetext) and [MDN on permission and secure contexts](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText) informed the explicit copy button and manual selection on failure. The game never asks to read the clipboard. A player pastes the code. [WHATWG dialog](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element) supports a modal with a clear close action and initial focus on the primary button.
- [WAI button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/) distinguishes a toggle from a command. Bonk arms a mode. Shuffle acts immediately. Only Bonk needs a pressed state. [UI Events](https://www.w3.org/TR/uievents/) and [UIEvent.detail](https://developer.mozilla.org/en-US/docs/Web/API/UIEvent/detail) describe click counts. Zero detail alone cannot identify the input device. Suppress one same-board, same-tile echo for 400 ms after a tap, clearing the guard for Space or Enter. That duration is a product heuristic. Check real TalkBack double taps on hardware.

## Design choices

DD1 stores level rows in order, one through the furthest unlock. Each row has stars, best score and attempts in base 36, with a dash for a missing field. A 32-bit FNV-1a checksum catches accidental damage. Players control their own progress and can construct valid codes. No secrecy or tamper resistance is implied. A strict parser bounds length and row count, checks canonical numbers and shares the local result validator. The merge takes maxima and retains this device’s preferences. Keep the existing eight backup slots, preserve different prior values and stop on exhaustion. When storage cannot even be read, explicitly allow memory-only play and re-export.

World 2 now restores the collection and stripe quotas and introduces a visible starter through level 30. Later score boards keep it to help reach climbing point totals. World 3 combo boards regain their extra move. No per-seed adjustments, hidden assistance or new hint limits. See QA-ROUND10.md for the comparisons and remaining misses.
