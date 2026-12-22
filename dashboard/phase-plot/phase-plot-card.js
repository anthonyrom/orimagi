// EVA-UI's phase plot for several readings of one kind, such as temperatures. Each entity is a lead that bends down to
// how far it is from a reference, and a band marks the limit. With replay, the last hours play back up to now.
// Home Assistant has no card that draws this.
const STYLE = `
  :host { display: block; }
  .box { border: var(--frame-width) solid var(--eu-border-soft); background: var(--eu-surface); color: var(--eu-ink); padding: 12px 14px 8px 14px; }
  svg { display: block; width: 100%; overflow: visible; font-family: var(--eu-telop); font-variant-numeric: tabular-nums; }
  text { fill: var(--eu-muted); font-size: 14px; }
  .title { fill: var(--readout-key); font-weight: 700; letter-spacing: var(--label-spacing); text-transform: var(--label-transform); }
  .unit, .num { font: 400 12px var(--eu-mono); }
  .name, .value { fill: var(--eu-ink); font-weight: 700; paint-order: stroke; stroke: var(--eu-surface); stroke-width: 4px; }
  .value { font-family: var(--readout-font); font-weight: var(--readout-weight); }
  .zero { fill: var(--eu-ink); }
  .band { fill: color-mix(in srgb, var(--eu-mint) 12%, transparent); }
  .limit { stroke: var(--eu-mint); stroke-width: 1.5; }
  .axis { stroke: var(--eu-border); stroke-width: 2; }
  .tick { stroke: var(--eu-border); stroke-width: 1.5; }
  .tick.zero { stroke: var(--eu-ink); stroke-width: 2; }
  .lead { fill: none; stroke: var(--phase-lock); stroke-width: 1.5; stroke-linejoin: round; }
  .end { fill: var(--phase-lock); }
  [data-state="drift"] .lead { stroke: var(--phase-drift); }
  [data-state="drift"] .end { fill: var(--phase-drift); }
  [data-state="out"] .lead { stroke: var(--phase-out); stroke-width: 2.5; }
  [data-state="out"] .end { fill: var(--phase-out); }
  [data-state="out"] .name, [data-state="out"] .value { fill: var(--phase-out); }
  .row { cursor: pointer; outline: none; }
  .row:focus-visible .name { text-decoration: underline; }
  .replay { display: flex; align-items: center; gap: 12px; padding: 6px 0 2px 0; font: 400 12px var(--eu-mono); font-variant-numeric: tabular-nums; color: var(--eu-muted); }
  .replay[hidden] { display: none; }
  .play { flex: none; min-width: 72px; height: 32px; padding: 0 10px 0 10px; border: var(--frame-width) solid var(--eu-accent); border-radius: 0; background: var(--eu-surface); color: var(--eu-accent); font: 700 12px var(--eu-telop); letter-spacing: var(--label-spacing); text-transform: var(--label-transform); cursor: pointer; }
  /* EVA-UI's slider, as the modules draw it */
  .time { flex: 1; min-width: 0; height: 32px; margin: 0; appearance: none; background: linear-gradient(to right, var(--eu-accent) var(--at), var(--eu-border-soft) var(--at)) center / 100% 5px no-repeat; cursor: pointer; }
  .time::-webkit-slider-thumb { appearance: none; box-sizing: border-box; width: 11px; height: 18px; border: var(--frame-width) solid var(--eu-accent); border-radius: 0; background: var(--slider-mark); }
  .time::-moz-range-thumb { box-sizing: border-box; width: 11px; height: 18px; border: var(--frame-width) solid var(--eu-accent); border-radius: 0; background: var(--slider-mark); }
  .play:focus-visible, .time:focus-visible { outline: var(--frame-width) solid var(--eu-ink); outline-offset: 2px; }
  .when { flex: none; min-width: 9ch; text-align: end; }
`;
const ROW0 = 38;
const PITCH = 22;
const DROP = 72;
const PAD = 14;
const STEPS = 1000;
// A replay takes this long, whatever it covers. With reduced motion it jumps once a beat instead.
const SECONDS = 12;
const BEAT = 500;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const signed = (v, text) => (v > 0 ? '+' : v < 0 ? '−' : '±') + text;
// The next of 1, 2, 2.5 and 5 times a power of ten, so the scale's numbers stay short
const niceStep = (v) => {
  const power = 10 ** Math.floor(Math.log10(v));
  return power * [1, 2, 2.5, 5, 10].find((m) => m * power >= v - 1e-9);
};

class OrimagiPhasePlotCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${STYLE}</style><div class="box"><svg role="group"></svg>
      <div class="replay" hidden><button class="play" type="button">Play</button>
      <input class="time" type="range" min="0" max="${STEPS}" aria-label="Replay time"><span class="when"></span></div></div>`;
    this._svg = this.shadowRoot.querySelector('svg');
    this._controls = this.shadowRoot.querySelector('.replay');
    this._play = this.shadowRoot.querySelector('.play');
    this._slider = this.shadowRoot.querySelector('.time');
    this._when = this.shadowRoot.querySelector('.when');
    this._motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this._play.addEventListener('click', () => (this._playing ? this._pause() : this._start()));
    this._slider.addEventListener('input', () => this._scrub(this._slider.value / STEPS));
    // Drawn in real pixels, so the type keeps its size on any width
    this._resize = new ResizeObserver(() => { if (this._svg.clientWidth !== this._width) this._draw(); });
    const open = (e) => {
      const row = e.target.closest('.row');
      if (!row || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: row.dataset.entity } }));
    };
    this._svg.addEventListener('click', open);
    this._svg.addEventListener('keydown', open);
  }

  setConfig(config) {
    if (!Array.isArray(config.entities) || !config.entities.length) throw new Error('entities needs a list of entities');
    if (config.limit !== undefined && !(config.limit > 0)) throw new Error('limit needs a number above 0');
    if (config.range !== undefined && !(config.range > 0)) throw new Error('range needs a number above 0');
    if (config.replay !== undefined && !(config.replay > 0)) throw new Error('replay needs a number of hours above 0');
    this._config = config;
    this._entities = config.entities.map((e) => (typeof e === 'string' ? { entity: e } : e));
    this._controls.hidden = !config.replay;
    this._live();
    this._seen = null;
    if (this._hass) this.hass = this._hass;
  }

  set hass(hass) {
    this._hass = hass;
    const { reference } = this._config;
    const seen = [...this._entities.map((e) => e.entity), reference].map((id) => hass.states[id]);
    if (this._seen?.every((s, i) => s === seen[i])) return;
    this._seen = seen;
    // A replay shows the past, so a new reading waits until it's back at now
    if (this._at === null) this._draw();
  }

  connectedCallback() {
    this._resize.observe(this._svg);
    // The theme's fonts change the text widths that the label column is measured from
    document.fonts.ready.then(() => this._draw());
  }

  disconnectedCallback() {
    this._resize.disconnect();
    this._pause();
  }

  // Back to the current readings. The history is dropped, so the next replay reaches up to its own now.
  _live() {
    this._pause();
    this._at = null;
    this._history = null;
    this._lead = 0;
    this._show(1);
  }

  _show(position, text = 'Now') {
    this._slider.value = Math.round(position * STEPS);
    this._slider.style.setProperty('--at', `${position * 100}%`);
    this._slider.setAttribute('aria-valuetext', text);
    this._when.textContent = text;
  }

  // Fetched at the first touch of the controls, so a card that is only looked at asks for nothing
  _load() {
    if (this._history) return this._history.ready;
    const { replay, reference } = this._config;
    const end = Date.now();
    const history = { start: end - replay * 3600000, end };
    this._history = history;
    const entries = typeof reference === 'string' ? [...this._entities, { entity: reference }] : this._entities;
    history.ready = this._hass
      .callWS({
        type: 'history/history_during_period',
        start_time: new Date(history.start).toISOString(),
        end_time: new Date(end).toISOString(),
        entity_ids: [...new Set(entries.map((e) => e.entity))],
        // Attributes are large, and only thermostats and attribute readings need them
        no_attributes: !entries.some((e) => e.attribute || e.entity.startsWith('climate.')),
        significant_changes_only: false,
      })
      .then((result) => {
        history.series = result;
        history.range = this._range(history);
        return history;
      });
    return history.ready;
  }

  // Every entity's state as it was at a time, shaped like hass.states
  _statesAt({ series }, time) {
    const states = {};
    for (const [id, samples] of Object.entries(series)) {
      let low = 0;
      let high = samples.length;
      while (low < high) {
        const middle = (low + high) >> 1;
        if (samples[middle].lu * 1000 <= time) low = middle + 1;
        else high = middle;
      }
      if (low) states[id] = { state: samples[low - 1].s, attributes: samples[low - 1].a ?? {} };
    }
    return states;
  }

  // One scale for the whole replay, so the ends don't move while it plays
  _range(history) {
    const times = new Set(Object.values(history.series).flatMap((samples) => samples.map((s) => s.lu * 1000)));
    let largest = 0;
    for (const time of times) {
      const states = this._statesAt(history, time);
      const values = this._entities.map((e) => this._read(e, states));
      const reference = this._reference(values.filter(Number.isFinite), states);
      for (const v of values) if (Number.isFinite(v - reference)) largest = Math.max(largest, Math.abs(v - reference));
    }
    return largest;
  }

  // Loads the history, then runs the callback with it, unless the card went back to now in the meantime
  async _withHistory(run) {
    const ready = this._load();
    const history = this._history;
    try {
      await ready;
    } catch (error) {
      if (this._history !== history) return;
      console.warn('orimagi-phase-plot-card: no history', error);
      this._live();
      this._show(1, 'No history');
      return;
    }
    if (this._history === history) run(history);
  }

  _seek(history, position) {
    this._position = position;
    this._at = history.start + position * (history.end - history.start);
    const time = new Date(this._at).toLocaleString(this._hass.locale?.language, { weekday: 'short', hour: '2-digit', minute: '2-digit' });
    this._show(position, time);
    this._draw();
  }

  _scrub(position) {
    this._pause();
    if (position >= 1) { this._live(); this._draw(); return; }
    this._position = position;
    this._slider.style.setProperty('--at', `${position * 100}%`);
    this._withHistory((history) => this._seek(history, this._slider.value / STEPS));
  }

  // From where the slider stands, or from the start when it stands at now
  _start() {
    this._playing = true;
    this._play.textContent = 'Pause';
    this._withHistory((history) => {
      if (!this._playing) return;
      let position = this._at === null ? 0 : this._position;
      let last = performance.now();
      this._seek(history, position);
      const tick = () => {
        const now = performance.now();
        const step = this._motion.matches ? BEAT : 0;
        if (now - last >= step) {
          // A frame after a hidden tab moves on by a moment, not to the end
          position += Math.min(now - last, Math.max(step, 100)) / (SECONDS * 1000);
          last = now;
          if (position >= 1) { this._live(); this._draw(); return; }
          this._seek(history, position);
        }
        this._frame = requestAnimationFrame(tick);
      };
      this._frame = requestAnimationFrame(tick);
    });
  }

  _pause() {
    this._playing = false;
    this._play.textContent = 'Play';
    cancelAnimationFrame(this._frame);
  }

  // A number from an entity's state or attribute, or NaN while it has none
  _read({ entity, attribute }, states) {
    const s = states[entity];
    const climate = entity.startsWith('climate.') && !attribute;
    const raw = climate ? s?.attributes.current_temperature : attribute ? s?.attributes[attribute] : s?.state;
    return raw === null || raw === '' ? NaN : Number(raw);
  }

  // Zero is a number, another entity's value, or else the average. A thermostat stands for its setpoint, the middle of
  // the two in heat and cool, and fallback is for when it has none, such as while it's off.
  _reference(values, states) {
    const { reference, fallback = NaN } = this._config;
    if (typeof reference === 'number') return reference;
    if (!reference) return values.reduce((a, b) => a + b, 0) / values.length;
    let value;
    if (reference.startsWith('climate.')) {
      const low = this._read({ entity: reference, attribute: 'target_temp_low' }, states);
      const high = this._read({ entity: reference, attribute: 'target_temp_high' }, states);
      value = this._read({ entity: reference, attribute: 'temperature' }, states);
      if (!Number.isFinite(value)) value = (low + high) / 2;
    } else value = this._read({ entity: reference }, states);
    return Number.isFinite(value) ? value : fallback;
  }

  _draw() {
    const width = this._svg.clientWidth;
    if (!this._hass || !width) return;
    this._width = width;
    const c = this._config;
    const lang = this._hass.locale?.language;
    const format = (v, digits = c.decimals ?? 1) => Number.isFinite(v) ? v.toLocaleString(lang, { maximumFractionDigits: digits }) : '—';
    // Names and units are today's, and only the readings come from the past
    const past = this._at === null ? null : this._statesAt(this._history, this._at);
    const states = past ?? this._hass.states;
    const rows = this._entities.map((e) => {
      const s = this._hass.states[e.entity];
      return { entity: e.entity, name: e.name ?? s?.attributes.friendly_name ?? e.entity, value: this._read(e, states) };
    });
    const first = this._hass.states[this._entities[0].entity];
    const unit = c.unit ?? first?.attributes.unit_of_measurement ?? (this._entities[0].entity.startsWith('climate.') ? this._hass.config?.unit_system?.temperature : '') ?? '';
    const reference = this._reference(rows.map((r) => r.value).filter(Number.isFinite), states);
    const limit = c.limit ?? 2;
    const offsets = rows.map((r) => r.value - reference);
    const range = c.range ?? 3 * niceStep(Math.max(limit * 1.5, ...(past ? [this._history.range] : offsets.filter(Number.isFinite).map(Math.abs))) / 3);
    const x = (v) => PAD + ((Math.min(range, Math.max(-range, v)) / range + 1) / 2) * (width - 2 * PAD);
    const axis = ROW0 + (rows.length - 1) * PITCH + DROP;

    let html = `<text class="title" x="0" y="12">${esc(c.title ?? 'Phase convergence')}</text>
      <text class="unit" x="${width}" y="12" text-anchor="end">Δ from ${esc(`${format(reference)} ${unit}`.trim())}</text>
      <rect class="band" x="${x(-limit)}" y="${axis - 10}" width="${x(limit) - x(-limit)}" height="10"></rect>`;
    for (const v of [-limit, limit]) html += `<line class="limit" x1="${x(v)}" x2="${x(v)}" y1="${axis - 10}" y2="${axis + 6}"></line>`;
    rows.forEach((r, i) => {
      const off = offsets[i];
      const state = !Number.isFinite(off) ? 'none' : Math.abs(off) > limit ? 'out' : Math.abs(off) > limit / 2 ? 'drift' : 'lock';
      // Past the limit, a row also says so in shape, for a theme without color
      const mark = state !== 'out' ? '' : off > 0 ? ' ▲' : ' ▼';
      const label = `${r.name}, ${format(r.value)} ${unit}` + (Number.isFinite(off) ? `, ${signed(off, format(Math.abs(off)))} from reference` : '') + (state === 'out' ? ', past the limit' : '');
      html += `<g class="row" data-state="${state}" data-entity="${esc(r.entity)}" role="button" tabindex="0" aria-label="${esc(label)}">
        <path class="lead"></path>
        <text class="name" x="0" y="${ROW0 + i * PITCH + 5}">${esc(r.name)}</text>
        <text class="value" y="${ROW0 + i * PITCH + 5}" text-anchor="end">${esc(format(r.value) + mark)}</text>
        ${state === 'none' ? '' : `<rect class="end" x="${x(off) - (state === 'out' ? 5 : 3.5)}" y="${axis - (state === 'out' ? 5 : 3.5)}" width="${state === 'out' ? 10 : 7}" height="${state === 'out' ? 10 : 7}"></rect>`}
      </g>`;
    });
    html += `<line class="axis" x1="${PAD}" x2="${width - PAD}" y1="${axis}" y2="${axis}"></line>`;
    for (let i = -3; i <= 3; i++) {
      const v = (i * range) / 3;
      const zero = i ? '' : ' zero';
      html += `<line class="tick${zero}" x1="${x(v)}" x2="${x(v)}" y1="${axis}" y2="${axis + (i ? 7 : 10)}"></line>
        <text class="num${zero}" x="${x(v)}" y="${axis + 22}" text-anchor="middle">${signed(v, format(Math.abs(v), 2))}</text>`;
    }
    this._svg.setAttribute('height', axis + 28);
    this._svg.innerHTML = html;

    // The label column is as wide as the longest name and value, and each lead starts after it
    const widest = (sel) => Math.max(...[...this._svg.querySelectorAll(sel)].map((t) => t.getComputedTextLength()));
    let lead = Math.min(widest('.name') + widest('.value') + 24, width * 0.65);
    // While replaying it only grows, so the leads don't shake as the numbers change width
    if (past) lead = this._lead = Math.max(this._lead, lead);
    this._svg.querySelectorAll('.row').forEach((row, i) => {
      const y = ROW0 + i * PITCH;
      row.querySelector('.value').setAttribute('x', lead - 8);
      const bend = Math.min(lead + 20 + i * 6, width);
      row.querySelector('.lead').setAttribute('d', Number.isFinite(offsets[i]) ? `M${lead} ${y}H${bend}L${x(offsets[i])} ${axis}` : '');
    });
  }

  getCardSize() {
    return 3 + Math.ceil((this._entities?.length ?? 0) / 3);
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' };
  }
}

customElements.define('orimagi-phase-plot-card', OrimagiPhasePlotCard);
