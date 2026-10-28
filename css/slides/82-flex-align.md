---
layout: pageBarTwoCols
class: content-offset
---

# Align Items Along the Cross Axis

::left::

```css
.actions {
  display: flex;
  align-items: center;
}
/* Item also has actions__item. */
.actions__item--end {
  align-self: flex-end;
}
```

::right::

<div>
  <img src="/images/flex-alignment.svg" alt="Three rows show stretch, center and center with one item aligned to flex-end." class="block mx-auto w-full" style="max-height: 38vh; object-fit: contain;" />
</div>

::below::

- `align-items` sets the default for all items.
- `align-self` overrides it for one item.

<!--
- Ask Group 4 to explain the cross axis.
  - Recall: it is perpendicular to the main axis.
- Compare the diagram's first two examples.
  - `stretch`: auto-sized items fill the available cross-axis space.
  - `center`: items are centered along the cross axis.
- Explain `align-items`.
  - Applied to the flex container.
  - Defines the default cross-axis alignment for all flex items.
- Explain `align-self`.
  - Applied to one flex item.
  - Overrides the container's `align-items` for that item.
  - In the example, one item moves to `flex-end`.
-->
