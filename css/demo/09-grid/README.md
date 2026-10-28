# Demo 09 — CSS Grid in the Task Manager

## Starting point

- Open `http://localhost:5500/css/demo/09-grid/index.html` and `styles.css`.

- Open DevTools and start with a wide browser window.

- We now have **two grids within the same application**:
    - `.task-list` arranges three task cards.
    - `.task-manager__main` arranges the dashboard heading, shortcuts, tasks, statistics and footer.

## 1. Inspect tracks, lines and gaps

- Select `.task-list` in DevTools and enable its Grid overlay.
    - Count **three column tracks**, **four column lines**, and two column gaps.

- Select `.task-manager__main` and enable its overlay.
    - Identify the `1fr 3fr 1fr` columns and the spanning heading and footer.
    - Explain why the central tasks panel gets a larger share of available space.

- Resize the viewport and inspect the track measurements.
    - `fr` distributes space remaining after gaps and relevant sizing constraints.

## 2. Replace repeated tracks with `repeat()`

- In `.task-list`, replace the column declaration:

```css
grid-template-columns: repeat(3, 1fr);
```

- **Predict:** does anything move? No; this means three `1fr` columns.

- Change `3` to `2`.
    - The third task moves onto a second row.

- Restore `repeat(3, 1fr)`.

## 3. Explore `minmax()` and intrinsic minimums

- Temporarily replace the text of the third task's `<p>` with `VeryLongUnbreakableTaskIdentifier123456789`.

- In `.task-list__item`, temporarily disable the existing `min-width: 0` declaration in DevTools.

- Check the result with `grid-template-columns: repeat(3, 1fr)`.
    - The third track can grow to accommodate its content-based minimum, making the columns unequal.

- In `.task-list`, try:

```css
grid-template-columns: repeat(3, minmax(0, 1fr));
```

- Keep `min-width: 0` disabled and compare the two track sizes using the Grid overlay.
    - `minmax(0, 1fr)` allows tracks to shrink below content-based minimums; the unbreakable text may still overflow.

- Restore `grid-template-columns: repeat(3, 1fr)` and re-enable `min-width: 0` in `.task-list__item`:

```css
.task-list__item {
    min-width: 0;
}
```

- Compare `repeat(3, 1fr)` and `repeat(3, minmax(0, 1fr))` again.
    - Both can now produce equal-width tracks because the items can shrink below their content-based minimums.

- Restore `grid-template-columns: repeat(3, 1fr)`.

- Temporarily add `overflow-wrap: anywhere` to `.task-list__item` to allow wrapping.
    - The long text in the third column wraps.

- Restore the original third-task text and remove the temporary wrapping declaration. Keep the original `min-width: 0`.

- Now try:

```css
grid-template-columns: repeat(3, minmax(14rem, 1fr));
```

- Narrow the browser until the three minimum widths plus gaps no longer fit.
    - The grid overflows rather than automatically reducing its number of tracks.

## 4. Compare `auto-fit` and `auto-fill`

- Replace the card columns with:

```css
grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
```

- Resize the window and observe how many card columns fit.
    - The cards move onto new rows when there is less space.

- Change `auto-fit` to `auto-fill`:

```css
grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
```

- **Observe:** `auto-fill` retains empty tracks; `auto-fit` collapses them, allowing occupied tracks to expand.

- Restore `.task-list` to `repeat(3, minmax(0, 1fr))` before proceeding.

## 5. Place and span dashboard regions with grid lines

- Inspect `.task-manager__main` in DevTools.
    - Its direct children are the heading, sidebar, tasks, statistics and footer.

- In the existing `.task-manager__dashboard-heading` rule, change `grid-column: 1 / -1` to `1 / 3`.
    - **Observe:** the heading spans only the first two columns, changing the automatic placement of the following panels.

- Restore `grid-column: 1 / -1`.

- Uncomment the additional rules for Task 5:
    - `.task-manager__main`,
    - `.task-manager__dashboard-heading`,
    - `.task-manager__tasks`,
    - `.task-manager__stats`,
    - `.task-manager__footer`

- **Observe:** the layout looks the same, but positions are now explicit.

- Temporarily move the sidebar to `grid-row: 2 / 4` and change the footer to `grid-column: 2 / -1`.
    - **Observe:** the sidebar spans two rows while the footer occupies the remaining columns of row 3.

- Restore the original row and column placements.

## 6. Replace line numbers with named grid areas

- Remove the explicit placement declarations from the five item rules.

- In `.task-manager__main`, replace the columns/rows with this layout:

```css
.task-manager__main {
    display: grid;
    grid-template-columns: 1fr 3fr 1fr;
    grid-template-areas:
        "head head head"
        "nav  tasks stats"
        "foot foot foot";
    gap: 1rem;
}
```

- Uncomment the additional rules for Task 6:

    - `.task-manager__dashboard-heading`,
    - `.task-manager__tasks`,
    - `.task-manager__stats`,
    - `.task-manager__sidebar`,
    - `.task-manager__footer`

- Enable area names in the Grid overlay if your DevTools supports them.

- Read each quoted row from left to right; repeated names create one rectangular area.


- Temporarily change the template to:

```css
grid-template-areas:
    "head head head"
    "nav  tasks stats"
    "nav  tasks foot";
```

- **Observe:** the sidebar and tasks span two rows; the footer occupies the bottom-right cell.

- Restore the previous three-row template.