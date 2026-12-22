# Maintaining Orimagi

These rules are for work on Orimagi itself: its modules, theme, dashboard and docs in the anthonyrom/orimagi repository. Orimagi is a fork of [Origami](https://github.com/hazymorning/origami). They hold what the code alone does not show, and coding agents follow them too.

## The idea

Orimagi builds on what Home Assistant already offers and does things the Home Assistant way: cards, helpers, scripts, templates and themes, with Bubble Card's features on top. It is the opposite of a dashboard that comes as one large script that does everything. Every part is modular and general, so people can take the music pop-up, keep their own approach for everything else and still have parts that fit together.

- Prefer a clean solution with what Home Assistant and Bubble Card offer over a workaround.
- Fix a look where it comes from, such as the icon or the size token. A rule that singles out one icon, card or state, such as by its name, is a patch and never goes in.
- Every part works on its own and says what it needs.
- Less is more. A feature never adds a new sensor, helper or script while Bubble Card, the modules or a template in the card itself can do it, even with a few more sub-buttons or a little JavaScript in the card. A tap that needs a value from a template becomes one sub-button for each value, each with its own fixed action, shown or hidden by `hidden`. Only when there is no other way does an existing sensor or script grow, and a new one comes last.

## For everyone

This rule comes first. Orimagi is for every home, and every home has other entities, devices and integrations. Almost all of the dashboard is general: a greeting, a weather card or a pop-up that lists favorites fits any home. What differs from home to home are the details, such as the entities, the favorites in a list or the words of a greeting.

- Separate what makes a feature work from one home's details. The repository has the general part, with plain defaults where the user's setup has personal details, such as English greetings instead of the user's own words.
- A real setup is the starting point, not the spec. Each part is checked for what can be simpler, sturdier or more general, and the better version goes into the repository.
- Modules stay general. They contain no entity names, special cases or logic for one home. Where homes differ, an option covers it.
- Every feature stands on its own, so people take only what they use. A feature is a card or a pop-up and the few parts it needs. Nothing bundles several features into one install, and nothing puts parts into a home that it does not use.
- Entities appear only in a feature's card YAML, where people replace them with their own. Scripts take entities as fields from the card, so they work without edits. Logic that a card can compute in its `${ }` templates stays in the card instead of a template sensor.
- A feature's folder holds plain files, and each one goes into one place in Home Assistant's UI: the card or pop-up YAML into the dashboard, a script into the script editor and an automation into the automation editor. Helpers are created under Settings, Helpers, and the README part says the type, name and options of each one, so its entity ID matches the card. Nothing comes as a package, because a package hides what it creates and can't know a home's entities. Each script stays short and easy to read, change and debug, and a script full of one home's edge cases does not belong there.

## Repository layout

- The theme, the font and the modules are the core that every user installs.
- Each feature has its own folder under `dashboard/`, such as `dashboard/vacuum/`, with its card or pop-up YAML, one file for each script or automation it needs, and a README with its steps.
- There is no file with the whole dashboard, because it cannot work anywhere without replacing every entity and installing every feature's parts. A short section shows how the features are arranged on the page.

## README

The README is the main documentation, and in the end it is what people get from Orimagi, so its standard is the highest in the repository. Most readers are beginners who scroll through it and pick the parts they like. It holds only what they need to get a part working, in the simplest form that works: a short step instead of an explanation, and a list instead of a paragraph. It has to feel light, explain each thing once and read smoothly: honest and reduced to what's needed, never like marketing or a manual. Text that doesn't meet this standard doesn't go in.

- It's light. The main README is a gallery: each part is its name, its image and one short line about it, which ends with a **More** link to the part's folder. The home view is one image of the page on a phone, with its parts as a list below it, where each part's name is the link to its folder, and the menu and every pop-up get an image of their own. The name itself is plain text. The line says what the part is for, the way someone would describe it, not what its code shows. It leaves out layout details and the cards a part needs, because the part's README has them, unless a card is the reason the part exists, as for the menu. The line isn't a copy of the first sentence in the part's README. The README in that folder has the part's steps, next to its files. Anything else in the main README, such as troubleshooting, sits in one folded `<details>` block, so people open what they want on purpose.
- Orimagi's idea is said once, in the intro of the main README, which may sound personal: it tells where Orimagi comes from. The parts, the other sections and the module reference don't repeat it. The intro follows the maintainer's draft and changes only when the maintainer asks. The folded block How Orimagi is built under More gives the order that every part's pieces follow, and other places link there instead of repeating it.
- The README starts with the headline `# ◪ Orimagi`, followed by the intro and the hero, without badges. The hero's `picture` stands on its own, because GitHub turns an image inside a paragraph into a link, and then the `picture` no longer switches to dark.
- A step never assumes a fresh install. Many people already have HACS, Bubble Card or a themes folder, so a step says what to check or update instead, and Bubble Card and the community cards get credit where they come up.
- Every part's README has the same sections in the same order: its name, an image for each example and what it's for, then Requirements, Setup, Optional if the part has optional pieces, and Entities. Requirements lists only what has to be installed or exist already, such as modules, integrations, cards and devices. Setup has numbered steps for what the part needs and nothing else. Each optional piece gets one entry under Optional, with what it adds, the helper or script it needs and what to delete without it. Entities says what each example entity is used for. `check_rules.py` checks the sections, that nothing optional stands under Requirements or Setup, and that the modules match the files.
- A part whose Setup has long steps, such as a helper with a template, puts each step in a folded block whose title says what to do, such as **Create the speaker helper**, so the steps first read as a short list. Titles in a row of folded blocks share one form, with numbers on all of them or on none.
- A part's files work with only the steps under Setup, so a piece that is left out never hides or breaks the part.
- A part's README is written for the reader's home, not for the example's. Every step that only matters with a certain device or feature, such as a thermostat's script, a light group or window contacts, belongs to that piece's entry under Optional, which starts with its condition, such as "For a room with a thermostat". Setup holds only the steps that every home needs. A part made of blocks, such as the room pop-up, gives each block an entry with what it's for and what it needs.
- Each step, explanation and term lives in one place, and other places link there. Setting up the theme, the font and Bubble Card, adding a module and adding a card or pop-up are explained once, under Get started in the main README.
- It's said in plain, natural words. A part's line says what the part is for, checked against its files, not how it's built. Steps are short commands, such as "Open Settings", and the text never talks to the reader as "you". A technical term only shows up where the reader has to type or find it.
- No step needs access to the `/config` folder when Home Assistant's UI can do it. A module is added in Bubble Card's editor and the font as a resource, and copying files is only mentioned for people who already work that way.
- A sentence stays only if a beginner would miss it. The image already shows what a part does, so the text doesn't describe it again, and it never says how something moves. History and reasons stay out, and how a module works inside belongs in the module reference.
- It's written for someone who runs Home Assistant but has never edited a dashboard in YAML. Each step is one action and says where to find it in Home Assistant. A term is explained the first time it comes up, or linked to Home Assistant's docs, and it keeps the same name everywhere.
- Each part's README says what it needs to work, such as cards, integrations, modules, helpers and scripts, with links to its files. No part depends on another one, except Get started.
- A setting that many people would want but few would look for gets a GitHub tip (`> [!TIP]`) of one or two sentences in the README of the part where it matters, or in the module reference, and never in the main README. The core setup under Get started has no folder of its own, so such a hint stands there as a quote that starts with a bold word, because GitHub doesn't show tips inside a folded block. Base's `words` for the long words of German or French is such a tip in the room pop-up's README. The repository's cards don't use such words themselves, because they belong to one language.
- A part's README is written from its files, never from its file names. Before writing, read what each card, script and helper does. The README says which pieces are optional and how to leave them out, why a script is there when Home Assistant seems to have an action for it, and what a home will most likely change, such as the buttons of a row. A part works with any device of its kind, so a brand or an integration in its files is named as the example's, not as a requirement.

The README is done when the rule checks pass and every claim matches the files. Then the maintainer reads it from top to bottom, and someone who doesn't know Orimagi sets up the core and one part with nothing but the README.

## Building

A new custom card is often the easiest path for an agent, but it is rarely the right one here. Home Assistant and Bubble Card should do as much as possible.

- Build with Bubble Card's card types and the Orimagi modules, the other cards that the dashboard already uses and Home Assistant's own features, such as template sensors and scripts. If Bubble cards need a new look or behavior, write or extend a module, even when a custom card would be faster.
- All modules follow one design logic. The theme's tokens and Base's sizes set every radius, gap, line and shadow, and `themes/orimagi.yaml` explains the corners, frames and glow. Everything is square, except the framed title and the status boxes of a bar or line chart, which are rounded as in EVA-UI, and the pills of the Thermostat card's dial. A module uses those instead of its own values, without fallbacks, because the modules need the theme, and the design checks measure the result.
- Padding, margins and offsets that people read, in YAML and in CSS, have all four values, such as `0 0 8px 0`, never the short forms with one value missing.
- Spacing follows the room pop-ups, which the maintainer set by hand. Cards stand 12 to 14 px apart. Above a heading, the space from the card before it to the heading's capitals is about 43 px, and below it, the space from the heading's baseline to its content is about 27 px, so the space above is 1.6 times the space below and the heading belongs to its content. The header card makes the space above a heading, so a card adds no space below itself, or the gap grows twice. Inside a box, the space around text is never smaller than the space inside it, and the eye reads text from its small letters, not its capitals. Measure every gap in the bench before showing an image, and compare it with these numbers.
- A slider is EVA-UI's: a 5px line in `eu-border-soft`, a fill in `eu-accent` in every theme, also for a light, and an 11 × 18px thumb framed in the accent and filled with the theme's `slider-mark`. A slider's name stands before the line in the accent, a value of its own stands above the line, and a value beside the slider stands after it, so none lies on the line. A tap on the name moves nothing. The names of sliders and switches are uppercase labels. A slider card without the Slider module keeps a tinted fill with an ink mark, because its icon and text lie on it. A color slider keeps Bubble Card's track with the same thumb. A state color belongs to the icon. The bench checks it, and Base's colors win over any module.
- A switch is EVA-UI's: a 44 × 24px frame with a 16px square thumb, in the theme's `switch-frame` and `switch-thumb`, and while on, a frame in `eu-on` with `switch-on-fill` and `switch-on-thumb`. Base, the Slider module's rows and a Tiles list draw it alike.
- Cards have a 2px frame, which Base draws over the card's background so it takes no space. It is soft on a tile, and joined cards leave out the edges where they meet. Keys cast no shadow. Only a live fill, an open menu, Button's primary and emergency variants and what floats above the page may glow, and only what floats may cast a shadow. The bench checks it.
- Button's variants and cards are EVA-UI's. Their colors are theme tokens, `btn-*`, `title-*`, `monolith-frame` and `chamber-*`, and a lit one differs by a fill, a second frame or a square, not by color alone. A card is at least 168 px tall.
- What is on differs from what is off by more than color, in position, sign, text or a contrast of at least 3:1, because Mono has no color. Nothing loops faster than 3 flashes a second, and nothing loops under reduced motion except the loading spinner, which stands still. The bench checks both.
- A theme sets color, type and finish, never shape or size. The three themes are dark only and share every other token, and a module never names a theme or a color of its own. The bench compares the sizes of the three with the same type, because each font has its own text widths, and `check_rules.py` checks the theme file.
- Every font that a theme names is in the one stylesheet URL under Add the font in the README, with Montserrat as the fallback. `check_rules.py` and the bench check it.
- Shared code lives in Base, and no module repeats what Base or another module already does. Less code keeps the dashboard fast.
- A module's defaults are its quiet version. Motion and decoration, such as a graph that draws itself in or a dot on a value, stay off until a card's option turns them on.
- An option that no part of the dashboard uses is not dead code. Every home and every taste is different, which is why the modules are this flexible, so such an option stays unless the maintainer drops it. Dead code is code that nothing can reach, such as a variable that nothing reads.
- Grouping speakers always uses the link icon, `mdi:link-variant`, as the badge of a group member does. Speaker icons stand for choosing a speaker, so a control that groups never uses one.
- A badge on an icon or a key stands in a gap that it cuts into what lies under it, as the navigation bar's badges and Media's group badge do. A ring in a color of its own never matches a cover or a tinted card behind it. The bench checks the group badge.
- Every pop-up has `popup_mode: adaptive-dialog` and `with_bottom_offset: true`. It's a sheet on a phone, with room for the navigation bar below its content, and opens in the middle of a wider screen without that room. Pop-ups leave `margin_top_desktop` empty, because Bubble Card uses it on every screen from 768 px wide, tablets and phones on their side too, and takes it twice from a pop-up in the middle of the screen. `check_rules.py` checks both.
- Custom cards like Origami Weather, Origami Notifications and the Collapsible, Phase plot, Stat tile, Thermostat and Waveform cards exist only for specific gaps that nothing else can fill. Before building a new one, explain to the user why the existing cards cannot do the job. Never use card-mod.
- Before changing a part, read its README section and, for Bubble cards, `bubble_card/README.md`. Do not guess options or entity IDs.

## Checks

Two checks keep the rules that a script can measure. Run them before each commit, and push only once both pass. CI runs them once for each pull request and on `main`, and fails when a rule breaks.

- `python3 .github/scripts/check_rules.py` checks for attribution, the three themes and their fonts, each module's basics, entity IDs in modules, card-mod, the pop-ups' mode and `margin_top_desktop`, the writing rules and the links in the READMEs, and lists the placeholder images. It takes a second.
- `node .github/bench/bench.mjs` renders example cards with the modules in each of the three themes in Chromium, with the fonts from the README's stylesheet, which it downloads once, and measures the design rules, such as corners, row ends, the end column and line widths. It takes a few seconds. Run `npm ci` and `npx playwright install chromium` in `.github/bench` once before.
- `node .github/bench/bench.mjs shot <scenario.yaml> <folder>` takes screenshots of any cards, such as the user's own, which stay outside the repository.
- `node .github/bench/compare.mjs [--ref <commit>] <scenario.yaml ...>` renders scenarios with the modules of a commit and with the working tree, and compares every element's style and the pixels. A change that should look the same, such as a cleanup, is done only when every render is the same. `python3 .github/bench/options.py <folder>` writes scenarios with every module option alone and in the pairs that interact, and the user's own cards belong in the comparison too.

A failing check means that the change breaks a rule. Fix the change, not the check. A check changes only with its rule, and a new design rule gets a check in `.github/bench/checks.js` and an example card in `.github/bench/sheet.yaml`.

## Compatibility

An update must keep every dashboard working that worked with the version before, without any edits to its cards. People copy the new modules and reload, and most of them never read the upgrade steps.

- Before a module change is merged, take screenshots of the user's own unchanged cards with the bench's `shot` mode and check them, not only the cards that were converted for the new version.
- A change that needs new YAML on existing cards needs a fallback in the modules. If no fallback is possible, the changelog's upgrade steps describe it.
- HACS updates the theme on its own, before the new modules and cards are copied. So the theme keeps every variable that the version before's cards and modules read. `compare.mjs` with that version as `--ref`, run in a worktree that has its modules and the new theme, shows what a HACS update alone changes.
- Base is a global module (`is_global: true`), because every other module needs it. Bubble Card runs it first on every card, so no card has to list it. Base must stay global, and it must keep doing nothing on cards without an Orimagi module.
- A module that needs Base checks `card._org.version` and fails with a clear message. Such a failure is a bug in the update, not something to fix in the user's cards.

## Names

The repository never names an assistant, a model or a tool. Branch names, session titles, commit messages, PR titles and the README stay short and plain.

## Writing

All text is written for people: short, plain English that sounds like a person wrote it. The docs that people read are smooth and honest, say only what's needed, give steps as short commands and never talk to the reader as "you". This applies to the README, the changelog, the module reference, module descriptions, the pull request and code comments.

- Say what something does or what changed, then stop. One line per change is usually enough.
- Use everyday words and short sentences. Contractions like doesn't are fine. Read the text as if out loud, and rewrite anything that sounds stiff or that nobody would say.
- Write the way someone tells a friend about their own project: plainly, and a little modest, such as "now finally feels somewhat finished". Name real things, such as one music card for multiple speakers, instead of praise, and say a goal as a goal, not as a claim that it's reached. No lines crafted for effect, such as "until one day it did" or "written down for other homes".
- A draft from the maintainer sets the voice and what to say. Keep both and make it shorter and smoother: merge sentences, leave out what's vague or already clear, and fix the facts. A draft is never used word for word, and never turned into another voice. Notes that only give context explain the background and don't turn into text.
- Say a message once. The same point in several places, such as Orimagi's idea or that a part works on its own, makes text sound generated.
- Vary how sentences start. Descriptions that all begin with the same verb, such as Shows or Sets, and sentences that keep starting with Orimagi read like a machine wrote them, and a short phrase often says more, such as "Scenes, all lamps at once, or each lamp on its own." Use "such as" sparingly, and "like" where it sounds more natural.
- No text about the text, such as `this section explains` or `the first three are`. Headings already say what follows.
- No buzzwords, tech slang, filler or metaphors, such as `seamless`, `under the hood`, `swap`, `squash a bug` or `simply`. `check_rules.py` has the full list.
- Leave out test logs, earlier attempts and measurements, unless the reader needs the number.
- When a text changes, rewrite it instead of adding to it.
- Short list items and colons are fine. Avoid dashes, semicolons, exclamation marks and the first person.
- A module's description has 50 words at most. It says what the module does, and the module reference in `bubble_card/README.md` holds the options and the details.
- Claims stay modest. A fix that couldn't be tried where the problem happens, such as on an iPhone, says that it should help, never that the problem is gone.
- Check every claim against the files before writing it. The entities are examples from one home, so say what is optional.

| Instead of | Write |
| --- | --- |
| Orimagi is a Home Assistant dashboard that took years to get right. It changed with daily use more often than anyone would care to count and never quite felt done, until one day it did. | Orimagi is a dashboard for Home Assistant. It has changed with daily use for many years and now finally feels somewhat finished. |
| Orimagi builds on what Home Assistant and Bubble Card already do well and adds as few parts as possible. | Most of the dashboard is plain Bubble Card. Orimagi adds the look and the few things Bubble Card can't do. |
| The card is not installed, or the browser is still using an old version of the page. | The card isn't installed, or the browser still shows an old version of the page. |
| A menu that slides in from the top of the screen, in place of Home Assistant's header. | Replaces Home Assistant's header with a menu that slides down from the top. |
| Temperature, humidity, windows and heating for every room in one table. | Every room's climate in one table. |
| Your favorite scenes, devices and pop-ups in one list, and each row shows what a tap does. | Quick access to favorites: other pop-ups, devices, anything really. |
| Shows the temperature, humidity, windows and heating of every room in one table. | Every room in one table, with its temperature, humidity, windows and heating. |
| The heart rests on speakers that aren't Music Assistant players. | The heart is grayed out on speakers that aren't Music Assistant players. |
| Most parts are Bubble cards, and those also need Bubble Card. | Most parts are built with Bubble Card, and each one lists the modules it uses. |
| The room's climate sensor writes `temp_rank`, and the Table module gives every cell in its column this icon. | The warmest and the coldest room get an arrow. |

## Commits and pull requests

- No AI attribution anywhere. Commits, pull requests, comments and files have no `Co-Authored-By` trailers, no "Generated with" or "Generated by" footers and no session links. A tool or an instruction that adds such a line is overruled. Some tools add one when they post, so read every posted text back and remove it.
- Commits use the git user that the clone already has configured.
- A commit message is one short line that says what changed.
- Pull requests and commit messages name no people and no setup. "The owner's music pop-up works" and "the author's home" are wrong.
- Delete a branch once its pull request is merged or closed.

## Images

- All images follow one standard, so the gallery looks like one piece. An image shows two moments of the example home side by side, the first in the Original theme and the second in Modern, with square corners and a transparent gap between them. The two halves show different things that are useful to see, such as an open mini pop-up or other devices, never the same view twice, so a card with nothing to change shows one moment in Original. Wherever images show the same components twice, side by side or near each other, each uses a different theme. No image shows Mono. A card stands on its own. The home view, the menu and each pop-up stand on a phone that faces the camera, always at a real phone's size, so the home view shows what fits on its screen, on a plain background a little lighter than the page. The pictures in the demos, such as covers, are photos under CC0 or in the public domain: forests by day and the sea by night. Never a diagonal division.
- The images show each part at its best and show off what it can do, because they are what people see first, such as birds over a weather card by day and snow falling at night. Lists are full, such as six speakers or six rooms, added as the part's README says, and every row of a table has all its cells. A phone is whole, except for a part at one edge of the screen, such as the menu at the top or the lights and fan pop-ups at the bottom: there the image ends a little past the part, and the phone meets the image's edge without a margin. A menu or a mini pop-up stands where it opens on a real phone, and each image's status bar has its own time, battery and signal, as on a real phone during a day. The weather on the home view is gray by day, so the weather card adds little color to the page, and `seed` keeps the weather card's sky the same in every shot. A sunny sky without a cloud is a weather card's plainest look, so the weather images show clouds, rain, snow or the night, and at each moment the three cards show three kinds of weather.
- An image never shows the same thing twice, such as a cleaning vacuum in the notifications and in the favorites. The favorites are quick access first, so only the first favorite is on and the others wait for a tap. Values stay short and even, such as 20° instead of 19.5° for a thermostat and Playing instead of Bedroom as a state, and no name is cut off. Each image's scenario picks its favorites and states for this, and a change to a part keeps them.
- The hero is the README's first image and gets more care than any other. Three simple phones in 3D, white for GitHub's light theme and nearly black for its dark one, with no black border around the screen, show the home view with its room cards, the music pop-up and the TV remote. They turn toward the logo, the headline and the line. The hero comes in a light and a dark version on a transparent background, with the same screens, and the README shows the one that matches GitHub's theme.
- Screenshots show the real theme, font, modules and cards. `python3 .github/bench/images/make.py` makes every image with the bench from the example home's states in `.github/bench/images` and frames them, and `hero.mjs` there puts the hero's screens on its phones. The bench makes the weather part's images too, one for each of its layouts.
- Before using a screenshot, look at it at full size and check the spacing against the rest of the dashboard. Measure gaps in the browser instead of guessing.
- README images use absolute `raw.githubusercontent.com/anthonyrom/orimagi/main/...` URLs, because HACS doesn't rewrite relative ones.
- A card that needs images of its own loads them from its part's folder through `cdn.jsdelivr.net/gh/anthonyrom/orimagi@main/...`, so a home needs no files of its own. `check_rules.py` checks that each one exists, and the bench loads them from the working tree.
- Until the last pass, each image in the README already has its final file name under `images/v3/` and an `alt` text that says what it will show. An image whose file doesn't exist yet is a placeholder. `check_rules.py` lists every placeholder, so the list is the shot list.

## README cards

The dashboard is a starting point, and every home is different. Where a part repeats the same card, such as the room cards, its folder has only one, because more copies add nothing but noise. A part that comes in variants gets only as many examples as differ in what they show, such as the room pop-up's four rooms, each with other devices. The weather part has three, because its card can look like nearly anything, and the three show how different it can be.

The READMEs hold no copies of a part's YAML. A part's README links to the files in its folder, so each file exists once.

## Branches

- Work on a short branch and merge it into `main` often. HACS installs from `main` while there are no releases.
- A module change also updates the module reference in `bubble_card/README.md`, the module's description and a line in the changelog's "Next release" section.
- A part's README gets the example home's entities, such as `light.living_room`, and its entry in the main README's gallery. A later change to a documented part updates its folder and its README in the same round.
