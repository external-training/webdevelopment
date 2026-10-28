---
layout: pageBar
class: content-offset
---

# Understanding Color — Oklab

<div>
  <img src="/images/oklab-space.svg" alt="Oklab axes: vertical lightness from black to white, a green to red axis and a blue to yellow axis." class="block mx-auto w-full" style="max-height: 38vh; object-fit: contain;" />
</div>

<div class="mt-5"></div>

- **HSL** matches how we *name* colors: hue, saturation, lightness.
- **Oklab** models perceived differences more uniformly than HSL.

<!--
- Introduce Oklab.
  - A color model designed around human perception.
  - Numeric differences better approximate perceived differences between colors.
- Explain the three axes in the illustration.
  - `L`: perceived lightness, from dark to light.
  - `a`: green ↔ red direction.
  - `b`: blue ↔ yellow direction.
  - Together, they describe a color.
- Explain why this matters.
  - More predictable color adjustments.
  - More visually balanced color scales.
  - Smoother-looking color mixtures.
- Demo: the improvement with Oklab.
  - Use `oklch()` as an intuitive representation of Oklab.
  - `oklch(70% 0.1 100)` → yellowish color.
  - `oklch(70% 0.1 260)` → bluish color.
  - Both have 70% lightness and the same chroma (Buntheit).
  - Chroma and Saturation (Sättigung) are similar but not identical.
  - Their perceived lightness is much more similar.
-->
