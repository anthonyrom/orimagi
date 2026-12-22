# ◪ Orimagi

Orimagi is a Home Assistant dashboard built around the wonderful [Bubble Card](https://github.com/Clooos/Bubble-Card). It's a fork of Origami that is getting a new design, after the console screens of 1990s anime.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/hero-dark.webp">
  <img alt="Orimagi on three phones, with the home view, the music pop-up and the TV remote" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/hero-light.webp">
</picture>

> [!IMPORTANT]
> Every home differs in the details, so treat everything here as an example to change, extend and combine.
> [!NOTE]
> **Setting this up takes a while.** Most parts need a module, a helper or a script next to the card, and each part's README lists them. [How Orimagi is built](#how-orimagi-is-built)

[Get started](#get-started) · [Home view](#home-view) · [Pop-ups](#pop-ups) · [More](#more)

## Get started

The theme, the font and Bubble Card come first.

<details>
<summary><b>Install the theme</b></summary>

<br>

Colors, sizes and frames in three dark themes. It needs Home Assistant 2025.9 or newer.

1. If themes from the `themes` folder don't load yet, add these lines to [`configuration.yaml`](https://www.home-assistant.io/docs/configuration/#editing-configurationyaml) and restart Home Assistant. If `frontend:` is already there, add only the `themes` line under it.

   ```yaml
   frontend:
     themes: !include_dir_merge_named themes
   ```

2. Open the [Marketplace](https://my.home-assistant.io/redirect/marketplace_browse/) and select **Add from link**. Enter `anthonyrom/orimagi` and select **Add**. The first time, the Marketplace asks to connect GitHub. Then open Orimagi and select **Install**.
3. Pick **Orimagi Original** under **Theme** in the [user profile](https://my.home-assistant.io/redirect/profile/).

> **Three looks.** Original is amber on black and is the one to start with. Modern is gray and gold, and Mono has no color. All three stay dark, also when the phone is light.

</details>

<details>
<summary><b>Add the font</b></summary>

<br>

Each theme has its own type, and this one stylesheet loads all of it.

1. Open [Resources](https://my.home-assistant.io/redirect/lovelace_resources/) and select **Add resource**.
2. Paste this URL, choose **Stylesheet** and select **Create**.

   ```text
   https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Barlow+Condensed:wght@500;700&family=Courier+Prime:wght@400;700&family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&family=League+Gothic&family=Newsreader:wght@600;700&family=Share+Tech+Mono&family=Shippori+Mincho+B1:wght@800&display=swap
   ```

3. Reload the page.

Montserrat stands in if these fonts can't load. To have it, copy [`www/fonts`](https://github.com/anthonyrom/orimagi/tree/main/www/fonts) to `/config/www/fonts` and add `/local/fonts/montserrat.css` as a second stylesheet.

</details>

<details>
<summary><b>Install Bubble Card</b></summary>

<br>

Most of Orimagi is made with the wonderful [Bubble Card](https://github.com/Clooos/Bubble-Card) by Clooos. It needs version 3.4 or later, tested with 3.4.3, and [Bubble Card Tools](https://github.com/Clooos/Bubble-Card-Tools) to add the modules.

1. Install Bubble Card and Bubble Card Tools in the Marketplace, or update them if they're already there.

   [Open Bubble Card in the Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Clooos&repository=Bubble-Card&category=plugin) · [Open Bubble Card Tools in the Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Clooos&repository=Bubble-Card-Tools&category=integration)

2. If Bubble Card Tools isn't set up yet, [add it](https://my.home-assistant.io/redirect/config_flow_start/?domain=bubble_card_tools) as an integration. Then reload the page.

</details>

<details>
<summary><b>Add a module</b></summary>

<br>

Start with Base, since every module needs it.

1. Open the module in [`bubble_card/modules`](https://github.com/anthonyrom/orimagi/tree/main/bubble_card/modules) and select **Copy raw file**.
2. Open the editor of any Bubble card, or of a new one under **Add card**. Go to **Modules**, then **My Modules**, and select **Import from YAML**.
3. Paste the module and save.

To add all modules, copy the [`bubble_card/modules`](https://github.com/anthonyrom/orimagi/tree/main/bubble_card/modules) folder to `/config/bubble_card/modules` and reload the page. The [module reference](https://github.com/anthonyrom/orimagi/blob/main/bubble_card/README.md) has every module's options.

</details>

<details>
<summary><b>Add a card or pop-up</b></summary>

<br>

1. Edit the dashboard and select **Add card**.
2. Choose **Manual**, paste the file's contents and select **Save**.

A pop-up is hidden until a button opens it with **Navigate** to its hash, like `#popup_server`. Both need to be in the same view. The parts are made for a **Sections** view.

</details>

<a name="arrange-the-view"></a>
<details>
<summary><b>Arrange the view</b></summary>

<br>

On a tablet or computer, a **Sections** view puts its sections side by side, as many as fit. A phone stacks them one under the other. One way to create a dashboard for larger screens is to keep the mobile page's cards together in the first section and place cards meant for wider screens in the following sections. **Max sections side by side**, in the view's settings, sets how many can be next to each other. Pop-ups open in the middle of a wider screen.

</details>

## Home view

<img width="800" alt="The home view with the greeting, the weather, favorites, rooms and the navigation bar, and at night with the next days on the weather card" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/home-view.webp">

From top to bottom:

- **[Greeting and notifications](https://github.com/anthonyrom/orimagi/tree/main/dashboard/greeting).** A greeting for the time of day, the next event and anything that needs attention.
- **[Weather](https://github.com/anthonyrom/orimagi/tree/main/dashboard/weather).** A landscape that changes with the weather and shows the next days on a tap.
- **[Favorites](https://github.com/anthonyrom/orimagi/tree/main/dashboard/favorites).** Everyday shortcuts, and timers or devices that are running.
- **[Rooms](https://github.com/anthonyrom/orimagi/tree/main/dashboard/rooms).** How each room is doing, and the way into its pop-up.
- **[Climate table](https://github.com/anthonyrom/orimagi/tree/main/dashboard/climate-table).** All rooms side by side, to see where it's too warm, too cold or a window is open.
- **[Navigation bar](https://github.com/anthonyrom/orimagi/tree/main/dashboard/navigation-bar).** The most used pop-ups at the bottom of the screen, with the music that's playing above them.

### Menu

<img width="800" alt="The menu sliding in from the top" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/menu.webp">

Hides Home Assistant's header, with a menu in its place if wanted. This needs the Origami Header card, since Home Assistant has no proper way to do it yet. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/menu)

### Collapsible

<img width="800" alt="A closed section and the same section open on its sliders and buttons" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/collapsible.webp">

Lights and other cards under one title, out of sight until needed. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/collapsible)

### Phase plot

<img width="800" alt="Four rooms' temperatures as lines that fan out from the average, one past the limit" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/phase-plot.webp">

Every room's temperature on one scale, so the odd one out stands out. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/phase-plot)

### Stat tile

<img width="800" alt="A row of tiles with a temperature, a humidity and a power reading, one of them past its limit" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/stat-tile.webp">

One reading in large type, with a warning when it's out of line. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/stat-tile)

### Waveform

<img width="800" alt="A moving waveform on its own, one with a title, a reading past its limit and a legend, and one with a single reference wave" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/waveform.webp">

A moving wave, only for the look. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/waveform)

### Thermostat

<img width="800" alt="A thermostat dial with a heating and a cooling setpoint, and one with a single setpoint, each a horseshoe of small pills" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/thermostat.webp">

One thermostat or heat pump on a dial, with its mode, fan and vane. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/thermostat)

## Pop-ups

### Room

<img width="800" alt="The living room pop-up at midday and the bathroom pop-up late in the evening, each with its media, lights, the last day's temperature and the heating" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/room-pop-up.webp">

A pop-up for each room, built from blocks for its media, lights, climate and plugs. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/room)

### Climate

<img width="800" alt="The climate pop-up with the home's climate in a word, the windows and the heating, the last day inside and outside and a table of every room" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/climate-pop-up.webp">

Every room's climate in one place, with the windows, the heating and the last day. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/climate)

### Lights

<img width="800" alt="The lights pop-up with the slider for all lamps and the scenes, at midday and late in the evening" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/lights-pop-up.webp">

Every lamp and scene in the home, and one key that turns on the scene for the time of day or turns everything off. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/lights)

### Music

<img width="800" alt="The music pop-up with the cover, the play row and the volume, and with its group open" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/music-pop-up.webp">

One music card for all speakers, playing alone or as a group. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/music)

### TV

<img width="800" alt="The TV pop-up" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/tv-pop-up.webp">

The TV's remote on the phone. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/tv)

### Fan

<img width="800" alt="The fan pop-up at medium speed, and at low speed with the Nature preset, oscillation and its timer running" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/fan-pop-up.webp">

A fan's controls, with a timer that turns it off later. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/fan)

### Favorites list

<img width="800" alt="The favorites pop-up" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/favorites-pop-up.webp">

Quick access to favorites: other pop-ups, devices, anything really. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/favorites-list)

### Server

<img width="800" alt="The server pop-up with its status, the load and the updates" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/server-pop-up.webp">

A look at the server's health, backups and updates. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/server)

### Vacuum

<img width="800" alt="The vacuum pop-up while it cleans, and docked with a full bin" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/vacuum-pop-up.webp">

Cleaning for the whole home or a single room. [More](https://github.com/anthonyrom/orimagi/tree/main/dashboard/vacuum)

## More

<a name="how-orimagi-is-built"></a>
<details>
<summary><b>How Orimagi is built</b></summary>

<br>

Bubble Card does the layout, the actions, the pop-ups and the editor. Each part uses the first of these that works:

1. Bubble Card's card types and options.
2. An Orimagi module, for a look or behavior that Bubble Card doesn't have.
3. A template in the card instead of a template sensor, for a value the card can work out itself.
4. Home Assistant's helpers and scripts, for what a card can't do alone, like the fan's timer or a thermostat's steps. Scripts get their entities from the card and work in any home without edits.
5. A custom card, only for a gap nothing else fills, like Origami Weather, Origami Notifications and Origami Header.

</details>

<details>
<summary><b>Change the colors</b></summary>

<br>

1. Copy [`themes/orimagi.yaml`](https://github.com/anthonyrom/orimagi/blob/main/themes/orimagi.yaml) to `/config/themes` under a new name, like `my-orimagi.yaml`.
2. In the copy, rename the three themes, such as `Orimagi Original:`, then change the colors. The comments in the file say what each group of settings does.
3. Run [`frontend.reload_themes`](https://my.home-assistant.io/redirect/developer_call_service/?service=frontend.reload_themes) and select the new theme in the [user profile](https://my.home-assistant.io/redirect/profile/).

A few lines are usually enough. For the accent, change `eu-accent`, `primary-color` and `accent-color` in a theme. A state color is for one kind of device, like `state-light-active-color: var(--orange-color)`. Leave the original file alone, since an update replaces it.

</details>

<details>
<summary><b>Troubleshooting</b></summary>

<br>

- **Orimagi isn't in the theme list.** Add the `themes` line from [Get started](#get-started) to `configuration.yaml` and restart Home Assistant.
- **The Marketplace can't find Orimagi.** Orimagi isn't in its catalog. Add it with **Add from link**, as under [Get started](#get-started).
- **A card says "Custom element doesn't exist".** Install the card in the Marketplace and reload the page. In the Companion app, select **Reset frontend cache** in the app settings.
- **The font doesn't change.** Check that the stylesheet is under [Resources](https://my.home-assistant.io/redirect/lovelace_resources/), then reload the page.
- **A Bubble card looks plain.** Check that Bubble Card Tools is added as an integration and that the card's modules are under **Modules**, then **My Modules**. Then reload the page.
- **A tap doesn't open a pop-up.** The pop-up has to be in the same view as the button, with a `hash` that matches the button's navigation path, like `#popup_tv`.
- **The header and its edit button are gone.** The [menu](https://github.com/anthonyrom/orimagi/tree/main/dashboard/menu) hides them. **Edit** in the menu, or `?edit=1` at the end of the address, opens edit mode.

</details>

<details>
<summary><b>Using an AI assistant</b></summary>

<br>

Many details look like they could be simpler, but most of them came from a lot of trial and error. An assistant doesn't know that history. Where it has to guess, it often undoes one of these choices without noticing.

- Hand it the part's files, not a link or a screenshot. It only knows what it reads, and a screenshot shows the look but not the options.
- Have it read the part's README and the [module reference](https://github.com/anthonyrom/orimagi/blob/main/bubble_card/README.md) first. Otherwise it makes up options that the modules don't have.
- Ask it to build in the order under [How Orimagi is built](#how-orimagi-is-built). Then the part still fits the rest after an update. No card-mod. It writes over the same styles as the modules, and the two get in each other's way.
- Give it the real entity IDs. It can't see Home Assistant and makes up any ID it doesn't get.
- Keep a copy of the configuration before pasting anything.

</details>

## Credits

Orimagi is a fork of [Origami](https://github.com/hazymorning/origami) by hazymorning, and its new look follows [Evangelion UI](https://www.ff.bio/ui/evangelion). Licenses are in [NOTICE.md](NOTICE.md).
