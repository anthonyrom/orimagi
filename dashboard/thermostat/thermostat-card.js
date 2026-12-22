// A thermostat dial in EVA-UI's look: a horseshoe of small pills, one or two setpoints, and menus for the mode, the fan
// and the vane. Home Assistant's thermostat card draws a solid arc that can't be restyled, and Bubble Card has no dial.
const STYLE = `
  :host { display: block; container-type: inline-size; }
  button { font: inherit; color: inherit; background: none; border: 0; border-radius: 0; margin: 0; padding: 0 0 0 0; cursor: pointer; }
  button:focus-visible { outline: var(--frame-width) solid var(--eu-accent); outline-offset: 2px; }
  button:disabled { cursor: default; }
  [hidden] { display: none !important; }
  .card { display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; min-width: 0; padding: 16px 16px 16px 16px; border: var(--frame-width) solid var(--eu-border-soft); background: var(--eu-surface); color: var(--eu-ink); font-family: var(--eu-telop); }
  .name { align-self: flex-start; max-width: 100%; font: 700 18px/1.2 var(--eu-telop); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .dial { position: relative; container-type: inline-size; width: 100%; max-width: 372px; margin: 0 auto 0 auto; }
  svg { display: block; width: 100%; height: auto; }
  .pill { fill: var(--tone); }
  .pill.lit { filter: drop-shadow(0 0 4px color-mix(in srgb, var(--tone) var(--dial-glow), transparent)); }
  .pill.cool { fill: var(--dial-cool-fill); stroke: var(--tone); stroke-width: 1.5; }
  .marker { fill: var(--eu-ink); }
  .hit { fill: none; stroke: transparent; stroke-width: 52; pointer-events: stroke; cursor: pointer; }
  .center { position: absolute; inset: 28% 0 auto 0; display: flex; flex-direction: column; align-items: center; gap: 8px; pointer-events: none; }
  .action { font: 700 15px/1 var(--eu-telop); letter-spacing: 0.14em; text-transform: var(--label-transform); color: var(--tone); }
  .big { font: var(--readout-weight) min(68px, 18cqi)/1 var(--readout-font); font-variant-numeric: tabular-nums; }
  .big.quiet { color: var(--eu-muted); }
  .dual { display: flex; gap: 8px; }
  .point { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 21cqi; padding: 6px 6px 6px 6px; border: var(--frame-width) solid transparent; color: var(--tone); pointer-events: auto; }
  .dual .point { color: var(--tone); }
  .point[aria-pressed="true"] { border-color: var(--tone); }
  .point ha-icon { --mdc-icon-size: 14px; }
  .point span { font: var(--readout-weight) min(34px, 9cqi)/1 var(--readout-font); font-variant-numeric: tabular-nums; }
  .facts { display: flex; gap: 18px; }
  .fact { display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .fact i { font: normal 400 10px/1 var(--eu-mono); letter-spacing: 0.1em; text-transform: var(--label-transform); color: var(--eu-muted); }
  .fact span { font: var(--readout-weight) 18px/1 var(--readout-font); font-variant-numeric: tabular-nums; }
  .steps { position: absolute; inset: auto 0 0 0; display: flex; justify-content: center; gap: 14px; pointer-events: none; }
  .step { display: flex; align-items: center; justify-content: center; width: 52px; height: 44px; border: var(--frame-width) solid var(--eu-border); color: var(--eu-accent); pointer-events: auto; }
  .step:disabled { opacity: var(--opacity-disabled); }
  .menus { display: flex; gap: 6px; }
  .key { flex: 1 1 auto; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; min-width: 0; height: 52px; padding: 0 6px 0 6px; border: var(--frame-width) solid var(--tone, var(--eu-border)); }
  .key:disabled { opacity: var(--opacity-disabled); }
  .key i { display: flex; align-items: center; gap: 4px; font: normal 700 11px/1 var(--eu-telop); letter-spacing: var(--label-spacing); text-transform: var(--label-transform); color: var(--eu-muted); }
  .value { display: flex; align-items: center; gap: 5px; max-width: 100%; color: var(--tone, var(--eu-accent)); }
  .key ha-icon { --mdc-icon-size: 13px; display: flex; }
  .value span { font: var(--readout-weight) 15px/1.1 var(--readout-font); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .value::after { content: ''; flex: none; border: 4px solid transparent; border-top-color: var(--eu-muted); margin-top: 4px; }
  .menu { position: fixed; inset: auto; box-sizing: border-box; margin: 0 0 0 0; padding: 0 0 0 0; overflow-y: auto; border: var(--frame-width) solid var(--eu-border); background: var(--eu-surface); color: var(--eu-muted); box-shadow: var(--shadow-elevated); }
  .menu:popover-open { display: flex; flex-direction: column; }
  .menu button { display: flex; align-items: center; gap: 8px; flex: none; min-height: 44px; padding: 0 12px 0 12px; text-align: start; font: var(--readout-weight) 15px/1.2 var(--readout-font); }
  .menu button:focus-visible { outline-offset: -2px; }
  /* the chosen option also has a square before it, for a theme without color */
  .menu button::before { content: ''; flex: none; width: 6px; height: 6px; }
  .menu button[aria-current="true"] { background: var(--fill-subtle); color: var(--eu-accent); }
  .menu button[aria-current="true"]::before { background: currentColor; }
  @container (max-width: 340px) {
    .card { padding: 12px 10px 12px 10px; }
    .key { padding: 0 2px 0 2px; }
    .value span { font-size: 13px; }
    .step { width: 44px; height: 36px; }
  }
`;

const HEAT = 'var(--heat-color)';
const COOL = 'var(--water-color)';
const MODES = {
  heat_cool: ['mdi:sun-snowflake-variant', 'var(--eu-accent)'],
  auto: ['mdi:thermostat-auto', 'var(--eu-accent)'],
  heat: ['mdi:fire', HEAT],
  cool: ['mdi:snowflake', COOL],
  dry: ['mdi:water-percent', 'var(--yellow-color)'],
  fan_only: ['mdi:fan', 'var(--light-blue-color)'],
  off: ['mdi:power', 'var(--grey-color)'],
};
const ACTIONS = { preheating: HEAT, heating: HEAT, defrosting: HEAT, cooling: COOL, drying: 'var(--yellow-color)', fan: 'var(--light-blue-color)' };
// Each menu: its label, the attribute with its options, the attribute it sets and the action that sets it
const MENUS = [
  { label: 'Mode', list: 'hvac_modes', field: 'hvac_mode', service: 'set_hvac_mode' },
  { label: 'Fan', list: 'fan_modes', field: 'fan_mode', service: 'set_fan_mode', icon: 'mdi:fan' },
  { label: 'Vane', list: 'swing_modes', field: 'swing_mode', service: 'set_swing_mode', icon: 'mdi:arrow-up-down' },
];

// The dial's geometry: 270 degrees, open at the bottom, with 41 pills
const PILLS = 41;
const C = 180;
const R = 136;
const START = 135;
const SWEEP = 270;
const at = (angle, r) => [C + r * Math.cos((angle * Math.PI) / 180), C + r * Math.sin((angle * Math.PI) / 180)];
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

class OrimagiThermostatCard extends HTMLElement {
  constructor() {
    super();
    this._pending = {};
    const [x1, y1] = at(START, R);
    const [x2, y2] = at(START + SWEEP, R);
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${STYLE}</style>
      <div class="card">
        <button type="button" class="name"></button>
        <div class="dial" dir="ltr">
          <svg viewBox="-6 -6 372 326" aria-hidden="true"><g class="pills"></g><path class="hit" d="M ${x1} ${y1} A ${R} ${R} 0 1 1 ${x2} ${y2}"/></svg>
          <div class="center">
            <div class="action"></div>
            <div class="big"></div>
            <div class="dual">
              <button type="button" class="point" data-point="low" style="--tone:${HEAT}"><ha-icon icon="mdi:fire"></ha-icon><span></span></button>
              <button type="button" class="point" data-point="high" style="--tone:${COOL}"><ha-icon icon="mdi:snowflake"></ha-icon><span></span></button>
            </div>
            <div class="facts">
              <div class="fact current"><i>◆ Now</i><span></span></div>
              <div class="fact humidity"><i>Humidity</i><span></span></div>
            </div>
          </div>
          <div class="steps">
            <button type="button" class="step" data-step="-1" aria-label="Lower the temperature"><ha-icon icon="mdi:minus"></ha-icon></button>
            <button type="button" class="step" data-step="1" aria-label="Raise the temperature"><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>
        </div>
        <div class="menus">${MENUS.map((m, i) => `
          <button type="button" class="key" popovertarget="menu-${i}" aria-haspopup="true"><i><ha-icon></ha-icon>${m.label}</i><span class="value"><span></span></span></button>
          <div class="menu" id="menu-${i}" popover aria-label="${m.label}"></div>`).join('')}
        </div>
      </div>`;
    const $ = (s) => this.shadowRoot.querySelector(s);
    const all = (s) => [...this.shadowRoot.querySelectorAll(s)];
    this._el = {
      name: $('.name'), pills: $('.pills'), hit: $('.hit'), svg: $('svg'), action: $('.action'), big: $('.big'), dual: $('.dual'),
      points: all('.point'), current: $('.current'), humidity: $('.humidity'), steps: all('.step'), keys: all('.key'), menus: all('.menu'),
    };

    this._el.name.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: this._config.entity } }));
    });
    for (const b of this._el.points) b.addEventListener('click', () => { this._selected = b.dataset.point; this._render(); });
    for (const b of this._el.steps) b.addEventListener('click', () => this._step(Number(b.dataset.step)));
    this._el.menus.forEach((menu, i) => {
      menu.addEventListener('beforetoggle', (e) => { if (e.newState === 'open') this._place(menu, this._el.keys[i]); });
      menu.addEventListener('click', (e) => {
        const option = e.target.closest('button');
        if (!option) return;
        menu.hidePopover();
        this._choose(MENUS[i], option.dataset.value);
      });
    });
    // An open menu would stay where it was while the page scrolls under it
    this._scrolled = (e) => {
      for (const menu of this._el.menus) if (menu.matches(':popover-open') && !e.composedPath().includes(menu)) menu.hidePopover();
    };
    this._drag();
  }

  setConfig(config) {
    if (!String(config.entity ?? '').startsWith('climate.')) throw new Error('entity needs a climate entity');
    this._flush();
    this._config = config;
    this._state = null;
    this._selected = null;
    this._pending = {};
    if (this._hass) this.hass = this._hass;
  }

  set hass(hass) {
    this._hass = hass;
    const s = hass.states[this._config.entity];
    if (s && s === this._state) return;
    this._state = s;
    // A sent setpoint is shown until the thermostat reports it
    const a = s?.attributes ?? {};
    const names = { set: 'temperature', low: 'target_temp_low', high: 'target_temp_high' };
    if (!this._unsent && Object.entries(this._pending).every(([k, v]) => a[names[k]] === v)) this._pending = {};
    this._render();
  }

  connectedCallback() {
    window.addEventListener('wheel', this._scrolled, { capture: true, passive: true });
    window.addEventListener('touchmove', this._scrolled, { capture: true, passive: true });
  }

  disconnectedCallback() {
    window.removeEventListener('wheel', this._scrolled, { capture: true });
    window.removeEventListener('touchmove', this._scrolled, { capture: true });
    // A tap right before a pop-up closes still counts
    this._flush();
  }

  getCardSize() {
    return 9;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' };
  }

  // What the card shows: the thermostat's values, with a setpoint that is on its way in place of the old one
  _read() {
    const s = this._state;
    const a = s?.attributes ?? {};
    const available = !!s && s.state !== 'unavailable' && s.state !== 'unknown';
    const value = (key, name) => (isNum(this._pending[key]) ? this._pending[key] : a[name]);
    const low = value('low', 'target_temp_low');
    const high = value('high', 'target_temp_high');
    const set = value('set', 'temperature');
    const active = available && s.state !== 'off' && s.state !== 'fan_only';
    const dual = active && isNum(low) && isNum(high);
    const single = active && !dual && isNum(set);
    const fahrenheit = this._hass.config?.unit_system?.temperature === '°F';
    const min = a.min_temp ?? (fahrenheit ? 45 : 7);
    const max = a.max_temp ?? (fahrenheit ? 95 : 35);
    const step = a.target_temp_step || (fahrenheit ? 1 : 0.5);
    const selected = this._selected ?? (a.hvac_action === 'cooling' ? 'high' : 'low');
    return { s, a, available, mode: available ? s.state : 'unavailable', low, high, set, dual, single, min, max, step, selected, now: a.current_temperature };
  }

  _number(v) {
    return v.toLocaleString(this._hass.locale?.language, { maximumFractionDigits: 1 });
  }

  _render() {
    if (!this._hass || !this._config) return;
    const v = this._read();
    const { s, a, mode } = v;
    const el = this._el;
    const tone = MODES[mode]?.[1] ?? 'var(--grey-color)';
    const degrees = (t) => (isNum(t) ? this._number(t) + '°' : '–');
    el.name.textContent = this._config.name ?? a.friendly_name ?? this._config.entity;

    const action = v.available ? a.hvac_action : undefined;
    el.action.textContent = !v.available ? this._hass.localize?.('state.default.unavailable') || 'Unavailable'
      : action ? this._hass.formatEntityAttributeValue(s, 'hvac_action') : this._hass.formatEntityState(s);
    el.action.style.setProperty('--tone', !action ? tone : ACTIONS[action] ?? 'var(--eu-muted)');

    // Without a setpoint, the big number is the room's temperature
    el.big.hidden = v.dual;
    el.big.textContent = degrees(v.single ? v.set : v.now);
    el.big.classList.toggle('quiet', mode === 'off' || mode === 'unavailable');
    el.dual.hidden = !v.dual;
    for (const b of el.points) {
      const t = v[b.dataset.point];
      b.querySelector('span').textContent = degrees(t);
      b.setAttribute('aria-pressed', String(b.dataset.point === v.selected));
      b.setAttribute('aria-label', `${b.dataset.point === 'low' ? 'Heat below' : 'Cool above'} ${degrees(t)}`);
    }
    el.current.hidden = !(v.single || v.dual) || !isNum(v.now);
    el.current.querySelector('span').textContent = degrees(v.now);
    el.humidity.hidden = !isNum(a.current_humidity);
    el.humidity.querySelector('span').textContent = isNum(a.current_humidity) ? this._number(a.current_humidity) + '%' : '';
    for (const b of el.steps) b.disabled = !(v.single || v.dual);
    el.hit.style.display = v.single || v.dual ? '' : 'none';
    el.pills.innerHTML = this._pills(v, tone);
    this._renderMenus(v, tone);
  }

  // Bright pills are what is left to do, from the room's temperature to the setpoint. The rest of a setpoint's range is dim.
  _pills(v, tone) {
    const { min, max, now, mode } = v;
    const angle = (t) => START + (Math.max(0, Math.min(1, (t - min) / (max - min))) * SWEEP);
    const half = (max - min) / (PILLS - 1) / 2;
    const rect = (t, { color, opacity = 1, length = 24, width = 8, lit = false, cool = false }) => {
      const a = angle(t);
      const [x, y] = at(a, R);
      return `<rect class="pill${lit ? ' lit' : ''}${cool ? ' cool' : ''}" x="${-length / 2}" y="${-width / 2}" width="${length}" height="${width}" rx="${width / 2}" style="--tone:${color};opacity:${opacity}" transform="translate(${x} ${y}) rotate(${a})"/>`;
    };
    const marks = [];
    if (v.single) marks.push({ t: v.set, color: 'var(--eu-ink)', length: 42, width: 10, lit: true });
    if (v.dual) {
      for (const [point, color] of [['low', HEAT], ['high', COOL]]) {
        const chosen = v.selected === point;
        marks.push({ t: v[point], color: chosen ? 'var(--eu-ink)' : color, length: chosen ? 42 : 34, width: 10, lit: true });
      }
    }
    let out = '';
    for (let i = 0; i < PILLS; i++) {
      const t = min + i * half * 2;
      if (marks.some((m) => Math.abs(m.t - t) < half)) continue;
      let pill = { color: 'var(--eu-ink)', opacity: 0.13 };
      if (v.dual) {
        if (t <= v.low) {
          const lit = isNum(now) && t >= now;
          pill = { color: HEAT, opacity: lit ? 1 : 0.55, lit };
        } else if (t >= v.high) {
          const lit = isNum(now) && t <= now;
          pill = { color: COOL, opacity: lit ? 1 : 0.55, lit, cool: true };
        } else pill = { color: 'var(--eu-mint)', opacity: 0.3 };
      } else if (v.single) {
        const cool = mode === 'cool';
        const inRange = cool ? t >= v.set : t <= v.set;
        const lit = inRange && isNum(now) && (cool ? t <= now : t >= now);
        if (inRange) pill = { color: tone, opacity: lit ? 1 : 0.42, lit, cool };
      } else if (mode === 'fan_only') pill = { color: tone, opacity: 0.32 };
      out += rect(t, pill);
    }
    for (const m of marks) out += rect(m.t, m);
    if ((v.single || v.dual) && isNum(now)) {
      const a = angle(now);
      const [x, y] = at(a, R - 24);
      out += `<rect class="marker" x="-5" y="-5" width="10" height="10" transform="translate(${x} ${y}) rotate(${a + 45})"/>`;
    }
    return out;
  }

  _renderMenus(v, tone) {
    const { s, a, mode } = v;
    MENUS.forEach((m, i) => {
      const key = this._el.keys[i];
      const menu = this._el.menus[i];
      const options = a[m.list] ?? [];
      key.hidden = !options.length;
      if (!options.length) return;
      const current = m.field === 'hvac_mode' ? s.state : a[m.field];
      const word = (o) => (m.field === 'hvac_mode' ? this._hass.formatEntityState(s, o) : this._hass.formatEntityAttributeValue(s, m.field, o));
      key.disabled = !v.available;
      key.querySelector('ha-icon').setAttribute('icon', m.icon ?? MODES[mode]?.[0] ?? 'mdi:thermostat');
      key.querySelector('.value span').textContent = current && v.available ? word(current) : '–';
      // The mode's key takes the mode's color
      if (m.field === 'hvac_mode') key.style.setProperty('--tone', tone);
      // The options are only rebuilt when they change, so an open menu keeps its focus
      const list = JSON.stringify(options.map((o) => [o, word(o)]));
      if (menu.dataset.list !== list) {
        menu.dataset.list = list;
        menu.replaceChildren(...options.map((o) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.dataset.value = o;
          b.textContent = word(o);
          return b;
        }));
      }
      for (const b of menu.children) b.setAttribute('aria-current', String(b.dataset.value === current));
    });
  }

  // A menu opens below its key, or above it where there is more room, and stays on the screen
  _place(menu, key) {
    const r = key.getBoundingClientRect();
    const below = window.innerHeight - r.bottom - 12;
    const above = r.top - 12;
    const up = below < Math.min(menu.childElementCount * 44 + 4, above);
    const width = Math.max(r.width, 140);
    Object.assign(menu.style, {
      width: width + 'px',
      left: Math.max(8, Math.min(r.left, window.innerWidth - width - 8)) + 'px',
      top: up ? 'auto' : r.bottom + 4 + 'px',
      bottom: up ? window.innerHeight - r.top + 4 + 'px' : 'auto',
      maxHeight: Math.max(88, up ? above : below) + 'px',
    });
  }

  _call(service, data) {
    return this._hass.callService('climate', service, { entity_id: this._config.entity, ...data });
  }

  _choose(menu, value) {
    this._flush();
    // Another mode has setpoints of its own
    if (menu.field === 'hvac_mode') this._pending = {};
    this._call(menu.service, { [menu.field]: value });
  }

  // Moves a setpoint on the screen. It's sent once the taps stop, because a thermostat can be slow.
  _move(point, t, v = this._read()) {
    const snapped = Math.round(t / v.step) * v.step;
    let next = +Math.max(v.min, Math.min(v.max, snapped)).toFixed(2);
    // The low setpoint never passes the high one
    if (point === 'low') next = Math.min(next, v.high);
    if (point === 'high') next = Math.max(next, v.low);
    this._pending[point] = next;
    this._unsent = v.dual ? 'range' : 'single';
    clearTimeout(this._timer);
    this._render();
  }

  _step(direction) {
    const v = this._read();
    if (!v.single && !v.dual) return;
    const point = v.dual ? v.selected : 'set';
    this._move(point, v[point] + direction * v.step, v);
    this._timer = setTimeout(() => this._flush(), 700);
  }

  _flush() {
    if (!this._unsent) return;
    clearTimeout(this._timer);
    const v = this._read();
    const data = this._unsent === 'range' ? { target_temp_low: v.low, target_temp_high: v.high } : { temperature: v.set };
    this._unsent = null;
    const drop = () => { this._pending = {}; this._render(); };
    // If the thermostat never reports the value, such as when it rounds it, the card goes back to what it does report
    this._timer = setTimeout(drop, 8000);
    Promise.resolve(this._call('set_temperature', data)).catch(drop);
  }

  // A tap or a drag on the arc moves the setpoint, the nearer one of two
  _drag() {
    const { hit, svg } = this._el;
    const temperature = (e, v) => {
      const box = svg.getBoundingClientRect();
      const x = ((e.clientX - box.left) / box.width) * 372 - 6 - C;
      const y = ((e.clientY - box.top) / box.height) * 326 - 6 - C;
      let a = ((Math.atan2(y, x) * 180) / Math.PI - START + 720) % 360;
      if (a > SWEEP) a = a > (SWEEP + 360) / 2 ? 0 : SWEEP;
      return v.min + (a / SWEEP) * (v.max - v.min);
    };
    let point = null;
    hit.addEventListener('pointerdown', (e) => {
      const v = this._read();
      if ((!v.single && !v.dual) || e.button !== 0) return;
      const t = temperature(e, v);
      point = !v.dual ? 'set' : Math.abs(t - v.low) <= Math.abs(t - v.high) ? 'low' : 'high';
      if (v.dual) this._selected = point;
      hit.setPointerCapture(e.pointerId);
      this._before = { ...this._pending };
      this._move(point, t);
    });
    hit.addEventListener('pointermove', (e) => { if (point) this._move(point, temperature(e, this._read())); });
    hit.addEventListener('pointerup', () => { if (point) { point = null; this._flush(); } });
    hit.addEventListener('pointercancel', () => {
      if (!point) return;
      point = null;
      this._unsent = null;
      this._pending = this._before;
      this._render();
    });
    // A touch that starts on the arc moves the setpoint, not the page or the pop-up around it
    hit.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); }, { passive: false });
  }
}

customElements.define('orimagi-thermostat-card', OrimagiThermostatCard);
