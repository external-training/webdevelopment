# Group 6 — What do `flex-wrap` and `gap` do?

## Starting point

- Open `index.html` in your browser and `styles.css` in your editor.
- Use the supplied files.

## Experiment

1. Observe the four buttons in the supplied `416px`-wide container.
    - Their widths are kept at `128px` by the supplied CSS. Do not change the button rules.

2. Find the `.actions` rule containing `display: flex` and add:

    ```css
    flex-wrap: wrap;
    ```

    - Reload and observe where the fourth button appears.

3. Add `gap: 12px` to `.actions`.
    - Change the gap to `24px` and compare the space between buttons and the number of buttons per line.
    
4. Change `flex-wrap` to `nowrap` and observe the result.
    - Restore `flex-wrap: wrap` and try `gap: 8px 24px`.
    - Compare the horizontal and vertical spacing.

## Question

What do `flex-wrap` and `gap` do?

- Prepare a short answer based on your experiments and any additional research.
- You may use the corresponding answer slide to present your findings.
