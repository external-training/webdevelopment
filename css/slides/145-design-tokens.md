---
layout: pageBar
class: content-offset
---

# Design Tokens: Raw and Semantic

```css
:root {
  --color-blue-500: #4C7186;   /* raw */
  --color-blue-100: #E1ECF2;   /* raw */

  --button-bg: var(--color-blue-500);   /* semantic */
  --card-bg: var(--color-blue-100);     /* semantic */
}
```

<div class="mt-5"></div>

- **Raw tokens** name the value family: `--color-blue-500`.
- **Semantic tokens** name the **role**: `--button-bg`, `--card-bg`.
- Components consume semantic tokens only — a rebrand changes the mapping, not the components.

<!--
- Build on the previous slides: tokens name values, inheritance scopes them.
  - Now give the tokens a structure that survives change.
- Explain raw tokens.
  - `--color-blue-500: #4C7186` names the *value*: a hue family with levels.
- Explain semantic tokens.
  - `--button-bg` names the *role*: what a value is used for, not what it looks like.
  - Its value is `var(--color-blue-500)` — a token consuming a token.
  - **Why:** components ask "what is my job?" not "which hex do I paint?"
- Walk through the indirection chain.
  - Component rule → `var(--button-bg)` → `var(--color-blue-500)` → hex.
  - **Why it matters:** the component is two steps away from the literal; re-point `--button-bg` and every button follows, untouched.
-->
