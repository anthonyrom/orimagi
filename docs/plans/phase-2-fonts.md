# Phase 2: Fonts

Read the [decisions, facts and ticket rules](README.md) first.

**Goal:** each theme shows in its own type, from one stylesheet resource.

## 2.1 Resource

One Google Fonts URL, exactly EVA-UI's: Archivo, Barlow Condensed 500 and 700, Courier Prime, Geist, Geist Mono, League Gothic, Newsreader, Share Tech Mono, Shippori Mincho B1 800, `display=swap`. It's written only in the README's "Add the font", as a **Stylesheet** resource. A theme can't load a font on its own.

## 2.2 Tokens

Each theme sets EVA-UI's names, with a fallback after each family:
- Original: `eva-telop` Barlow Condensed, `eva-mono` Share Tech Mono, `eva-display` League Gothic, `eva-serif` Newsreader, `eva-wide` Archivo, `eva-type` Courier Prime.
- Modern and Mono: Geist for telop, display, serif and wide, and Geist Mono for mono and type.
- `eva-mincho` is Shippori Mincho B1 in all three, since Geist has no kanji.

Shared mapping: `primary-font-family`, body and heading use `eva-telop`. `ha-font-family-code` uses `eva-mono`. The fallback is Montserrat, then sans-serif, so a home without the resource still looks right.

## 2.3 Type roles

Tokens the modules use in Phase 3:
- `label-transform: uppercase` and `label-spacing` (0.08em / 0.05em / 0.05em) for headings and labels.
- `readout-font` is `eva-mono` in Original and `eva-telop` in Modern and Mono, always with tabular numbers.
- `readout-weight` is 400 in Original, because Share Tech Mono has no bold and browsers would fake one. It's 600 in the others.
- Sizes: keep today's scale. Barlow Condensed is narrow, so check legibility first, and only raise sizes in the theme.

## 2.4 Bench

Read the URL from the README, so it exists once. Cache the stylesheet and font files in `.cache`, as with Bubble Card, and serve them locally. Wait for the fonts, and fail with a clear message if a family used by the theme didn't load. CI needs the network only to fill the cache.

## 2.5 Check and docs

`check_rules.py`: every family a theme names is in the README's URL. Keep `www/fonts` and Montserrat, and describe it as the fallback.

**Done when** screenshots show the right family in each theme, a test card with 同調 shows Mincho, no text is newly cut off on the sheet, and the bench runs offline after its first run.
