// EVA-UI's stat tile: a key line, a large value with its unit and a caption. The value takes a tone past a limit.
// Home Assistant has no card with this layout.
const STYLE = `
  :host { display: block; height: 100%; }
  button { container-type: inline-size; display: flex; flex-direction: column; gap: 4px; box-sizing: border-box; width: 100%; height: 100%; min-width: 0; padding: 10px 14px 10px 14px; border: var(--frame-width) solid var(--eu-border-soft); border-radius: 0; background: var(--eu-surface); color: var(--eu-ink); text-align: start; cursor: pointer; font-family: var(--eu-telop); }
  button:focus-visible { outline: var(--frame-width) solid var(--eu-accent); outline-offset: 2px; }
  .key, .caption, .value { max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .key { font: 700 14px/1.2 var(--eu-telop); letter-spacing: var(--label-spacing); text-transform: var(--label-transform); color: var(--readout-key); }
  .jp { font: 800 11px/1 var(--eu-mincho); color: var(--eu-muted); margin-inline-start: 6px; }
  .value { font: var(--readout-weight) min(40px, 27cqi)/1.1 var(--eu-display); min-height: 44px; font-variant-numeric: tabular-nums; }
  .unit { font: 700 15px/1 var(--eu-telop); color: var(--eu-muted); margin-inline-start: 3px; }
  .caption { min-height: 1.2em; font: 400 12px/1.2 var(--eu-mono); color: var(--eu-muted); }
  [data-tone="ok"] .value { color: var(--eu-mint); }
  [data-tone="warn"] .value { color: var(--phase-drift); }
  [data-tone="alert"] { border-color: var(--eu-alert); box-shadow: var(--eu-alert-glow); }
  [data-tone="alert"] .value { color: var(--eu-alert); }
  /* a tone past a limit also shows in shape, for a theme without color */
  [data-tone="warn"] .key::before { content: '△ '; }
  [data-tone="alert"] .key::before { content: '▲ '; }
`;
const past = (limits, v) => (limits?.above !== undefined && v > limits.above) || (limits?.below !== undefined && v < limits.below);

class OrimagiStatTileCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${STYLE}</style>
      <button type="button">
        <span class="key"><span class="label"></span><span class="jp"></span></span>
        <span class="value"><span class="number"></span><span class="unit"></span></span>
        <span class="caption"></span>
      </button>`;
    const $ = (s) => this.shadowRoot.querySelector(s);
    this._el = { button: $('button'), label: $('.label'), jp: $('.jp'), number: $('.number'), unit: $('.unit'), caption: $('.caption') };
    this._el.button.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: this._config.entity } }));
    });
  }

  setConfig(config) {
    if (!config.entity) throw new Error('entity is needed');
    this._config = config;
    this._state = null;
    if (this._hass) this.hass = this._hass;
  }

  set hass(hass) {
    this._hass = hass;
    const c = this._config;
    const s = hass.states[c.entity];
    if (s && s === this._state) return;
    this._state = s;
    const climate = c.entity.startsWith('climate.') && !c.attribute;
    const attribute = climate ? 'current_temperature' : c.attribute;
    const raw = attribute ? s?.attributes[attribute] : s?.state;
    const number = raw === null || raw === '' ? NaN : Number(raw);
    const missing = raw === undefined || raw === null || raw === 'unavailable' || raw === 'unknown';
    const numeric = Number.isFinite(number);
    this._el.label.textContent = c.label ?? s?.attributes.friendly_name ?? c.entity;
    this._el.jp.textContent = c.label_jp ?? '';
    this._el.number.textContent = missing ? '—'
      : numeric ? number.toLocaleString(hass.locale?.language, { maximumFractionDigits: c.decimals ?? 1 })
      : !attribute && hass.formatEntityState ? hass.formatEntityState(s) : raw;
    this._el.unit.textContent = missing ? '' : c.unit ?? (climate ? hass.config?.unit_system?.temperature : !attribute ? s.attributes.unit_of_measurement : '') ?? '';
    this._el.caption.textContent = c.caption ?? '';
    this._el.button.dataset.tone = !numeric ? 'default' : past(c.alert, number) ? 'alert' : past(c.warn, number) ? 'warn' : c.tone ?? 'default';
  }

  getCardSize() {
    return 2;
  }

  getGridOptions() {
    return { columns: 6, rows: 'auto' };
  }
}

customElements.define('orimagi-stat-tile-card', OrimagiStatTileCard);
