# Phase 0: Groundwork

Read the [decisions, facts and ticket rules](README.md) first.

**Goal:** everything is named Orimagi, looks exactly as before, and the checks run clean. No design change.

## 0.1 Baseline

Commit the pending `hacs.json` change, and nothing else. The working docs belong on the `docs` branch, as `CLAUDE.md` says. Save `bench.mjs shot sheet.yaml` output outside the repo for 0.2.

## 0.2 Rename

Do it with one script, in one commit, using `git mv`.
- Module names: only `origami_` followed by base, button, climate, fan, graph, header, media, popup, slider, table or tiles. Titles become `Orimagi • …`.
- Internals: `globalThis.__origami*`, `origami-*` keyframes, the prefix tests in Base line 117, `checks.js` lines 13, 63 and 128, `check_rules.py` line 227, and the names in `options.py`, `sheet.yaml` and the image scenarios.
- Theme: `themes/origami.yaml` to `themes/orimagi.yaml`, key `Orimagi`, plus `bench.mjs:72`, `page.js:46` and `compare.mjs:41`.
- Keep `_org` and `--org-*`. They're internal and still fit.
- **Don't rename** external things: `custom:origami-*` cards, the `origami_weather` repository link, and `--origami-*` variables in the greeting and weather cards.
- Done when the new screenshots are byte-identical to 0.1, and a card using old modules beside one using new modules renders correctly on one page.

## 0.3 Links

Point `hazymorning/origami` URLs to `anthonyrom/orimagi` in the READMEs, jsDelivr links, `bench.mjs`, `compare.mjs` and `check_rules.py`. Links that credit Origami and links to its external cards stay.

## 0.4 Credits

`LICENSE` stays AGPL-3.0. Add `NOTICE.md`: a modified fork of Origami, EVA-UI's tokens and styles under MIT with its license text, and the fonts under OFL. Add a short credits section to the README. Take EVA-UI's copyright line from its source, and don't invent one if it has none.

## 0.5 Docs and rules

Rewrite `MAINTAINING.md` for Orimagi: remove the upstream identity, German paper names, Headquarters, `next` and release steps. Mark the look rules "replaced in phases 1 to 3". Restart the changelog and drop the badge check. Update `AGENTS.md` and the README intro, including line 18.
