# Wedding Bouquet Container Library

8 standalone React + TypeScript components — each one is a complete bouquet container
(wrapper + ribbon/bow combined into one drop-in piece). **Flowers not included** — these
are empty bouquet templates ready for you to fill with whatever flowers you want.

## What's in each component

| Component | Style | Source |
|---|---|---|
| `B1Bouquet` | wrap + ribbon | Pink Tulip |
| `B2Bouquet` | wrap + ribbon | Coral Ribbon |
| `B3Bouquet` | wrap + ribbon | Lavender Wrap |
| `B4Bouquet` | ribbon | Twine Tie |
| `B5Bouquet` | wrap + ribbon | Coral Cone |
| `B6Bouquet` | ribbon | Pink Bow |
| `B7Bouquet` | ribbon | Twine Bow |
| `B8Bouquet` | wrap + ribbon | Pink V-Wrap |

- `B1Bouquet` — pink paper wrap with magenta bow
- `B2Bouquet` — coral ribbon wrap with trailing tail (no paper)
- `B3Bouquet` — lavender V-shaped paper wrap with dark purple bow
- `B4Bouquet` — small magenta twine bow only
- `B5Bouquet` — coral cone-shaped paper wrap with wine bow
- `B6Bouquet` — small pink twine bow only
- `B7Bouquet` — small magenta twine bow only
- `B8Bouquet` — pink V-shaped paper wrap with magenta bow

## Usage

```tsx
import { B1Bouquet, B3Bouquet, bouquets, bouquetList } from './library';

// Drop a bouquet container
<B1Bouquet size={200} className="hover:scale-105 transition" />

// Compose with flowers on top (use any flower SVGs / components)
<div className="relative w-72 h-96">
  <B3Bouquet className="absolute inset-x-0 bottom-0 w-full" />
  {/* your flowers absolutely positioned on top */}
  <MyRose className="absolute left-12 top-8" />
  <MyTulip className="absolute right-10 top-4" />
</div>

// Iterate over all 8
{bouquetList.map(b => (
  <div key={b.id}>
    <b.Component size={120} />
    <p>{b.displayName}</p>
  </div>
))}

// Look up by source bouquet number
const b3 = bouquets['b3_bouquet'];
console.log(b3.colors, b3.boundingBox);
```

## Component API

Every component accepts:
- `size` — width and height (number or CSS string). Defaults to `'100%'`.
- `className` — standard React className.
- Any other `<svg>` prop spreads through.

The internal viewBox is tight-cropped to the bouquet's bounding box, so it always fills its container correctly when you `size` it.

## Notes

- Pure vector SVG — no rasterization, no images, no PNG.
- All clipPath IDs are namespaced per-component to prevent collisions on the same page.
- Components can be freely composed, rotated, scaled, recolored, and animated.
