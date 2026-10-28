---
layout: pageBar
class: content-offset
---

# CSS Units — Choose the Right Reference

| Unit | Relative to | Typical use |
|---|---|---|
| `px` | CSS reference pixel | Borders, small fixed details |
| `rem` | Root element's font size | Component spacing and readable sizing |
| `em` | Element's font size (property-dependent) | Component-relative padding |
| `%` | Property-dependent containing reference | Fluid widths |
| `vw` / `vh` | Viewport dimensions | Viewport-related sizing |

<!--
- Introduce the purpose of CSS units.
  - Different units use different reference points.
  - The right unit depends on what should control the size.
- `px`: A CSS reference pixel, not necessarily a physical screen pixel.
  - Useful for borders and small details.
  - Does not scale automatically with the root font size.
- `rem`: Relative to the root element's font size.
  - root font size 16px → 2rem = 32px.
  - Useful for consistent spacing and sizing.
  - Why: changing the root font size adjusts related dimensions.
- `em`: Relative to a font size, depending on the property.
  - `font-size: 2em` → twice the parent's computed font size.
  - `padding: 2em` → twice the element's computed font size.
  - Why: components can scale with their text.
- `%`: Relative to a reference defined by the property.
  - Example: `width: 50%` usually means half the containing block's width.
  - The reference is not always the parent's width.
  - Why: percentages are useful for fluid layouts.
- `vw` and `vh`: Relative to the viewport's width and height.
  - `50vw` → half the viewport width.
  - `100vh` → the viewport height.
  - Why: useful for viewport-related layouts.
-->