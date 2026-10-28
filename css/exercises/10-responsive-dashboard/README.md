# Exercise 10 — Responsive dashboard

## Learning objectives

- Create a mobile-first dashboard using media queries.
- Adapt the number of grid columns to the available viewport width.
- Combine width and height conditions and investigate the cascade.
- Preserve the DOM order, keyboard focus and native form validation.

## Starting point

- Open `exercises/10-responsive-dashboard/index.html` in your browser.
- Edit `styles.css`; keep the existing HTML and attachment unchanged.

## Tasks

1. Inspect the supplied mobile-first layout.
    - Open `styles.css` and identify the declarations responsible for the single-column layout.

2. At the end of `styles.css`, add a media query with a minimum viewport width of `48rem`:

    ```css
    @media (min-width: 48rem) {
        .task-manager {
            width: 94%;
            margin: 1.5rem auto;
        }

        .task-manager__main {
            grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
            grid-template-areas: "nav tasks" "stats stats";
        }
    }
    ```

    - Resize across the breakpoint.
    - Verify that the statistics panel spans both columns on the second row.

3. Add a second media query after the first one:

    ```css
    @media (min-width: 64rem) {
        .task-manager__main {
            grid-template-columns: minmax(0, 1fr) minmax(0, 3fr) minmax(0, 1fr);
            grid-template-areas: "nav tasks stats";
        }
    }
    ```

    - Test widths of `767px`, `768px`, `1023px` and `1024px` (assuming a browser initial font size of `16px`).
    - Identify which queries match and which grid declarations win.
    - Temporarily reverse the order of the two queries and inspect the layout at `1200px`.
    - Explain why the layout changes and restore the original query order.

4. Add a media query that requires both a minimum width and a minimum height:

    ```css
    @media (min-width: 48rem) and (min-height: 32rem) {
        .task-manager__header {
            position: sticky;
            top: 0;
        }
    }
    ```

    - Compare a short landscape viewport with a tall viewport of the same width.
    - Explain why the header's default position is `static`.

## Check your result

- The dashboard uses one, two or three columns depending on the viewport width.
- The header is sticky only when the width and height conditions match.
- The original tasks, attachment, form and DOM order remain intact.
- All temporary media queries and cascade experiments have been removed.

**Reference solution:** `../../solutions/10-responsive-dashboard/`.
