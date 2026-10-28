# Exercise 05 — Responsive CSS units in the same Task Manager

## Learning objectives

- Compare a fixed `px` width with a percentage of the parent.
- Apply `vw` and `vh` to a viewport-aware header without clipping its text.
- Discover why button padding in `em` scales with the button's computed font size, unlike `rem`.

## Starting point

- Open `exercises/05-css-units/index.html` in your browser.
- Edit `index.html` and `styles.css` together; preserve the existing BEM classes and form labels.

## Tasks

1. Find `.task-manager` in `styles.css`.
    - Temporarily add the following width to the existing rule:

    ```css
    .task-manager {
        width: 360px;
    }
    ```

    - Resize the browser until the Task Manager is wider than the space available.
    - Inspect its computed width.

2. Update the width and maximum width in the existing rule:

    ```css
    .task-manager {
        width: 88%;
        max-width: 55rem;
    }
    ```

    - Keep the other declarations, including the horizontal centering.
    - Resize again. Explain which declaration follows the parent and which caps the width.

3. In `index.html`, add class `task-manager__hero` alongside the existing `task-manager__header` class on the `<header>`.
    - Keep its `<h1>`, paragraph, and navigation intact.

4. In `styles.css`, add:

    ```css
    .task-manager__hero {
        width: 75vw;
        min-height: 18vh;
        max-width: 100%;
        padding-top: 1rem;
        padding-bottom: 1rem;
        padding-left: 1rem;
        padding-right: 1rem;
        background-color: #e7f1fd;
        border-radius: 0.6rem;
    }
    ```

    - Resize horizontally and vertically to observe which dimension responds.
    - Explain why `min-height` is safer than a fixed height for translated or enlarged text.

5. Inside the featured task's `<li>`, replace its **single action button** with a `<div class="task-list__actions">` containing two buttons: `Small action` and `Large action`.
    - Both keep the `task-list__action` base class and `type="button"`.
    - Additionally use modifiers `task-list__action--small` and `task-list__action--large`.

6. Add the following rule and update the existing `.task-list__action` rule, retaining its other declarations:

    ```css
    .task-list__actions {
        clear: both;
    }

    .task-list__action {
        display: inline-block;
        clear: none;
        margin-right: 0.6rem;
    }
    ```

    - The wrapper now clears the icon float.
    - The two action buttons sit side by side underneath it when space permits and wrap onto separate lines when necessary.

7. Add the two modifier rules and update the padding in the existing base rule:

    ```css
    .task-list__action--small {
        font-size: 0.875rem;
    }

    .task-list__action--large {
        font-size: 1.5rem;
    }

    .task-list__action {
        padding-top: 0.5rem;
        padding-bottom: 0.5rem;
        padding-left: 1rem;
        padding-right: 1rem;
    }
    ```

    - Compare the padding and text proportions in DevTools.

8. Change only the padding in the existing `.task-list__action` rule:

    ```css
    .task-list__action {
        padding-top: 0.5em;
        padding-bottom: 0.5em;
        padding-left: 1em;
        padding-right: 1em;
    }
    ```

    - Inspect computed padding on both buttons and explain **why `em` is better for padding that should scale with that button's own font size**.
    - Keep the `em` version.

## Check your result

- You still have the **complete previous Task Manager** and its floated star.
- The Task Manager width adapts to its parent, while the header uses the viewport.
- The large and small buttons have proportionate padding using `em`; the wrapper clears the float.
- The required form input and keyboard focus indicators remain functional.

**Reference solution:** `../../solutions/05-css-units/`.
