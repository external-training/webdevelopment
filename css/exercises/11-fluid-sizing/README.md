# Exercise 11 — Fluid Task Manager

## Learning objectives

- Use `min()`, `max()` and `clamp()` to control fluid sizes.
- Adapt typography and spacing between breakpoints.
- Use intrinsic Grid sizing to adapt an action group without additional media queries.

## Starting point

- Open `exercises/11-fluid-sizing/index.html` in your browser.
- Edit `styles.css`; keep the HTML, attachment and existing dashboard breakpoints.

## Tasks

1. Find the existing width declaration in `.task-manager`:

    ```css
    .task-manager {
        width: min(94%, 76rem);
    }
    ```

    - Resize the viewport to `360px` and `1600px`.
    - Explain which argument `min()` selects at each width (assuming a root font size of `16px`).
    - Replace the `width` declaration with equivalent declarations that produce the same result without `min()`.
    - Compare the computed width at both viewport sizes before and after the change. Keep the equivalent declarations.

2. Add a font size to the existing title rule:

    ```css
    .task-manager__title {
        font-size: clamp(1.5rem, 1rem + 2vw, 2.5rem);
    }
    ```

    - Predict the minimum and maximum font sizes at a root font size of `16px`.
    - Compare computed font sizes at `360px`, `800px` and `1600px` viewport widths.
    - Check that the heading can wrap and grow.

3. Update the existing application padding, dashboard gap and form padding:

    ```css
    .task-manager {
        padding: clamp(0.75rem, 0.5rem + 1vw, 1.5rem);
    }

    .task-manager__main {
        gap: clamp(0.75rem, 0.5rem + 1vw, 1.5rem);
    }

    .task-form {
        padding: max(0.75rem, 1vw);
    }
    ```

    - Inspect the box model at narrow and wide viewport widths.
    - Explain how the minimum and maximum arguments of `clamp()` differ from the arguments of `max()`.
    - Why is it useful to combine `rem` and `vw` in the preferred value of the `clamp()` function (e.g. `clamp(0.75rem, 0.5rem + 1vw, 1.5rem)`)?

4. Replace the attachment's `max-width` declaration with:

    ```css
    .task-manager__attachment {
        width: min(100%, 34rem);
    }
    ```

    - Keep the existing responsive image rule.
    - Change the action group from Flexbox to Grid:

    ```css
    .task-list__actions {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));
    }

    .task-list__action {
        min-width: 0;
    }
    ```

    - Remove `flex-wrap: wrap` from `.task-list__actions`; retain `gap` and `align-items`.
    - Explain what `grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));` means.
    - Resize the viewport and observe how the number of columns adapts to the available width.
    - Temporarily add `width: 6rem` to `.task-list__actions` in DevTools.
        - Inspect the width of the single grid column.
        - Replace its `grid-template-columns` declaration with:

        ```css
        grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
        ```

        - Compare the column width with the action group's width. Does the column overflow?
        - Restore `grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));` and remove the temporary `width: 6rem` declaration.
    - Explain why the action group can adapt without another media query.

5. Add the following declaration to the existing shared form control rule:

    ```css
    .task-form__input,
    .task-form__select {
        min-width: 0;
    }
    ```

    - Test viewport widths of `320px`, `768px` and `1280px` and, separately, `200%` browser zoom. What does `min-width: 0` do?
    - Temporarily insert a long unbroken task description and a longer heading to simulate translated text.
    - Check for overflow and restore the original text.

## Check your result

- The application width, typography and spacing adapt fluidly.
- The action group adapts to its available width without another media query.
- The existing dashboard breakpoints, tasks, form and attachment remain intact.

**Reference solution:** `../../solutions/11-fluid-sizing/`.
