# Exercise 11 — Instructor answer key

## Task 1 — Width with min()

```css
.task-manager {
    width: 94%;
    max-width: 76rem;
}
```

- `min(94%, 76rem)` selects the smaller of `94%` of the containing block's width and `76rem`.
- At `360px`, `94%` is `338.4px`; at `1600px`, `94%` is `1504px`, so `76rem` (`1216px`) wins, assuming the containing block spans the viewport and the root font size is `16px`.
- The separate width and maximum width declarations produce the same used width in this layout.

## Task 2 — Fluid font size

At a root font size of `16px`, the lower bound is `24px` and the upper bound is `40px`.

| Viewport width | Preferred value | Computed size |
|---|---|---|
| `360px` | `23.2px` | `24px` |
| `800px` | `32px` | `32px` |
| `1600px` | `48px` | `40px` |

## Task 3 — Bounded spacing

- `clamp()` selects the preferred size when it lies between the minimum and maximum; otherwise it selects the relevant bound.
- `max(0.75rem, 1vw)` selects the larger argument. It provides a minimum of `0.75rem` but does not impose an upper bound.

- Combining `rem` and `vw` in the preferred value makes spacing respond to both the root font size and the viewport width. In `clamp(0.75rem, 0.5rem + 1vw, 1.5rem)`, `0.5rem` provides a font-relative base and `1vw` adds a fluid component. The minimum and maximum keep the result within the desired range.
- At a root font size of `16px`, this combination starts scaling above `400px` and reaches its maximum at `1600px`. Using `1vw` alone as the preferred value would start scaling only above `1200px`.

## Task 4 — Intrinsic grid sizing

- `repeat(auto-fit, ...)` creates as many columns as fit, collapsing empty repeated tracks.
- `minmax(min(100%, 8rem), 1fr)` sets each column's minimum to the smaller of the grid container's width and `8rem`. The `1fr` maximum allows occupied columns to share remaining space equally.
- With a temporary action-group width of `6rem`, the original expression permits a single `6rem` column. Replacing the minimum with `8rem` forces a column at least `8rem` wide, overflowing the group by `2rem`.
- The number of columns follows the action group's available width rather than a viewport breakpoint, so no additional media query is needed.

## Task 5 — Minimum control width

- `min-width: 0` removes a minimum-width constraint so controls can shrink if their layout would otherwise impose a larger automatic minimum. It does not force a smaller width or break text by itself. With the existing `width: 100%` and `border-box` sizing, there may be no visible difference for controls that already fit.
