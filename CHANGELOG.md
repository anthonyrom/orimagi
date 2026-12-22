# Changelog

## Next release

Orimagi is a fork of Origami. Earlier changes are in [Origami's changelog](https://github.com/hazymorning/origami/blob/main/CHANGELOG.md).

- New Thermostat card: a dial of small pills for one or two setpoints, with menus for the mode, fan and vane. Update the theme with it.
- New Waveform card: a moving wave that's only for looks. Update the theme with it.
- New Phase plot card: several readings of one kind on one scale, such as temperatures, with a replay of the last hours. Update the theme with it.
- New Stat tile card: one reading in large type that changes color past a limit. Update the theme with it.
- New Collapsible card: a framed section that hides any cards until a tap, without a helper.
- The modules are `orimagi_base`, `orimagi_button` and so on.
- Button has EVA-UI's button variants and cards, with its `variant` and `card` options. Update the theme with it.
- Three dark themes, Orimagi Original, Orimagi Modern and Orimagi Mono, with square corners. There is no light mode.
- Each theme has its own fonts. Add the stylesheet under **Add the font** in the README.
- Cards have a 2px frame and keys no longer cast shadows.
- Home Assistant 2025.9 or newer is needed.
- A slider card without the Slider module has a tinted fill, so its icon and text stay readable.
- Graphs look like EVA-UI's area, line and bar charts, with axes from 120 px up. Bars of one unit stack, marks are square and `temperature` uses five theme colors. Its new `subtitle` and `description` options give a chart its heading. Update the theme with it. Graph is 1.11.0.
- Tables look like EVA-UI's, with a frame, lines between rows, the mono type and, with the columns' new `title` option, a header row. Cells stand at the start and rows have no stripes unless `stripes` is on. Update the theme with it. Table is 1.7.0.
- Tiles have a frame, and list signs are square.
- Headers, their switches and tabs use the theme's label type, and chips have a frame.
- The Slider module needs Base 14.0.
- The play key and its progress ring are square, and a cover has a frame.
- Buttons have a 2px frame and labels in the theme's label type. An active button is a solid fill in the accent, or in its own `color`, and no longer takes its entity's state color.
- Pop-ups have square frames and an accent title. The backdrop only dims the page, without blur.
- Sliders are a thin line with a thumb, as in EVA-UI, with their value above or after the line. Switches are a square frame and thumb, also in a Slider row and a Tiles list. Slider and switch names are uppercase, and a slider's name stands before its line in the accent. Slider is 1.18.0, Tiles 3.12.0 and Base 14.3.0.
- Slider fills are the accent color, switches are square, trays have an edge, and measured values use each theme's readout type.

### Updating from Origami

1. Add the new modules. The old ones can stay installed beside them.
2. In the YAML of every card, change `origami_` to `orimagi_` in the module names and options. `custom:origami-...` cards and `origami_header: toggle` keep their names.
3. Pick **Orimagi Original** under **Theme** in the user profile.
