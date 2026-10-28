# Group 5 — How do `flex-grow`, `flex-shrink` and `flex-basis` affect item sizes?

## Starting point

- Open `index.html` in your browser and `styles.css` in your editor.
- Use the supplied files.

## Experiment

1. Find the existing `.row` rule with `width: 400px` and the `.row__item` rule with these declarations:

    ```css
    flex-basis: 100px;
    flex-grow: 0;
    flex-shrink: 1;
    ```

    - Inspect the width of both items in DevTools.

2. Change `flex-basis` to `160px` on `.row__item`.
    - Compare the widths and restore `100px`.

3. Set `flex-grow: 1` on `.row__item`.
    - Compare the widths with the original widths.
    - Add `flex-grow: 2` to `.row__item--b` and compare the widths of A and B.
    - Remove that override and restore `flex-grow: 0` on `.row__item`.

4. Change the container width to `150px` on `.row`.
    - Inspect both item widths.
    - Set `flex-shrink: 0` on `.row__item--a` and compare the widths again.
    - Remove the override and restore the container width to `400px`.
    
5. Research the `flex` shorthand and identify how its three values relate to the properties you tested.

## Question

How do `flex-grow`, `flex-shrink` and `flex-basis` affect item sizes?

- Prepare a short answer based on your experiments and any additional research.
- You may use the corresponding answer slide to present your findings.
