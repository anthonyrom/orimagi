# Phase 1: Theme

Read the [decisions, facts and ticket rules](README.md) first.

**Goal:** `themes/orimagi.yaml` holds three dark themes, every existing token resolves to an EVA-UI value, and cards have their frame.

## 1.1 Bench by theme

Do this first.
- Replace `--modes light,dark` with `--themes original,modern,mono`, default all three, in `bench.mjs` and `compare.mjs`. Always dark. Files are named `<id>-<theme>.png`.
- Expand `<<` merges. Remove light mode from the page and `page.js`.
- `compare.mjs --ref` only needs to support commits from this ticket on.
- `make.py` and `hero.mjs` rely on light and dark pairs. They stay broken until the image phase, so say that at the top of `make.py`.

## 1.2 Theme file

Structure:

```yaml
Orimagi Original:
  <<: &shared
    radius-ratio: '0'
    # every token that is the same, or that refers to an --eu-* token
  eu-bg: '#060405'
  # this theme's eu-*, hex colors and fonts
  modes:
    dark: {}
Orimagi Modern:
  <<: *shared
```

Per-theme values, in the order Original / Modern / Mono:
- `eu-bg`: `#060405` / `#09090b` / `#0a0a0a`
- `eu-surface` (cards): `#0b0607` / `#18181b` / `#171717`
- `eu-surface-2` (raised): `#12090a` / `#27272a` / `#212121`
- `eu-accent`: `#f08724` / `#d5b465` / `#e9e9e9`
- `eu-accent-ink`: `#060405` / `#09090b` / `#0a0a0a`
- `eu-ink`: `#f4e8dc` / `#fafafa` / `#ffffff`
- `eu-muted`: `rgba(244, 232, 220, 0.62)` / `#9f9fa9` / `#a1a1a1`
- `eu-border`: `rgba(240, 135, 36, 0.5)` / `rgba(255, 255, 255, 0.15)` / `rgba(255, 255, 255, 0.16)`
- `eu-border-soft`: `rgba(240, 135, 36, 0.24)` / `rgba(255, 255, 255, 0.1)` / the same
- `eu-mint` (nominal): `#5ee39b` / `#9f9fa9` / `#9c9c9c`
- `eu-on` (new, switch on): `#5ee39b` / `#d5b465` / `#ffffff`
- `eu-alert`: `#e31c18` / `#e0361c` / `#ffffff`
- `eu-blue`: `#4c96ff` / `#8f9bdc` / `#b4b4b4`. Modern and Mono use EVA-UI's lit blue, since the plain one has only 3.6 and 4.2 contrast on a card.
- `eu-glow`: `0 0 12px rgba(240, 135, 36, 0.42)` / `0 0 #0000` / `0 0 #0000`
- `eu-alert-glow`: `0 0 14px rgba(227, 28, 24, 0.55)` / `0 0 #0000` / `0 0 #0000`

Use `0 0 #0000`, not `none`, because modules put these in shadow lists.

Shared mapping:
- Page, dashboard and pop-up backgrounds use `eu-bg`. Cards use `eu-surface`. Text uses `eu-ink` and `eu-muted`.
- `border-color` is `eu-border`, `track-color` and lines are `eu-border-soft`. New `frame-width: 2px`. `border-width` stays 0 and `card-ring` stays empty, so nothing is drawn twice.
- `fill-subtle`, `fill-strong` and `fill-loud` mix from `eu-accent`. `fill-active` is `eu-accent` with `text-color-active: eu-accent-ink`. `toggle-on` is `eu-on`.
- `card-shadow` and `chip-shadow` are empty. `shadow-elevated` and `shadow-sheet` are `eu-glow` in Original and a plain dark drop shadow in Modern and Mono, so they're per-theme.
- All radius tokens are 0, including Home Assistant's `ha-border-radius-*`.
- `ease-standard: cubic-bezier(0.23, 1, 0.32, 1)`, durations 120, 160 and 200ms, `press-scale: 0.97`, new `eu-beat: 500ms`. Blurs are `none`.
- Every variable in the old theme stays defined, except the "Kept for 2.0" block. The external cards read some of them.

Named colors, as hex in each theme:
- Original: amber and orange `#f08724`, deep-orange `#ff7a14`, yellow and lime `#f8ee18`, red `#e31c18`, all greens and teal `#5ee39b`, light-blue and cyan `#7cc0ff`, blue, indigo, purples and pink `#4c96ff`.
- Modern: warm colors `#d5b465`, red `#e0361c`, greens and greys `#9f9fa9`, blues and purples `#8f9bdc`.
- Mono: every color is a grey, with at least three clear steps for active, second series and inactive.
- `state-active-color` is `eu-on`, so an active device never looks grey in Modern.

## 1.3 Frame

The one module change in this phase, in Base. The reason is in the [frame ADR](../adr/0001-frame-on-the-background-layer.md).
- Draw it on `ha-card .bubble-background::after`: `position: absolute; inset: 0; border: var(--frame-width) solid var(--border-color); pointer-events: none`.
- Joined cards: no bottom edge on the first, no top or bottom edge on a middle one, no top edge on the last.
- Frameless cards have none. Tile and gray cards use `eu-border-soft`.
- Set `--bubble-border: none` (Base line 1251).
- Check that cover art stays under the frame and that the frame doesn't fade with the background's opacity.

## 1.4 Rules and checks

- `checks.js:5`: a radius of 0 is valid. Corners: everything is square, and the exceptions are only those still open for Phase 3, each listed by name.
- Depth rule becomes the frame rule: cards have a 2px frame, keys don't cast shadows, only what floats above the page may glow or cast one. Update "depth", "pop-up shadows" and "mini pop-ups".
- New check "same shape": frames, icons, keys, switches and tracks have the same height, and the same distance from the card's edge, in all three themes. Leave text widths out.
- New rule in `check_rules.py`: three themes exist, none has `light`, shared and own keys don't overlap, all three have the same keys, and the listed colors are hex.

## 1.5 README

Update the theme setup and "Change the colors", remove light and dark, and set `hacs.json` to `2025.9.0`.

**Done when** all three themes pass, no `var()` used by a module or part is undefined, and the maintainer has looked at the theme in Home Assistant, including a phone set to light mode.
