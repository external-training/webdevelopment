# Demo 11 — Intrinsic Layouts & Fluid Sizing in the Task Manager

## Starting point

- Open `http://localhost:5500/css/demo/11-fluid-sizing/index.html` and `styles.css`.

## 1. Replace the fixed Task Manager width

- Inspect `.task-manager` in `styles.css`:

```css
.task-manager {
    width: 48rem;
    margin: 1rem auto;
    padding: 1rem;
    /* Other styles unchanged */
}
```

- At a `1000px` viewport width, the Task Manager is `768px` wide; at `480px`, it still tries to remain `768px` wide.

- Replace the `width` declaration:

```css
width: 100%;
```

- Ask: What does `100%` refer to?
    - The width of the containing block, established here by `body`.
    - With `body { margin: 0; }`, its available width normally matches the viewport.

- Resize again.
    - The Task Manager follows the viewport, with no upper size limit.

## 2. Flexbox wraps the Task Manager actions automatically

- Find `.task-actions` in the Tasks panel.
    - It starts as `display: flex` with `gap: 1rem` and no wrapping.
    - Each button has `flex: 0 1 8rem` and `min-width: 0`.

- Compare `500px` and `340px` viewport widths.
    - Without wrapping, buttons stay on one row and may shrink.

- Add:

```css
.task-actions {
    flex-wrap: wrap;
}
```

- Resize again.
    - The buttons move onto another line instead of squeezing into one row.

## 3. Two different reasons for overflow

- Set the viewport to about `390px`; keep `.task-manager { width: 100%; }`.

- Observe the long identifier inside `.task-id`.
    - It has no natural word-break opportunities and can overflow.
- Add these declarations:

```css
.task-id__value {
    min-width: 0;
    overflow-wrap: anywhere;
}
```

- Resize and compare the result.
    - `min-width: 0` lets this flex item shrink.
    - `overflow-wrap: anywhere` lets the identifier wrap. 

## 4. Constrain the Task Manager with `min()`

- Replace `.task-manager`'s current `width: 100%` with:

```css
width: min(100%, 48rem);
```

- Compare a `480px` and a `1000px` viewport.
    - The Task Manager uses `480px` and `768px` widths, respectively (with the given viewport widths and zero body margin).
    - `min()` chooses the smaller resolved length.
        - Wider than `48rem`: use `48rem`.
        - Narrower than `48rem`: use `100%`.
    - This is similar to `width: 100%; max-width: 48rem`.

## 5. Fix the minimum of the Task Manager task-card tracks

- Set the viewport to approximately `240px` and inspect the `.task-list` Grid overlay.
    - The `192px` minimum still makes a track too wide for its available space.
- Replace **only** its `grid-template-columns` declaration:

```css
.task-list {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
}
```

- Compare the track at `240px` and `500px` viewport widths.
    - When the grid is narrower than `12rem`, `min(100%, 12rem)` uses the available grid width.
    - Otherwise, it keeps `12rem` as the minimum track size.

## 6. Compare stepped and fluid heading sizes

- Work with `.task-manager__title`, the real Task Manager heading.
    - The starting size is explicitly set in `styles.css`; these rules override it at wider viewports.
- Set:

```css
@media (min-width: 600px) {
    .task-manager__title {
        font-size: 2.5rem;
    }
}
@media (min-width: 1200px) {
    .task-manager__title {
        font-size: 3rem;
    }
}
```

- **Observe:** the heading grows in steps at the breakpoints.

- Remove those temporary `@media` rules; replace the heading size with:

```css
font-size: 5vw;
```

- **Observe:** the heading scales continuously, without minimum or maximum limits.

## 7. Bound fluid typography with `clamp()`

- Replace the heading size with:

```css
font-size: clamp(1.5rem, 5vw, 3rem);
```

- **Observe:** the heading scales with the viewport but stays between `1.5rem` and `3rem`.
  - **Why:** `clamp(minimum, preferred, maximum)` bounds the preferred fluid value.
