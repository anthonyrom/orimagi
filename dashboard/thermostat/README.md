# Thermostat

<img width="800" alt="A thermostat dial with a heating and a cooling setpoint, and one with a single setpoint, each a horseshoe of small pills" src="https://raw.githubusercontent.com/anthonyrom/orimagi/main/images/v3/thermostat.webp">

A dial for one thermostat or heat pump, with its temperature, humidity, mode, fan and vane.

## Requirements

- [Get started](https://github.com/anthonyrom/orimagi#get-started): the theme and the font
- A thermostat in Home Assistant

## Setup

1. Open [Resources](https://my.home-assistant.io/redirect/lovelace_resources/) and select **Add resource**.
2. Paste this URL, choose **JavaScript module** and select **Create**. Then reload the page.

   ```text
   https://cdn.jsdelivr.net/gh/anthonyrom/orimagi@main/dashboard/thermostat/thermostat-card.js
   ```

3. Add [`card.yaml`](card.yaml) to the dashboard and put in the thermostat.

**Vane** is the thermostat's swing mode. A fan, vane or humidity that it doesn't have is left out. With two setpoints, tap one, then **−** or **+**.

## Entities

- `climate.bedroom`: the thermostat
