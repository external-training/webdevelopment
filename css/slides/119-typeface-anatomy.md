---
layout: pageBar
class: content-offset
---

# Anatomy of a Typeface

<div>
  <img src="/images/typography-anatomy.svg" alt="Schematic glyphs with baseline, x-height, cap height, ascender and descender guides" class="block mx-auto w-full" style="max-height: 20vh; object-fit: contain;" />
</div>

<div>
  <img src="/images/typography-em-square.svg" alt="An em square of 1000 font units scaled to 20 CSS pixels, with an example cap height of 14 pixels" class="block mx-auto w-full" style="max-height: 20vh; object-fit: contain;" />
</div>

<!--
- Explain the anatomy of letters.
  - Baseline: where most letters sit.
  - X-height: height of a lowercase x.
  - Cap height: height of uppercase letters.
  - Ascenders (b, h) extend above the x-height.
  - Descenders (p, g, y) extend below the baseline.
- Explain the em square.
  - An imaginary square used to define the font's scale.
  - `font-size: 20px` means 1em = 20px.
  - The visible letters do not necessarily fill that square.
- Explain why font metrics matter.
  - Two fonts with `font-size: 20px` can look different.
  - Their x-height, cap height and proportions differ.
- Introduce `line-height`.
  - Determines the vertical space used by a line.
  - In a simple paragraph it controls the distance between consecutive baselines.
  - Example: 16px font size × 1.5 = 24px line height
  - More space can improve readability in paragraphs.
  - Too little space makes lines feel crowded.
-->