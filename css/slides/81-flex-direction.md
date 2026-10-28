---
layout: pageBar
class: content-offset
---

# Flex Direction — Main and Cross Axes

<div>
  <img src="/images/flex-axes.svg" alt="Four directions: row, row-reverse, column, column-reverse with main and cross axes." class="block mx-auto w-full" style="max-height: 38vh; object-fit: contain;" />
</div>

<div class="mt-5"></div>

- `flex-direction` sets the main axis; the cross axis is perpendicular.
- `row` follows the inline axis; `column` follows the block axis.
- Reverse values change visual order, not the HTML or keyboard order.

<!--
- Ask Group 2 to explain the two axes.
  - Main axis: direction in which items are arranged.
  - Cross axis: perpendicular to the main axis.
- Compare `row` and `column` in the diagram.
  - `row`: main axis is horizontal in this example.
  - `column`: main axis is vertical.
  - The cross axis changes accordingly.
- Explain the reverse directions.
  - `row-reverse` and `column-reverse` reverse the visual order.
  - The HTML source order remains unchanged.
- Explain why the axes matter.
  - `justify-content` always works on the main axis.
  - `align-items` works on the cross axis.
  - Changing `flex-direction` changes which physical direction they affect.
-->
