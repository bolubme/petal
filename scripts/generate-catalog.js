#!/usr/bin/env node
/**
 * generate-catalog.js
 * Outputs catalog.json + catalog-review.html for ~/Desktop/flowers/
 * Run: node scripts/generate-catalog.js
 */

const fs   = require('fs');
const path = require('path');

const ROOT       = path.resolve(__dirname, '..');
const STEMS_DIR  = path.join(ROOT, 'stems');
const OUT_JSON   = path.join(ROOT, 'catalog.json');
const OUT_HTML   = path.join(ROOT, 'catalog-review.html');

// ── SET DEFINITIONS (from handoff doc) ────────────────────────────────────────
// Each set: inclusive range, visual style, default role, default color
const SETS = [
  { set:  1, lo:   1, hi:   6, style: 'cartoon',     role: 'focal',    color: 'mixed'          },
  { set:  2, lo:   7, hi:  29, style: 'line-art',    role: 'focal',    color: 'black-and-white' },
  { set:  3, lo:  30, hi:  41, style: 'doodle',      role: 'accent',   color: 'mixed'          },
  { set:  4, lo:  42, hi:  47, style: 'illustrated', role: 'focal',    color: 'mixed'          },
  { set:  5, lo:  48, hi:  53, style: 'illustrated', role: 'filler',   color: 'yellow'         },
  { set:  6, lo:  54, hi:  62, style: 'illustrated', role: 'focal',    color: 'mixed'          },
  { set:  7, lo:  63, hi:  66, style: 'painterly',   role: 'focal',    color: 'mixed'          },
  { set:  8, lo:  67, hi:  78, style: 'doodle',      role: 'greenery', color: 'green'          },
  { set:  9, lo:  79, hi:  84, style: 'illustrated', role: 'focal',    color: 'mixed'          },
  { set: 10, lo:  85, hi:  94, style: 'doodle',      role: 'focal',    color: 'mixed'          },
  { set: 11, lo:  95, hi: 100, style: 'realistic',   role: 'focal',    color: 'mixed'          },
  { set: 12, lo: 101, hi: 115, style: 'illustrated', role: 'focal',    color: 'mixed'          },
  { set: 13, lo: 116, hi: 142, style: 'illustrated', role: 'focal',    color: 'mixed'          },
  { set: 14, lo: 143, hi: 153, style: 'realistic',   role: 'focal',    color: 'mixed'          },
  { set: 15, lo: 154, hi: 173, style: 'illustrated', role: 'focal',    color: 'mixed'          },
  { set: 16, lo: 174, hi: 181, style: 'illustrated', role: 'focal',    color: 'mixed'          },
];

// ── SPECIFIC OVERRIDES ────────────────────────────────────────────────────────
// Keys are stem numbers. Any field listed overrides the set default.
const OVERRIDES = {
  // Set 1 — cartoon flowers (named from handoff)
  1:  { name: 'Cartoon Lily',      type: 'lily',      color: 'pink'   },
  2:  { name: 'Cartoon Daisy',     type: 'daisy',     color: 'yellow' },
  3:  { name: 'Cartoon Rose',      type: 'rose',      color: 'red'    },
  4:  { name: 'Cartoon Tulip',     type: 'tulip',     color: 'red'    },
  5:  { name: 'Cartoon Bud',       type: 'bud',       color: 'pink'   },
  6:  { name: 'Cartoon Sunflower', type: 'sunflower', color: 'yellow' },

  // Set 3 — doodle accents (branches, wreath, hearts, butterflies, feather)
  30: { name: 'Doodle Branch',     type: 'branch',    role: 'accent'  },
  31: { name: 'Doodle Branch',     type: 'branch',    role: 'accent'  },
  32: { name: 'Doodle Wreath',     type: 'wreath',    role: 'accent'  },
  33: { name: 'Doodle Heart',      type: 'heart',     role: 'accent'  },
  34: { name: 'Doodle Butterfly',  type: 'butterfly', role: 'accent'  },
  35: { name: 'Doodle Butterfly',  type: 'butterfly', role: 'accent'  },
  36: { name: 'Doodle Feather',    type: 'feather',   role: 'accent'  },
  37: { name: 'Doodle Branch',     type: 'branch',    role: 'filler'  },
  38: { name: 'Doodle Branch',     type: 'branch',    role: 'filler'  },
  39: { name: 'Doodle Branch',     type: 'branch',    role: 'filler'  },
  40: { name: 'Doodle Branch',     type: 'branch',    role: 'filler'  },
  41: { name: 'Doodle Branch',     type: 'branch',    role: 'filler'  },

  // Set 4 — soft-color flowers (yellow rose, orange tulips, coral bouquet, peonies)
  42: { name: 'Yellow Rose',       type: 'rose',   color: 'yellow' },
  43: { name: 'Orange Tulip',      type: 'tulip',  color: 'orange' },
  44: { name: 'Coral Bouquet',     type: 'mixed',  color: 'orange' },
  45: { name: 'Peony Cluster',     type: 'peony',  color: 'pink'   },
  46: { name: 'Soft Rose',         type: 'rose',   color: 'pink'   },
  47: { name: 'Soft Flower',       type: 'flower', color: 'mixed'  },

  // Set 5 — mimosa branches (filler, yellow)
  48: { name: 'Mimosa Branch',  type: 'mimosa', color: 'yellow' },
  49: { name: 'Mimosa Branch',  type: 'mimosa', color: 'yellow' },
  50: { name: 'Mimosa Branch',  type: 'mimosa', color: 'yellow' },
  51: { name: 'Mimosa Branch',  type: 'mimosa', color: 'yellow' },
  52: { name: 'Mimosa Branch',  type: 'mimosa', color: 'yellow' },
  53: { name: 'Mimosa Branch',  type: 'mimosa', color: 'yellow' },

  // Set 6 — spring flowers
  54: { name: 'Iris',     type: 'iris',     color: 'purple' },
  55: { name: 'Crocus',   type: 'crocus',   color: 'purple' },
  56: { name: 'Hyacinth', type: 'hyacinth', color: 'blue'   },
  57: { name: 'Spring Flower', type: 'flower', color: 'mixed' },
  58: { name: 'Spring Flower', type: 'flower', color: 'mixed' },
  59: { name: 'Spring Flower', type: 'flower', color: 'mixed' },
  60: { name: 'Spring Flower', type: 'flower', color: 'mixed' },
  61: { name: 'Spring Flower', type: 'flower', color: 'mixed' },
  62: { name: 'Spring Flower', type: 'flower', color: 'mixed' },

  // Set 7 — painterly wildflowers
  63: { name: 'Red Daisy',   type: 'daisy',    color: 'red'    },
  64: { name: 'Geranium',    type: 'geranium', color: 'pink'   },
  65: { name: 'Buttercup',   type: 'buttercup',color: 'yellow' },
  66: { name: 'Primrose',    type: 'primrose', color: 'mixed'  },

  // Set 8 — plant doodles (greenery)
  67: { name: 'Grass Tuft',   type: 'grass',      color: 'green' },
  68: { name: 'Grass Tuft',   type: 'grass',      color: 'green' },
  69: { name: 'Fern',         type: 'fern',       color: 'green' },
  70: { name: 'Fern',         type: 'fern',       color: 'green' },
  71: { name: 'Eucalyptus',   type: 'eucalyptus', color: 'green' },
  72: { name: 'Eucalyptus',   type: 'eucalyptus', color: 'green' },
  73: { name: 'Agave',        type: 'agave',      color: 'green' },
  74: { name: 'Leaf Sprig',   type: 'leaf',       color: 'green' },
  75: { name: 'Leaf Sprig',   type: 'leaf',       color: 'green' },
  76: { name: 'Leaf Sprig',   type: 'leaf',       color: 'green' },
  77: { name: 'Grass Sprig',  type: 'grass',      color: 'green' },
  78: { name: 'Branch',       type: 'branch',     color: 'green' },

  // Set 9 — tropical flowers
  79: { name: 'Cyclamen',    type: 'cyclamen',   color: 'pink'   },
  80: { name: 'Marigold',    type: 'marigold',   color: 'orange' },
  81: { name: 'Torch Lily',  type: 'torch-lily', color: 'orange' },
  82: { name: 'Orchid',      type: 'orchid',     color: 'purple' },
  83: { name: 'Lotus',       type: 'lotus',      color: 'pink'   },
  84: { name: 'Daffodil',    type: 'daffodil',   color: 'yellow' },

  // Set 10 — doodle flowers
  85: { name: 'Yellow Tulip',  type: 'tulip',   color: 'yellow' },
  86: { name: 'Pink Tulip',    type: 'tulip',   color: 'pink'   },
  87: { name: 'Hibiscus',      type: 'hibiscus',color: 'pink'   },
  88: { name: 'Daisy',         type: 'daisy',   color: 'white'  },
  89: { name: 'Poppy',         type: 'poppy',   color: 'red'    },
  90: { name: 'Rose',          type: 'rose',    color: 'red'    },
  91: { name: 'Doodle Flower', type: 'flower',  color: 'mixed'  },
  92: { name: 'Doodle Flower', type: 'flower',  color: 'mixed'  },
  93: { name: 'Doodle Flower', type: 'flower',  color: 'mixed'  },
  94: { name: 'Doodle Flower', type: 'flower',  color: 'mixed'  },

  // Set 11 — 6 species
  95:  { name: 'Daffodil',  type: 'daffodil',  color: 'yellow' },
  96:  { name: 'Tulip',     type: 'tulip',     color: 'mixed'  },
  97:  { name: 'Carnation', type: 'carnation', color: 'pink'   },
  98:  { name: 'Orchid',    type: 'orchid',    color: 'purple' },
  99:  { name: 'Daisy',     type: 'daisy',     color: 'white'  },
  100: { name: 'Rose',      type: 'rose',      color: 'red'    },

  // Set 15 — 3 butterflies are accents
  154: { name: 'Butterfly', type: 'butterfly', role: 'accent', color: 'mixed' },
  160: { name: 'Butterfly', type: 'butterfly', role: 'accent', color: 'mixed' },
  171: { name: 'Butterfly', type: 'butterfly', role: 'accent', color: 'mixed' },
};

// ── HELPER: get set info for a stem number ────────────────────────────────────
function getSet(n) {
  return SETS.find(s => n >= s.lo && n <= s.hi) || null;
}

function stemNumber(filename) {
  const m = filename.match(/stem-(\d+)/);
  return m ? parseInt(m[1]) : null;
}

// ── BUILD CATALOG ─────────────────────────────────────────────────────────────
const catalog = {};

// Read all files in stems/
const stemFiles = fs.readdirSync(STEMS_DIR).sort((a, b) => {
  const na = stemNumber(a) ?? 9999;
  const nb = stemNumber(b) ?? 9999;
  return na - nb;
});

for (const file of stemFiles) {
  if (!/^stem-\d+\.(svg|png)$/.test(file) && !/^stem-\d+\.svg\.svg$/.test(file)) continue;

  // normalise double-extension (stem-204.svg.svg → treat as svg)
  const ext  = file.endsWith('.png') ? 'png' : 'svg';
  const n    = stemNumber(file);
  if (n === null) continue;

  const key  = `stem-${n}`;
  const setDef = getSet(n);
  const over   = OVERRIDES[n] || {};

  // Fallback values
  const role  = over.role  ?? setDef?.role  ?? 'focal';
  const style = over.style ?? setDef?.style ?? 'illustrated';
  const color = over.color ?? setDef?.color ?? 'mixed';
  const set   = setDef?.set ?? 99;
  const type  = over.type  ?? 'flower';
  const name  = over.name  ?? `${capitalize(style)} ${capitalize(type)} ${n}`;

  catalog[key] = {
    role,
    name,
    type,
    color,
    style,
    set,
    file: `stems/${file}`,
    ext,
  };
}

fs.writeFileSync(OUT_JSON, JSON.stringify(catalog, null, 2));
console.log(`✓ catalog.json written (${Object.keys(catalog).length} entries)`);

// ── BUILD REVIEW HTML ─────────────────────────────────────────────────────────
const ROLE_COLORS = {
  focal:    '#a04a2a',
  filler:   '#5a7235',
  greenery: '#3a6b3a',
  accent:   '#5a4f8a',
};

const groups = {};
for (const [key, entry] of Object.entries(catalog)) {
  const g = `Set ${entry.set}`;
  if (!groups[g]) groups[g] = [];
  groups[g].push({ key, ...entry });
}

let cards = '';
for (const [groupName, entries] of Object.entries(groups)) {
  cards += `<h2 class="group-title">${groupName}</h2><div class="grid">`;
  for (const e of entries) {
    const roleColor = ROLE_COLORS[e.role] || '#888';
    const imgSrc    = e.file; // relative to flowers/
    const imgTag    = e.ext === 'png'
      ? `<img src="${imgSrc}" loading="lazy">`
      : `<img src="${imgSrc}" loading="lazy">`;

    cards += `
      <div class="card" data-key="${e.key}">
        <div class="thumb">${imgTag}</div>
        <div class="meta">
          <span class="key">${e.key}</span>
          <span class="role" style="background:${roleColor}">${e.role}</span>
          <span class="name">${e.name}</span>
          <span class="tags">${e.type} · ${e.color} · ${e.style}</span>
        </div>
      </div>`;
  }
  cards += `</div>`;
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Catalog Review — Bloomletter</title>
<style>
  :root { --cream:#f4ede2; --ink:#2a2520; --rust:#a04a2a; }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { background:var(--cream); color:var(--ink); font-family:system-ui,sans-serif; padding:32px; }
  h1 { font-size:28px; margin-bottom:8px; }
  .subtitle { font-size:14px; color:#5a4f44; margin-bottom:32px; }
  .group-title { font-size:14px; letter-spacing:.2em; text-transform:uppercase; color:var(--rust);
    margin:32px 0 12px; padding-bottom:6px; border-bottom:1px solid rgba(42,37,32,.2); }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(120px,1fr)); gap:10px; }
  .card { background:#fff9f2; border:1px solid rgba(42,37,32,.12); border-radius:4px;
    padding:8px; display:flex; flex-direction:column; gap:6px; }
  .thumb { height:100px; display:flex; align-items:center; justify-content:center; overflow:hidden; }
  .thumb img { max-height:100%; max-width:100%; object-fit:contain; }
  .meta { display:flex; flex-direction:column; gap:2px; }
  .key  { font-size:11px; font-weight:600; color:var(--ink); }
  .role { font-size:9px; letter-spacing:.15em; text-transform:uppercase; color:#fff;
    padding:1px 5px; border-radius:2px; width:fit-content; }
  .name { font-size:11px; color:var(--ink); }
  .tags { font-size:9px; color:#5a4f44; }
  .filter-bar { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:24px; }
  .filter-btn { font-size:11px; letter-spacing:.15em; text-transform:uppercase;
    padding:5px 12px; border:1px solid rgba(42,37,32,.25); border-radius:2px;
    background:transparent; cursor:pointer; }
  .filter-btn.active { background:var(--rust); color:#fff; border-color:var(--rust); }
</style>
</head>
<body>
<h1>Catalog Review</h1>
<p class="subtitle">${Object.keys(catalog).length} stems · Edit catalog.json to fix any wrong tags, then refresh.</p>

<div class="filter-bar">
  <button class="filter-btn active" onclick="filterRole('all')">All</button>
  <button class="filter-btn" onclick="filterRole('focal')">Focal</button>
  <button class="filter-btn" onclick="filterRole('filler')">Filler</button>
  <button class="filter-btn" onclick="filterRole('greenery')">Greenery</button>
  <button class="filter-btn" onclick="filterRole('accent')">Accent</button>
</div>

${cards}

<script>
function filterRole(role) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  document.querySelectorAll('.card').forEach(c => {
    const r = c.querySelector('.role').textContent;
    c.style.display = (role === 'all' || r === role) ? '' : 'none';
  });
  document.querySelectorAll('.group-title, .grid').forEach(el => {
    if (el.classList.contains('grid')) {
      const visible = [...el.querySelectorAll('.card')].some(c => c.style.display !== 'none');
      el.style.display = visible ? '' : 'none';
      const title = el.previousElementSibling;
      if (title?.classList.contains('group-title')) title.style.display = el.style.display;
    }
  });
}
<\/script>
</body>
</html>`;

fs.writeFileSync(OUT_HTML, html);
console.log(`✓ catalog-review.html written`);
console.log(`\nOpen: open "${OUT_HTML}"`);

// ── UTIL ──────────────────────────────────────────────────────────────────────
function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}
