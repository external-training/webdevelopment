---
layout: pageBar
class: content-offset
---

# Native CSS Nesting

```css
.task-list {
  > .task-list__item {
    padding: 0.75rem 1rem;

    &:hover { background: var(--surface-hover); }
    &:focus-within { outline: 2px solid var(--focus); }
  }

  .task-list__badge { position: absolute; } /* trap */
}
```

<div class="mt-5"></div>

- `&:hover` and `&:focus-within` preserve the original state selectors.
- **The trap:** nesting `.task-list__badge` adds unnecessary ancestry and specificity.

<!--
- Compare this slide directly with slide 157.
  - The three repeated selectors are now grouped in one nested block.
  - `>` still means direct child; nesting preserves which elements match.
- Point out the extra badge rule.
  - It becomes `.task-list .task-list__badge` (`0-2-0`).
  - BEM already names the badge; the ancestor chain is usually unnecessary.
- Distinguish the two lessons.
  - Nesting reduces repeated syntax; it does not lower specificity.
  - Nest related states; do not add ancestry just to organize a BEM element.
- Next: simplify the selectors without losing the states.
-->
