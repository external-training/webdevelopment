# Group 4 — What is the difference between `align-items` and `align-self`?

## Starting point

- Open `index.html` in your browser and `styles.css` in your editor.
- Use the supplied files.

## Experiment

1. Find the `.actions` rule containing `display: flex` and add:

    ```css
    align-items: center;
    ```

    - Reload and observe the position of all three items.

2. Change `align-items` to `flex-start`, `flex-end` and `stretch`, one at a time.
    - Compare the position and height of the items after each change.

3. Restore `align-items: center` on `.actions` and add the following declaration to `.actions__item--end`:

    ```css
    align-self: flex-end;
    ```

    - Observe which items change position.


## Question

What is the difference between `align-items` and `align-self`?

- Prepare a short answer based on your experiments and any additional research.
- You may use the corresponding answer slide to present your findings.
