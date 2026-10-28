# Exercise 16 — Instructor answer key

## Task 3 — Cascade precedence

- `.task-manager .task-form__submit` has specificity `0-2-0`; `.task-form__submit` has specificity `0-1-0`.
- The normal declaration in `components` wins because the layer order is evaluated before specificity. The button retains `#125ad4` even though the `base` selector is more specific.
- Placing `base` after `components` makes the temporary orange declaration (`#ffa400`) win. Restoring the original order restores the blue background.
- The normal unlayered declaration wins over normal declarations in every named layer, regardless of their specificity.

## Task 4 — Native CSS nesting

- In `.task-form__submit`, `&:hover` represents `.task-form__submit:hover`.
- In `.task-list__action`, `&:hover` represents `.task-list__action:hover`.
- Both selectors have specificity `0-2-0` before and after nesting. No extra ancestor selector is introduced.
