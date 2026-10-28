---
layout: pageBar
class: content-offset
---

# Understanding Specificity

| Selector | Specificity | Why? |
|---|---|---|
| `button` | **0-0-1** | One type selector |
| `.task-card` | **0-1-0** | One class selector |
| `.task-card button` | **0-1-1** | One class + one type |
| `.task-card:hover` | **0-2-0** | Class + pseudo-class |
| `#task-form` | **1-0-0** | One ID selector |

<p style="text-align: center;"><strong>Compare columns from left to right — not as decimal numbers.</strong></p>

<!--
- Ask attendees which selector has the highest specificity? (1-0-0)
- Prefer low, predictable class specificity rather than overusing IDs.
- Combinators and the universal selector add no specificity.
-->