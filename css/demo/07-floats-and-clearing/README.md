# Demo 07 — Floats and clearing in the Task Manager

## Starting point

- Open `http://localhost:5500/css/demo/07-floats-and-clearing/index.html` and `styles.css`.

## Float a decorative icon

- In `index.html`, inside the featured `<li>`, add before the text:

```html
<span class="task-list__icon" aria-hidden="true">★</span>
```

    - `aria-hidden` keeps the start out of the accessibility tree.

- Wrap the existing task text in `<p class="task-list__description">` and append: "This task introduces the basic structure of an HTML document, including the head and body elements."

- In `styles.css`, add `float: left;` to the `.task-list__icon` selector.

```css
.task-list__icon {
    float: left;
    width: 3.5rem;
    height: 3.5rem;
    background: #a65a0b;
    color: white;
    font-size: 2rem;
    text-align: center;
    line-height: 3.5rem;
    margin-right: 12px;
}
```
    - Observe the unexpected layout.
        - The star extends beyond the orange task item's background.
        - The following green task overlaps the star.
        - Why: the float does not contribute to its parent's height.

## Remove the unwanted paragraph gap

- There is a gap above the description — the paragraph's default top margin.

- Add `.task-list__description { margin-top: 0; }`.

## Enclose the float with flow-root

- The orange task item is still too short.
  - The floated star extends beyond its background.
  - The following green task overlaps the star.

- Add `display: flow-root` to the featured task item:

```css
.task-list__item--featured {
    display: flow-root;
}
```

- The orange task item now encloses the entire star.
  - The container now includes its floated children when calculating its height.

## Clear the following action

- After the paragraph, add:

```html
<button class="task-list__action" type="button">Mark as done</button>
```

- The button may appear beside the floated star.

- Add `clear: both;` to `.task-list__action`:

```css
.task-list__action {
    display: block;
    clear: both;
    padding: 0.4rem 0.8rem;
}
```

- The button now starts below the floated star.

## Flip the float direction

- Change the icon to `float: right`.
- Replace `margin-right` with `margin-left: 12px`.
    - Text wraps from the other side; `clear: both` still works.
