# Dildo Dash · Private playtest notes and known limits

AJ Labs · 20 December 2026 · Round 14 · 18+ comedy game

Open **Dildo-Dash.html** in a browser that runs JavaScript. All 200 levels are in the file. The game needs no sign-in, purchase or network connection. Browser and device checks below describe the evidence for this build. Public release has not been approved.

## Playing

- Swipe between neighbours or tap two adjacent toys. Match three to clear them. Four makes a line blast, five a disco toy and a crossing match a bomb. Match through stripes to unwrap them.
- When the goal includes Craft, make the special on your own swap. Cascades do not count towards Craft. Finish with more moves left for extra stars.
- On a Duet, swap two adjacent specials. **Hearts** marks ready pairs by default. **Full** also suggests setups using the visible board. Refills can disrupt them. **Off** hides radar marks and missed-pair recaps.
- Want to read the rules without seeing a move? On levels 61 and 81, untick the six-second lesson in **See how**. That checkbox controls the opening demonstration and idle hints even with Radar off. On later Duets, set Radar to **Off** before opening **See how**. You can always ask for **Little nudge**.
- Keyboard players can navigate tiles with arrow keys and select with Space or Enter. Leaving the result screen for the map now focuses Continue. Starting a board or retrying focuses the first tile.

## Keeping progress

On the map, use **Save code → Copy code** and keep the text separately before changing browser, device or downloaded file. Copy manually if the browser blocks clipboard access. To recover, use **Save code → Restore**, paste one code, select **Check code**, review the preview and choose **Merge progress**.

Only finished rounds transfer. The merge retains the highest unlock, stars, scores and attempt counts. Preferences stay local. DD1 catches accidental damage but does not authenticate scores. Local browser storage can be blocked, isolated per file or evicted. Avoid playing in two tabs at once. The stale-tab check cannot prevent every simultaneous write.

Backups live in the same browser storage. The first eight distinct original saves are retained. After that, one replaceable snapshot each is available internally for merges and repairs. Subsequent operations of that type can replace the snapshot. There is no backup browser. Keep a separate code.

## Evidence and limits

- Developer regression passed in headless Chromium 131 with mobile emulation. An accelerated hint-driven campaign recorded 200 wins and 26 losses. This does not measure typical player difficulty.
- On the same 420 Duet trials, a beginner bot won 0 with Off, 217 with Hearts (51.7%) and 369 with Full (87.9%). The bot follows displayed cues. These results cannot establish human learning or enjoyment.
- Physical Android Chrome, WebView restarts, TalkBack, OS clipboard permissions, device audio, haptics, APK packaging and human playtesting remain **unverified**. No APK is included. Chromium keyboard and accessibility-tree checks cannot establish screen-reader behaviour on a phone.
