# Waveform

<img width="800" alt="A moving waveform on its own, one with a title, a reading past its limit and a legend, and one with a single reference wave" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/waveform.webp">

A moving wave that only looks good. It shows nothing about the home.

## Requirements

- [Get started](https://github.com/anthonyrom/orimagi#get-started): the theme and the font

## Setup

1. Open [Resources](https://my.home-assistant.io/redirect/lovelace_resources/) and select **Add resource**.
2. Paste this URL, choose **JavaScript module** and select **Create**. Then reload the page.

   ```text
   https://cdn.jsdelivr.net/gh/anthonyrom/orimagi@main/dashboard/waveform/waveform-card.js
   ```

3. Add [`card.yaml`](card.yaml) to the dashboard.

## Optional

- **The wave alone:** keep only the `type` line.
- **One steady wave, with numbers and colors of its own:**

  ```yaml
  type: custom:orimagi-waveform-card
  title: Reference carrier
  reference: true
  legend: true
  ticks:
    min: -10
    max: 10
    step: 5
  colors:
    reference:
      - var(--eu-mint)
      - var(--eu-blue)
    carrier: var(--eu-border)
  ```

- **Other settings:**

  | Option | What it does | Default |
  | --- | --- | --- |
  | `title`, `subtitle` | Text above the wave | none |
  | `readout` | `true` shows `phase`, or set `label`, `value` and `unit` | none |
  | `legend` | `true` names the waves, or a list with `label`, `tone` (`signal`, `offset`, `carrier` or `reference`) and `color` | none |
  | `header` | `false` hides the title and the readout | `true` |
  | `phase` | How far the second wave is off, from -50 to 50 | 12 |
  | `tolerance` | A `phase` past this turns red | 22 |
  | `reference` | One steady wave instead of two | `false` |
  | `amplitude` | Wave height, from 0 to 0.5 | 0.36 |
  | `cycles` | Waves across the card | 1.25 |
  | `speed` | 0 holds it still | 1 |
  | `paused` | Holds it still | `false` |
  | `axis`, `grid`, `rails` | The numbers, the crosses and the two lines | `true` |
  | `ticks` | `min`, `max` and `step` of the numbers | -5, 5, 1 |
  | `height` | Height of the wave in px | 200 |
  | `colors` | `background`, `grid`, `carrier`, `signal`, `offset`, `reference`, `rail` and `scale` | the theme's |
  | `aria_label` | What a screen reader says | the title |

  `signal` takes one color or three, and `offset` and `reference` one or two. The second `offset` color is the one past `tolerance`.

## Entities

None
