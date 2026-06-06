/**
 * Wedding bouquet container components.
 * Each component is one bouquet's wrap + ribbon combined as a single drop-in piece.
 */
import React from 'react';

export type BouquetStyle = 'wrap' | 'ribbon';

export interface BoundingBox { x: number; y: number; width: number; height: number; }

export interface BouquetMeta {
  /** Stable id, e.g. "b1_bouquet" */
  id: string;
  /** Component name, e.g. "B1Bouquet" */
  name: string;
  /** Source bouquet (1..8) */
  bouquet: 1|2|3|4|5|6|7|8;
  /** Friendly name, e.g. "Pink Tulip" */
  displayName: string;
  /** Distinct fill colors used */
  colors: string[];
  /** What this bouquet has: 'wrap' (paper wrap) and/or 'ribbon' (bow/tie) */
  style: BouquetStyle[];
  /** Source-canvas bounding box (original artwork was 2500x2500) */
  boundingBox: BoundingBox;
  /** Number of source paths combined into this component */
  pathCount: number;
}

export interface BouquetEntry extends BouquetMeta {
  Component: React.FC<React.SVGProps<SVGSVGElement> & { size?: number | string }>;
}
