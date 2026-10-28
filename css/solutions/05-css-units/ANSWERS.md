# Exercise 05 — Instructor answer key

## Task 2

- `width: 88%` sizes the Task Manager relative to the width of its containing block (normally the body's content box here).
- `max-width: 55rem` caps that width at a root-font-relative value. At a root font size of `16px`, the cap is `880px`.

## Task 4

- `min-height` sets a lower limit rather than fixing the height. The header can grow beyond `18vh` if its contents need more space, for example when text wraps, is translated or is enlarged. A fixed height can leave too little room for the contents, causing overflow or clipping depending on the other styles.

## Task 8

- For padding, `em` is relative to the element's own computed font size, whereas `rem` is relative to the root element's font size. Therefore, `em` keeps padding proportional to each button's text size.
- With a root font size of `16px`, the small button's font size is `14px` and the large button's is `24px`. With `0.5rem` vertical and `1rem` horizontal padding, both buttons receive `8px` and `16px`. With `0.5em` vertical and `1em` horizontal padding, the small button receives `7px` and `14px`, and the large button receives `12px` and `24px`.
