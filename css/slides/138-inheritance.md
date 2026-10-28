---
layout: pageBar
class: content-offset
---

# Custom Properties Inherit

<div>
  <img src="/images/tokens-inheritance.svg" alt="Element tree where the root declares --accent and all elements inherit it; one card re-declares the token so only its subtree uses the new value." class="block mx-auto w-full" style="max-height: 38vh; object-fit: contain;" />
</div>

<p style="text-align: center;"><strong>Same var(--accent) — two values: the subtree of the re-declaring element uses its own.</strong></p>

<!--
- Like text properties, custom properties pass down the tree
  - `:root` matches `<html>`, the ancestor of everything.
- A re-declaration on any element re-scopes the value for its subtree only
  - the other cards keep the inherited value.
- `var()` always resolves against the value computed at the using element, never at the place where the token was first declared.
- This is the mechanism behind everything that follows: scoping, component overrides, theming.
- Ask attendees what would happen with `background-color: var(--color-accent)`
  - `background-color` itself does not inherit but the custom property does
-->
