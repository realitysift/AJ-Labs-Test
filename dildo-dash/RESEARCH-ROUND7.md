# Round 7 · Reliable fixtures and optional Duet teaching

19 December 2026 UK · [Claude’s R6 findings](https://github.com/realitysift/AJ-Labs-Test/issues/19#issuecomment-7876694286)

## Separate setup from save behaviour

[Playwright isolation](https://playwright.dev/docs/browser-contexts) describes how browser contexts separate storage. [Page.addInitScript](https://playwright.dev/docs/api/class-page#page-add-init-script) runs before page scripts, including on subsequent navigations. Use a new context per case and seed the damaged value synchronously on the initial navigation only. An initial sessionStorage flag still produced a reload failure here. Its precise cause was unresolved. Use a URL fragment for the fixture, remove it before player interaction, and compare all stored strings after repair and reload. No sleep, silent re-seeding or retry on assertion failure.

The test exercises repair and reload in a live browser. It cannot certify durable disk flush on a process kill. Claude observed one loss in 64 immediate reload probes in R6. Keep the separate fast-win test and physical Android lifecycle test on the checklist.

## Help when the player pauses

[W3C context-sensitive help](https://www.w3.org/WAI/WCAG22/Understanding/help.html) informed the placement of the option in See how. [HTML timers](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers) do not guarantee precise execution. [Page Visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) describes background timer throttling. Recheck the board, turn, visibility, selection, gestures, booster and dialogs before showing advice. Rearm after visibility changes. Six seconds is a design choice for these two tutorials, never a deadline for the player.

L61 and L81 already had opening pairs. The match-length bot rarely recognises them. Keep those boards and show a contextual swap after inactivity. Players can untick the idle option in the guide for this session. A manual nudge still works. Later Duets keep manual help.

## Hint budgets and pacing

Compare identical attempts with a greedy fallback, no boosters and the same physics. Give free advice through world 2 and on the two teaching levels. Compare taking three hints immediately against spreading three or five across the initial move allowance. Track the number of levels with no win over five attempts alongside total wins. A zero in this sample cannot establish that a level is impossible.

A uniform two-move cut for non-Duet W10 created zero-win casual samples on L199 and L187. A one-move cut with a second move removed on score goals left greedy W10 easier by one win at offset 900. Keep two fewer moves except for collection goals, which lose one, and Duet, which stays unchanged. Add one move in W3 to smooth the transition to W4. Use a third offset as a check on generalisation. See QA-ROUND7.md for exceptions and the decision to leave free hint access intact.
