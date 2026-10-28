# Exercise 15 — Instructor answer key

## Task 1

- Changing `--color-slate-900` changes every declaration consuming that raw token. This can affect unrelated roles, such as default text, badge text and the focus outline. Semantic tokens separate those roles so they can be mapped independently.

## Task 2

- The local `--surface` declaration on `.task-form` affects the form background because that rule consumes the token. Other cards outside the form retain the root value. Descendants inherit the local token, but their appearance changes only if they consume it.

## Task 3

- The base item rule consumes `--item-bg` on each item. The modifiers override that property on the same element, so each card uses its own computed token value.
- An undefined `--missing-bg` selects the white fallback. Defining it as `20px` prevents fallback selection: the substituted value is invalid for `background-color` at computed-value time, so that non-inherited property takes its initial transparent value. Remove the temporary declaration to restore the intended background.
