---
layout: pageBar
class: content-offset
---

# CSS Grid — Two-Dimensional Layout

<div>
  <img src="/images/grid-tracks.svg" alt="A three-column, three-row grid with numbered grid lines, labeled row and column tracks, a highlighted cell, visible gaps, and an item spanning two columns." class="block mx-auto w-full" style="max-height: 35vh; object-fit: contain;" />
</div>

<div class="mt-5"></div>

- `display: grid` creates a grid container.
- Tracks are rows and columns; direct children are grid items.
- Use Grid when rows and columns should work together.

<!--
- Introduce the problem.
  - Sometimes rows and columns must work together.
  - Example: a Task Manager with a sidebar, task list and details panel.

- Introduce CSS Grid.
  - `display: grid` creates a grid container.
  - Its direct children become grid items.
  - Grid allows us to organize items in rows and columns.

- Explain the illustration.
  - Columns divide the grid vertically.
  - Rows divide the grid horizontally.
  - Tracks are the spaces between adjacent grid lines.
  - A cell is the area between two adjacent row lines
    and two adjacent column lines.
  - Gaps separate the tracks.

- Explain grid placement.
  - Grid items are placed into grid cells by default.
  - An item can also span multiple rows or columns.
  - Why: larger regions can coexist with smaller ones.
-->
