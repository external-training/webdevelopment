# Demo 15 — Stylesheet Imports and Cascade Layers

## Starting point

- Open`http://localhost:5500/css/demo/15-cascade-layers/index.html` and the `styles.css` in that directory.
- Keep the light theme active.

## 1. Add cascade layers

- At the top of `styles.css`, before any other rules, declare the layer order:

```css
@layer base, components;
```

- Find the two conflicting heading color rules at the end of `styles.css` (`.task-manager__dashboard-heading` and `#special-heading`).

    - Move **only those two rules** into layers; leave the layout and theme rules unchanged:

```css
@layer base {
    #special-heading {
        color: #9a6a2c;
    }
}

@layer components {
    .task-manager__dashboard-heading {
        color: var(--color-primary);
    }
}
```

    - The heading turns blue despite the ID selector's higher specificity.
    - **Why:** for normal declarations, later layers outrank earlier layers before specificity is compared.

## 2. Test an unlayered declaration

- Add this **outside** all layers, after the layered rules:

```css
.task-manager__dashboard-heading {
    color: #6c7d2c;
}
```

    - The heading turns olive.
    - **Why:** normal unlayered declarations outrank layered normal declarations.
    - Remove this temporary rule before continuing.

## 3. Test `!important` across layers

- Add `!important` to the `#special-heading` declaration in `@layer base`:

```css
@layer base {
    #special-heading {
        color: #9a6a2c !important;
    }
}
```

    - The heading turns gold again.
    - **Why:** important declarations outrank normal declarations; among important layered declarations, earlier layers take precedence.
    - Remove `!important` afterward.
