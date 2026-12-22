# Phase 3: Modules

Read the [decisions, facts and ticket rules](README.md) first.

**Goal:** all eleven modules look like EVA-UI in all three themes, with every option and existing card working as before.

**Order:** 3.1 Base alone and first. Then 3.2 Popup, 3.3 Button and 3.4 Media. Then Slider, Header, Tiles, Table and Graph, which can run in parallel. Climate and Fan last. Line numbers are from today's files and shift after the rename.

For each module: compare with the EVA-UI component named below, restyle with tokens only, don't change options or template logic, add an example to `sheet.yaml` if a state isn't covered, then rewrite its look rules.

## 3.1 Base

EVA-UI: card, badge, switch, slider, select.

- Slider: fill `eu-accent` with `eu-glow`, mark `eu-ink`, track `fill-subtle` with a soft 2px inner edge. Replace the 4px corners (lines 1197 to 1206) with 0. Rewrite "neutral sliders" as "live sliders": the fill is the accent in every theme, also for a light.
- Switch: square track and thumb instead of the pill (line 1631). Off is a frame and a muted thumb, on is an `eu-on` frame and thumb over a light tint. The thumb's side also shows the state, which Mono needs.
- Keys: flat fill, square. Filled keys use `fill-active`. Trays get a soft frame.
- Dropdown menu: accent frame, `eu-glow`, chosen row in accent text on `eu-surface-2`.
- Group badge (line 1331): square, with its cut-out gap square too. The "badge gap" check changes with it.
- Values use the readout tokens. Labels under values use the label tokens.
- Transitions: replace `ease` and `ease-in` with `--ease-standard`. Every animation gets a `prefers-reduced-motion` rule.
- Add a shared `alert` look for alarms, `eu-alert` frame with `eu-alert-glow`, only if a module already has a state that needs it. Vermilion on a card has 4.3 contrast, so use it for icons, frames and bold or large text, never small regular text.

## 3.2 Popup

EVA-UI: dialog, popover.

- Pop-up: frame in `eu-border`, on the top edge only while it's a sheet and on all sides as a dialog. Mini pop-ups: accent frame and `shadow-elevated`.
- Dimmed backdrop at 84 % of `eu-bg`, no blur by default. A card's own `backdrop_blur` still works.
- Title in label type and accent. Square close button. Keep the slide and scroll logic untouched.

## 3.3 Button

EVA-UI: button, segmented control, toggle.

- Keys: 2px frame in `eu-border`. An active one is a solid accent fill with accent ink. The outlined kind already uses an inset line, so reuse that.
- Segmented bar: one frame around it, 2px dividers, active segment fills its cell edge to edge. Set the active layer's inset to 0.
- Frames are inset, so no key changes size. Labels use label type.

## 3.4 Media

EVA-UI: button, progress.

- Play key becomes a square. The round progress ring (`.org-ring`) becomes a square outline that fills around it: a `rect` with `pathLength="1"` in place of the `circle`, driven by the same value.
- Keep `--org-play` and `--org-play-ring`, so "play key" still holds. Cover art square, with a frame.

## 3.5 Slider

EVA-UI: slider, progress.

- **Known bug at radius 0:** values and names use the corner radius as their padding (lines 124, 175, 261 and 278), so they touch the track's edge. Give them `--ha-space-3`. Add a check that text is at least 8px from the track's end.
- Rows and the standalone slider take Base's track and fill.

## 3.6 Header

EVA-UI: panel head.

- Label type, chips square with a soft frame, one accent mark before the title only if it adds no width. Keep the spacing above and below headings from `MAINTAINING.md`.

## 3.7 Tiles

EVA-UI: toggle group, checkbox rows.

- Soft frame per tile, accent or `eu-on` frame while active. Dividers 2px in `eu-border-soft`. Plus, check and switch signs keep their distinct shapes.

## 3.8 Table

EVA-UI: table.

- Head row in label type and accent on `eu-surface-2` with a 2px line below. Cells in readout type. The corner masks at lines 281 and 288 do nothing at radius 0, so remove them and check that the fixed first column still covers scrolled cells.

## 3.9 Graph

EVA-UI: line, bar and area chart.

- First line `eu-accent`, second `eu-blue`, third `eu-muted`. The dashes and dots stay, since Mono depends on them. Square line ends and joins, and a soft grid.
- Replace the 14 fixed temperature colors (lines 728 and 729) with tokens `temp-1` to `temp-5`: blue, light blue, mint, amber, orange. Mono goes from dark to light grey. In Celsius, they start at the lowest value, 15, 18.5, 24 and 28. Keep the Fahrenheit conversion. The tokens belong to the theme file, so this ticket adds them there.
- Heating and cooling blocks use the state colors. A card's own colors still win.

## 3.10 Climate and Fan

Colors come from the theme, so expect only naming and description work. Fan's spin stays and already respects reduced motion.

## 3.11 Final pass

- The corners check has no exceptions left. Decide the few real dots (12px state dots) as squares too.
- New check "Mono states": in Mono, on and off differ by more than color, in fill, frame, position, icon or text, for switches, keys, tiles and segments.
- New check "motion": no loop is faster than 3 flashes a second, and nothing loops under reduced motion except the loading spinner, which stands still.
- Run `options.py` scenarios in all three themes, compared with the end of Phase 2. Every size difference must be one planned here.
- Finish `bubble_card/README.md` and the look rules in `MAINTAINING.md`. No "replaced later" notes remain.

**Done when** the bench passes in all three themes, every module option renders without errors, no literal color is left in a module, and the maintainer has seen the modules in Home Assistant.
