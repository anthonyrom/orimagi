# Orimagi project plan

Goal: turn the Origami fork into Orimagi, a Bubble Card dashboard with an EVA-UI look (1990s anime console). Same features, same Home Assistant best practices, new design.

Phases 0 to 3 are worked out in [docs/plans](docs/plans/README.md), and those docs win where this outline differs.

## Decisions so far
- Keep every feature, module, image, font and weather art for now. Remove only what becomes orphaned.
- Dark only. Three themes in one theme file: Original (default), Modern, Mono.
- Library is a reference, not a dependency. Port its tokens and CSS, skip its React and `@ui-sdk` layer.
- Full font fidelity from day one. Telemetry widgets (Hex Field, charts, system map) come later.
- Verify with the Playwright bench only. The real Home Assistant is evaluated by the user and never touched.
- Rules: `MAINTAINING.md` stays the base. Commits use the user's identity, no AI attribution, plain branch names.

## Phase 0: Groundwork
- Write the project `CLAUDE.md` and adapt `MAINTAINING.md`: drop the upstream identity, German paper names and "Headquarters".
- Rename `hacs.json`, the theme file and the module names.
- Credit Origami and EVA-UI (MIT) and check `LICENSE`.
- Strip the check rules, CHANGELOG and light mode.

## Phase 1: Theme
- Build `themes/orimagi.yaml` from the `--eu-*` tokens, three named themes.
- Square corners (radius ratio 0), 2px borders, glow shadows instead of soft depth.
- Confirm how Home Assistant handles a dark-only theme.

## Phase 2: Fonts
- Load all nine families as a Google Fonts stylesheet resource, with kanji and per-theme font remapping.
- Keep Montserrat in `www/fonts` until local copies replace it.

## Phase 3: Modules
- Restyle `base` first, then `popup`, `button` and `media`, then the rest.
- Replace the old design rules in `MAINTAINING.md` as each one changes.
- Update the bench checks with the rules. The old checks are not proof.

## Phase 4: Features
- Navigation bar with the music mini-player, then the music pop-up.
- Home view, then the other pop-ups.
- Re-theme `navbar-card`. Audit the weather, notifications and header cards: re-theme if possible, otherwise keep them as they are.

## Phase 5: Docs and images
- README and module reference updated alongside each phase.
- Screenshots regenerated late. Delete images whose modules are gone.

## Later
- Telemetry widgets as a custom card, only for gaps CSS can't fill.
- Local font files.

## Resolved
- Branch flow: merge iteratively into `main`. No `next`, no release pull request. There are no users but the maintainer.
- External cards: no theming work. Keep them where Origami already uses them.
- Dark-only behavior in Home Assistant: works from 2025.9 on, with only `modes.dark` in the theme.
- Radius 0 reaching every module: nearly everywhere. Phase 3 lists what stays round.
