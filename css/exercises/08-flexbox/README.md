# Exercise 08 — Flexbox

## Learning objectives

- Arrange navigation links using Flexbox.
- Replace the floated icon layout with a flexible row.
- Apply `flex` sizing, alignment and wrapping to the featured task and its action buttons.

## Starting point

- Open `exercises/08-flexbox/index.html` in your browser.
- Edit `index.html` and `styles.css` together; preserve the existing tasks, BEM classes and form labels.

## Tasks

1. Locate the existing `<nav>` in `index.html`.
    - Treat the navigation as an element of the Task Manager block. Add its corresponding BEM class.
    - Insert a second link after the Tasks link:

    ```html
    <a href="#task-name">New task</a>
    ```

    - Add the following rule to `styles.css`:

    ```css
    .task-manager__nav {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        align-items: center;
    }
    ```

    - Temporarily set `flex-direction: column` and compare with `row`.
    - Explain how the main and cross axes change.
    - Remove the temporary `flex-direction` declaration.

2. Locate the featured task in `index.html` (line 30).
    - Wrap its existing description paragraph and action group in a `<div class="task-list__body">`.
    - Keep the badge and icon as direct children of the list item.
    - Keep both action buttons and their size modifiers.

3. Update the existing `.task-list__item--featured` and `.task-list__icon` rules and add the body rule:

    ```css
    .task-list__item--featured {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
    }

    .task-list__icon {
        float: none;
        margin-right: 0;
        flex: 0 0 3.5rem;
    }

    .task-list__body {
        flex: 1 1 12rem;
        min-width: 0;
    }
    ```

    - Temporarily add a long, unbroken word to the description.
    - Disable `min-width: 0` and resize the viewport.
    - Explain what `min-width: 0` changes and whether it makes the long word wrap.
    - Restore `min-width: 0` and the original description.

4. Update the existing action group rule:

    ```css
    .task-list__actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.6rem;
        align-items: center;
    }
    ```

    - Remove `clear: both` from the action group and `clear: none` and `margin-right` from `.task-list__action`; the float is gone and `gap` supplies the spacing.
    - Temporarily set `flex-wrap: nowrap` and narrow the viewport.
    - Explain the difference between `wrap` and `nowrap`.
    - Restore `flex-wrap: wrap`.

## Check your result

- Navigation links and action buttons use Flexbox and wrap when necessary.
- The featured task uses Flexbox instead of floats; the badge remains positioned relative to the task.
- The attachment, form, native validation and visible focus indicators remain intact.

**Reference solution:** `../../solutions/08-flexbox/`.
