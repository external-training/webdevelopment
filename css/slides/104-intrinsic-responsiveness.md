---
layout: pageBar
class: content-offset
---

# Responsive Without Media Queries

- Media queries change rules when conditions match.
- Intrinsic layouts adapt using available space and content constraints.
- Flexbox can wrap items; Grid can determine the number of tracks.
- Prefer automatic layout when explicit breakpoints are unnecessary.

<div class="mt-5"></div>
<div>
  <img src="/images/responsive-task-manager.png" alt="Three Task Manager layouts adapting from wide to medium to narrow screens, with miniature builders measuring the available width." class="w-full mx-auto block" style="max-height: 30vh; object-fit: contain;" />
</div>

<!--
- Recall media queries - they are useful, but not every responsive layout needs breakpoints.
- Introduce intrinsic responsiveness.
  - Let the layout adapt to the available space.
  - Use the natural sizes and constraints of the content.
  - The browser decides how items fit.
- Explain the illustration.
  - Wide screen: task cards fit next to each other.
  - Medium screen: fewer columns fit.
  - Narrow screen: cards appear in a single column.
  - The layout adapts without explicitly switching at breakpoints.
- Connect to previously learned CSS.
  - Flexbox: `flex-wrap` allows items to move to another line.
  - Grid: `auto-fit` and `minmax()` can create a flexible column count.
  - Minimum sizes prevent items from becoming too narrow.
- Explain why this is useful.
  - Fewer hard-coded breakpoints.
  - Layouts can also adapt inside narrower containers.
  - Content and available space determine when wrapping occurs.
- Explain when media queries are still useful.
  - Changing the overall page structure.
  - Hiding or revealing interface elements.
  - Adapting interactions or navigation patterns.
-->