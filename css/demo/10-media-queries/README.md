# Demo 10 — Media Queries in the Task Manager

## Starting point

- Open `http://localhost:5500/css/demo/10-media-queries/index.html` and `styles.css`.
    - Use the browser's responsive design toolbar and Grid overlay.

- Resize from roughly `1200px` down to `360px`.
    - The HTML stays the same, and the dashboard does not rearrange yet.

## 1. Compare fixed and fluid layouts (slide 96)

- Temporarily replace `grid-template-columns` in `.task-manager__main` with:

```css
grid-template-columns: 14rem 42rem 14rem;
```

- Narrow the viewport.
    - Fixed track widths do not shrink; the dashboard overflows.

- Restore the original declaration:

```css
grid-template-columns: minmax(0, 1fr) minmax(0, 3fr) minmax(0, 1fr);
```

## 2. Establish the narrow layout (slides 95 and 97)

- In `.task-manager__main`, replace only `grid-template-columns` and `grid-template-areas` with:

```css
grid-template-columns: minmax(0, 1fr);
grid-template-areas:
    "head"
    "nav"
    "tasks"
    "stats"
    "foot";
```

- Resize to `360px`, then back to `1200px`.
    - **Observe:** everything stacks in HTML order at both widths.

## 3. Add a medium-width media query

- Append the following rule to `styles.css`:

```css
@media (min-width: 48rem) { /* 768 px */
    .task-manager__main {
        grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
        grid-template-areas:
            "head  head"
            "nav   tasks"
            "stats stats"
            "foot  foot";
    }
}
```

- Compare viewport widths of `767px` and `768px` (assuming a `16px` initial font size).
    - The sidebar moves beside the tasks, while statistics occupy the next row.
    - **Why:** choose a breakpoint where the content needs more room, not for a specific device model.

## 4. Add a wide-screen media query

- Append the next rule **after** the previous media query:

```css
@media (min-width: 64rem) { /* 1024 px */
    .task-manager__main {
        grid-template-columns: minmax(0, 1fr) minmax(0, 3fr) minmax(0, 1fr);
        grid-template-areas:
            "head head head"
            "nav  tasks stats"
            "foot foot foot";
    }
}
```

- Compare viewport widths of `1023px` and `1024px` (assuming a `16px` initial font size).
    - **Observe:** the dashboard now uses three columns again.