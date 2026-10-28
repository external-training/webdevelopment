# Exercise 08 — Instructor answer key

## Task 1 — Flex axes

- `row` makes the main axis horizontal and the cross axis vertical in the page's normal horizontal writing mode.
- `column` makes the main axis vertical and the cross axis horizontal.

## Task 3 — Flexible sizing

- `flex: 0 0 3.5rem` gives the icon a basis of `3.5rem`, no growth and no shrinking.
- `flex: 1 1 12rem` gives the body a basis of `12rem`, allows growth into extra space and permits shrinking when space is limited.
- The automatic minimum width of a flex item can prevent it from shrinking below its min-content size. `min-width: 0` allows the body to shrink further but does not insert line breaks into an unbreakable word.
- The absolutely positioned badge is not a flex item in normal flow.

## Task 4 — Wrapping

- `wrap` allows flex items to move to additional flex lines when they cannot fit on one line.
- `nowrap` keeps them on one flex line; items may shrink where permitted or overflow if their minimum sizes prevent further shrinking.
