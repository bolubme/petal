#!/usr/bin/env node
/**
 * tsx-to-svg.js
 * Converts B1–B8Bouquet.tsx components → proper SVG wrapper files.
 * Rewrites bouqet/wrapper-182.svg … wrapper-189.svg
 *
 * Run: node scripts/tsx-to-svg.js
 */

const fs   = require('fs');
const path = require('path');

const BOUQUET_DIR = path.join(__dirname, '..', 'bouqet');

// React/JSX uses camelCase; SVG spec uses hyphen-case.
// Replace all JSX attribute names that differ from SVG spec.
const ATTR_MAP = [
  ['fillRule',          'fill-rule'],
  ['fillOpacity',       'fill-opacity'],
  ['clipRule',          'clip-rule'],
  ['clipPath',          'clip-path'],
  ['strokeWidth',       'stroke-width'],
  ['strokeLinecap',     'stroke-linecap'],
  ['strokeLinejoin',    'stroke-linejoin'],
  ['strokeDasharray',   'stroke-dasharray'],
  ['strokeDashoffset',  'stroke-dashoffset'],
  ['strokeMiterlimit',  'stroke-miterlimit'],
  ['strokeOpacity',     'stroke-opacity'],
  ['textAnchor',        'text-anchor'],
  ['fontFamily',        'font-family'],
  ['fontSize',          'font-size'],
  ['fontStyle',         'font-style'],
  ['fontWeight',        'font-weight'],
  ['dominantBaseline',  'dominant-baseline'],
  ['gradientUnits',     'gradientUnits'],    // already OK in SVG
  ['gradientTransform', 'gradientTransform'],// already OK in SVG
  ['spreadMethod',      'spreadMethod'],     // already OK in SVG
  ['preserveAspectRatio', 'preserveAspectRatio'], // already OK
];

function convertAttrs(str) {
  let out = str;
  for (const [jsx, svgAttr] of ATTR_MAP) {
    // Only match as a whole word followed by ="  to avoid partial matches
    out = out.replace(new RegExp(`\\b${jsx}(?==")`, 'g'), svgAttr);
  }
  return out;
}

// Map component → output SVG filename + display name
const BOUQUETS = [
  { tsx: 'B1Bouquet.tsx', svg: 'wrapper-182.svg', name: 'Pink Tulip'   },
  { tsx: 'B2Bouquet.tsx', svg: 'wrapper-183.svg', name: 'Coral Ribbon'  },
  { tsx: 'B3Bouquet.tsx', svg: 'wrapper-184.svg', name: 'Lavender Wrap' },
  { tsx: 'B4Bouquet.tsx', svg: 'wrapper-185.svg', name: 'Twine Tie'     },
  { tsx: 'B5Bouquet.tsx', svg: 'wrapper-186.svg', name: 'Coral Cone'    },
  { tsx: 'B6Bouquet.tsx', svg: 'wrapper-187.svg', name: 'Pink Bow'      },
  { tsx: 'B7Bouquet.tsx', svg: 'wrapper-188.svg', name: 'Twine Bow'     },
  { tsx: 'B8Bouquet.tsx', svg: 'wrapper-189.svg', name: 'Pink V-Wrap'   },
];

let ok = 0;

for (const { tsx, svg, name } of BOUQUETS) {
  const tsxPath = path.join(BOUQUET_DIR, tsx);
  const svgPath = path.join(BOUQUET_DIR, svg);

  if (!fs.existsSync(tsxPath)) {
    console.warn(`  ⚠  Missing: ${tsx}`);
    continue;
  }

  const src = fs.readFileSync(tsxPath, 'utf-8');

  // Pull the viewBox from the <svg ...> opening tag
  const vbMatch = src.match(/viewBox="([^"]+)"/);
  if (!vbMatch) { console.warn(`  ⚠  No viewBox in ${tsx}`); continue; }
  const viewBox = vbMatch[1];

  // Extract everything between the first <svg…> and the closing </svg>
  // The component's <svg> has xmlns already; we re-add it in the output.
  const innerMatch = src.match(/<svg[^>]*>\s*([\s\S]*?)\s*<\/svg>/);
  if (!innerMatch) { console.warn(`  ⚠  No <svg> body in ${tsx}`); continue; }

  const inner = convertAttrs(innerMatch[1]);

  const svgOut = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Bloomletter wrapper: ${name} -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
${inner}
</svg>
`;

  fs.writeFileSync(svgPath, svgOut, 'utf-8');
  console.log(`  ✓  ${svg}  ←  ${tsx}  (${name})`);
  ok++;
}

console.log(`\nDone — ${ok}/${BOUQUETS.length} wrapper SVGs written to bouqet/`);
