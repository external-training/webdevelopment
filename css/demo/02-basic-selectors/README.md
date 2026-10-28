# Demo 02 — Basic CSS selectors

## Starting point

- Locate the following rule in `styles.css`:

```css
h2 {
    color: #215f9e;
}
```

    - Inspect **Tasks** in DevTools. The selector matches the element because its tag name is `h2`.
    - Replace `h2` with `li` and reload. Both task items now receive the color instead of the heading.
    - Restore `h2`.
    - Explain that type selectors are useful when all elements of a particular type should share a style.

- Locate the rule:

```css
.task-item {
    padding: 0.3rem;
}
```

    - Inspect the two task items. Both receive the same padding because both have the class `task-item`.
    - Temporarily remove `class="task-item"` from the second item in `index.html`. Inspect the difference in the box model panel.

- Locate:

```css
#tasks {
    border-left: 4px solid #87b4cf;
    padding-left: 1.5rem;
}
```

    - Show how `#tasks` targets the section with `id="tasks"`. Its left border identifies the selected section.
    - Temporarily rename the ID in HTML to `task-section`; the rule no longer matches.
    - Restore the ID.

- Inspect the following rule:

```css
* {
    box-sizing: border-box;
}
```

    - It matches elements irrespective of type, class or ID.
