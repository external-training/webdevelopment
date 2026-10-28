# Exercise 10 — Instructor answer key

## Task 3 — Matching queries and source order

Assuming a browser initial font size of `16px`, `48rem` equals `768px` and `64rem` equals `1024px`.

| Viewport width | Matching width queries | Columns |
|---|---|---|
| `767px` | Neither | 1 |
| `768px` | `min-width: 48rem` | 2 |
| `1023px` | `min-width: 48rem` | 2 |
| `1024px` | Both | 3 |

- At `1200px`, both queries match. Reversing them makes the two-column declarations win because they now appear later at equal specificity and cascade priority.

## Task 4 — Sticky header

- A static header scrolls with the page and does not occupy a permanently visible strip of the viewport.
- The combined query enables sticky positioning only when both minimum conditions match, leaving more scrolling space in short viewports.
