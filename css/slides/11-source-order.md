---
layout: pageBarTwoCols
class: content-offset
---

# What Is Source Order?

::left::

**1. External CSS — `styles.css`**

```css
.task-title {
  color: blue;
}
```

**2. Later in the HTML — `<style>`**

```html
<link rel="stylesheet" href="styles.css">
<style>
  .task-title { color: green; }
</style>
```

::right::

**Both rules target the same class.**

- The browser reads the external file, then the `<style>` element.
- With otherwise equal rules, the **later declaration wins**: green.
- Move `<style>` before `<link>`: the external declaration now wins (blue).

::below::

**3. Inline style:** `<h1 class="task-title" style="color: red">Tasks</h1>`

The `style` attribute is also **author CSS**, but inline styles have **special precedence** — they do not win merely because they appear later.

<!--
- Recall the three ways to add CSS from Demo 03.
  - External file, `<style>` element, and `style` attribute.
- Compare the two class rules.
  - Both target `.task-title` and set `color`.
  - Predict the result when `<style>` comes after `<link>`: green.
- Reverse the element order.
  - Predict again: blue.
  - Why: with equal competing rules, source order breaks the tie.
- Add `style="color: red"` to the heading.
  - Predict red, then verify in DevTools.
  - Why: inline styles have special precedence.
- Close with the distinction.
  - All three methods belong to the author origin.
  - Source order does not mean that inline styles simply come last.
- Preview the next concept.
  - Soon we will learn why even a later rule can lose: specificity.
-->
