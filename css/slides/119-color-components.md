---
layout: pageBar
class: content-offset
---

# Understanding Color — HSL

<div>
  <img src="/images/hsl-cylinder.svg" alt="Hue, saturation and lightness varied independently" class="block mx-auto w-full" style="max-height: 50vh; object-fit: contain;" />
</div>

<!--
- Recall HSL from Part I.
  - HSL stands for hue, saturation and lightness.
  - It gives us three ways to describe a color.
- Walk through the illustration.
  - Hue: position around the cylinder.
    - Changes the color family: red, yellow, green, blue.
  - Saturation: distance from the center.
    - Center: gray; outer edge: stronger color.
  - Lightness: position from bottom to top.
    - Bottom: black; middle: color; top: white.
- Explain the limitation.
  - Equal changes in HSL lightness do not always
    look equally bright across different hues.
  - Why: HSL is not perceptually uniform.
- Demo
  - hsl(60 100% 50%) → bright yellow
  - hsl(240 100% 50%) → strong blue
  - Both have the same lightness value: 50%, but they do not look equally bright.
-->
