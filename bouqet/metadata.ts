/** Bouquet container registry. */
import React from 'react';
import B1Bouquet from './B1Bouquet';
import B2Bouquet from './B2Bouquet';
import B3Bouquet from './B3Bouquet';
import B4Bouquet from './B4Bouquet';
import B5Bouquet from './B5Bouquet';
import B6Bouquet from './B6Bouquet';
import B7Bouquet from './B7Bouquet';
import B8Bouquet from './B8Bouquet';

import type { BouquetEntry } from './types';

export const bouquets: Record<string, BouquetEntry> = {
  'b1_bouquet': { ...({"id": "b1_bouquet", "name": "B1Bouquet", "bouquet": 1, "displayName": "Pink Tulip", "colors": ["rgb(96.09375%, 73.631287%, 90.818787%)", "rgb(68.554688%, 7.006836%, 54.296875%)", "rgb(87.693787%, 32.00531%, 74.414062%)", "rgb(87.109375%, 52.146912%, 78.709412%)"], "style": ["wrap", "ribbon"], "boundingBox": {"x": 163.33, "y": 620.55, "width": 349.57, "height": 560.1}, "pathCount": 4} as const), Component: B1Bouquet },
  'b2_bouquet': { ...({"id": "b2_bouquet", "name": "B2Bouquet", "bouquet": 2, "displayName": "Coral Ribbon", "colors": ["rgb(73.4375%, 22.996521%, 35.105896%)", "rgb(87.109375%, 37.988281%, 49.804688%)", "rgb(82.421875%, 28.808594%, 41.697693%)"], "style": ["wrap", "ribbon"], "boundingBox": {"x": 791.66, "y": 797.29, "width": 312.84, "height": 396.82}, "pathCount": 3} as const), Component: B2Bouquet },
  'b3_bouquet': { ...({"id": "b3_bouquet", "name": "B3Bouquet", "bouquet": 3, "displayName": "Lavender Wrap", "colors": ["rgb(81.054688%, 57.8125%, 96.289062%)", "rgb(87.889099%, 68.75%, 100%)", "rgb(81.25%, 58.006287%, 96.09375%)", "rgb(42.797852%, 38.110352%, 60.546875%)", "rgb(27.587891%, 22.605896%, 46.09375%)", "rgb(66.014099%, 58.006287%, 85.9375%)", "rgb(50.389099%, 37.5%, 80.664062%)", "rgb(77.734375%, 73.631287%, 87.304688%)"], "style": ["wrap", "ribbon"], "boundingBox": {"x": 1075.22, "y": 237.08, "width": 781.7, "height": 954.79}, "pathCount": 8} as const), Component: B3Bouquet },
  'b4_bouquet': { ...({"id": "b4_bouquet", "name": "B4Bouquet", "bouquet": 4, "displayName": "Twine Tie", "colors": ["rgb(68.554688%, 7.006836%, 54.296875%)"], "style": ["ribbon"], "boundingBox": {"x": 2026.3, "y": 967.57, "width": 159.21, "height": 161.15}, "pathCount": 1} as const), Component: B4Bouquet },
  'b5_bouquet': { ...({"id": "b5_bouquet", "name": "B5Bouquet", "bouquet": 5, "displayName": "Coral Cone", "colors": ["rgb(91.992188%, 53.125%, 57.8125%)", "rgb(100%, 66.40625%, 70.701599%)", "rgb(65.818787%, 18.406677%, 36.108398%)", "rgb(88.671875%, 41.992188%, 50.584412%)", "rgb(100%, 81.834412%, 81.639099%)"], "style": ["wrap", "ribbon"], "boundingBox": {"x": 178.64, "y": 1305.47, "width": 384.37, "height": 928.16}, "pathCount": 7} as const), Component: B5Bouquet },
  'b6_bouquet': { ...({"id": "b6_bouquet", "name": "B6Bouquet", "bouquet": 6, "displayName": "Pink Bow", "colors": ["rgb(88.28125%, 26.609802%, 58.201599%)"], "style": ["ribbon"], "boundingBox": {"x": 892.09, "y": 2107.18, "width": 159.21, "height": 161.15}, "pathCount": 1} as const), Component: B6Bouquet },
  'b7_bouquet': { ...({"id": "b7_bouquet", "name": "B7Bouquet", "bouquet": 7, "displayName": "Twine Bow", "colors": ["rgb(68.554688%, 7.102966%, 54.101562%)"], "style": ["ribbon"], "boundingBox": {"x": 1493.7, "y": 1999.62, "width": 124.93, "height": 253.26}, "pathCount": 1} as const), Component: B7Bouquet },
  'b8_bouquet': { ...({"id": "b8_bouquet", "name": "B8Bouquet", "bouquet": 8, "displayName": "Pink V-Wrap", "colors": ["rgb(92.381287%, 67.576599%, 70.506287%)", "rgb(80.859375%, 44.091797%, 48.802185%)", "rgb(68.554688%, 7.006836%, 54.296875%)", "rgb(87.693787%, 32.00531%, 74.414062%)", "rgb(87.109375%, 52.146912%, 78.709412%)"], "style": ["wrap", "ribbon"], "boundingBox": {"x": 1933.55, "y": 1801.86, "width": 420.71, "height": 519.62}, "pathCount": 5} as const), Component: B8Bouquet }
};

export const bouquetList: BouquetEntry[] = Object.values(bouquets);

/** Bouquets that have a paper wrap (5 of 8) */
export const withWrap = bouquetList.filter(b => b.style.includes('wrap'));
/** Bouquets that have a visible ribbon/bow (all 8) */
export const withRibbon = bouquetList.filter(b => b.style.includes('ribbon'));

export const getBouquet = (n: 1|2|3|4|5|6|7|8) => bouquetList.find(b => b.bouquet === n);
