# Exercise 06 — Instructor answer key

## Task 2 — Box sizing

- With `border-box`, the specified width includes content, padding and border.
- With `content-box`, the specified width applies to the content alone; padding and border increase the total width.
- Margin is excluded in both cases.

## Task 9 — Intrinsic and rendered dimensions

- Intrinsic dimensions describe the natural size of the image (`900px` × `240px` for the supplied SVG).
- Rendered dimensions describe the size at which the browser displays the image.
- `max-width: 100%` limits the rendered width to the available content width; `height: auto` preserves the aspect ratio.

## Task 11 — Form box sizing

- With `border-box`, the form's `width: 100%` includes its padding and border.
- Without it, padding and border would be added to the specified width and could cause the form to overflow its parent.

## Task 14 — Minimum height

- `min-height` sets a minimum height but allows the box to grow as its content requires more space.
- A fixed `height` does not grow with the content, which can lead to overflow or clipping.
