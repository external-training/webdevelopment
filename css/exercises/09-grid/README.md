# Exercise 09 — Grid

## Learning objectives

- Add dashboard panels to the existing Task Manager.
- Place grid items using named grid areas.
- Compare single-column and three-column layouts and fractional track sizes.
- Combine Grid and Flexbox without changing the DOM order.

## Starting point

- Open `exercises/09-grid/index.html` in your browser.
- Edit `index.html` and `styles.css` together; preserve the existing tasks, BEM classes and form labels.

## Tasks

1. Locate `.task-manager__main` (line 20) in `index.html`.
    - Insert the sidebar before the existing tasks section:

    ```html
    <aside class="task-manager__sidebar" aria-label="Task shortcuts">
        <h2>Shortcuts</h2>
        <a href="#tasks">All tasks</a><br />
        <a href="#task-name">New task</a>
    </aside>
    ```

    - Insert the statistics panel after the tasks section:

    ```html
    <aside class="task-manager__stats" aria-label="Task statistics">
        <h2>Statistics</h2>
        <p>8 sample tasks</p>
        <p>1 completed</p>
        <p>1 high priority</p>
    </aside>
    ```

2. Update the existing Task Manager and header rules, retaining their other declarations:

    ```css
    .task-manager {
        max-width: 76rem;
    }

    .task-manager__header {
        width: 100%;
        margin-bottom: 1rem;
    }
    ```

    - Add the following rules to create a single-column grid:

    ```css
    .task-manager__main {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 1rem;
        min-width: 0;
    }

    #tasks {
        min-width: 0;
    }

    .task-manager__sidebar,
    .task-manager__stats {
        padding: 0.75rem;
        background-color: #edf5ff;
        border-radius: 0.5rem;
    }
    ```

    - Define the named grid areas in `.task-manager__main`.
        - The grid areas should form a single column.
        - Use these names: `nav`, `tasks`, `stats`.
    - Add `.task-manager__sidebar` to the `nav` area.
    - Add `#tasks` to the `tasks` area.
    - Add `.task-manager__stats` to the `stats` area.
    - Enable the grid overlay in DevTools.

3. Update the column and area declarations in the existing `.task-manager__main` rule:

    ```css
    .task-manager__main {
        grid-template-areas: "nav tasks stats";
        align-items: start;
    }
    ```

    - Set the minimum and flexible maximum sizes of the three columns:
        - `nav`: minimum `0`, maximum `1fr`
        - `tasks`: minimum `0`, maximum `3fr`
        - `stats`: minimum `0`, maximum `1fr`
    - Retain the other declarations.
    - Compare the widths of the three tracks at a wide viewport.
    - Explain how the available track space is divided between the columns.
    - Temporarily add a long, unbroken word to the statistics panel (repeat `Statistics` without spaces several times).
    - Compare `grid-template-columns: 1fr 3fr 1fr` with your previous `minmax()` declaration, keeping the long word and the same proportions in both experiments.
    - How can you create three equal `1fr` columns with as little repetition as possible?
    - Restore the unequal `minmax()` tracks and original statistics text.

## Check your result

- The dashboard contains the sidebar, tasks section and statistics panel in three named grid areas.
- The middle track receives a larger share of available space than either side track.
- The featured task, action buttons, attachment and form remain intact.
- The layout is intended for wide viewports at this stage.

**Reference solution:** `../../solutions/09-grid/`.
