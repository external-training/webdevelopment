---
layout: pageBar
class: content-offset
---

# Composition

<div>
    <img
      src="/images/composition-diagram.svg"
      alt="A diagram showing composition with reusable interface parts. A task card on the left contains a status badge and action buttons. On the right, the same kinds of badge and button parts are reused in a toolbar and in other panels."
      class="w-full mx-auto block" style="max-height: 50vh; object-fit: contain;" />
</div>

<!--
- **Point to:** badge and button reused across multiple panels.
  - **Why:** independent parts can compose different interfaces.
- **Compare:** standalone class rules vs selectors tied to HTML nesting.
  - **Observe:** moving a component need not change its styles.
  - **Why:** low specificity supports reuse and predictable overrides.
- **Ask:** which Task Manager elements could become reusable blocks?
  - Buttons, status badges and task cards are candidates.
-->
