# Stat tile

<img width="800" alt="A row of tiles with a temperature, a humidity and a power reading, one of them past its limit" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/stat-tile.webp">

One reading in large type, with its name above and a short line below. It changes color past a limit.

## Requirements

- [Get started](https://github.com/anthonyrom/orimagi#get-started): the theme and the font

## Setup

1. Open [Resources](https://my.home-assistant.io/redirect/lovelace_resources/) and select **Add resource**.
2. Paste this URL, choose **JavaScript module** and select **Create**. Then reload the page.

   ```text
   https://cdn.jsdelivr.net/gh/anthonyrom/orimagi@main/dashboard/stat-tile/stat-tile-card.js
   ```

3. Add [`card.yaml`](card.yaml) to the dashboard, with another entity.
4. Set `warn` and `alert` to limits that fit the reading, or delete them.

> [!TIP]
> A horizontal stack puts several tiles in a row. `tone: ok` colors a value that's within its limits.

## Entities

- `sensor.living_room_temperature`: the reading in the tile
