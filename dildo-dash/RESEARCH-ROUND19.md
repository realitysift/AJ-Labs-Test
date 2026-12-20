# R19 · Ten stops on the Silicone Circuit

RUN=DD-DAY2
ROUND=19

20 December 2026 · DD-DAY2-DEV-R19. The [R18 review](https://github.com/realitysift/AJ-Labs-Test/issues/31#issuecomment-7887132354) accepted 76d630441a2ed5641a06fd1d9292b69076380cb8 as a development base and identified a label mismatch. Jay’s board study (SHA-256 fa92182f315c8681f85a929481aa8bffe419bd2d99d21add019be9911371d8bd) supplies the mask and first-burst rules. AJ-SOP-001 v0.2 and today’s private development authority apply.

## How can a world feel new without making people relearn the controls?

- [W3C on consistent identification](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html) and [use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) informed the split. Change the place, illustration, board surround, accents, arrival joke and result text. Preserve piece colours, glyphs, focus, special markings, controls and interaction. Show the region number, a named heading, local progress, earned stars and a marked route position. Each button carries a silhouette derived from the playable slots and a text name for the objective and shape.
- [Label in Name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) informed the sound repair. Begin its accessible name with FX OFF, FX ON or FX 0% as displayed, followed by the effect volume. Test the actual role and rendered label after restart. [Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) informed the map announcement. Browsing a world leaves the save and unlock state intact.
- [Minimum contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) informed a 4.5 to 1 floor for the tested text. Rumble & Tumble’s initial blue on indigo measured about 4.25. Lightening the accent to #b7d4ff raised the minimum sampled text pair in that theme to 5.31. Gradients use the lighter ink endpoint as a conservative reference. Headless checks cannot certify the full interface.

| World | Illustration and character |
|---|---|
| Silicone Street | High street shopfronts and a buzzing display |
| The Wiggly Wharf | A yacht and an unimpressed harbourmaster |
| Tea & Tremors | A steaming cuppa and dancing saucers |
| Batteries Not Included | A battery and a domestic power crisis |
| The Glitter Pit | A night out under the disco lights |
| The Bonk Borough | Civic business with a distinctly local flavour |
| Rumble & Tumble | A washing machine on an ambitious spin cycle |
| The Forbidden Drawer | A sticky drawer and the letting agent |
| The Golden Cabinet | A crown on loan and some very cross corgis |
| Final Form | A ringed planet and a launch from Slough |

The compact HUD repeats the destination badge. World finales name the next stop. Other levels mix place-specific punchlines with the existing jokes. No new resource loads, rewards, music or permissions.

## Why alter a handful of puzzles?

The [designer interview](https://www.pocketgamer.biz/crafting-candy-crushs-difficulty-blockers-level-design-ai-and-the-complexity-staircase/), [GDC coverage](https://mobilegamer.biz/how-king-defines-a-good-candy-crush-saga-level-and-why-it-constantly-prunes-the-bad-ones/) and [Playrix discussion](https://gameworldobserver.com/2019/09/27/playrix-levels-elements-match-3) supplied a design hypothesis. Vary the challenges, teach a clear goal and look for routes without boosters. The move bands are Jay’s provisional guidance. A five-move anecdote on an unknown build cannot establish a failure rate.

- On 100 tuning attempts per level from 2125000, L17/21/25 at six specials including three crafted on the swap gave 43/49/52 beginner wins and 2/7/7 hint wins within five. Simply reducing the total to five raised those to 53/63/63 and 11/12/17. Requiring four deliberate crafts out of five gave 52/60/60 and 6/7/7. Try the latter on L17 and L25 with explicit text. Keep L21 as the world entrance challenge and L65 as a later comparison. Jay retains the final balance call.
- On 200 tuning attempts from 2125000, Marquee gave 74 beginner wins on L40 versus 43 with Waist. L92 Waist with a smaller wrapper goal gave 169 hint wins versus 156 on Marquee. For L151, 164, 172 and 180 reduce the direct requirement to three, review shape and budget together and measure the complete puzzle. The tests do not isolate a causal effect for each parameter.
- Preserve the seven Duets, deliberate links and honest first-wave accounting. Every attempt has a fixed visible goal. No minimum turn count, booster dependency, adaptive odds or refill changes. Leave legitimate early special combinations intact. The broad comparison, independent developer holdouts, short paths and remaining concerns are in QA-ROUND19.md and R19-profiles.csv. Human play and independent R19 review remain outstanding.
