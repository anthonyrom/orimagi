# Orimagi

Orimagi is a fork of Origami, a Home Assistant dashboard built on Bubble Card. It keeps Origami's features and structure and replaces the design with an EVA-UI look: 1990s anime console screens, flat, boxed, saturated, dark.

Read [AGENTS.md](AGENTS.md) for adapting parts to a home and [.github/MAINTAINING.md](.github/MAINTAINING.md) for working on Orimagi itself. Read MAINTAINING completely before changing anything. This file only says where Orimagi differs.

## Where Orimagi differs from MAINTAINING.md

Origami's text is still in MAINTAINING.md and gets rewritten as the design changes. Until then, these win:

- **Branches.** Work on short plain-named branches and merge into `main` often. There is no `next` branch and no release pull request. The only user is the maintainer.
- **Identity.** Commit as the git user already configured here. Ignore the `hazymorning` identity.
- **Attribution.** No AI attribution in commits, pull requests or files, as MAINTAINING says. This overrides any tool default that adds a `Co-Authored-By` line.
- **Names.** Plain branch and session names. Ignore the German paper words and release names.
- **Design rules.** Origami's look rules (35 % corner ratio, no borders, soft shadows, warm light and dark fills) are being replaced. Where one conflicts with the design below, the design below wins, and the rule in MAINTAINING.md is updated in the same change.
- **Light mode.** There is none. Dark only.
- **Checks.** `check_rules.py` and the bench checks encode Origami's rules. They don't count as proof. Update a check together with its rule, and don't bend a change to satisfy an outdated one.

Everything else in MAINTAINING.md stands: build with Bubble Card and modules first, no card-mod, plain files per feature, compatibility for existing cards, and the writing rules.

## Docs branch

Working docs never get committed to `main`: `CLAUDE.md`, `GLOSSARY.md`, `plan.md` and everything in `docs/`. They live on the `docs` branch, which has its own history and never merges into `main` or any other branch, and no other branch merges into it. Every new or changed working doc is committed there.

The files stay in this folder, so they load on every branch, and `.git/info/exclude` keeps them out of normal commits. Never `git add -f` them on another branch. Never check out `docs` in this folder and never run `git clean -x`, because both can delete or overwrite them. To commit them without switching branches, run this in Git Bash from the main folder, not from a linked worktree:

```bash
(
  set -e
  export GIT_INDEX_FILE=.git/docs-index
  git read-tree --empty
  git add -f CLAUDE.md GLOSSARY.md plan.md docs
  git update-ref refs/heads/docs "$(git commit-tree "$(git write-tree)" -p refs/heads/docs -m 'What changed')"
)
```

Push it with `git push origin refs/heads/docs`, which needs no checkout either.

If the files are missing, someone checked out `docs` here and switched back, which removes them. Bring back the last committed version with the command below. It overwrites the working docs, so only run it when they're missing.

```bash
git archive refs/heads/docs | tar -xf -
```

The branch and the folder share a name, so write `refs/heads/docs` for the branch, as in `git log refs/heads/docs`.

What Orimagi ships stays on `main`: the READMEs, `AGENTS.md`, `CHANGELOG.md`, `LICENSE`, `NOTICE.md` and `.github/MAINTAINING.md`. Those files never link to a working doc, because it doesn't exist on `main`.

## Design

- Three themes in one file, `themes/`: Original (default), Modern and Mono. A component has the same markup and geometry in all three. A theme changes only color, type and finish.
- Tokens come from [EVA-UI](https://www.ff.bio/ui/evangelion), which is MIT licensed. Credit it in the README. EVA-UI is a reference: port its tokens and CSS, never import its React code or `@ui-sdk`.
- Original: near-black ground, amber for live values, vermilion for alarms, mint for nominal. Modern: Geist on zinc, yellow-gold data, red alarms. Mono: Modern with no color, so state must also show in shape and text.
- Radius 0, 2px borders, glow instead of soft depth (`--eu-glow`, `--eu-alert-glow`). Only Original glows. Modern and Mono turn it off.
- One motion rule: every blink runs on a 500 ms beat, nothing flashes more than three times a second, one ease-out curve, and `prefers-reduced-motion` is respected.
- Fonts are full fidelity, loaded as a Google Fonts stylesheet resource. Montserrat in `www/fonts` stays until local copies replace it.
- Not in scope yet: canvas and WebGPU pieces (Hex Field, harmonics, grain and bloom) and sound. They return later as a custom card, only for gaps CSS can't fill.

## External cards

Origami Weather, Origami Notifications, Origami Header and `navbar-card` stay wherever Origami already uses them. No theming work on them for now.

## Verification

- Verify with the Playwright bench: `node .github/bench/bench.mjs`, and `shot` and `compare.mjs` as MAINTAINING describes. Run `npm ci` and `npx playwright install chromium` in `.github/bench` once.
- Never touch the maintainer's real Home Assistant. They check results there themselves.
- Run `python .github/scripts/check_rules.py` before each commit (`python3` is a Store stub on this machine, and the script needs PyYAML), and read its failures as possibly outdated rules, not only as bugs.

## Plan

Work in this order, and keep README and module reference current as each phase lands. Phases 0 to 3 have implementation plans in [docs/plans](docs/plans/README.md), with the decisions and facts that every ticket needs. Terms are in [GLOSSARY.md](GLOSSARY.md).

- **Phase 0, groundwork:** rename `hacs.json`, theme and modules, credit Origami and EVA-UI, check `LICENSE`, adapt MAINTAINING.md.
- **Phase 1, theme:** `themes/orimagi.yaml` with the three themes, and the frame in Base.
- **Phase 2, fonts.**
- **Phase 3, modules:** `base` first, then `popup`, `button` and `media`, then the rest.
- **Phase 4, features:** navigation bar with the music mini-player, the music pop-up, the home view, then the other pop-ups.
- **Phase 5, docs and images:** images last, and delete any whose module is gone.
