---
layout: pageBar
class: content-offset
---

# Better CSS — Keep States, Flatten Elements

```css
.task-list {
  > .task-list__item {
    padding: 0.75rem 1rem;

    &:hover { background: var(--surface-hover); }
    &:focus-within { outline: 2px solid var(--focus); }
  }
}

.task-list__badge { position: absolute; }
```

<div class="mt-5"></div>

- Keep `&:hover` and `&:focus-within`
- Keep `>` to preserve the **direct-child relationship**.
- Move the badge outside the parent — **one BEM class, no added ancestry**.

<!--
- Compare slides 154–155.
  - `.task-list > .task-list__item` still matches direct children only.
  - Hover and focus states preserve the same selectors and behavior.
- Show the only correction to the trap.
  - Slide 155: `.task-list .task-list__badge` adds unnecessary ancestry.
  - Here: `.task-list__badge` (0-1-0) is one BEM class.
- Explain why.
  - BEM already names the badge without an ancestor selector.
  - The flat badge rule has lower specificity and less coupling.
- Mention the exception.
  - Keep a structural constraint when it actually matters; do not remove `>` by accident.
-->
