# Exercise 06 — Box model, overflow, responsive images and controls

## Learning objectives

- Improve the **same Task Manager** completed in Exercise 05; no page replacement.
- Apply the box model and `border-box` sizing to real BEM components.
- Keep longer task lists reachable with `overflow-y: auto`.
- Constrain an intrinsically wide image and real form controls on narrow screens.

## Starting point

- Open `exercises/06-box-model/index.html` in your browser.
- Edit `index.html` and `styles.css` together; preserve the existing tasks, BEM classes and form labels.
- Use the supplied `task-preview.svg` asset in Task 7.

## Tasks

1. In DevTools, inspect `.task-manager` and one `.task-list__item`.
    - Identify content, padding, border and margin in the box-model panel.
    - Locate the corresponding declarations in `styles.css`.

2. Find the existing `.task-manager, .task-manager__hero` box-sizing rule.
    - Replace it with:

    ```css
    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }
    ```

    - Temporarily disable the declaration in DevTools.
    - Compare the Task Manager's content width and total border-box width with and without the declaration.
    - Restore the declaration.

3. Find `<ul class="task-list">` in `index.html`.
    - Keep its two existing list items.
    - Append six new `<li class="task-list__item">` elements with these texts:
        - Inspect keyboard focus
        - Write CSS comments
        - Compare box sizing
        - Test a narrow viewport
        - Review image dimensions
        - Check form validation
    - Verify that there are eight tasks in total.

4. Update the existing `.task-list` rule, retaining `list-style-type: none` and replacing `padding-left` with the following padding:

    ```css
    .task-list {
        max-height: 19rem;
        padding: 0.3rem 0.65rem 0.3rem 0.1rem;
        border: 1px solid #b1c7da;
        border-radius: 0.5rem;
    }
    ```

    - Do not set `overflow` yet.
    - Scroll the page and observe whether items paint outside the list's border.

5. Add the following declaration to the existing `.task-list` rule:

    ```css
    .task-list {
        overflow-y: auto;
    }
    ```

    - Scroll within the list and verify that all eight tasks are reachable.
    - Temporarily change `auto` to `hidden` and compare the result.
    - Restore `auto`.

6. Update the padding, margin and border radius in the existing `.task-list__item` rule:

    ```css
    .task-list__item {
        padding: 0.75rem 1rem;
        margin: 0.5rem 0;
        border-radius: 0.5rem;
    }
    ```

    - Retain the background and border declarations.
    - Inspect the box model in DevTools.
    - Keep both modifier styles unchanged.

7. Immediately after the task list, add:

    ```html
    <figure class="task-manager__attachment">
        <img
            class="task-manager__preview"
            src="task-preview.svg"
            alt="Illustrated preview of a task attachment"
        />
        <figcaption>Preview of a linked task attachment</figcaption>
    </figure>
    ```

    - The supplied SVG has an intrinsic width of `900px`.

8. Add:

    ```css
    .task-manager__attachment {
        max-width: 34rem;
        margin: 1.5rem 0;
        padding: 1rem;
        border: 1px solid #b1c7da;
        border-radius: 0.6rem;
    }

    .task-manager__attachment figcaption {
        margin-top: 0.5rem;
        color: #56738c;
    }
    ```

    - Narrow the viewport before styling the image.
    - Observe how the image can extend outside the figure.

9. Add:

    ```css
    .task-manager__preview {
        display: block;
        max-width: 100%;
        height: auto;
    }
    ```

    - Verify that the image stays inside the figure and retains its aspect ratio.
    - Explain the difference between intrinsic and rendered dimensions.

10. Locate the existing form in `index.html`.
    - Add `task-form__select` to the priority `<select>`.
    - Add `task-form__input` to the optional date `<input>`.
    - Keep all IDs, labels, `required` and `aria-describedby` attributes.

11. Update the existing `.task-form` rule:

    ```css
    .task-form {
        width: 100%;
        max-width: 32rem;
        padding: 1.25rem;
        border: 1px solid #b1c7da;
        border-radius: 0.65rem;
    }
    ```

    - Explain why the `border-box` rule from Task 2 matters here.

12. Replace the existing `.task-form__input` rule with a shared rule:

    ```css
    .task-form__input,
    .task-form__select {
        display: block;
        width: 100%;
        min-height: 2.75rem;
        padding: 0.5rem 0.65rem;
        border: 1px solid #7e99b5;
        border-radius: 0.4rem;
        font-family: inherit;
        font-size: inherit;
    }
    ```

    - Inspect the total width of each control in DevTools.
    - Keep the existing attribute selectors.

13. Update the existing `.task-form__submit` rule and add a focus-visible rule for the inputs and select:

    ```css
    .task-form__submit {
        min-height: 2.75rem;
        padding: 0.5em 1em;
    }

    .task-form__input:focus-visible,
    .task-form__select:focus-visible {
        outline: 3px solid #ad6a08;
        outline-offset: 3px;
    }
    ```

    - Retain the submit button's other declarations, colors and focus indicator.

14. Test the page at a viewport width of `320px` and, separately, at `200%` browser zoom.
    - Temporarily extend a task description with a long sentence.
    - Check whether essential text is clipped or controls overflow.
    - Explain why `min-height` is preferable to a fixed height for content areas.
    - Restore the original task description.

## Check your result

- This is still the Task Manager built over Exercises 01–06; all prior tasks, form fields, BEM classes and icon remain.
- Eight items are reachable through a scrollable list, including the modified featured task.
- The `900px` SVG scales down inside its figure on narrow screens.
- The inputs and select do not exceed the form width; keyboard focus remains visible.
- The two action buttons still scale their padding in `em`, and the icon still floats.

**Reference solution:** `../../solutions/06-box-model/`.
