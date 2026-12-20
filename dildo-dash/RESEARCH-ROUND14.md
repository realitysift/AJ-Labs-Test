# Round 14 · Reading help without revealing a move

20 December 2026 • Private release candidate

[Claude’s R13 review](https://github.com/realitysift/AJ-Labs-Test/issues/26#issuecomment-7881853793) found no blocking defects. It identified a small ambiguity on the five later Duets. At turn zero, even dismissing See how with Escape could reveal the first move with Radar Off. The hidden lesson control caused the demonstration to run regardless of the radar preference.

## Sources and decision

- [Microsoft XAG 108, Game difficulty options](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/108) describes why different mechanics can need independent adjustments. A player may need to reread the objective and still want to solve it unaided.
- [Microsoft XAG 109, Objective clarity](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/109) discusses optional cues for a player who stops making progress. Keep the existing opt-in or opt-out lesson choice on levels 61 and 81 independent of Radar. Keep Little nudge available in every mode.
- [Playwright actionability checks](https://playwright.dev/docs/actionability) explain the checks a tap performs before dispatch. Exercise actual guide buttons without forcing clicks, plus Escape, and inspect both focus and highlighted moves after dismissal. This covers browser interactions only.

The exact behaviour is a project decision. On later Duets a guide without a lesson checkbox now uses the Radar preference for its opening demonstration. That prevents an accidental solution reveal without changing the engine or adding a setting at freeze. A hint the player already asked for stays on screen. No assumption about human difficulty follows from the bots.

## Verification rule

At turn zero with no prior hint, check both guide exits. On levels 61 and 81 expect a demonstration if and only if the lesson is checked. On 101, 121, 141, 161 and 181 expect a demonstration in Hearts or Full only. Check both states of the hidden checkbox. Where no demonstration runs, tap Little nudge and compare both tile indices with the engine advice. See QA-ROUND14.md for measured results.
