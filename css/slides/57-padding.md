---
layout: pageBarTwoCols
class: content-offset
---

# Padding — Space Inside the Box

::left::

**Padding** creates space between the **content** and the **border**.

```css
.task-card {
  padding: 1rem;
  border: 2px solid #64748b;
}
```

**Physical padding properties**

```css
padding: 1rem;        /* all sides */
padding-left: 1rem;   /* left side only */
padding-right: 1rem;  /* right side only */
padding-top: 1rem;    /* top side only */
padding-bottom: 1rem; /* bottom side only */
```

::right::

<div>
  <img
    src="/images/box-padding.svg"
    alt="Task card with its green padding highlighted between blue content and ocher border."
    class="block mx-auto w-full"
    style="max-height: 47vh; object-fit: contain;"
  />
</div>

<!--
- The `padding` property creates space inside the border
- a background color or image normally extends through the padding area.
-->
