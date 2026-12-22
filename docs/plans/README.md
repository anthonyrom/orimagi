# Implementation plans

For the agent that writes tickets and the agents that build them. Read this file first, then the doc of the phase. Terms are in the [glossary](../../GLOSSARY.md).

1. [Phase 0: Groundwork](phase-0-groundwork.md). Names, links, credits and rules. The look doesn't change.
2. [Phase 1: Theme](phase-1-theme.md). Three dark themes and the frame.
3. [Phase 2: Fonts](phase-2-fonts.md). One stylesheet and the type tokens.
4. [Phase 3: Modules](phase-3-modules.md). All eleven modules in the new look.

Each phase needs the one before it. Phases 4 and 5 are outlined in [plan.md](../../plan.md) and have no doc yet. Numbered items such as 1.2 are the units to cut tickets from, and an item can become several tickets. Within a phase they run in order, unless its doc says otherwise.

## Decisions

Approved by the maintainer on 2026-12-22. A ticket never reopens one of these on its own.

1. **Theme names** are `Orimagi Original`, `Orimagi Modern` and `Orimagi Mono`, so they sit together in Home Assistant's list. The README recommends Original.
2. **Modules are renamed fully:** `origami_*` becomes `orimagi_*` in file names, keys, card options and docs. Cards on the real dashboard need the new names. From reading Base, old and new modules can stay installed side by side, because each Base only acts on its own prefix. A Phase 0 ticket proves it.
3. **Sliders become colored.** Origami forbids it, but EVA-UI's fill is the live-value color. Fill is `--eu-accent` for every slider, never the lamp's own color.
4. **"On" for a switch is mint** in Original, yellow in Modern, white in Mono. A selected or active key is a solid accent fill.
5. **Modern and Mono keep the 2px frame**, in white at 15 and 16 %. EVA-UI draws their cards without one, but `CLAUDE.md` asks for 2px borders and the same geometry everywhere.
6. **Modern has no glow either.** EVA-UI sets its CSS glow to `none` and gets bloom from WebGPU, which is out of scope. Only Original glows.
7. **Heating is orange `#ff7a14`, not vermilion.** Red is kept for alarms.
8. **No kanji in the modules.** The font is loaded and has a token, but where kanji appears is a Phase 4 choice.
9. **Uppercase, tracked type** only on headings, tabs, table heads and key labels. Entity names, media titles and values keep their case.
10. **Minimum Home Assistant becomes 2025.9.** Earlier versions don't force dark for a dark-only theme.
11. **No release numbers for now.** The changelog restarts with "Next release" and a link to Origami's history, and the release badge goes. HACS installs from `main` while there are no releases.

## Shared facts

Checked on 2026-12-22 against the source, or in a scratch clone with the bench.

- **Dark only works.** If a theme has `modes.dark` and no `modes.light`, Home Assistant forces dark (`themes-mixin.ts`, in frontend 20250827 and later, missing in 20250811). A theme set on one view or card skips that step, so every token goes at the theme's top level and `modes` holds only `dark: {}`.
- **One file, three themes works.** Home Assistant's loader supports `<<: *anchor`, but logs a duplicate-key warning when a theme overrides a merged key. So shared and per-theme keys must never overlap.
- **Hex matters.** Home Assistant builds `rgb-*` and its primary palette only from literal hex. `primary-color`, `accent-color` and all named colors must be hex in each theme, not `var()`.
- **Radius 0 reaches nearly everything** through `ha-card-border-radius: 0px`, `radius-ratio: 0` and `radius-circle: 0px`. Use `0px` for lengths, because `calc()` rejects a bare 0. What stays round is listed in Phase 3.
- **Two ways to draw the 2px frame fail:**
  - A real border (`--border-width: 2px`) moves row ends and covers from 16 to 18px and breaks joined cards.
  - An inset shadow on `.bubble-container` (`--card-ring`) keeps the sizes but is hidden behind Bubble Card's background layer.
- **What works:** a border on `ha-card .bubble-background::after`. All sizes stay, joined cards can drop their inner edges, and `::before` stays free for cover art.
- **Bench baseline is green.** With radius 0 and that frame, the only failures are "joined cards" and "mini pop-ups". Causes: `checks.js:5` reads a radius of 0 as missing (`|| 22`), and one check expects a shadow.
- **`check_rules.py` baseline has 1 failure:** `README.md:18` says "Your". It also fails on any tracked file that contains the name `CLAUDE.md`, so files on `main` don't mention it.
- **Google's stylesheet for all nine families loads**, and includes the kanji ranges for Shippori Mincho B1.
- **This machine:** `python3` is a Microsoft Store stub, so use `python`, after `python -m pip install pyyaml`. In this clone `gh` resolves to the upstream repo, so always pass `-R anthonyrom/orimagi`.
- **EVA-UI source:** `https://www.ff.bio/r/eva-<component>.json` has the files. The base styles are `evangelion.css` and `evangelion-themes.css`. Don't commit copies.

## Rules for every ticket

- Read `CLAUDE.md`, `MAINTAINING.md` and the phase doc first. Short plain branch, one-line commit, no attribution, merge to `main`.
- Changes to `CLAUDE.md`, `GLOSSARY.md`, `plan.md` or `docs/` go only to the `docs` branch, with the commands in `CLAUDE.md`. Never put them in a ticket's branch.
- Done means: `node .github/bench/bench.mjs` passes in all three themes (from 1.1 on, before that in the one theme there is), `python .github/scripts/check_rules.py` passes, and screenshots of all three were looked at.
- A changed rule changes in the same commit in `MAINTAINING.md`, in `checks.js` or `check_rules.py`, and in the example in `sheet.yaml`. Never loosen a check just to pass.
- A module change bumps its version and updates its description, `bubble_card/README.md` and the changelog.
- Modules contain no theme names and no literal colors. If two themes need a different look, that's a token.
- Never touch the real Home Assistant.

## Left for later phases

- Parts under `dashboard/` keep their own styles: the round TV remote, navigation bar badges, scene gradients and the greeting's 10px corner. They'll look partly unfinished after Phase 3.
- README images show the old look until the image phase.
- Canvas pieces, sound, local font files and theming of the external cards.

## Risks

- The frame relies on Bubble Card's `.bubble-background` layer. Pin the tested version (3.4.3) in the docs and let the bench catch changes.
- The bench replaces Home Assistant's own elements with stand-ins. Native dialogs, the sidebar and forced dark can only be confirmed by the maintainer, at the end of Phases 1 and 3.
- Collapsing 21 named colors to about eight means Home Assistant labels and areas that rely on color will look alike, most of all in Mono.
