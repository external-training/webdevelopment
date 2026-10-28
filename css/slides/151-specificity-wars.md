---
layout: pageBar
class: content-offset
---

# The Specificity Spiral

<div>
  <img src="/images/specificity-spiral.svg" alt="Four separate steps illustrate escalation from a single class, to two classes, to an ID selector, and finally to an important declaration. The final step changes cascade precedence rather than specificity." class="block mx-auto w-full" style="max-height: 35vh; object-fit: contain;" />
</div>

<div class="mt-5"></div>

- **Stronger selectors** make later changes harder to override.
- `!important` changes cascade precedence — it is **not another specificity level**.
- Prefer **flat component selectors** and an explicit cascade strategy.

<!--
- Explain when the spiral starts.
  - A later change does not win with normal source order.
  - Someone adds a stronger selector to force the change through.
- Typical triggers:
  - rules for the same component are spread across the file
  - the original rule is hard to find
  - quick fixes are added under time pressure
  - a developer wants to beat an earlier selector without restructuring.
- Stress the core problem.
  - The selector stops describing the component.
  - It starts describing a fight against previous CSS.
- Ask what a simple new `.task-list__item` rule can still do after that.
  - Very little.
-->
