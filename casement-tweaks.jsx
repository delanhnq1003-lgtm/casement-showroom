// casement-tweaks.jsx — Casement Showroom premium tweaks panel

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "teal",
  "statsMode": "digits",
  "terminal": "noir",
  "cards": "solid",
  "heading": "serif",
  "overlayDepth": 72,
  "grain": 25,
  "glow": 50,
  "scanlines": false,
  "animateStats": true
}/*EDITMODE-END*/;

const THEMES = {
  teal:    { accent: 'oklch(62% 0.14 185)', dim: 'oklch(42% 0.10 185)', glow: 'oklch(62% 0.14 185 / 0.15)', text: 'oklch(10% 0.04 285)' },
  coral:   { accent: 'oklch(63% 0.14 35)',  dim: 'oklch(43% 0.09 35)',  glow: 'oklch(63% 0.14 35  / 0.15)', text: 'oklch(10% 0.04 285)' },
  violet:  { accent: 'oklch(66% 0.20 290)', dim: 'oklch(46% 0.12 290)', glow: 'oklch(66% 0.20 290 / 0.15)', text: 'oklch(10% 0.04 285)' },
  gold:    { accent: 'oklch(73% 0.16 82)',  dim: 'oklch(53% 0.10 82)',  glow: 'oklch(73% 0.16 82  / 0.15)', text: 'oklch(10% 0.04 285)' },
  ghost:   { accent: 'oklch(84% 0.00 0)',   dim: 'oklch(55% 0.00 0)',   glow: 'oklch(84% 0.00 0   / 0.15)', text: 'oklch(10% 0.04 285)' },
};

function applyTheme(name) {
  const t = THEMES[name] || THEMES.teal;
  const r = document.documentElement;
  r.style.setProperty('--accent',      t.accent);
  r.style.setProperty('--accent-dim',  t.dim);
  r.style.setProperty('--accent-glow', t.glow);
  r.style.setProperty('--accent-text', t.text);
}

function CasementTweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const root = document.documentElement;

  React.useEffect(() => { applyTheme(t.theme); },          [t.theme]);
  React.useEffect(() => { root.dataset.stats    = t.statsMode; triggerStatAnim(); }, [t.statsMode]);
  React.useEffect(() => { root.dataset.terminal = t.terminal; },  [t.terminal]);
  React.useEffect(() => { root.dataset.cards    = t.cards; },     [t.cards]);
  React.useEffect(() => { root.dataset.heading  = t.heading; },   [t.heading]);

  React.useEffect(() => {
    root.style.setProperty('--overlay-opacity', (t.overlayDepth / 100).toFixed(2));
  }, [t.overlayDepth]);

  React.useEffect(() => {
    root.style.setProperty('--grain-opacity', (t.grain / 100 * 0.06).toFixed(4));
  }, [t.grain]);

  React.useEffect(() => {
    root.style.setProperty('--glow-scale', (t.glow / 100).toFixed(2));
  }, [t.glow]);

  React.useEffect(() => {
    const el = document.getElementById('scanline-layer');
    if (el) el.style.display = t.scanlines ? 'block' : 'none';
  }, [t.scanlines]);

  return (
    <TweaksPanel title="Casement">

      <TweakSection label="Palette" />
      <TweakSelect label="Accent theme" value={t.theme}
        options={[
          { value: 'teal',   label: '● Surveillance Teal' },
          { value: 'coral',  label: '● Burnt Coral' },
          { value: 'violet', label: '● Electric Violet' },
          { value: 'gold',   label: '● Archive Gold' },
          { value: 'ghost',  label: '● Ghost / Mono' },
        ]}
        onChange={v => setTweak('theme', v)} />
      <TweakSlider label="Glow intensity" value={t.glow} min={0} max={100} unit="%"
        onChange={v => setTweak('glow', v)} />
      <TweakSlider label="Grain texture" value={t.grain} min={0} max={80} unit="%"
        onChange={v => setTweak('grain', v)} />

      <TweakSection label="Statistics" />
      <TweakRadio label="Display mode" value={t.statsMode}
        options={[
          { value: 'digits',  label: 'Digits' },
          { value: 'bars',    label: 'Bars' },
          { value: 'radial',  label: 'Radial' },
        ]}
        onChange={v => setTweak('statsMode', v)} />
      <TweakToggle label="Animate on scroll" value={t.animateStats}
        onChange={v => setTweak('animateStats', v)} />

      <TweakSection label="Intel Panel" />
      <TweakSelect label="Panel style" value={t.terminal}
        options={[
          { value: 'noir',      label: 'Noir Glass (default)' },
          { value: 'holo',      label: 'Holographic' },
          { value: 'matrix',    label: 'Matrix Feed' },
          { value: 'blueprint', label: 'Blueprint' },
        ]}
        onChange={v => setTweak('terminal', v)} />
      <TweakToggle label="Scanline overlay" value={t.scanlines}
        onChange={v => setTweak('scanlines', v)} />

      <TweakSection label="Hero Cards" />
      <TweakRadio label="Card style" value={t.cards}
        options={[
          { value: 'solid',   label: 'Solid' },
          { value: 'glass',   label: 'Glass' },
          { value: 'outline', label: 'Outline' },
        ]}
        onChange={v => setTweak('cards', v)} />
      <TweakSlider label="Overlay depth" value={t.overlayDepth} min={20} max={100} unit="%"
        onChange={v => setTweak('overlayDepth', v)} />

      <TweakSection label="Typography" />
      <TweakRadio label="Heading font" value={t.heading}
        options={[
          { value: 'serif', label: 'Serif' },
          { value: 'sans',  label: 'Sans' },
          { value: 'mono',  label: 'Mono' },
        ]}
        onChange={v => setTweak('heading', v)} />

    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<CasementTweaks />);
