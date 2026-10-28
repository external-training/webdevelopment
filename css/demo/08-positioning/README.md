# Demo 08 — Positioning and stacking in the Task Manager

## Starting point

- Open `http://localhost:5500/css/demo/08-positioning/index.html` and `styles.css` in DevTools.
  - The **High priority** badge is separate from the floated star and uses absolute positioning.

## Remove the positioned ancestor

- Find these rules in `styles.css`:

```css
.task-list__item--featured {
    display: flow-root;
    position: relative;
    padding-top: 2.75rem;
}

.task-list__badge {
    position: absolute;
    top: 0.5rem;
    right: 0.75rem;
}
```

- Predict what happens if you remove `position: relative` from `.task-list__item--featured`.

- Remove that declaration and observe the badge.
  - It is now positioned against the initial containing block, near the viewport's upper-right corner.
  - **Why:** `position: absolute` uses its nearest ancestor that establishes an absolute-positioning containing block.

- Restore `position: relative` on `.task-list__item--featured`.
  - The badge returns to the task item's upper-right corner.

## Change absolute to relative

- Change `.task-list__badge` from `position: absolute` to `position: relative`.

- Observe the badge and the text.
  - The badge now occupies space in the normal inline flow before the paragraph.
  - `top` and `right` offset it visually from that normal position.
  - **Why:** relative positioning moves the painted box without removing its original space from layout.

## Restore absolute positioning

- Change `.task-list__badge` back to `position: absolute`.
  - The badge no longer reserves space in normal flow.
  - The featured item's `padding-top: 2.75rem` leaves visible room above the floated star and description.

- Toggle `padding-top` in DevTools.
  - Without the reserved space, the badge may overlap the task content.
  - Restore the padding before the next experiment.

## Stacking contexts

- In `index.html`, add the popover **inside the featured task item**, after the action button:

```html
<aside class="task-list__popover" aria-label="Task details">
    Task details — inside the featured task
</aside>
```

- Append the following CSS to `styles.css`:

```css
.task-list__item--featured {
    z-index: 1;
}
```

- Observe the popover where it overlaps the header.
  - The header covers the popover **despite its `z-index: 999`**.
  - **Why:** header and featured task establish separate stacking contexts.
  - The popover's `999` only affects stacking *inside the featured task's context*.

- Change the **featured task's** `z-index` from `1` to `3`.
  - The popover now appears above the header.
  - **Why:** the featured task's entire stacking context is now above the header's context.
  
- Restore the featured task's `z-index: 1`.
