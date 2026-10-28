---
layout: pageBarTwoCols
class: content-offset
---

# Why High-Specificity Selectors Are a Problem

::left::

**Existing rule — specificity `1-2-1`**

```css
#task-manager .task-list .task-card button {
  background-color: blue;
}
```

::right::

**Later override — specificity `0-1-0`**

```css
.button {
  background-color: red;
}
```

::below::

<div class="mt-5"></div>

- Result: The button stays blue.
    - The first selector has higher specificity.
    - Even though the second rule appears later.
- High specificity makes styles harder to override, reuse, and maintain.

<!--
- **Compare:** `#task-manager .task-list .task-card button` vs `.button`.
  - Assume same element, origin, importance, layer and context.
  - **Observe:** the ID-heavy selector wins despite appearing earlier.
- **Ask:** why does this hurt maintenance?
  - Simple class overrides fail; specificity escalation invites `!important`.
  - Structure-dependent selectors break when markup changes.
  - **Why:** components become harder to reuse and reason about.
- **Suggest:** keep component styles class-based and low-specificity.
-->
