# Exercise 07 — Instructor answer key

## Task 2 — Containing block and normal flow

- Before positioning the featured task, the badge uses the initial containing block because none of its ancestors establishes an absolute-positioning containing block.
- `position: relative` on the featured task makes its padding box the badge's containing block. The badge's `top` and `right` offsets are measured from that box.
- An absolutely positioned badge is removed from normal flow. With `position: relative`, its original space remains reserved, so following content is laid out around that space. The offsets then move the badge visually, without moving that reserved space.

## Task 3 — Sticky versus fixed

- A sticky header remains in normal flow and can stick to the top of its scrollport within its containing block.
- A fixed header is removed from normal flow and, in this page, positioned relative to the viewport. The following content moves into the space previously reserved for the header.

## Task 4 — Stacking and clipping

- The sticky header establishes a stacking context with `z-index: 2`. The relatively positioned featured task has `z-index: auto` and does not establish a stacking context merely because it is positioned.
- Where the boxes overlap and the badge is not clipped, `z-index: 3` can put the positioned badge above the header.
- Overflow clipping and stacking order are separate mechanisms. A higher `z-index` cannot draw a clipped descendant outside its scroll container. Temporarily disabling the list's overflow restriction helps isolate stacking from clipping.
