// A framed section that hides its cards until a tap on REVEAL. Home Assistant has no card that does this without a helper,
// so this one keeps the state itself. It starts closed and closes again when the page changes.
const STYLE = `
  :host { display: block; }
  :host([hidden]) { display: none; }
  .box { border: var(--frame-width) solid var(--eu-border); background: var(--eu-surface); color: var(--eu-ink); }
  .head { display: flex; align-items: center; justify-content: space-between; gap: var(--ha-space-3); padding: 12px 14px 12px 14px; }
  .names { min-width: 0; }
  .supertitle { font: 800 12px/1 var(--eu-mincho); color: var(--eu-accent); margin: 0 0 3px 0; text-transform: var(--label-transform); }
  .title { font: 700 17px/1.2 var(--eu-telop); letter-spacing: var(--label-spacing); text-transform: var(--label-transform); overflow-wrap: anywhere; }
  button { flex: none; min-height: var(--control-height-mini); padding: 8px 14px 8px 14px; border: var(--frame-width) solid var(--btn-frame); border-radius: 0; background: var(--btn-fill); color: var(--btn-ink); font: 700 13px/1 var(--eu-telop); letter-spacing: var(--btn-spacing); text-transform: var(--label-transform); cursor: pointer; transition: var(--transition-interactive), transform var(--duration-fast) var(--ease-standard); }
  button:hover { filter: brightness(1.12); }
  button:active { transform: scale(var(--press-scale)); }
  button:focus-visible { outline: var(--frame-width) solid var(--eu-accent); outline-offset: 2px; }
  .panel { display: flex; flex-direction: column; gap: var(--vertical-stack-card-gap); border-top: 1px solid var(--eu-border-soft); padding: 12px 14px 12px 14px; animation: in var(--duration-slow) var(--ease-standard); }
  .panel[hidden] { display: none; }
  @keyframes in { from { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .panel { animation: none; } button { transition: none; } }
`;
const PAGE_EVENTS = ['location-changed', 'popstate', 'hashchange'];

class OrimagiCollapsibleCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${STYLE}</style>
      <div class="box">
        <div class="head">
          <div class="names"><div class="supertitle"></div><div class="title"></div></div>
          <button type="button" aria-controls="panel"></button>
        </div>
        <div class="panel" id="panel" hidden></div>
      </div>`;
    const $ = (s) => this.shadowRoot.querySelector(s);
    this._el = { supertitle: $('.supertitle'), title: $('.title'), button: $('button'), panel: $('.panel') };
    this._el.button.addEventListener('click', () => this._toggle(this._el.panel.hidden));
    this._left = () => { if (location.href !== this._url) this._toggle(false); };
  }

  setConfig(config) {
    if (!Array.isArray(config.cards)) throw new Error('cards needs a list of cards');
    this._config = config;
    this._el.panel.replaceChildren();
    this._el.supertitle.textContent = config.supertitle ?? '';
    this._el.supertitle.hidden = !config.supertitle;
    this._el.title.textContent = config.title ?? '';
    this._toggle(false);
  }

  set hass(hass) {
    this._hass = hass;
    for (const card of this._el.panel.children) card.hass = hass;
  }

  set preview(preview) {
    this._preview = preview;
    for (const card of this._el.panel.children) card.preview = preview;
  }

  connectedCallback() {
    PAGE_EVENTS.forEach((e) => window.addEventListener(e, this._left));
  }

  disconnectedCallback() {
    PAGE_EVENTS.forEach((e) => window.removeEventListener(e, this._left));
    this._toggle(false);
  }

  _toggle(open) {
    const { button, panel } = this._el;
    // The cards are made on the first tap, when they have a size to lay themselves out in
    if (open && !panel.children.length) {
      for (const config of this._config.cards) {
        const card = document.createElement('hui-card');
        card.hass = this._hass;
        card.preview = this._preview;
        card.config = config;
        card.load();
        panel.appendChild(card);
      }
    }
    panel.hidden = !open;
    this._url = location.href;
    button.textContent = open ? this._config.close_label ?? 'Conceal' : this._config.open_label ?? 'Reveal';
    button.setAttribute('aria-expanded', String(open));
  }

  getCardSize() {
    return 2;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' };
  }
}

customElements.define('orimagi-collapsible-card', OrimagiCollapsibleCard);
