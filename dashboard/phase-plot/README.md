# Phase plot

<img width="800" alt="Four rooms' temperatures as lines that fan out from the average, one past the limit" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/phase-plot.webp">

Several readings of one kind on one scale, such as every room's temperature, to see at a glance which one is off.

## Requirements

- [Get started](https://github.com/anthonyrom/orimagi#get-started): the theme and the font

## Setup

1. Open [Resources](https://my.home-assistant.io/redirect/lovelace_resources/) and select **Add resource**.
2. Paste this URL, choose **JavaScript module** and select **Create**. Then reload the page.

   ```text
   https://cdn.jsdelivr.net/gh/anthonyrom/orimagi@main/dashboard/phase-plot/phase-plot-card.js
   ```

3. Add [`card.yaml`](card.yaml) to the dashboard.
4. List entities with the same unit under `entities`. A thermostat shows its current temperature.

> [!TIP]
> Zero is the average of the entities. `reference` sets it to a number, a sensor or a thermostat's setpoint, and `fallback` is the number used while that has none, such as when the heating is off. `limit` is how far from zero counts as off, 2 by default, and `range` fixes the ends of the scale.

## Optional

- **Replay**: Play and a timeline below the plot show how the readings got to where they are. `replay` is how many hours it covers, from Home Assistant's history. Delete `replay` to leave it out.

## Entities

- `sensor.living_room_temperature`, `sensor.bedroom_temperature`, `sensor.kitchen_temperature` and `sensor.office_temperature`: a temperature in each room
