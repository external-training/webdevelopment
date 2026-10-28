---
layout: pageBar
class: content-offset
---

# What Is Specificity?

- **Specificity** is the weight assigned to a CSS selector to help resolve conflicting declarations.
- Selector specificity is commonly represented by three columns written as **`0-0-0`**.
- The three numbers represent:
  - **First number (ID):** ID selectors.
  - **Second number (CLASS):** Class selectors, attribute selectors, and pseudo-classes.
  - **Third number (ELEMENT):** Type selectors (HTML elements) and pseudo-elements.

| Selector | Weight |
|---|---|
| `button` | `0-0-1` |
| `.submit-button` | `0-1-0` |
| `#task-form` | `1-0-0` |

<!--
- Explain why specificity matters.
  - Multiple CSS rules can target the same element.
  - If they set the same property, the browser must decide which value to use.
  - Specificity helps determine which rule wins.
- Specificity is a three-column selector weight: IDs, classes/attributes/pseudo-classes, types/pseudo-elements.
- Compare columns lexicographically
  - never treat 0-1-10 like a decimal number.
- MDN: [Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity)
-->
