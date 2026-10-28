# Quiz 21 — Answers

## 1. How do cascade layers resolve competing normal declarations?

For **normal author declarations**, a later declared layer outranks an earlier layer, even if the earlier selector has higher specificity. Unlayered normal author rules outrank layered normal author rules. Specificity is considered after relevant cascade precedence has been resolved. `!important` reverses layer precedence, so the simplified "later layer wins" rule does not describe important declarations.

## 2. Why avoid `!important` overrides?

An `!important` override can hide a confusing cascade and force later changes to use further important declarations. Prefer a predictable layer order, low-specificity class selectors, and one clear owner for each component rule. Reserve `!important` for cases where its exceptional cascade behavior is intentional.

## 3. Which nesting is useful, and which increases coupling?

`&:hover` nested in `.task-list__item` resolves to `.task-list__item:hover`. It expresses a state of the same element. Nesting `.task-list__badge` inside `.task-list__item` resolves to `.task-list__item .task-list__badge`, a descendant selector with two classes instead of one. Because the BEM element name already identifies the badge, a flat `.task-list__badge` rule is usually more maintainable. The exact visual result still depends on matching HTML structure and other CSS rules.
