// EVA-UI's waveform: a moving ribbon on a canvas, only for looks. With no header or legend it's the bare plot.
// Home Assistant has no card that draws this.
const STYLE = `
  :host { display: block; height: 100%; }
  .wave { display: flex; flex-direction: column; box-sizing: border-box; height: 100%; min-width: 0; color: var(--eu-ink); font-family: var(--eu-telop); }
  .wave.chrome { gap: 10px; padding: 14px 16px 12px 16px; border: var(--frame-width) solid var(--eu-border-soft); background: var(--eu-surface); }
  .plot { position: relative; flex: 1 1 200px; min-height: 60px; overflow: hidden; }
  canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
  .head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 12px; }
  .titles { flex: 1 1 12em; min-width: 0; }
  .title { font: 700 17px/1.1 var(--eu-telop); letter-spacing: var(--label-spacing); text-transform: var(--label-transform); color: var(--readout-key); }
  .subtitle { margin-top: 4px; font: 400 12px/1.35 var(--eu-mono); color: var(--eu-muted); }
  .readout { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; margin-inline-start: auto; padding: 6px 10px 6px 10px; border: var(--frame-width) solid var(--eu-border); }
  .key { font: 400 10px/1 var(--eu-mono); letter-spacing: 0.1em; color: var(--eu-muted); }
  .value { font: var(--readout-weight) 20px/1 var(--readout-font); font-variant-numeric: tabular-nums; color: var(--eu-accent); }
  .unit { margin-inline-start: 4px; font-size: 11px; color: var(--eu-muted); }
  .alert .readout { border-color: var(--eu-alert); }
  .alert .value { color: var(--eu-alert); }
  /* past the tolerance also shows in shape, for a theme without color */
  .alert .value::before { content: '▲ '; }
  .legend { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px; font: 400 11px/1 var(--eu-mono); letter-spacing: 0.06em; color: var(--eu-muted); }
  .legend span { display: inline-flex; align-items: center; gap: 7px; }
  .legend i { width: 9px; height: 9px; }
`;
const DEFAULTS = { phase: 12, tolerance: 22, reference: false, amplitude: 0.36, speed: 1, cycles: 1.25, paused: false, axis: true, grid: true, rails: true, header: true };
const NUMBERS = ['phase', 'tolerance', 'amplitude', 'speed', 'cycles', 'height'];
// Each color option and the variables it sets, which the theme names for every waveform
const COLORS = {
  background: ['bg'],
  grid: ['grid'],
  carrier: ['back'],
  signal: ['main-1', 'main-2', 'main-3'],
  offset: ['offset', 'offset-alert'],
  reference: ['ref-1', 'ref-2'],
  rail: ['rail'],
  scale: ['scale'],
};
const TONES = { signal: 'main-2', offset: 'offset', carrier: 'back', reference: 'ref-1' };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const signed = (n) => (n > 0 ? `+${n}` : `${n}`);

class OrimagiWaveformCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${STYLE}</style><div class="wave"></div>`;
    this._elapsed = 0;
    this._frame = 0;
    this._inView = true;
    this._motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this._wake = () => this._start();
  }

  setConfig(config) {
    const c = { ...DEFAULTS, ...config };
    for (const key of NUMBERS) if (c[key] !== undefined && !Number.isFinite(c[key])) throw new Error(`${key} needs a number`);
    this._config = c;
    this._ticks = { min: -5, max: 5, step: 1, ...c.ticks };
    const { min, max, step } = this._ticks;
    if (!(max > min && step > 0)) throw new Error('ticks needs max above min and a step above 0');
    this._build();
  }

  set hass(hass) {
    // A new theme brings new colors, which a still wave has to be painted with again
    if (hass.themes === this._themes && hass.selectedTheme === this._selected) return;
    this._themes = hass.themes;
    this._selected = hass.selectedTheme;
    requestAnimationFrame(() => this._restyle());
  }

  _build() {
    const c = this._config;
    const alert = !c.reference && Math.abs(c.phase) > c.tolerance;
    const readout = c.readout === true ? { label: 'PHASE' } : c.readout;
    const head = c.header && (c.title !== undefined || c.subtitle !== undefined || !!readout);
    const legend = c.legend === true
      ? (c.reference ? ['reference', 'carrier'] : ['signal', 'offset', 'carrier']).map((tone) => ({ label: tone.toUpperCase(), tone }))
      : Array.isArray(c.legend) ? c.legend : [];
    const box = this.shadowRoot.querySelector('.wave');
    box.className = `wave${head || legend.length ? ' chrome' : ''}${alert ? ' alert' : ''}`;
    const line = (cls, text) => (text === undefined ? '' : `<div class="${cls}">${esc(text)}</div>`);
    const value = readout && `<div class="readout">${line('key', readout.label)}<div class="value">${esc(readout.value ?? signed(c.phase))}${readout.unit === undefined ? '' : `<span class="unit">${esc(readout.unit)}</span>`}</div></div>`;
    const name = c.aria_label ?? (c.title === undefined ? 'Live waveform' : `${c.title}: live waveform`);
    box.innerHTML = `${head ? `<div class="head"><div class="titles">${line('title', c.title)}${line('subtitle', c.subtitle)}</div>${value || ''}</div>` : ''}
      <div class="plot"><canvas role="img" aria-label="${esc(name)}"></canvas></div>
      ${legend.length ? `<div class="legend">${legend.map((i) => `<span><i></i>${esc(i.label)}</span>`).join('')}</div>` : ''}`;
    box.querySelectorAll('.legend i').forEach((swatch, i) => {
      const tone = legend[i].tone ?? 'signal';
      swatch.style.background = legend[i].color ?? `var(--wf-${tone === 'offset' && alert ? 'offset-alert' : TONES[tone]})`;
    });

    this._plot = box.querySelector('.plot');
    this._canvas = box.querySelector('canvas');
    // A set height is kept, otherwise the plot is 200px or fills a card of a set size
    if (c.height !== undefined) this._plot.style.flex = `0 0 ${c.height}px`;

    for (const names of Object.values(COLORS)) for (const n of names) this.style.removeProperty(`--wf-${n}`);
    for (const [key, names] of Object.entries(COLORS)) {
      const given = c.colors?.[key];
      if (given === undefined) continue;
      names.forEach((n, i) => this.style.setProperty(`--wf-${n}`, Array.isArray(given) ? given[i] ?? given[given.length - 1] : given));
    }
    if (this.isConnected) this._watch();
  }

  connectedCallback() {
    if (this._plot) this._watch();
  }

  disconnectedCallback() {
    this._stop();
    this._resize?.disconnect();
    this._seen?.disconnect();
    document.removeEventListener('visibilitychange', this._wake);
    this._motion.removeEventListener('change', this._wake);
  }

  // The wave runs only while it's on screen, in a visible tab and without reduced motion
  _watch() {
    this.disconnectedCallback();
    this._resize = new ResizeObserver(() => this._size());
    this._resize.observe(this._plot);
    this._seen = new IntersectionObserver(([entry]) => {
      this._inView = entry.isIntersecting;
      this._start();
    });
    this._seen.observe(this._plot);
    document.addEventListener('visibilitychange', this._wake);
    this._motion.addEventListener('change', this._wake);
    document.fonts.ready.then(() => this._restyle());
    this._start();
  }

  _moving() {
    return !this._motion.matches && !this._config.paused && this._config.speed !== 0;
  }

  _start() {
    this._stop();
    if (!this._inView || document.hidden || !this.isConnected) return;
    if (!this._moving()) { this._paint(); return; }
    let last = performance.now();
    const tick = (now) => {
      this._elapsed += Math.min(0.08, Math.max(0, now - last) / 1000) * this._config.speed;
      last = now;
      this._paint();
      this._frame = requestAnimationFrame(tick);
    };
    this._frame = requestAnimationFrame(tick);
  }

  _stop() {
    cancelAnimationFrame(this._frame);
    this._frame = 0;
  }

  _size() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this._width = Math.max(80, this._plot.clientWidth);
    this._height = Math.max(60, this._plot.clientHeight);
    this._canvas.width = Math.round(this._width * ratio);
    this._canvas.height = Math.round(this._height * ratio);
    this._ratio = ratio;
    this._paint();
  }

  _restyle() {
    this._colors = null;
    if (this.isConnected && !this._frame) this._paint();
  }

  _read() {
    const css = getComputedStyle(this);
    const get = (name) => css.getPropertyValue(`--wf-${name}`).trim();
    const colors = {};
    for (const n of Object.values(COLORS).flat()) colors[n] = get(n);
    colors.strand = parseFloat(get('strand')) || 1;
    colors.cross = parseFloat(get('grid-width')) || 1;
    colors.thick = parseFloat(get('rail-height')) || 1;
    colors.font = `700 11px ${css.getPropertyValue('--eu-telop').trim() || 'sans-serif'}`;
    this._readAt = performance.now();
    return colors;
  }

  _paint() {
    if (!this._width) return;
    // A stylesheet can change the colors at any time, so they're read again once a second
    if (!this._colors || performance.now() - this._readAt > 1000) this._colors = this._read();
    const s = this._colors;
    const c = this._config;
    const w = this._width;
    const h = this._height;
    const t = this._elapsed;
    const ctx = this._canvas.getContext('2d');
    ctx.setTransform(this._ratio, 0, 0, this._ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (s.bg && s.bg !== 'transparent') {
      ctx.fillStyle = s.bg;
      ctx.fillRect(0, 0, w, h);
    }

    const top = c.rails ? 24 : 12;
    const bottom = h - (c.axis ? 30 : c.rails ? 14 : 12);
    const middle = (top + bottom) / 2;
    const amp = (bottom - top) * Math.max(0, Math.min(0.5, c.amplitude));
    const drift = c.reference ? 0 : (c.phase / 50) * 1.15;
    const span = Math.PI * 2 * c.cycles;

    if (c.grid) {
      ctx.strokeStyle = s.grid;
      ctx.lineWidth = s.cross;
      ctx.beginPath();
      for (let col = 1; col <= 4; col++) {
        const x = (w * col) / 5;
        for (const y of [top + 20, middle, bottom - 20]) {
          ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y);
          ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 6);
        }
      }
      ctx.stroke();
    }

    // A tube is a bundle of sine strands, closed by rings every few steps
    const tube = (offset, color, width, strands, rings) => {
      const angle = (i) => (i / 96) * span - t * 1.55 + offset;
      for (let k = 0; k < strands; k++) {
        const f = k / (strands - 1);
        ctx.beginPath();
        for (let i = 0; i <= 96; i++) ctx.lineTo((i / 96) * w, middle + Math.sin(angle(i) + f * 1.25) * amp);
        ctx.strokeStyle = color(f);
        ctx.lineWidth = width * s.strand;
        ctx.stroke();
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = color(0.5);
      for (let i = 0; rings && i <= 96; i += rings) {
        const y0 = middle + Math.sin(angle(i)) * amp;
        const y1 = middle + Math.sin(angle(i) + 1.25) * amp;
        ctx.beginPath();
        ctx.ellipse((i / 96) * w, (y0 + y1) / 2, 6, Math.max(3, Math.abs(y1 - y0) / 2), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    };
    tube(1.9 + drift * 0.7, () => s.back, 1.6, 5, 0);
    if (c.reference) tube(0, (f) => s[f < 0.5 ? 'ref-1' : 'ref-2'], 1.5, 10, 6);
    else {
      tube(0, (f) => s[f < 0.35 ? 'main-1' : f < 0.7 ? 'main-2' : 'main-3'], 1.5, 11, 5);
      tube(drift + 0.35, () => s[Math.abs(c.phase) > c.tolerance ? 'offset-alert' : 'offset'], 1.3, 6, 0);
    }

    if (c.rails) {
      ctx.fillStyle = s.rail;
      ctx.fillRect(0, top - 2, w, s.thick);
      ctx.fillRect(0, bottom - 1, w, s.thick);
    }

    if (c.axis) {
      const { min, max, step } = this._ticks;
      ctx.fillStyle = ctx.strokeStyle = s.scale;
      ctx.font = s.font;
      ctx.direction = 'ltr';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const count = Math.min(200, Math.floor((max - min) / step + 1e-9));
      for (let k = 0; k <= count; k++) {
        const n = +(min + k * step).toFixed(6);
        const x = w * (0.06 + ((n - min) / (max - min)) * 0.88);
        ctx.lineWidth = n === 0 ? 2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(x, bottom + 2);
        ctx.lineTo(x, bottom + (n === 0 ? 10 : 6));
        ctx.stroke();
        ctx.fillText(signed(n), x, bottom + 11);
      }
    }
  }

  getCardSize() {
    return Math.ceil((this._config?.height ?? 200) / 50);
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto' };
  }
}

customElements.define('orimagi-waveform-card', OrimagiWaveformCard);
