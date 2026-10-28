---
layout: pageBarTwoCols
class: content-offset
---

# Defining Query Containers

::left::

```css
.task-panel {
  container-type: inline-size;
  container-name: tasks;
}
.task-card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
@container tasks (min-width: 25rem) {
  .task-card { flex-direction: row; }
}
```

::right::

<div>
  <img src="/images/container-query-threshold.svg" alt="Two panels named tasks: at 20rem the card lays out its two children in a column; at 30rem the named size query matches and the card lays out its children in a row."
       class="block mx-auto w-full"
       style="max-height: 34vh; object-fit: contain;" />
</div>

::below::

<div class="mt-5"></div>

- Establish a query container on an ancestor.
- `@container` tests the size of a matching named ancestor.
- The card is a descendant; it cannot query its own size this way.

<!--
- Recall the problem from slide 109.
  - A component can appear in containers of different sizes.
  - We want its layout to react to the available space.
  - Container queries let us do this.
- Explain `container-name: tasks`.
  - Gives the query container a name.
  - The name allows `@container tasks` to select it.
  - Multiple panels may share the same name.
  - The query always uses the nearest container with that name
- Walk through the code and illustration.
  - `.task-panel` is the query container.
  - `.task-card` is its descendant.
  - Below 25rem: `flex-direction: column`.
  - At 25rem or wider: `flex-direction: row`.
  - Only the panel's size matters, not the viewport width.
- Explain `container-type`.
  - Tells the browser which dimensions of an element
    can be queried by its descendants.
- Explain the available values.
  - `normal`: default; does not enable size queries.
  - `inline-size`: enables queries along the inline axis.
    - In our horizontal writing mode, this is the width.
    - Usually the best choice for responsive components.
  - `size`: enables queries along both axes.
    - Inline size and block size (width and height here).
    - Requires more care because of size containment.
-->
