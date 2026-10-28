# Exercise 09 — Instructor answer key

## Task 3 — Fractional tracks

- After subtracting the two gaps, the available track space is divided into five shares: one for the sidebar, three for the tasks section and one for statistics.
- A bare `fr` track has an automatic minimum that can be affected by its items' intrinsic sizes. `minmax(0, 1fr)` (or `minmax(0, 3fr)`) explicitly permits the track to shrink to zero. Content can still overflow; the track sizing function does not wrap long words.
- The existing `min-width: 0` on the tasks section can reduce the difference between bare `fr` and `minmax(0, ...)`. A long unbroken word in the statistics panel, which retains its automatic minimum, makes the comparison more apparent.
- `repeat(3, minmax(0, 1fr))` creates three equal flexible tracks, rather than the original 1:3:1 ratio.
