# Collapsible

<img width="800" alt="A closed section and the same section open on its sliders and buttons" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/collapsible.webp">

A framed section that keeps any cards out of sight until they're needed. It starts closed and closes again after leaving the page.

## Requirements

- [Get started](https://github.com/anthonyrom/orimagi#get-started): the theme, the font, Bubble Card and the modules Base, Slider and Button

## Setup

1. Open [Resources](https://my.home-assistant.io/redirect/lovelace_resources/) and select **Add resource**.
2. Paste this URL, choose **JavaScript module** and select **Create**. Then reload the page.

   ```text
   https://cdn.jsdelivr.net/gh/anthonyrom/orimagi@main/dashboard/collapsible/collapsible-card.js
   ```

3. Add [`card.yaml`](card.yaml) to the dashboard, with other entities.
4. Set `supertitle` and `title`, and put any cards under `cards`.

> [!TIP]
> The button says Reveal and Conceal. `open_label` and `close_label` change the words.

## Entities

- `light.living_room_ceiling`: a lamp with a slider
- `light.living_room_floor_lamp`: a lamp with a key
