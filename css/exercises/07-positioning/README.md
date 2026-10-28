# Exercise 07 — Positioning

## Learning objectives

- Add a priority badge in `index.html`.
- Investigate the containing block.
- Make the header sticky.
- Verify stacking and accessibility.

## Starting point

- Open `exercises/07-positioning/index.html` in your browser.
- Edit `index.html` and `styles.css` together.

## Tasks

1. Locate the featured task `li.task-list__item--featured` in line 30 in `index.html`.
    - Insert the following element as its first child, before the icon:

    ```html
    <span class="task-list__badge">High priority</span>
    ```

    - Reload and observe how the badge occupies space in normal flow.

2. Add the following rule to `styles.css`:

    ```css
    .task-list__badge {
        position: absolute;
        top: 0.5rem;
        right: 0.75rem;
        background-color: #fff1dc;
        color: #854b09;
        padding: 0.2rem 0.5rem;
        border: 1px solid #a65a0b;
        border-radius: 0.3rem;
    }
    ```

    - Reload and inspect where the badge appears.
    - Identify its containing block before positioning the featured task.
    - Add the following declarations to the existing `.task-list__item--featured` rule, keeping `display: flow-root`:

    ```css
    position: relative;
    padding-top: 3rem;
    ```

    - Reload and compare the badge's position.
    - Temporarily change the badge's `position` to `relative`.
    - Explain why the badge now occupies space in normal flow and affects the following content.
    - Restore `position: absolute`.

3. Add the following rule:

    ```css
    .task-manager__header {
        position: sticky;
        top: 0;
        z-index: 2;
        background-color: #e7f1fd;
    }
    ```

    - Scroll the page rather than the internal task list.
    - Reduce the viewport height if necessary to make the page scrollable.
    - Temporarily change `position: sticky` to `position: fixed`.
    - Observe the header's position and the effect on the space occupied by the following content.
    - Explain why the following content moves when switching to `fixed`.
    - Restore `position: sticky`.

4. Temporarily add the following declaration to `.task-list__badge`:

    ```css
    z-index: 3;
    ```

    - Scroll the page until the badge and header overlap, if possible.
    - Observe which element appears in front. Keep the task list's overflow clipping in mind.
    - If the badge is clipped, temporarily disable `overflow-y: auto` on `.task-list` and compare. Restore `overflow-y: auto` afterward.
    - Explain why increasing `z-index` cannot remove overflow clipping.
    - Remove the temporary `z-index` declaration.
    - Check that the header has an opaque background and the badge does not cover the task description.
    - Press Tab through the controls and check that focus remains visible and is not hidden behind the header.
    - At a short viewport height, temporarily use `position: static` on the header if it obstructs content or controls. Restore `position: sticky` after comparing.

## Check your result

- The priority badge is positioned relative to the featured task.
- The header remains sticky while scrolling the page within its containing block.
- The badge does not cover the task description, and keyboard focus remains visible.
- All temporary positioning and stacking experiments have been reverted.
- The existing Task Manager, attachment and form remain intact.

**Reference solution:** `../../solutions/07-positioning/`.
