# Demo 05 — The cascade: deciding which declaration wins

## Starting point

- Open `http://localhost:5500/css/demo/05-cascade/index.html` and `styles.css`.

- Select the **Task Manager** heading in DevTools.
    - It is an `h1` with `class="task-title"` inside a header with `id="important-task"`.

## Source order as a tie-breaker

- Look at the two active declarations in `styles.css`:

```css
.task-title {
    color: navy;
}
.task-title {
    color: teal;
}
```

    - Ask which color appears.
    - In DevTools the navy declaration is crossed out
    - The computed color is teal.

- Reverse the two rules and reload:

```css
.task-title {
    color: teal;
}
.task-title {
    color: navy;
}
```

    - The heading changes to navy.
    - Neither selector nor property has changed
    - The final tie-breaker is source order.

- Restore the original order.

## Specificity can decide before source order

- Uncomment Experiment A:

```css
#important-task .task-title {
    color: darkorange;
}
```

    - The heading becomes dark orange.

- Move this rule above both ordinary class rules. It still wins.
    - The cascade compares specificity before source order for otherwise equally ranked declarations.

## Importance is an earlier cascade criterion

- Keep Experiment A enabled and uncomment Experiment B:

```css
.task-title {
    color: crimson !important;
}
```

    - Crimson wins over the normal more-specific rule.
    - Inspect the overridden declaration and the `!important` flag in DevTools.

- Move the important rule earlier; it still wins here.
    - Explain that `!important` changes a declaration's cascade priority, not its selector's specificity.
    - It affects that declaration only, not all declarations in a rule.
