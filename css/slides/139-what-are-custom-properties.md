---
layout: pageBar
class: content-offset
---

# What Are Custom Properties?

```css
:root {
  --color-primary: #125BD4;
}

.task-form__submit {
  background: var(--color-primary);
}

.task-card {
  border-color: var(--color-accent, #4C7186);
}
```

<div class="mt-5"></div>

- A custom property is a **declaration whose name starts with `--`**.
- `var(--color-primary)` substitutes the value at use time; the second argument is a **fallback**.
- Global tokens live on `:root` — custom properties **inherit** to every element.

<!--
- Define what a custom property is.
  - A declaration whose name starts with two dashes, e.g. `--color-primary`.
  - It names a value to be reused; `var()` substitutes it into other declarations.
- Walk through the code.
  - `:root` declares the token on the `<html>` element.
  - **Why on :root :** It reaches every element because custom properties inherit down the DOM tree.
  - The selector where we declare it defines its scope; `:root` makes it global.
- Explain how the browser resolves `var()`.
  - Substituted at use time, not stored like a variable in a programming language.
  - The value is computed per element through the cascade and inheritance.
  - Declaration order does not matter; a later rule still applies.
- Explain the fallback `var(--color-accent, #4C7186)`.
  - Used when the token is unavailable, i.e. has the guaranteed-invalid value.
  - **Test:** comment out the declaration → the fallback color appears.
- Show the limitation.
  - **Test:** `--size: banana; width: var(--size, 200px);`
  - **Observe:** the fallback does **not** win; the width behaves like `unset`.
  - **Why:** the token is defined, so no fallback; the value is invalid at computed-value time, not a parse error.
- **Limit:** `var()` works only inside property values.
  - **Why:** not in selectors, property names, or media query conditions.
-->
