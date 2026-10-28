# Exercise 03 — Instructor answer key

In this exercise, learners begin with the Exercise 02 Task Manager. No conflicting selector is preloaded; they add and remove conflicts deliberately.

1. `button` = **0-0-1**; `.submit-button` = **0-1-0**. The class selector wins, so the button text remains white even though the type selector appears later.

2. `button` = **0-0-1**; `.submit-button` = **0-1-0**. With equal origin, importance and layer priority, specificity takes precedence over source order. Swapping the rules does not change the result. Remove the temporary `button` rule.

3. `.task-main .submit-button` = **0-2-0**; `.submit-button` = **0-1-0**. Both match the Add task button, but the descendant selector has greater specificity. Its `color: #475569` wins and the original `color: white` is crossed out. The darker text has less contrast against the blue background. The descendant combinator adds no specificity.

4. Delete the `.task-main .submit-button` rule added in Task 3. The original `.submit-button` rule again supplies `color: white`. No new selector or `!important` is needed.

5. Both temporary `.submit-button` selectors and the original `.submit-button` selector have specificity **0-1-0**. With equal origin, importance, layer priority and specificity, source order decides the winner. The second temporary rule wins with `#efab36`; reversing the two temporary rules makes `#ffffff` win. Remove both temporary rules to restore the original `color: white` without modifying it.

6. `input` = **0-0-1**; `input[required]` = **0-1-1**. Attribute selectors count toward the middle column. The required text input keeps its blue border (`#317aa6`) because the more specific `border` shorthand also sets `border-color`. The optional date input does not match `[required]`, so its border color becomes `#a65a0b`. Remove the temporary `input` rule.

7. `.submit-button` = **0-1-0**; `.submit-button:hover` = **0-2-0**. The hover pseudo-class contributes to the middle column. While hovered, the button background is `#a65a0b` even when the hover rule comes first. When not hovered, that selector does not match and the original `rgb(36, 95, 159)` background applies. Restore the original rule position and `background-color: #174978`.

8. `body` = **0-0-1**; `.task-title` = **0-1-0**; `.task-title + p` = **0-1-1**. The task items inherit the new body color `#6b3f9b` through their ancestors. The decorative checkmarks retain `#267b5a` because their pseudo-element has an explicit color declaration (`.task-list > .task-item::before` = **0-2-1**). The title retains `#245f9f` and the introductory paragraph retains `#56738c` because both have explicit color declarations. Inheritance does not compete with declarations on the element itself through specificity. Restore the body color `#263c55`.

9. `.task-title + p` = **0-1-1**; the adjacent-sibling combinator contributes no specificity. All three test values use the same selector. `inherit` resolves to the parent header's computed color (`#263c55`), and `unset` does the same because `color` is inherited. `initial` uses the CSS initial value (`CanvasText`), typically black in a light color scheme; the actual computed color depends on the browser and environment. Restore `color: #56738c`.

The final result has no active diagnostic declarations. Form validation and the original `:focus-visible` indicator remain intact.
