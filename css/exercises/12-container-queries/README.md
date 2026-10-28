# Exercise 12 — Responsive Components

## Learning objectives

- Compare media queries with named container queries.
- Establish query containers on ancestors of reusable components.
- Adapt individual components to their available space without changing the viewport.

## Starting point

- Open `exercises/12-container-queries/index.html` in your browser.
- Edit `index.html` and `styles.css`.
- Start at a viewport width of `1280px` and `100%` zoom. Assume a root font size of `16px`.

## Tasks

1. Insert the same summary component immediately after both the Tasks and Statistics headings. Keep the existing content.

    ```html
    <article class="task-summary">
        <h3 class="task-summary__title">Task summary</h3>
        <p class="task-summary__count">8 sample tasks</p>
    </article>
    ```

2. Add the base styles for the summary block and its elements:

    ```css
    .task-summary {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        padding: 0.75rem;
        margin-block: 0.75rem;
        border: 1px solid #b1c7da;
        border-radius: 0.5rem;
        background-color: #edf5ff;
        overflow-wrap: anywhere;
    }

    .task-summary__title,
    .task-summary__count {
        margin: 0;
    }
    ```

3. Temporarily add a media query at the end of `styles.css`:

    ```css
    @media (min-width: 25rem) {
        .task-summary {
            flex-direction: row;
        }
    }
    ```

    - In DevTools, temporarily add `width: 14rem` to `#tasks` without resizing the viewport.
    - Compare the direction of both summaries.
    - What does the media query measure? Why does it not distinguish between the two panels?
    - Remove the temporary width and media query.

4. Establish named query containers on the two panels:

    ```css
    #tasks,
    .task-manager__stats {
        container-type: inline-size;
        container-name: task-summary;
    }
    ```

    - Explain what `container-type: inline-size` and `container-name` do.

5. Add the following query at the end of the stylesheet:

    ```css
    @container task-summary (min-width: 25rem) {
        .task-summary {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
        }
    }
    ```

    - Compare the summaries at `1200px` and `900px` viewport widths.
    - Inspect the content-box width of each panel and its summary's computed `flex-direction`.
    - Explain why the two summaries can have different layouts at the same viewport width.

6. Temporarily add:

    ```css
    #tasks {
        container-name: other;
    }
    ```

    - Inspect both summaries at `1280px`.
    - Change the query header to `@container (min-width: 25rem)` and compare again.
    - Restore `@container task-summary (min-width: 25rem)` and remove the temporary rule.

## Check your result

- Both panels contain the same reusable summary component.
- Each summary adapts to its own panel's content width.
- The original dashboard, form, attachment and media queries remain intact.

**Reference solution:** `../../solutions/12-container-queries/`.
