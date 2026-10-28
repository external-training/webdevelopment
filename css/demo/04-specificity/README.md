# Demo 04 — Calculating selector specificity

## Starting point

- Open `http://localhost:5500/css/demo/04-specificity/index.html` and `styles.css`.

## Compare type and class selectors

- Locate the three color rules below the base component styles:

```css
button {
    color: #1f5c99;
}
.submit-button {
    color: #197747;
}
button {
    color: #b14c37;
}
```

    - Write the specificity of each of these rules behind it as comment.
        - `button` contributes one type selector (`0-0-1`)
        - `.submit-button` contributes one class selector (`0-1-0`).
        - The class rule wins even though the last type rule comes later.

## Add another matching class

- Uncomment Experiment A:

```css
.task-form .submit-button {
    color: #7a3ea2;
}
```

    - Count two class selectors (`0-2-0`). The descendant combinator adds no weight.
    - Predict the winner (purple).
    - Move the declaration before the simpler class rule; the result does not change.
    - Add this type selector (`0-1-1`) temporarily

```css
button.submit-button {
    color: fuchsia;
}
```

- It beats `0-1-0` but loses to `0-2-0`.

- Remove this test rule.

## Add an ID selector

- Uncomment Experiment B:

```css
#task-submit {
    color: #aca542;
}
```

    - The weight is `1-0-0`.
    - It beats `0-2-0` and `0-1-1`.

## Finish

- Prefer simple reusable class selectors rather than deliberately escalating specificity.

- Demo 05 identifies the cascade criterion that decides a conflict.
