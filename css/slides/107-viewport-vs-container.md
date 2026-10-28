---
layout: pageBar
class: content-offset
---

# Viewport vs Container Responsiveness

<div>
  <img src="/images/responsive-container-comparison.svg" alt="Two copies of the same card are stacked in a narrow container and horizontal in a wide container within one viewport."
       class="block mx-auto w-full"
       style="max-height: 35vh; object-fit: contain;" />
</div>

<div class="mt-5"></div>

- Both components share the same viewport width.
- A container query can respond to each component’s available space.

<!--
- Recall responsive layouts from the previous slides.
  - Media queries react to viewport conditions.
  - Intrinsic layouts adapt to available space automatically.
- Explain the illustration.
  - Both Task Manager components share the same viewport.
  - Each component should adapt to its own available space.
- Explain the limitation of media queries.
  - Imagine using `@media (min-width: 25rem)`.
  - The condition is evaluated against the viewport.
  - It produces the same result for both components because the viewport width is identical.
- Introduce container queries.
  - They allow a component to react to an ancestor's dimensions.
  - Narrow container → cards arranged vertically.
  - Wide container → cards arranged horizontally.
  - The viewport does not need to change.
- Distinguish container queries from intrinsic layouts.
  - Flexbox and Grid can already adapt automatically.
  - Use container queries when the component needs
    different CSS rules based on its available space.
-->
