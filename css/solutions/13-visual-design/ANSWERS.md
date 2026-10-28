# Exercise 13 — Instructor answer key

## Task 1

- The main title is most prominent because of its larger fluid font size. Section headings distinguish dashboard areas; summary headings identify components.
- The most common generic font families are `serif` (with serifs), `sans-serif` (without serifs), `monospace` (fixed-width characters), `cursive` (handwriting-like), `fantasy` (decorative) and `system-ui` (the default user-interface font). CSS also defines specialized generic families such as `ui-serif`, `ui-sans-serif`, `ui-monospace`, `ui-rounded` and `math`. See the [MDN documentation on font-family](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family) for an overview. The actual typeface depends on the browser, operating system and user settings.

## Task 2

- Orange contrasts with the primary blue and draws attention to priority information. Using it sparingly preserves that visual emphasis; neutral surfaces keep the rest of the interface calm. Color harmony does not guarantee readable contrast.

## Task 4

- `font-display: swap` permits fallback text to appear after a very short block period and replaces it with the web font when available. It does not prevent layout shifts.
- Differences in glyph widths, ascenders, descenders and other font metrics can change wrapping and element heights when the web font replaces the fallback. Choosing a fallback with similar metrics can reduce these changes.
