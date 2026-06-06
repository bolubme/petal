// ═══════════════════════════════════════════════════════════════════════
// BLOOMLETTER — 3-page wizard
// Page 1 (pick) → Page 2 (arrange) → Page 3 (message)
// ═══════════════════════════════════════════════════════════════════════

// ── CONFIG ───────────────────────────────────────────────────────────────────
const CANVAS_W    = 600;
const CANVAS_H    = 600;
const TIE_X       = 300;
const OPENING_Y   = 376;   // top edge of the bouquet wrap (where flowers emerge)
const TIE_Y       = 526;   // where stems converge — at the ribbon, INSIDE the wrap
const BASE_STEM_H = 480;   // gap (TIE_Y - OPENING_Y) = 150 = 31 % of 480 hidden
const WRAP_SCALE  = 0.85;  // bigger wrap so flowers sit INSIDE it
const MAX_STEMS   = 5;

// Tight hand-tied bunch — narrow fan, flowers stay packed near the tie
const ARRANGEMENT = {
  FAN_AT_1: 0,   FAN_AT_3: 22,  FAN_AT_5: 42,
  SCL_AT_1: 1.0, SCL_AT_5: 0.92,
};

const PRESETS = [
  { id: 'p182', title: 'Pink Tulip',     desc: 'Wrap · Soft',         file: 'pre-tied/stem-182.svg' },
  { id: 'p183', title: 'Coral Ribbon',   desc: 'Ribbon · Chic',       file: 'pre-tied/stem-183.svg' },
  { id: 'p184', title: 'Lavender Wrap',  desc: 'Wrap · Dreamy',       file: 'pre-tied/stem-184.svg' },
  { id: 'p185', title: 'Twine Tie',      desc: 'Ribbon · Rustic',     file: 'pre-tied/stem-185.svg' },
  { id: 'p186', title: 'Coral Cone',     desc: 'Wrap · Bold',         file: 'pre-tied/stem-186.svg' },
  { id: 'p187', title: 'Pink Bow',       desc: 'Ribbon · Sweet',      file: 'pre-tied/stem-187.svg' },
  { id: 'p188', title: 'Twine Bow',      desc: 'Ribbon · Wild',       file: 'pre-tied/stem-188.svg' },
  { id: 'p189', title: 'Pink V-Wrap',    desc: 'Wrap · Romantic',     file: 'pre-tied/stem-189.svg' },
  { id: 'b09', title: 'Sunday Morning',  desc: 'Loose · Cheery',  file: 'pre-tied/0b89f616f082cde792a692b865f53b43.png' },
  { id: 'b10', title: 'Old Letter',  desc: 'Painterly · Soft',       file: 'pre-tied/0d8955ce9ce88e73cc2610f751411e48.png' },
  { id: 'b11', title: 'Cottage Window',  desc: 'Garden · Warm',    file: 'pre-tied/17b720a82f855f9026e1adc2c5ef669d.png' },
  { id: 'b12', title: 'First Light',  desc: 'Pastel · Gentle',     file: 'pre-tied/1d68a6bcea83883b04e79355b2f6ede7.png' },
  { id: 'b13', title: 'Summer Stroll',  desc: 'Meadow · Loose',      file: 'pre-tied/20c9dfa0fbaa2e839d696550d220f8ac.png' },
  { id: 'b14', title: 'Linen Press',  desc: 'Hand-tied · Classic', file: 'pre-tied/2efbc75437d2ae1a322403eb3a82d565.png' },
  { id: 'b15', title: 'Garden Party',  desc: 'Cheerful · Bright',    file: 'pre-tied/347af28770fad2dc9de6369ce8ff8d25.png' },
  { id: 'b16', title: 'Petal Note',  desc: 'Posy · Tender',        file: 'pre-tied/3503c31e5de62c977a255e54e7f17083.png' },
  { id: 'b17', title: 'Country Lane',  desc: 'Wild · Bold',      file: 'pre-tied/36cfbcdde41a95953ab5b12fb294c67a.png' },
  { id: 'b18', title: 'Studio Sketch',  desc: 'Refined · Quiet',    file: 'pre-tied/44c29b145d9afdf1fe66b678a5cfcdc6.png' },
  { id: 'b19', title: 'Apres-Midi',  desc: 'Pastel · Lavender',       file: 'pre-tied/4c341189b815315a996377df0df639e1.png' },
  { id: 'b20', title: 'Twilight Garden',  desc: 'Quiet · Dusky',    file: 'pre-tied/4ece379b69f7783e1bd0182fe651f1a1.png' },
  { id: 'b21', title: 'Sunday Field',  desc: 'Cottage · Joyful',    file: 'pre-tied/56720c0f0987ed82a72db35faac550bf.png' },
  { id: 'b22', title: 'Wildflower Walk',  desc: 'Loose · Romantic',        file: 'pre-tied/73a7c111eda1d9a3908548ebdf1f3621.png' },
  { id: 'b23', title: 'Honey Light',  desc: 'Garden · Golden',       file: 'pre-tied/7dc8a3333b368914cf6502df8b621524.png' },
  { id: 'b24', title: 'Hand Picked',  desc: 'Posy · Sweet',       file: 'pre-tied/89e70249f5385ef7eca807736dc852a3.png' },
  { id: 'b25', title: 'Saturday Market',  desc: 'Meadow · Sunny',        file: 'pre-tied/8b0b24def686c80797927729693319e5.png' },
  { id: 'b26', title: 'Atelier No. 1',  desc: 'Studio · Refined',     file: 'pre-tied/8f04676dc07924efb9e6198fd38b6964.png' },
  { id: 'b27', title: 'Soft Sunday',  desc: 'Pastel · Light',  file: 'pre-tied/a4bf74080c18d88c561fa9f7c6271407.png' },
  { id: 'b28', title: 'Late Bloom',  desc: 'Cottage · Late Summer',      file: 'pre-tied/ad70d4dbe62dbef0328215d4f8896ca8.png' },
  { id: 'b29', title: 'Spring Errand',  desc: 'Garden · Joyful',     file: 'pre-tied/b4e330fe3dd80a661634b89337734424.png' },
  { id: 'b30', title: 'Quiet Wednesday',  desc: 'Studio · Gentle',      file: 'pre-tied/f311c134476f614b76667d00220d053e.png' },
  { id: 'b31', title: 'Love Letter',  desc: 'Posy · Romantic',      file: 'pre-tied/f928093e340cd48cbde2ac4a87ae0fd1.png' },
  { id: 'b32', title: 'Wild Morning',  desc: 'Wild · Free',         file: 'pre-tied/f9416a09fa7e6ec74f59c13be87c3611.png' },
  { id: 'b33', title: 'First Anniversary',  desc: 'Garden · Pastel',     file: 'pre-tied/fd20b8e9cfab148ee07b2e58521bd1a3.png' },
  { id: 'b34', title: 'Garden Posy',     desc: 'Cottage · Cheery',      file: 'pre-tied/flower1.png' },
  { id: 'b35', title: 'Maison Florale 1', desc: 'Refined · Classic',   file: 'pre-tied/tibbixel-dot-com-35061-tpng.png' },
  { id: 'b36', title: 'Maison Florale 2', desc: 'Refined · Painterly', file: 'pre-tied/tibbixel-dot-com-35070-tpng.png' },
  { id: 'b37', title: 'Maison Florale 3', desc: 'Refined · Soft',      file: 'pre-tied/tibbixel-dot-com-35078-tpng.png' },
  { id: 'b38', title: 'Maison Florale 4', desc: 'Refined · Tender',    file: 'pre-tied/tibbixel-dot-com-35080-tpng.png' },
  { id: 'b39', title: 'Maison Florale 5', desc: 'Refined · Wild',      file: 'pre-tied/tibbixel-dot-com-35154-svg.svg' },
];

// Each style is { spread, sweep, curve, label }:
//   spread — fan-width multiplier (1 = default)
//   sweep  — base angle bias in degrees (positive = leans right)
//   curve  — how much outer stems bow outward (creates a C-shape)
const STYLE_CONFIG = {
  round:     { spread: 1.0,  sweep: 0,   curve: 0,    label: 'Round' },
  wild:      { spread: 1.3,  sweep: 0,   curve: 0,    label: 'Wild' },
  linear:    { spread: 0.4,  sweep: 0,   curve: 0,    label: 'Linear' },
  cascading: { spread: 0.9,  sweep: 0,   curve: 0,    label: 'Cascading' },
  gathered:  { spread: 0.5,  sweep: 0,   curve: 0,    label: 'Gathered' },
  vertical:  { spread: 0.18, sweep: 0,   curve: 0,    label: 'Vertical' },
  explosion: { spread: 1.7,  sweep: 0,   curve: 0,    label: 'Explosion' },
  swept:     { spread: 0.95, sweep: 14,  curve: 0,    label: 'Swept' },
  crescent:  { spread: 1.15, sweep: 0,   curve: 0.55, label: 'Crescent' },
};
const STYLES = Object.keys(STYLE_CONFIG);
const STYLE_LABELS = Object.fromEntries(STYLES.map(s => [s, STYLE_CONFIG[s].label]));

// Card-handwriting fonts shown on the note-writing page. Each chip renders
// its own name IN that font so you preview as you choose.
const FONT_OPTIONS = [
  { id: 'caveat',     label: 'Caveat',      family: "'Caveat', cursive",             size: 22, weight: 500 },
  { id: 'patrick',    label: 'Patrick',     family: "'Patrick Hand', cursive",       size: 19, weight: 400 },
  { id: 'indie',      label: 'Indie',       family: "'Indie Flower', cursive",       size: 20, weight: 400 },
  { id: 'shadows',    label: 'Shadows',     family: "'Shadows Into Light', cursive", size: 20, weight: 400 },
  { id: 'dancing',    label: 'Dancing',     family: "'Dancing Script', cursive",     size: 22, weight: 600 },
  { id: 'sacramento', label: 'Sacramento',  family: "'Sacramento', cursive",         size: 24, weight: 400 },
  { id: 'vibes',      label: 'Great Vibes', family: "'Great Vibes', cursive",        size: 26, weight: 400 },
  { id: 'italianno',  label: 'Italianno',   family: "'Italianno', cursive",          size: 28, weight: 400 },
];
const CARD_FONT_IDS = FONT_OPTIONS.map(f => f.id);

const SET_LABELS = {
  1: 'Cartoon', 2: 'Line Art', 3: 'Doodle Accents', 4: 'Soft Florals',
  5: 'Mimosa', 6: 'Spring Flowers', 7: 'Painterly', 8: 'Greenery',
  9: 'Tropical', 10: 'Doodle Flowers', 11: 'Realistic · A', 12: 'Illustrated · A',
  13: 'Illustrated · B', 14: 'Realistic · B', 15: 'Meadow Mix', 16: 'Illustrated · C',
  99: 'Extras',
};

// ── STATE ────────────────────────────────────────────────────────────────────
let catalog         = {};
const svgCache      = new Map();
let instanceCounter = 0;
let renderSeq       = 0;

const state = {
  page: 'pick',                // 'pick' | 'arrange' | 'message'
  tab: 'build',                // 'build' | 'pretied'
  stems: [],                   // [{ id, instanceId, role, lengthMul }]
  style: 'round',
  selectedPreset: null,
  roleFilter: 'all',
  bouquetOffset: { x: 0, y: 0 },   // user drag offset for the whole bouquet
  shuffleSeed:   0,                // bump to randomize which flower sits where
  cardFont:      'caveat',         // handwriting font on the recipient card
  vaseId:      'urn',              // which vase from VASES
  vaseScale:   1.0,                // multiplier on default vase size (0.6 – 1.6)
  vaseOffsetY: 0,                  // vertical offset for the vase only (−150 to +120)
  paperColor:  '#ece0d0',          // (legacy, kept for share-URL back-compat)
  ribbonColor: '#e07a9c',          // (legacy)
  msg: { to: '', from: '', text: '' },
};

// ── UTILS ────────────────────────────────────────────────────────────────────
function cap(s)      { return s ? s[0].toUpperCase() + s.slice(1) : ''; }
function stemNum(id) { return parseInt(id.replace('stem-', '')) || 0; }
function lerp(a, b, t) { return a + (b - a) * t; }
function seeded(idx, salt) {
  const x = Math.sin(idx * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}
// Stable per-stem seed derived from instanceId — survives layer reorders so a
// stem's angle/jitter never changes when the user moves it up/down in the list.
function seedFor(stem) {
  const m = stem && stem.instanceId && stem.instanceId.match(/inst-(\d+)/);
  return m ? parseInt(m[1], 10) : 0;
}
// Lighten (p > 0) or darken (p < 0) a #rrggbb color by a fraction.
function shade(hex, p) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = c => {
    const v = p > 0 ? c + (255 - c) * p : c * (1 + p);
    return Math.max(0, Math.min(255, Math.round(v)));
  };
  return '#' + [f(r), f(g), f(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function fanForCount(n) {
  if (n <= 1) return ARRANGEMENT.FAN_AT_1;
  if (n <= 3) return lerp(ARRANGEMENT.FAN_AT_1, ARRANGEMENT.FAN_AT_3, (n - 1) / 2);
  return            lerp(ARRANGEMENT.FAN_AT_3, ARRANGEMENT.FAN_AT_5, Math.min((n - 3) / 2, 1));
}
function scaleForCount(n) {
  if (n <= 1) return ARRANGEMENT.SCL_AT_1;
  return            lerp(ARRANGEMENT.SCL_AT_1, ARRANGEMENT.SCL_AT_5, Math.min((n - 1) / 4, 1));
}

// ── SVG LOADING + NAMESPACING ───────────────────────────────────────────────
function namespaceIds(text, ns) {
  let out = text
    .replace(/\bid="([^"]+)"/g,        `id="${ns}_$1"`)
    .replace(/url\(#([^)]+)\)/g,       `url(#${ns}_$1)`)
    .replace(/xlink:href="#([^"]+)"/g, `xlink:href="#${ns}_$1"`)
    .replace(/(?<= href=)"#([^"]+)"/g, `"#${ns}_$1"`);
  // Namespace CSS class definitions inside <style> blocks
  out = out.replace(
    /<style([^>]*)>([\s\S]*?)<\/style>/gi,
    (_, attrs, css) => `<style${attrs}>${css.replace(/\.([\w-]+)/g, `.${ns}_$1`)}</style>`
  );
  // Namespace class usages
  out = out.replace(/\bclass="([^"]*)"/g, (_, cls) => {
    const scoped = cls.trim().split(/\s+/).filter(Boolean).map(c => `${ns}_${c}`).join(' ');
    return `class="${scoped}"`;
  });
  return out;
}

function parseSVGText(text) {
  const vbMatch = text.match(/viewBox\s*=\s*["']\s*([^"']+?)\s*["']/);
  const parts = vbMatch ? vbMatch[1].split(/[\s,]+/).map(Number) : [0, 0, 100, 150];
  const [vbX, vbY, vbW, vbH] = parts.length >= 4 ? parts : [0, 0, parts[0] || 100, parts[1] || 150];
  const innerMatch = text.match(/<svg[^>]*>([\s\S]*?)<\/svg>\s*$/i);
  const content = innerMatch ? innerMatch[1] : text;
  return { vbX, vbY, vbW, vbH, content };
}

async function fetchStemData(stemId) {
  // Cache the *promise* (not just the value) so concurrent calls dedupe to a
  // single in-flight fetch when the user taps a stem rapidly.
  if (svgCache.has(stemId)) return svgCache.get(stemId);
  const entry = catalog[stemId];
  if (!entry) return null;
  if (entry.ext === 'png') {
    const data = { isPng: true, src: entry.file, vbW: 2, vbH: 3 };
    svgCache.set(stemId, data);
    return data;
  }
  const p = (async () => {
    try {
      const res  = await fetch(entry.file);
      const text = await res.text();
      return { isPng: false, ...parseSVGText(text) };
    } catch (e) {
      console.warn('Could not load', stemId, e);
      svgCache.delete(stemId);                 // allow a future retry
      return null;
    }
  })();
  svgCache.set(stemId, p);
  return p;
}

// ── ARRANGEMENT ENGINE ──────────────────────────────────────────────────────
function arrangeBouquet(stems) {
  const n = stems.length;
  if (n === 0) return [];

  const globalScale = scaleForCount(n);

  const cfg = STYLE_CONFIG[state.style] || STYLE_CONFIG.round;
  const totalFan = fanForCount(n) * cfg.spread;
  const salt     = state.shuffleSeed || 0;

  // Sort key blends the stem's insertion seed with the current shuffle salt,
  // so clicking "Shuffle order" re-orders the fan slots without touching style.
  const shuffleKey = s => (seedFor(s) * 9973 + salt * 1373) % 100000;
  const focals    = [...stems].filter(s => s.role === 'focal')
                              .sort((a, b) => shuffleKey(a) - shuffleKey(b));
  const nonFocals = [...stems].filter(s => s.role !== 'focal')
                              .sort((a, b) => shuffleKey(a) - shuffleKey(b));
  const focalSpread = nonFocals.length > 0 ? totalFan * 0.60 : totalFan;
  const outerSpread = totalFan;

  function tiePos(angle, h, xJitter = 0) {
    const rad = angle * Math.PI / 180;
    return { x: TIE_X + Math.sin(rad) * h + xJitter, y: TIE_Y - Math.cos(rad) * h };
  }

  // Curve adds an outward bias to outer stems (C-shape). Sign(t) keeps the
  // bias going AWAY from the centre so both sides curve out symmetrically.
  function curveBias(t) {
    return Math.sign(t) * (t * t * 4) * cfg.curve * outerSpread;
  }

  return stems.map((stem, idx) => {
    const seed   = seedFor(stem);
    const jSalt  = seed + salt * 41;                  // shuffle changes jitter too
    const scale  = globalScale * (stem.role === 'focal' ? 1.0 : 0.92);
    const lenMul = stem.lengthMul ?? 1.0;
    const stemH  = BASE_STEM_H * lenMul * (1.0 + (seeded(jSalt, 0) - 0.5) * 0.10);
    const h      = stemH * scale;

    let angle;
    if (stem.role === 'focal') {
      const i = focals.indexOf(stem);
      const t = focals.length === 1 ? 0 : (i / (focals.length - 1)) - 0.5;
      angle = t * focalSpread + curveBias(t) * 0.5
            + cfg.sweep + (seeded(jSalt, 1) - 0.5) * 5;
    } else {
      const i = nonFocals.indexOf(stem);
      const t = nonFocals.length === 1 ? 0 : (i / (nonFocals.length - 1)) - 0.5;
      angle = t * outerSpread + curveBias(t)
            + cfg.sweep + (seeded(jSalt, 2) - 0.5) * 6;
    }

    return { ...stem, angle, z: idx, stemH, scale,
      ...tiePos(angle, h, (seeded(jSalt, 3) - 0.5) * 4) };
  });
}

// ── BOUQUET RENDERING ──────────────────────────────────────────────────────
function buildStemEl(data, pos) {
  const { instanceId, x, y, angle, stemH, scale } = pos;
  const ns = instanceId.replace(/-/g, '_');

  if (data.isPng) {
    const h = stemH * scale;
    const w = h * (data.vbW / data.vbH);
    return `<g class="bouquet-stem" data-instance-id="${instanceId}"
      transform="translate(${x},${y}) rotate(${angle}) translate(${-w/2},0)">
      <image href="${data.src}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>
    </g>`;
  }

  const { vbX, vbY, vbW, vbH, content } = data;
  const s     = (stemH * scale) / vbH;
  const normW = vbW * s;
  const tx    = -normW / 2 - vbX * s;
  const ty    = -vbY * s;

  return `<g class="bouquet-stem" data-instance-id="${instanceId}"
    transform="translate(${x},${y}) rotate(${angle}) translate(${tx},${ty}) scale(${s})">
    ${namespaceIds(content, ns)}
  </g>`;
}

// ── VASE LIBRARY ─────────────────────────────────────────────────────────
// 15 user-picked vase styles. Each `svg` is the inner content in the same
// gallery viewBox (300×340), positioned roughly y=160-318 with centre x=150.
// They get transformed to the app canvas via VASE_T() in buildVase().
const VASES = {
  urn: { name: 'Classic Urn', svg: `
    <path d="M95,170 Q150,160 205,170 L205,180 Q230,210 230,260 Q230,310 190,318 L110,318 Q70,310 70,260 Q70,210 95,180 Z" fill="#fcf8ef" stroke="#8a7a6a" stroke-width="1.2"/>
    <ellipse cx="95" cy="250" rx="5" ry="40" fill="rgba(255,255,255,0.5)"/>` },
  amphora: { name: 'Greek Amphora', svg: `
    <path d="M110,164 Q150,156 190,164 L190,175 Q215,195 220,250 Q215,300 170,315 L130,315 Q85,300 80,250 Q85,195 110,175 Z" fill="#d4a878" stroke="#5a3818" stroke-width="1.2"/>
    <path d="M115,180 Q85,200 100,250" stroke="#5a3818" stroke-width="3" fill="none"/>
    <path d="M185,180 Q215,200 200,250" stroke="#5a3818" stroke-width="3" fill="none"/>
    <g stroke="#3a1a08" stroke-width="0.7" fill="none">
      <path d="M105,220 L110,220 L110,225 L115,225 L115,220 L120,220 L120,230 L105,230 Z"/>
      <path d="M180,220 L185,220 L185,225 L190,225 L190,220 L195,220 L195,230 L180,230 Z"/>
    </g>` },
  midcentury: { name: 'Mid-Century', svg: `
    <path d="M105,160 L195,160 L210,200 L210,260 L180,318 L120,318 L90,260 L90,200 Z" fill="#7a8a5a" stroke="#3a4a18" stroke-width="1.2"/>
    <path d="M105,160 L195,160 L210,200 L90,200 Z" fill="#8d9d6d"/>
    <line x1="90" y1="245" x2="210" y2="245" stroke="#3a4a18" stroke-width="0.6"/>` },
  studio: { name: 'Studio Pottery', svg: `
    <path d="M108,160 Q90,200 95,260 Q105,310 130,318 L175,316 Q210,305 215,255 Q210,195 192,160 Z" fill="#d8c8b0" stroke="#5a4a3a" stroke-width="1.2"/>
    <path d="M115,170 Q108,210 115,240" stroke="#7a6850" stroke-width="3" fill="none" opacity="0.5"/>
    <path d="M185,175 Q195,220 188,260" stroke="#7a6850" stroke-width="2.5" fill="none" opacity="0.5"/>
    <ellipse cx="150" cy="220" rx="5" ry="9" fill="#a8907a" opacity="0.4"/>` },
  moroccan: { name: 'Moroccan', svg: `
    <path d="M105,160 Q150,150 195,160 L195,175 Q220,195 220,260 Q215,310 185,318 L115,318 Q85,310 80,260 Q80,195 105,175 Z" fill="#fcf8ef" stroke="#3a4a8a" stroke-width="1.2"/>
    <g fill="#3a4a8a">
      <path d="M120,200 L125,195 L130,200 L125,205 Z"/><path d="M150,210 L155,205 L160,210 L155,215 Z"/>
      <path d="M180,200 L185,195 L190,200 L185,205 Z"/><path d="M120,250 L125,245 L130,250 L125,255 Z"/>
      <path d="M150,260 L155,255 L160,260 L155,265 Z"/><path d="M180,250 L185,245 L190,250 L185,255 Z"/>
    </g>
    <g stroke="#3a4a8a" stroke-width="0.5" fill="none">
      <path d="M85,225 Q150,232 215,225"/><path d="M85,275 Q150,282 215,275"/>
    </g>` },
  delft: { name: 'Delft Blue', svg: `
    <path d="M95,170 Q150,160 205,170 L205,180 Q225,210 225,260 Q220,310 185,318 L115,318 Q80,310 75,260 Q75,210 95,180 Z" fill="#fcf8ef" stroke="#1a3a6a" stroke-width="1.2"/>
    <g fill="#1a3a6a">
      <rect x="145" y="220" width="10" height="35"/>
      <path d="M150,215 L135,200 L150,220 Z"/><path d="M150,215 L165,200 L150,220 Z"/>
      <path d="M150,225 L165,240 L150,220 Z"/><path d="M150,225 L135,240 L150,220 Z"/>
      <circle cx="150" cy="220" r="3"/>
    </g>
    <g stroke="#1a3a6a" stroke-width="0.8" fill="none">
      <path d="M95,265 Q120,272 145,265"/><path d="M155,265 Q180,272 205,265"/>
      <circle cx="115" cy="290" r="3"/><circle cx="185" cy="290" r="3"/>
    </g>` },
  raku: { name: 'Raku Vase', svg: `
    <path d="M105,160 Q88,195 92,260 Q102,315 130,318 L175,318 Q210,315 215,265 Q210,200 192,158 Z" fill="#2a2a2a" stroke="#0a0a0a" stroke-width="1.2"/>
    <path d="M115,185 Q140,180 165,200 Q155,225 130,220 Z" fill="#7a4a18" opacity="0.85"/>
    <path d="M170,225 Q195,220 200,260 Q180,275 165,255 Z" fill="#a85a28" opacity="0.7"/>
    <g stroke="#5a3818" stroke-width="0.4" opacity="0.6" fill="none">
      <path d="M110,220 L120,240 L115,260 L130,280"/><path d="M195,235 L185,255 L195,275"/>
    </g>` },
  handthrown: { name: 'Hand-Thrown', svg: `
    <path d="M108,160 Q90,195 95,250 Q108,310 130,318 L175,318 Q205,310 210,255 Q205,195 192,160 Z" fill="#9aa48a" stroke="#3a4a18" stroke-width="1.2"/>
    <g stroke="#5a6b3a" stroke-width="0.5" fill="none" opacity="0.7">
      <path d="M95,200 Q150,205 208,200"/><path d="M93,230 Q150,235 210,230"/>
      <path d="M95,260 Q150,265 208,260"/><path d="M100,290 Q150,295 200,290"/>
    </g>
    <ellipse cx="115" cy="220" rx="5" ry="30" fill="rgba(255,255,255,0.3)"/>` },
  copper: { name: 'Copper Hammered', svg: `
    <path d="M85,170 Q150,158 215,170 L205,318 L95,318 Z" fill="#b8744a" stroke="#5a2818" stroke-width="1.2"/>
    <g fill="#7a4828" opacity="0.5">
      <circle cx="100" cy="185" r="3"/><circle cx="130" cy="190" r="3"/><circle cx="160" cy="185" r="3"/>
      <circle cx="190" cy="190" r="3"/><circle cx="110" cy="215" r="3"/><circle cx="140" cy="220" r="3"/>
      <circle cx="170" cy="215" r="3"/><circle cx="200" cy="220" r="3"/><circle cx="105" cy="250" r="3"/>
      <circle cx="135" cy="255" r="3"/><circle cx="165" cy="250" r="3"/><circle cx="195" cy="255" r="3"/>
      <circle cx="115" cy="285" r="3"/><circle cx="145" cy="290" r="3"/><circle cx="175" cy="285" r="3"/>
    </g>
    <g fill="#d8945a" opacity="0.7">
      <circle cx="105" cy="190" r="1.5"/><circle cx="135" cy="225" r="1.5"/>
      <circle cx="200" cy="225" r="1.5"/><circle cx="170" cy="290" r="1.5"/>
    </g>` },
  gold: { name: 'Gold Leaf', svg: `
    <path d="M95,170 Q150,160 205,170 L205,180 Q225,205 225,260 Q220,310 185,318 L115,318 Q80,310 75,260 Q75,205 95,180 Z" fill="#e8b840" stroke="#7d5230" stroke-width="1.2"/>
    <g fill="#f8d860" opacity="0.85">
      <polygon points="110,200 130,195 135,215 120,225 105,220"/>
      <polygon points="170,210 195,205 200,230 185,240 175,235"/>
      <polygon points="100,260 125,255 130,280 115,290 95,280"/>
      <polygon points="180,275 205,272 210,295 195,302 185,295"/>
    </g>
    <ellipse cx="105" cy="240" rx="4" ry="40" fill="rgba(255,250,200,0.7)"/>` },
  bronze: { name: 'Bronze Patina', svg: `
    <path d="M95,170 Q150,160 205,170 L205,180 Q220,210 220,260 Q210,310 185,318 L115,318 Q90,310 80,260 Q80,210 95,180 Z" fill="#7a5828" stroke="#3a2810" stroke-width="1.2"/>
    <g fill="#5a8a7a" opacity="0.75">
      <ellipse cx="115" cy="220" rx="14" ry="10"/><ellipse cx="195" cy="240" rx="16" ry="12"/>
      <ellipse cx="130" cy="280" rx="12" ry="8"/><ellipse cx="175" cy="295" rx="14" ry="9"/>
      <ellipse cx="150" cy="200" rx="10" ry="6"/>
    </g>
    <g fill="#8aaa9a" opacity="0.55">
      <ellipse cx="115" cy="218" rx="8" ry="5"/><ellipse cx="195" cy="238" rx="9" ry="6"/>
    </g>` },
  coconut: { name: 'Coconut Shell', svg: `
    <path d="M105,190 Q150,180 195,190 Q215,225 205,275 Q185,320 150,320 Q115,320 95,275 Q85,225 105,190 Z" fill="#5a3818" stroke="#1a0a00" stroke-width="1.2"/>
    <g stroke="#3a2010" stroke-width="0.6" opacity="0.6" fill="none">
      <path d="M105,210 Q120,230 100,260"/><path d="M195,210 Q180,230 200,260"/>
      <path d="M120,260 Q140,280 130,300"/><path d="M180,260 Q160,280 170,300"/>
      <path d="M150,200 Q155,250 145,295"/>
    </g>` },
  carved: { name: 'Carved Wood', svg: `
    <path d="M95,170 Q150,160 205,170 L205,180 Q225,205 225,260 Q220,310 185,318 L115,318 Q80,310 75,260 Q75,205 95,180 Z" fill="#a87a4a" stroke="#5a3018" stroke-width="1.2"/>
    <g stroke="#5a3018" stroke-width="0.8" fill="none">
      <path d="M105,210 L120,200 L135,210 L120,220 Z"/><path d="M165,210 L180,200 L195,210 L180,220 Z"/>
      <path d="M125,260 L140,250 L155,260 L140,270 Z"/><path d="M155,260 L170,250 L185,260 L170,270 Z"/>
    </g>
    <g stroke="#7a5028" stroke-width="0.5" opacity="0.5" fill="none">
      <path d="M95,185 Q150,195 205,185"/><path d="M85,290 Q150,300 215,290"/>
    </g>` },
  driftwood: { name: 'Driftwood', svg: `
    <path d="M105,165 Q92,200 98,250 Q108,310 130,318 L175,318 Q200,310 205,255 Q200,200 188,160 L185,170 L175,164 L165,172 L155,162 L145,170 L135,164 L125,170 L115,162 Z" fill="#a8a098" stroke="#5a5448" stroke-width="1.2"/>
    <g stroke="#7a7468" stroke-width="0.6" opacity="0.6" fill="none">
      <path d="M110,200 Q120,250 110,300"/><path d="M140,180 Q148,230 138,290"/>
      <path d="M170,185 Q175,235 165,295"/><path d="M195,195 Q200,245 190,295"/>
    </g>
    <ellipse cx="135" cy="260" rx="5" ry="3" fill="#5a5448"/>
    <ellipse cx="180" cy="220" rx="4" ry="3" fill="#5a5448"/>` },
};
const VASE_IDS = Object.keys(VASES);

// Renders the currently-selected vase, transformed into the app's 600×600 canvas.
// Gallery vases use viewBox (0 0 300 340) with the body roughly y=160..318.
// We map gallery (150, 160) → canvas (TIE_X, VASE_TOP_Y) so the vase TOP sits
// at VASE_TOP_Y. User can scale (state.vaseScale) and shift up/down (vaseOffsetY).
const VASE_BASE_SCALE = 1.8;   // bigger default — covers more of the stems
const VASE_TOP_Y      = 280;   // canvas y of the vase top by default

function buildVase() {
  if (state.vaseId === 'none') return '';     // "No vase" — render just the stems
  const v       = VASES[state.vaseId] || VASES.urn;
  const scale   = VASE_BASE_SCALE * (state.vaseScale || 1);
  const offsetY = state.vaseOffsetY || 0;
  const t = `translate(${TIE_X}, ${VASE_TOP_Y + offsetY}) scale(${scale}) translate(-150, -160)`;
  return `<g class="bouquet-vase" transform="${t}">${v.svg}</g>`;
}

async function renderBouquetInto(targetEl) {
  const seq = ++renderSeq;
  const n   = state.stems.length;

  if (n === 0) {
    const onArrange = targetEl.id === 'bouquet-stage';
    targetEl.innerHTML = `
      <div class="empty-state">
        <div class="ic">❀</div>
        <div class="tx">${onArrange ? 'Your bouquet is empty' : 'No stems yet'}</div>
        ${onArrange ? `<div class="sub">Pick a few flowers and they'll appear here.</div>
          <button class="btn-ghost empty-cta" id="empty-go-pick">← Go pick some</button>` : ''}
      </div>`;
    if (onArrange) {
      const b = document.getElementById('empty-go-pick');
      if (b) b.addEventListener('click', () => goTo('pick'));
    }
    return;
  }

  const positions = arrangeBouquet(state.stems);
  const sorted    = [...positions].sort((a, b) => a.z - b.z);

  const stemDatas = await Promise.all(sorted.map(p => fetchStemData(p.id)));

  if (seq !== renderSeq) return;

  // Paint stems in z-order, then the bouquet wrap ON TOP so the bottom
  // ~25 % of each stem is hidden inside the paper cone.
  const stemEls = sorted.map((pos, i) => {
    const data = stemDatas[i];
    return data ? buildStemEl(data, pos) : '';
  });

  const wrapEl = buildVase();

  // Dynamic viewBox — expand to fit the actual flower bounds, plus padding for
  // each flower head's visible size. Bottom is pinned to the canvas so the
  // vase + ground always sit at the bottom of the frame.
  const HEAD_PAD = 90;
  const minFx = Math.min(...sorted.map(p => p.x)) - HEAD_PAD;
  const maxFx = Math.max(...sorted.map(p => p.x)) + HEAD_PAD;
  const minFy = Math.min(...sorted.map(p => p.y)) - HEAD_PAD;

  const vbX = Math.min(0, minFx);
  const vbY = Math.min(0, minFy);
  const vbR = Math.max(CANVAS_W, maxFx);
  const vbW = vbR - vbX;
  const vbH = CANVAS_H - vbY;

  const off = state.bouquetOffset;

  targetEl.innerHTML = `<svg viewBox="${vbX} ${vbY} ${vbW} ${vbH}"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid meet"
    style="width:100%;height:100%;overflow:visible">
    <g class="bouquet-group" transform="translate(${off.x}, ${off.y})" style="cursor:grab">
      ${stemEls.join('')}
      ${wrapEl}
    </g>
  </svg>`;

  // Only the arrange page is interactive; the message thumb is static
  if (targetEl.id === 'bouquet-stage') {
    attachBouquetDrag(targetEl);
  }
}

// Pointer drag — moves the whole bouquet group within the canvas.
// Direct SVG transform updates during move (no re-render) for smoothness.
function attachBouquetDrag(stageEl) {
  const svg   = stageEl.querySelector('svg');
  const group = stageEl.querySelector('.bouquet-group');
  if (!svg || !group) return;

  // Convert a clientX/Y to SVG (viewBox) coordinates
  function toSvgPoint(clientX, clientY) {
    const pt = svg.createSVGPoint();
    pt.x = clientX; pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    return pt.matrixTransform(ctm.inverse());
  }

  let dragging = false;
  let startPt  = null;
  let startOff = null;

  group.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dragging = true;
    startPt  = toSvgPoint(e.clientX, e.clientY);
    startOff = { ...state.bouquetOffset };
    group.style.cursor = 'grabbing';
    try { group.setPointerCapture(e.pointerId); } catch(_) {}
  });

  group.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    e.preventDefault();
    const pt = toSvgPoint(e.clientX, e.clientY);
    const dx = pt.x - startPt.x;
    const dy = pt.y - startPt.y;
    state.bouquetOffset.x = startOff.x + dx;
    state.bouquetOffset.y = startOff.y + dy;
    group.setAttribute('transform',
      `translate(${state.bouquetOffset.x}, ${state.bouquetOffset.y})`);
  });

  const endDrag = (e) => {
    dragging = false;
    group.style.cursor = 'grab';
    try { group.releasePointerCapture(e.pointerId); } catch(_) {}
  };
  group.addEventListener('pointerup', endDrag);
  group.addEventListener('pointercancel', endDrag);
}

// ═════════════════════════════════════════════════════════════════════════
// PAGE 1 — PICK
// ═════════════════════════════════════════════════════════════════════════

function renderPick() {
  const safe = (label, fn) => { try { fn(); } catch (e) { console.error(`[renderPick] ${label} failed:`, e); } };
  safe('vase picker',  renderVasePickerInPick);
  safe('role filter',  renderRoleFilter);
  safe('stem sections', renderStemSections);
  safe('pretied',      renderPretied);
  safe('pick bar',     updatePickBar);
}

function renderVasePickerInPick() {
  const el = document.getElementById('vase-picker-pick');
  if (!el) return;
  const noneActive = state.vaseId === 'none' ? ' active' : '';
  el.innerHTML = `
    <div class="vase-grid">
      <button class="vase-pick vase-pick-none${noneActive}" data-id="none" title="No vase — just the bouquet">
        <svg viewBox="60 150 180 175" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <line x1="80"  y1="200" x2="220" y2="285" stroke="#8a7a6a" stroke-width="2" stroke-dasharray="4,3" opacity="0.55"/>
          <line x1="220" y1="200" x2="80"  y2="285" stroke="#8a7a6a" stroke-width="2" stroke-dasharray="4,3" opacity="0.55"/>
        </svg>
        <span class="vase-nm">No vase</span>
      </button>
      ${VASE_IDS.map(id => {
        const v = VASES[id];
        const active = state.vaseId === id ? ' active' : '';
        return `<button class="vase-pick${active}" data-id="${id}" title="${v.name}">
          <svg viewBox="60 150 180 175" xmlns="http://www.w3.org/2000/svg">${v.svg}</svg>
          <span class="vase-nm">${v.name}</span>
        </button>`;
      }).join('')}
    </div>
  `;
  el.querySelectorAll('.vase-pick').forEach(btn => {
    btn.addEventListener('click', () => {
      state.vaseId = btn.dataset.id;
      renderVasePickerInPick();
    });
  });
}

function renderVaseSliders() {
  const el = document.getElementById('vase-sliders');
  if (!el) return;
  el.innerHTML = `
    <div class="vase-slider">
      <label>Size</label>
      <input type="range" id="vase-scale" min="60" max="160" value="${Math.round((state.vaseScale ?? 1) * 100)}">
      <span class="pct" id="vase-scale-pct">${Math.round((state.vaseScale ?? 1) * 100)}%</span>
    </div>
    <div class="vase-slider">
      <label>Up&nbsp;/&nbsp;Down</label>
      <input type="range" id="vase-offset" min="-150" max="120" value="${state.vaseOffsetY || 0}">
      <span class="pct" id="vase-offset-pct">${state.vaseOffsetY || 0}px</span>
    </div>
  `;
  el.querySelector('#vase-scale').addEventListener('input', e => {
    state.vaseScale = parseInt(e.target.value, 10) / 100;
    document.getElementById('vase-scale-pct').textContent = `${e.target.value}%`;
    renderBouquetInto(document.getElementById('bouquet-stage'));
  });
  el.querySelector('#vase-offset').addEventListener('input', e => {
    state.vaseOffsetY = parseInt(e.target.value, 10);
    document.getElementById('vase-offset-pct').textContent = `${e.target.value}px`;
    renderBouquetInto(document.getElementById('bouquet-stage'));
  });
}

function renderRoleFilter() {
  const el = document.getElementById('role-filter');
  const roles = ['all', 'focal', 'filler', 'greenery', 'accent'];
  el.innerHTML = roles.map(r => `
    <button class="chip${state.roleFilter === r ? ' active' : ''}" data-role="${r}">${r === 'all' ? 'All' : cap(r)}</button>
  `).join('');
  el.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.roleFilter = btn.dataset.role;
      renderRoleFilter();
      renderStemSections();
    });
  });
}

function renderStemSections() {
  const el    = document.getElementById('stem-sections');
  const atCap = state.stems.length >= MAX_STEMS;

  const bySet = {};
  for (const [id, entry] of Object.entries(catalog)) {
    if (state.roleFilter !== 'all' && entry.role !== state.roleFilter) continue;
    (bySet[entry.set] = bySet[entry.set] || []).push([id, entry]);
  }
  const sortedSets = Object.keys(bySet).map(Number).sort((a, b) => (a === 99 ? 1 : b === 99 ? -1 : a - b));

  const capBanner = atCap
    ? `<div class="cap-banner">Bouquet full · ${MAX_STEMS} / ${MAX_STEMS} stems · Remove one to add more</div>`
    : '';

  el.innerHTML = capBanner + sortedSets.map(setNum => {
    const stems = bySet[setNum].sort(([a], [b]) => stemNum(a) - stemNum(b));
    const label = SET_LABELS[setNum] || `Set ${setNum}`;
    return `<div class="role-section">
      <div class="role-header"><span class="role-name">${label}</span><span class="role-count">${stems.length}</span></div>
      <div class="stem-grid">
        ${stems.map(([id, entry]) => {
          const count = state.stems.filter(s => s.id === id).length;
          const capCls = atCap && count === 0 ? ' at-cap' : '';
          return `<button class="stem-thumb${count > 0 ? ' active' : ''}${capCls}" data-id="${id}" title="${entry.name}">
            <img src="${entry.file}" loading="lazy" alt="${entry.name}">
            ${count > 0 ? `<span class="thumb-count">${count}</span>` : ''}
          </button>`;
        }).join('')}
      </div>
    </div>`;
  }).join('');

  el.querySelectorAll('.stem-thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.stems.length >= MAX_STEMS) { toast(`Bouquet full — max ${MAX_STEMS} stems`); return; }
      const id = btn.dataset.id;
      state.stems.push({ id, instanceId: `inst-${++instanceCounter}`, role: catalog[id].role, lengthMul: 1 });
      renderStemSections();
      updatePickBar();
    });
    btn.addEventListener('contextmenu', e => {
      e.preventDefault();
      const id  = btn.dataset.id;
      const idx = state.stems.map(s => s.id).lastIndexOf(id);
      if (idx < 0) return;
      state.stems.splice(idx, 1);
      renderStemSections();
      updatePickBar();
    });
  });
}

function renderPretied() {
  const grid = document.getElementById('pretied-grid');
  grid.innerHTML = PRESETS.map(p => `
    <button class="preset${state.selectedPreset?.id === p.id ? ' active' : ''}" data-id="${p.id}">
      <div class="mini">
        <span class="img-skeleton"></span>
        <img src="${p.file}" alt="${p.title}" loading="lazy"
          onload="this.previousElementSibling.style.display='none'"
          onerror="this.previousElementSibling.classList.add('failed');this.style.display='none'">
      </div>
      <div class="ttl">${p.title}</div>
      <div class="desc">${p.desc}</div>
    </button>`).join('');
  grid.querySelectorAll('.preset').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedPreset = PRESETS.find(p => p.id === btn.dataset.id);
      renderPretied();
      updatePickBar();
    });
  });
}

function updatePickBar() {
  const count = document.getElementById('pick-count');
  const btn   = document.getElementById('btn-arrange');
  if (state.tab === 'build') {
    count.textContent = `${state.stems.length} / ${MAX_STEMS} stems`;
    btn.disabled = state.stems.length === 0;
    btn.textContent = 'Arrange Bouquet →';
  } else {
    count.textContent = state.selectedPreset ? `Selected: ${state.selectedPreset.title}` : 'No bouquet selected';
    btn.disabled = !state.selectedPreset;
    btn.textContent = 'Add a Note →';
  }
}

function switchTab(tab) {
  state.tab = tab;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.getElementById('tab-build').classList.toggle('hide', tab !== 'build');
  document.getElementById('tab-pretied').classList.toggle('hide', tab !== 'pretied');
  updatePickBar();
}

// ═════════════════════════════════════════════════════════════════════════
// PAGE 2 — ARRANGE
// ═════════════════════════════════════════════════════════════════════════

function renderArrange() {
  // Style chips (Round / Wild / Linear / Cascading)
  const sb = document.getElementById('style-btns');
  if (sb) {
    sb.innerHTML = STYLES.map(s => `
      <button class="chip${state.style === s ? ' active' : ''}" data-style="${s}">${STYLE_LABELS[s]}</button>
    `).join('');
    sb.querySelectorAll('.chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.style = btn.dataset.style;
        renderArrange();
      });
    });
  }

  renderLengthControls();
  renderLayerControls();
  renderVaseSliders();

  const names = [...new Set(state.stems.map(s => catalog[s.id]?.name || s.id))];
  const readout = document.getElementById('stem-readout');
  if (readout) {
    readout.textContent = `${state.stems.length} / ${MAX_STEMS} stems · ${names.slice(0, 4).join(' · ')}${names.length > 4 ? ' …' : ''}`;
  }

  renderBouquetInto(document.getElementById('bouquet-stage'));
}

// One row per stem with ↑ / ↓ arrows. Top of list = drawn on top.
// Each click swaps that stem with its neighbour in state.stems.
function renderLayerControls() {
  const el = document.getElementById('layer-controls');
  if (!el) return;
  if (state.stems.length === 0) {
    el.innerHTML = `<div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:14px;color:var(--ink-soft);text-align:center;padding:12px 0">Add stems to reorder them.</div>`;
    return;
  }

  // Display reversed so the TOPMOST (last in array) row is at the top of the list
  const len = state.stems.length;
  const rows = state.stems.map((stem, arrayIdx) => {
    const entry  = catalog[stem.id];
    const isTop  = arrayIdx === len - 1;   // already on top
    const isBack = arrayIdx === 0;          // already at the back
    return `<div class="layer-row" data-idx="${arrayIdx}">
      <div class="thumb"><img src="${entry?.file || ''}" alt=""></div>
      <span class="layer-name">${entry?.name || stem.id}</span>
      <button class="layer-btn" data-action="up"   ${isTop  ? 'disabled' : ''} title="Bring forward">↑</button>
      <button class="layer-btn" data-action="down" ${isBack ? 'disabled' : ''} title="Send back">↓</button>
    </div>`;
  }).reverse().join('');
  el.innerHTML = rows;

  el.querySelectorAll('.layer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx    = parseInt(btn.closest('.layer-row').dataset.idx, 10);
      const action = btn.dataset.action;
      const stems  = state.stems;
      if (action === 'up' && idx < stems.length - 1) {
        [stems[idx], stems[idx + 1]] = [stems[idx + 1], stems[idx]];
      } else if (action === 'down' && idx > 0) {
        [stems[idx], stems[idx - 1]] = [stems[idx - 1], stems[idx]];
      }
      renderArrange();
    });
  });
}

// Grid of vase thumbnails + two adjustment sliders (size + position).
// Click a thumbnail to pick a different vase. Drag sliders to make the vase
// bigger/smaller or move it up/down so it covers the stems how you want.
function renderVasePicker() {
  const el = document.getElementById('vase-picker');
  if (!el) return;
  el.innerHTML = `
    <div class="vase-grid">
      ${VASE_IDS.map(id => {
        const v = VASES[id];
        const active = state.vaseId === id ? ' active' : '';
        return `<button class="vase-pick${active}" data-id="${id}" title="${v.name}">
          <svg viewBox="60 150 180 175" xmlns="http://www.w3.org/2000/svg">${v.svg}</svg>
          <span class="vase-nm">${v.name}</span>
        </button>`;
      }).join('')}
    </div>
    <div class="vase-slider">
      <label>Size</label>
      <input type="range" id="vase-scale" min="60" max="160" value="${Math.round((state.vaseScale ?? 1) * 100)}">
      <span class="pct" id="vase-scale-pct">${Math.round((state.vaseScale ?? 1) * 100)}%</span>
    </div>
    <div class="vase-slider">
      <label>Up&nbsp;/&nbsp;Down</label>
      <input type="range" id="vase-offset" min="-150" max="120" value="${state.vaseOffsetY || 0}">
      <span class="pct" id="vase-offset-pct">${state.vaseOffsetY || 0}px</span>
    </div>
  `;

  el.querySelectorAll('.vase-pick').forEach(btn => {
    btn.addEventListener('click', () => {
      state.vaseId = btn.dataset.id;
      renderArrange();
    });
  });

  const scaleInput = el.querySelector('#vase-scale');
  scaleInput.addEventListener('input', e => {
    state.vaseScale = parseInt(e.target.value, 10) / 100;
    document.getElementById('vase-scale-pct').textContent = `${e.target.value}%`;
    renderBouquetInto(document.getElementById('bouquet-stage'));
  });

  const offsetInput = el.querySelector('#vase-offset');
  offsetInput.addEventListener('input', e => {
    state.vaseOffsetY = parseInt(e.target.value, 10);
    document.getElementById('vase-offset-pct').textContent = `${e.target.value}px`;
    renderBouquetInto(document.getElementById('bouquet-stage'));
  });
}

// One slider per picked stem — drag to make that specific flower's stem
// longer or shorter. Range 50%–160% of default height.
function renderLengthControls() {
  const el = document.getElementById('length-controls');
  if (!el) return;
  if (state.stems.length === 0) {
    el.innerHTML = `<div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:14px;color:var(--ink-soft);text-align:center;padding:12px 0">Add stems on the previous page to adjust their lengths.</div>`;
    return;
  }

  el.innerHTML = state.stems.map((stem, i) => {
    const entry = catalog[stem.id];
    const lm = stem.lengthMul ?? 1.0;
    return `<div class="length-row" data-instance="${stem.instanceId}">
      <div class="thumb"><img src="${entry?.file || ''}" alt=""></div>
      <input type="range" min="50" max="160" value="${Math.round(lm * 100)}" data-instance="${stem.instanceId}">
      <span class="pct">${Math.round(lm * 100)}%</span>
    </div>`;
  }).join('');

  el.querySelectorAll('input[type="range"]').forEach(input => {
    input.addEventListener('input', e => {
      const id   = e.target.dataset.instance;
      const val  = parseInt(e.target.value, 10) / 100;
      const stem = state.stems.find(s => s.instanceId === id);
      if (!stem) return;
      stem.lengthMul = val;
      // Update the % label immediately
      const pct = e.target.parentElement.querySelector('.pct');
      if (pct) pct.textContent = `${e.target.value}%`;
      // Re-render the bouquet (debounced via the renderSeq guard inside)
      renderBouquetInto(document.getElementById('bouquet-stage'));
    });
  });
}

// ═════════════════════════════════════════════════════════════════════════
// PAGE 3 — MESSAGE
// ═════════════════════════════════════════════════════════════════════════

function renderMessage() {
  const thumb = document.getElementById('bouquet-thumb');
  if (state.tab === 'pretied' && state.selectedPreset) {
    thumb.innerHTML = `<img src="${state.selectedPreset.file}" alt="${state.selectedPreset.title}" style="max-width:100%;max-height:100%;object-fit:contain">`;
  } else {
    renderBouquetInto(thumb);
  }
  renderFontPicker();
  updateShareEnabled();
}

function renderFontPicker() {
  const el = document.getElementById('font-pick');
  if (!el) return;
  el.innerHTML = FONT_OPTIONS.map(f => `
    <button class="font-chip${state.cardFont === f.id ? ' active' : ''}"
      data-font="${f.id}"
      style="font-family:${f.family};font-size:${f.size}px;font-weight:${f.weight}">${f.label}</button>
  `).join('');
  el.querySelectorAll('.font-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.cardFont = btn.dataset.font;
      el.querySelectorAll('.font-chip').forEach(b => b.classList.toggle('active', b === btn));
    });
  });
}

function updateShareEnabled() {
  const ok = state.msg.to.trim() && state.msg.text.trim();
  ['btn-share-from-msg', 'btn-share-from-msg-2', 'btn-preview-card'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.disabled = !ok;
  });
}

function updateMsgCount() {
  const el = document.getElementById('msg-count');
  if (!el) return;
  const n = (state.msg.text || '').length;
  el.textContent = `${n} / 500`;
  el.classList.toggle('near-cap', n >= 450);
  el.classList.toggle('at-cap',   n >= 500);
}

function renderPreview() {
  document.getElementById('prev-to').textContent   = state.msg.to.trim()   || 'you';
  document.getElementById('prev-from').textContent = state.msg.from.trim() || 'someone';
  document.getElementById('prev-msg').textContent  = state.msg.text.trim() || 'Your note will appear here.';

  // Apply the chosen handwriting font to the card via class swap
  const card = document.querySelector('#page-preview .card-paper');
  if (card) {
    CARD_FONT_IDS.forEach(id => card.classList.remove(`font-${id}`));
    card.classList.add(`font-${state.cardFont || 'caveat'}`);
  }

  const bouquetBox = document.getElementById('card-bouquet');
  if (state.tab === 'pretied' && state.selectedPreset) {
    bouquetBox.innerHTML = `<img src="${state.selectedPreset.file}" alt="${state.selectedPreset.title}">`;
  } else {
    renderBouquetInto(bouquetBox);
  }
}

// ═════════════════════════════════════════════════════════════════════════
// PAGE ROUTING
// ═════════════════════════════════════════════════════════════════════════

function goTo(page) {
  state.page = page;
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === `page-${page}`));
  window.scrollTo(0, 0);
  if (page === 'pick')     renderPick();
  if (page === 'arrange')  renderArrange();
  if (page === 'message')  renderMessage();
  if (page === 'preview')  renderPreview();
}

// ═════════════════════════════════════════════════════════════════════════
// SHARE + COPY
// ═════════════════════════════════════════════════════════════════════════

function buildShareUrl() {
  const payload = {
    s:      state.style,
    stems:  state.stems.map(s => [s.id, Math.round((s.lengthMul ?? 1) * 100)]),
    off:    [Math.round(state.bouquetOffset.x), Math.round(state.bouquetOffset.y)],
    v:      state.vaseId,
    vs:     +(state.vaseScale || 1).toFixed(2),
    voy:    Math.round(state.vaseOffsetY || 0),
    preset: state.selectedPreset?.id || null,
    tab:    state.tab,
    f:      state.cardFont || 'caveat',
    to:     state.msg.to,
    from:   state.msg.from,
    msg:    state.msg.text,
  };
  return `${location.origin}${location.pathname}#bouquet=${btoa(encodeURIComponent(JSON.stringify(payload)))}`;
}

function handleShare() {
  const url     = buildShareUrl();
  const to      = state.msg.to.trim()   || 'you';
  const from    = state.msg.from.trim() || 'someone';
  const subject = `A bouquet for ${to}`;
  const body    = `Dear ${to},\n\nI sent you a little bouquet — open it here:\n${url}\n\n— ${from}`;

  document.getElementById('share-link-input').value = url;
  document.getElementById('share-sub').textContent =
    `Share this link with ${to} — they'll see the bouquet and your note.`;

  // Email + SMS quick links (mailto / sms — open the OS's default app)
  document.getElementById('share-via-email').href =
    `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById('share-via-sms').href =
    `sms:?body=${encodeURIComponent(body)}`;

  // "More…" → use the native OS share sheet if available, else copy as fallback
  const nativeBtn = document.getElementById('share-via-native');
  nativeBtn.style.display = navigator.share ? '' : 'none';

  // Reset the copy-button label every time the modal opens
  const copyBtn = document.getElementById('share-copy-btn');
  copyBtn.textContent = 'Copy';
  copyBtn.classList.remove('copied');

  const modal = document.getElementById('share-modal');
  modal.classList.remove('hide');
  modal._returnFocusTo = document.activeElement;
  setTimeout(() => document.getElementById('share-link-input').focus(), 50);

  // Auto-publish to the public Library in the background, once per session.
  // Fire-and-forget — share UX is unblocked even if Supabase is down.
  const libStatus = document.getElementById('share-library-status');
  if (libStatus && !currentLibraryRowId) {
    libStatus.textContent = '✦ Adding to the Library…';
    libStatus.className = 'share-library-status pending';
    publishToLibrary()
      .then(row => {
        currentLibraryRowId = row.id;
        libStatus.innerHTML = `✓ Added to <a href="../library/?focus=${row.id}" target="_blank">the Library</a>`;
        libStatus.className = 'share-library-status ok';
      })
      .catch(err => {
        console.warn('Library auto-publish failed', err);
        libStatus.textContent = '· Couldn\'t add to the Library this time';
        libStatus.className = 'share-library-status fail';
      });
  } else if (libStatus && currentLibraryRowId) {
    libStatus.innerHTML = `✓ Already added to <a href="../library/?focus=${currentLibraryRowId}" target="_blank">the Library</a>`;
    libStatus.className = 'share-library-status ok';
  }
}

function closeShareModal() {
  const modal = document.getElementById('share-modal');
  modal.classList.add('hide');
  if (modal._returnFocusTo && modal._returnFocusTo.focus) modal._returnFocusTo.focus();
}

function loadFromHash(opts = {}) {
  if (!location.hash.startsWith('#bouquet=')) return;
  try {
    const p = JSON.parse(decodeURIComponent(atob(location.hash.replace('#bouquet=', ''))));
    state.style   = p.s || 'round';
    state.tab     = p.tab || 'build';
    state.selectedPreset = p.preset ? PRESETS.find(pr => pr.id === p.preset) : null;
    state.bouquetOffset = Array.isArray(p.off) ? { x: p.off[0], y: p.off[1] } : { x: 0, y: 0 };
    if (typeof p.v   === 'string' && VASES[p.v]) state.vaseId = p.v;
    if (typeof p.vs  === 'number') state.vaseScale   = p.vs;
    if (typeof p.voy === 'number') state.vaseOffsetY = p.voy;
    if (typeof p.f   === 'string' && CARD_FONT_IDS.includes(p.f)) state.cardFont = p.f;
    // Accept compact [id, pct] pairs, the older {id} objects, or legacy ids array
    if (Array.isArray(p.stems)) {
      state.stems = p.stems.map(s => {
        if (Array.isArray(s)) {
          const [id, pct] = s;
          return { id, instanceId: `inst-${++instanceCounter}`,
                   role: catalog[id]?.role || 'focal',
                   lengthMul: (pct ?? 100) / 100 };
        }
        return { id: s.id, instanceId: `inst-${++instanceCounter}`,
                 role: catalog[s.id]?.role || 'focal', lengthMul: 1 };
      });
    } else {
      state.stems = (p.ids || []).map(id => ({
        id, instanceId: `inst-${++instanceCounter}`,
        role: catalog[id]?.role || 'focal', lengthMul: 1,
      }));
    }
    state.msg = { to: p.to || '', from: p.from || '', text: p.msg || '' };

    if (opts.asRemix) {
      // Library "make similar" — clear any personal note (it's a fork)
      state.msg = { to: '', from: '', text: '' };
      // Stay editable — DON'T flip into recipient mode
      return;
    }

    // Recipient view — read-only. Drop straight to the card preview and
    // tag the body so the edit/share step-bar is hidden by CSS.
    document.body.classList.add('recipient-mode');
    goTo('preview');
  } catch (e) { console.warn('Could not parse hash', e); }
}

// ═════════════════════════════════════════════════════════════════════════
// TOAST + WIRING
// ═════════════════════════════════════════════════════════════════════════

let toastTimer;
function toast(text) {
  const t = document.getElementById('toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

function wireEvents() {
  document.querySelectorAll('.tab').forEach(t => {
    t.addEventListener('click', () => switchTab(t.dataset.tab));
  });

  // Landing page → enter the picker
  const startBtn = document.getElementById('btn-start');
  if (startBtn) startBtn.addEventListener('click', () => goTo('pick'));

  document.getElementById('clear-btn').addEventListener('click', () => {
    state.stems = [];
    state.selectedPreset = null;
    renderStemSections();
    renderPretied();
    updatePickBar();
  });
  document.getElementById('surprise-btn').addEventListener('click', () => {
    surpriseMe();
    switchTab('build');
    renderPick();
    updatePickBar();
    toast('Picked you a starter bouquet ✦');
  });
  document.getElementById('btn-arrange').addEventListener('click', () => {
    goTo(state.tab === 'pretied' ? 'message' : 'arrange');
  });

  document.getElementById('btn-back-pick').addEventListener('click', () => goTo('pick'));
  document.getElementById('btn-to-message').addEventListener('click', () => goTo('message'));

  // Shuffle STYLE — picks a different arrangement style each click
  const shuffleBtn = document.getElementById('shuffle-btn');
  if (shuffleBtn) {
    shuffleBtn.addEventListener('click', () => {
      const others = STYLES.filter(s => s !== state.style);
      state.style = others[Math.floor(Math.random() * others.length)];
      renderArrange();
    });
  }

  // Shuffle ORDER — keeps the style, randomizes which flower sits where
  const shufflePosBtn = document.getElementById('shuffle-pos-btn');
  if (shufflePosBtn) {
    shufflePosBtn.addEventListener('click', () => {
      let next;
      do { next = Math.floor(Math.random() * 100000); }
      while (next === state.shuffleSeed);
      state.shuffleSeed = next;
      renderBouquetInto(document.getElementById('bouquet-stage'));
    });
  }

  // Recenter — undo any drag offset
  const resetPosBtn = document.getElementById('reset-pos-btn');
  if (resetPosBtn) {
    resetPosBtn.addEventListener('click', () => {
      state.bouquetOffset = { x: 0, y: 0 };
      renderArrange();
    });
  }

  document.getElementById('btn-back-arrange').addEventListener('click', () => {
    goTo(state.tab === 'pretied' ? 'pick' : 'arrange');
  });
  // Message-page actions — Share is the primary action, Preview is optional
  document.getElementById('btn-share-from-msg').addEventListener('click',   handleShare);
  document.getElementById('btn-share-from-msg-2').addEventListener('click', handleShare);
  document.getElementById('btn-preview-card').addEventListener('click', () => goTo('preview'));
  document.getElementById('btn-back-message').addEventListener('click', () => goTo('message'));
  document.getElementById('btn-share-final').addEventListener('click', handleShare);

  // Share modal — close handlers + copy + native share
  document.getElementById('share-close').addEventListener('click', closeShareModal);
  document.getElementById('share-backdrop').addEventListener('click', closeShareModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeShareModal();
  });

  document.getElementById('share-copy-btn').addEventListener('click', () => {
    const input = document.getElementById('share-link-input');
    input.select();
    input.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(input.value).then(() => {
      const btn = document.getElementById('share-copy-btn');
      btn.textContent = 'Copied ✓';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('copied');
      }, 2000);
    });
  });

  document.getElementById('share-link-input').addEventListener('click', e => {
    e.target.select();
  });

  document.getElementById('share-via-native').addEventListener('click', () => {
    const url = document.getElementById('share-link-input').value;
    const to  = state.msg.to.trim() || 'you';
    if (navigator.share) {
      navigator.share({ title: `A bouquet for ${to}`, url })
        .catch(() => {/* user cancelled — no toast */});
    }
  });


  ['recipient', 'sender', 'msg-text'].forEach(id => {
    document.getElementById(id).addEventListener('input', e => {
      if (id === 'recipient') state.msg.to   = e.target.value;
      if (id === 'sender')    state.msg.from = e.target.value;
      if (id === 'msg-text') {
        state.msg.text = e.target.value;
        updateMsgCount();
      }
      // Live-sync the preview text so it's ready the moment they hit Preview
      const pt = document.getElementById('prev-to');
      const pf = document.getElementById('prev-from');
      const pm = document.getElementById('prev-msg');
      if (pt) pt.textContent = state.msg.to.trim()   || 'you';
      if (pf) pf.textContent = state.msg.from.trim() || 'someone';
      if (pm) pm.textContent = state.msg.text.trim() || 'Your note will appear here.';
      updateShareEnabled();
      updatePageTitle();
    });
  });
  updateMsgCount();
}

// Sets the browser tab title — "Bloomletter — [page]" format, with the
// recipient's name baked in when someone opens a share link.
function updatePageTitle() {
  const isRecipient = document.body.classList.contains('recipient-mode');
  const to = (state.msg.to || '').trim();
  if (isRecipient && to)        document.title = `Bloomletter — A bouquet for ${to}`;
  else if (isRecipient)         document.title = 'Bloomletter — A bouquet for you';
  else {
    const labels = {
      pick:    'Bloomletter — Pick',
      arrange: 'Bloomletter — Arrange',
      message: 'Bloomletter — Write a Note',
      preview: 'Bloomletter — Preview',
    };
    document.title = labels[state.page] || 'Bloomletter — Send a Bouquet';
  }
}

// ═════════════════════════════════════════════════════════════════════════
// INIT
// ═════════════════════════════════════════════════════════════════════════

// Drafts removed — every page load starts fresh. Also proactively clear any
// stale entry from a previous build so older users aren't stuck with weird state.
try { localStorage.removeItem('bloomletter.draft.v1'); } catch (e) {}

// ═════════════════════════════════════════════════════════════════════════
// SURPRISE ME — pick a tasteful starter bouquet
// ═════════════════════════════════════════════════════════════════════════

function surpriseMe() {
  // Reset
  state.stems = [];
  state.selectedPreset = null;
  state.bouquetOffset = { x: 0, y: 0 };
  state.shuffleSeed = Math.floor(Math.random() * 100000);

  // Pick a vase at random from the curated set
  const vaseIds = Object.keys(VASES);
  state.vaseId = vaseIds[Math.floor(Math.random() * vaseIds.length)];
  state.vaseScale = 0.95 + Math.random() * 0.2;
  state.vaseOffsetY = 0;

  // Pick a tasteful style (avoid extremes like vertical/explosion as defaults)
  const styles = ['round', 'wild', 'cascading', 'gathered', 'crescent', 'swept'];
  state.style = styles[Math.floor(Math.random() * styles.length)];

  // Build a balanced bouquet: 1-2 focals, 1-2 fillers, 1 greenery, maybe 1 accent
  const byRole = { focal: [], filler: [], greenery: [], accent: [] };
  for (const [id, entry] of Object.entries(catalog)) {
    if (byRole[entry.role]) byRole[entry.role].push(id);
  }
  const pickN = (arr, n) => {
    const out = [];
    const copy = [...arr];
    for (let i = 0; i < n && copy.length; i++) {
      out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
    }
    return out;
  };
  const picked = [
    ...pickN(byRole.focal,    1 + Math.floor(Math.random() * 2)),
    ...pickN(byRole.filler,   1 + Math.floor(Math.random() * 2)),
    ...pickN(byRole.greenery, 1),
    ...pickN(byRole.accent,   Math.random() < 0.5 ? 1 : 0),
  ].slice(0, 5);

  state.stems = picked.map(id => ({
    id, instanceId: `inst-${++instanceCounter}`,
    role: catalog[id]?.role || 'focal',
    lengthMul: 0.92 + Math.random() * 0.18,
  }));
  state.tab = 'build';
}

// ═════════════════════════════════════════════════════════════════════════
// INIT
// ═════════════════════════════════════════════════════════════════════════

function showFatalError(msg) {
  document.body.innerHTML = `
    <div style="padding:60px 24px;text-align:center;font-family:'Cormorant Garamond',serif;color:#2a2520">
      <div style="font-family:'Fraunces',serif;font-style:italic;font-size:48px;color:#a04a2a">Bloom&amp;letter</div>
      <p style="font-size:20px;font-style:italic;color:#5a4f44;margin:20px 0">${msg}</p>
      <button onclick="location.reload()" style="margin-top:14px;padding:14px 28px;font-family:'Inter',sans-serif;font-size:11px;letter-spacing:0.3em;text-transform:uppercase;background:#2a2520;color:#f4ede2;border:none;cursor:pointer">Try again</button>
    </div>`;
}

// ═════════════════════════════════════════════════════════════════════════
// SUPABASE — public library submission (REST direct, no SDK)
// ═════════════════════════════════════════════════════════════════════════

const SUPABASE_URL  = 'https://kpwilsfretmmcvsepobm.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtwd2lsc2ZyZXRtbWN2c2Vwb2JtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA1ODg1MDUsImV4cCI6MjA5NjE2NDUwNX0.3ktYr8JvanCYcc69qQzEoMGC0MDOuj_eCGHiVaPjZu8';

// Builds the same payload the share-URL hash uses, then strips the personal
// note + names. What's published: vase, stems, style, font. Nothing identifying.
function buildLibraryPayload() {
  const payload = {
    s:      state.style,
    stems:  state.stems.map(s => [s.id, Math.round((s.lengthMul ?? 1) * 100)]),
    off:    [Math.round(state.bouquetOffset.x), Math.round(state.bouquetOffset.y)],
    v:      state.vaseId,
    vs:     +(state.vaseScale || 1).toFixed(2),
    voy:    Math.round(state.vaseOffsetY || 0),
    preset: state.selectedPreset?.id || null,
    tab:    state.tab,
    f:      state.cardFont || 'caveat',
    // Note + recipient + sender intentionally omitted
  };
  return btoa(encodeURIComponent(JSON.stringify(payload)));
}

async function publishToLibrary() {
  // Public columns: From + To names (so cards can read "Tom for Sarah").
  // The private note + the full message text NEVER leave the URL hash.
  const body = {
    payload:   buildLibraryPayload(),
    signed_by: (state.msg.from || '').trim().slice(0, 40) || null,
    made_for:  (state.msg.to   || '').trim().slice(0, 40) || null,
    style:     state.style  || null,
    vase_id:   state.vaseId || null,
  };
  const res = await fetch(`${SUPABASE_URL}/rest/v1/bouquets`, {
    method: 'POST',
    headers: {
      'apikey':        SUPABASE_ANON,
      'Authorization': `Bearer ${SUPABASE_ANON}`,
      'Content-Type':  'application/json',
      'Prefer':        'return=representation',
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  const [row] = await res.json();
  return row;
}

// Tracks the library row ID for THIS share session so repeated Share clicks
// don't create duplicate rows.
let currentLibraryRowId = null;

// ═════════════════════════════════════════════════════════════════════════
// INIT — handles embed mode (library card iframes), remix mode (load a
// library bouquet into the editor), and normal/recipient flows.
// ═════════════════════════════════════════════════════════════════════════

function getQuery(name) {
  return new URLSearchParams(location.search).get(name);
}

async function init() {
  try {
    const res = await fetch('catalog.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    catalog = await res.json();
  } catch (e) {
    console.error('Failed to load catalog', e);
    showFatalError("We couldn't load the flower catalog. Check your connection and try again.");
    return;
  }

  const isEmbed = location.search.includes('embed');
  const isRemix = getQuery('remix') === '1';

  // Embed mode — library card iframes. Render ONLY the bouquet, no chrome.
  if (isEmbed) {
    document.documentElement.classList.add('embed-mode');
    document.body.classList.add('embed-mode');
    if (location.hash.startsWith('#bouquet=')) {
      try {
        const p = JSON.parse(decodeURIComponent(atob(location.hash.replace('#bouquet=', ''))));
        if (p.s && STYLE_CONFIG[p.s]) state.style = p.s;
        if (typeof p.v === 'string' && VASES[p.v]) state.vaseId = p.v;
        if (typeof p.vs  === 'number') state.vaseScale   = p.vs;
        if (typeof p.voy === 'number') state.vaseOffsetY = p.voy;
        if (Array.isArray(p.stems)) {
          state.stems = p.stems
            .filter(s => Array.isArray(s) && catalog[s[0]])
            .map(([id, pct]) => ({
              id, instanceId: `inst-${++instanceCounter}`,
              role: catalog[id].role || 'focal',
              lengthMul: (pct ?? 100) / 100,
            }));
        }
      } catch (e) { console.warn('Embed payload parse failed', e); }
    }
    const stage = document.getElementById('bouquet-stage');
    if (stage) renderBouquetInto(stage);
    document.getElementById('page-arrange').classList.add('active');
    return;
  }

  wireEvents();

  // Remix mode — load a library bouquet INTO the editor (stays editable)
  if (isRemix && location.hash.startsWith('#bouquet=')) {
    loadFromHash({ asRemix: true });
    goTo('arrange');
  } else {
    loadFromHash();      // recipient mode is set inside loadFromHash
    if (!document.body.classList.contains('recipient-mode')) {
      // Deep-link from landing's gallery: `?preset=ID` opens the Pre-tied
      // tab with that preset pre-selected.
      const presetId = getQuery('preset');
      if (presetId) {
        const preset = PRESETS.find(p => p.id === presetId);
        if (preset) {
          state.selectedPreset = preset;
          switchTab('pretied');  // also flips DOM tab classes
        }
      }
      renderPick();
    }
  }
  updatePageTitle();
}

init();
