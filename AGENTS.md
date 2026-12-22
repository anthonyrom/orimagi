# Orimagi

These notes are for coding agents that work with this repository.

## Adapting Orimagi to a home

Most people use Orimagi as a starting point for their own dashboard. Every home has other entities, devices and integrations, so help them take the parts they want and fit those to their home.

- Someone who comes from Orimagi changes `origami_` to `orimagi_` in the module names and options of their cards, as the changelog says. `custom:origami-...` cards and `origami_header: toggle` belong to other cards and keep their names.
- Before you write anything, read the README of the part they want, in its folder under `dashboard/`. For Bubble cards, also read the [module reference](bubble_card/README.md). Do not guess options.
- Every part works on its own. Take only the parts they ask for, with the helpers and scripts that those parts need.
- Build the way Orimagi does: Bubble Card's card types and the Orimagi modules first, then Home Assistant's own template sensors and scripts, and a new custom card only for a gap that nothing else can fill. Never use card-mod.
- Ask for their real entity IDs, and never invent one.
- Change only the cards they ask for, and remind them to keep a copy of their configuration before they paste anything.

## Working on Orimagi itself

Changes to Orimagi itself, such as its modules, theme, dashboard or docs in the anthonyrom/orimagi repository, follow [.github/MAINTAINING.md](.github/MAINTAINING.md). Read it completely before you change anything.
