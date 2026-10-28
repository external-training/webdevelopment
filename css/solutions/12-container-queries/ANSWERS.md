# Exercise 12 — Instructor answer key

## Task 3

- A width media query measures the viewport width, not the width of an individual panel. Both summaries match the same query even when one panel becomes narrower.

## Task 4

- `container-type: inline-size` enables size queries along the container’s inline axis (its width in this writing mode). It also applies inline-size containment.
- `container-name: task-summary` allows a named container query to select the nearest eligible ancestor with that name.

## Task 5

- Each summary queries the content-box width of its own eligible ancestor. At `25rem` (`400px` with a root font size of `16px`) or above, it uses a row; below that threshold, it uses a column.
- The panels can have different widths at the same viewport width. At `1200px`, the tasks summary is a row and the statistics summary is a column. At `900px`, the statistics panel spans both dashboard columns and both summaries are rows.

## Task 6

- Renaming the tasks container to `other` prevents the named query from matching its summary because it no longer has an eligible ancestor named `task-summary`. The summary falls back to a column.
- Removing the name from the query lets it use the nearest eligible ancestor regardless of its name. At `1280px`, the tasks summary becomes a row again. The statistics summary remains a column throughout this experiment.
