# Quiz 18 — Answers

## 1. Undeclared `var(--missing)` without fallback

The declaration becomes **invalid at computed-value time**. The used property (e.g. `background`) does not get the declaration's value; it falls back to its inherited value, or to its initial value if nothing is inherited. The rest of the rule block still applies.

## 2. When is the fallback used?

The fallback is used if the referenced custom property has the **guaranteed-invalid value** at the element (for example, because it is not defined and not inherited). A defined token with the wrong type does **not** trigger the fallback: `--text: 20px; color: var(--text, blue)` makes `color` invalid at computed-value time rather than blue.

## 3. Declaration sites and conflicts

A custom property can be declared on **any selector**, like any other property. Conflicts between declarations resolve through the **normal cascade**: origin, specificity and order.

## 4. Why does a `:root` token reach every element?

Because custom properties **inherit**. `:root` matches `<html>`, the ancestor of every element, so every element computes the inherited value unless it (or an ancestor in between) re-declares it.
