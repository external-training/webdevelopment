---
layout: pageBarTwoCols
class: content-offset
---

# Border — The Box's Visible Edge

::left::

A **border** surrounds the **content and padding**.

```css
.task-card {
  padding: 1rem;
  border-width: 2px;
  border-style: solid;
  border-color: #64748b;
}
```
Each border must have  **width**, **style**, and **color**.

::right::

<div>
  <img
    src="/images/box-border.svg"
    alt="Task card with the border edge highlighted in ocher around green padding and blue content."
    class="block mx-auto w-full"
    style="max-height: 47vh; object-fit: contain;"
  />
</div>

<!--
- Border is between `padding` and `margin`
- Its thickness contributes to the overall rendered box size.
- Without a visible `border-style` (for example `solid`), a declared `border-width` and `border-color` alone may not paint a visible border.
-->
