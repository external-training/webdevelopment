---
layout: pageBarTwoCols
class: content-offset
---

# Flexbox — One-Dimensional Layouts

::left::

- Flexbox arranges items along one main axis.
- The parent becomes a flex container; its direct children become flex items.
- Useful for navigation, toolbars and action groups.

::right::

<div>
  <img src="/images/flex-intro.svg" alt="Three blocks in normal flow compared with the same blocks in a flex row." class="block mx-auto w-full" style="max-height: 35vh; object-fit: contain;" />
</div>

<!--
- Ask Group 1 to present its experiment - What changed after adding `display: flex`?
- Compare normal flow with Flexbox.
  - Normal block elements appear below one another.
  - Flex items appear next to one another by default.
- Explain the relationship between container and items.
  - `display: flex` is applied to the parent.
  - Only its direct children become flex items.
  - More deeply nested descendants are not automatically flex items.
- Explain when to use Flexbox.
  - Navigation bars, toolbars, groups of buttons.
  - Why: arrange and align elements along one main axis.
-->
