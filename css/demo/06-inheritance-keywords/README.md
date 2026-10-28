# Demo 06 — Inheritance: inherit, initial and unset

## Starting point

- Open `http://localhost:5500/css/demo/06-inheritance-keywords/index.html` and `styles.css`.

- Inspect the task list and the three task notes.

- Locate the parent and intermediate item declarations:

```css
.task-list {
    color: teal;
    padding: 24px; /* other styles */
}
.task-item {
    padding: inherit; /* layout styles */
}
```

    - `color` is normally inherited
    - `padding` is not.
    - The intermediate items inherit `color` automatically and explicitly inherit `padding` from the list.

## Explicit inheritance

- Locate the first note rule:

```css
.task-item__note--inherit {
    color: inherit;
    padding: inherit;
}
```

    - Select the note and inspect the computed values: teal and `24px` on each padding side.
    - Temporarily disable the item's `padding: inherit` declaration.
        - Its padding becomes zero, and so does the note's inherited padding.
        - The keyword always refers to the immediate parent, not a selected ancestor.
    - Temporarily disable the item's `color: inherit` declaration.
        - Nothing happens because color is inherited implicitly.
    - Restore the item declaration.

## Reset to the CSS-defined initial value

- Locate the second note rule:

```css
.task-item__note--initial {
    color: initial;
    padding: initial;
}
```

    - Inspect its computed `padding` (zero) and `color` (the CSS initial color, normally resolving to the platform's default canvas text color).

- Explain that `initial` is not a request to apply the browser's user-agent stylesheet.
    - It sets the CSS-defined initial value for that property.

## Choose automatically with unset

- Locate the third rule:

```css
.task-item__note--unset {
    color: unset;
    padding: unset;
}
```

    - Predict both computed values before inspecting DevTools.
    - For an inherited property like `color`, `unset` behaves like `inherit`. For a non-inherited property like `padding`, it behaves like `initial`.
    - Change the list's color and padding temporarily to `fuchsia` and `32px`.
        - Compare the three notes again: the first copies both values, the second resets both, the third follows only the color.
    - Restore `teal` and `24px`.
