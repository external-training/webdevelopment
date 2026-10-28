# Exercise 03 — Investigating the cascade and specificity

## Learning objectives

- Calculate selector specificity and distinguish source order from selector weight.
- Diagnose conflicting declarations in DevTools and remove unnecessary rules.
- Practice inherited text colors, `inherit`, `initial`, and `unset`.
- Keep the existing keyboard-focus styles and form validation intact.

## Starting point

- Open `exercises/03-cascade-specificity/index.html` in your browser.
- Edit `styles.css`; do not change the semantic markup or form labels.

## Tasks

1. In `index.html`, find the Add task button with the class `submit-button`.
    - In `styles.css`, locate the existing rule that gives elements with this class white text.
    - Immediately after that rule, add a rule that selects all `<button>` elements using their element type and sets `color: blue`.
    - Before opening DevTools, predict which declaration wins, and then inspect the Add task button.

2. Calculate and write down the specificity of both selectors from Task 1.
    - Swap their source order.
    - Explain why the class still wins.
    - Remove the temporary rule for all `<button>` elements.

3. In `index.html`, locate the `<main class="task-main">` element and the **Add task** button inside it.
    - At the end of `styles.css`, add a rule that selects elements with the class `submit-button` that are descendants of elements with the class `task-main`.
    - Set `color: #475569`.
    - Observe how this deliberately makes the button text less readable.
    - Calculate the specificity of both competing selectors and identify the crossed-out declaration in DevTools.

4. Delete the rule you added in Task 3 and confirm that the original white button text is restored.
    - Keep the original `.submit-button` rule unchanged.
    - Explain why deleting a conflicting rule can be preferable to adding another more-specific selector or using `!important`.

5. At the end of `styles.css`, create two rules targeting elements with the class `submit-button`.
    - Set the text color to `#ffffff` in the first rule.
    - Set the text color to `#efab36` in the second rule.
    - Calculate the specificity of both selectors.
    - Predict which declaration wins and verify your prediction in DevTools.
    - Reverse the order of the two rules and observe the result.
    - Remove both temporary rules.

6. Compare `input { border-color: #a65a0b; }` with existing `input[required] { border: 2px solid #317aa6; }`.
    - Add the first rule after the second and inspect both the required text input and optional date input.
    - Record their selector weights.
    - Remove the test rule.

7. Locate the existing `.submit-button:hover` rule.
    - Temporarily change its `background-color` to `#a65a0b`.
    - Move the entire hover rule immediately before the `.submit-button` rule.
    - Move the pointer over the Add task button and then away. Inspect both states in DevTools.
    - Calculate the specificity of both selectors and explain why the hover background wins while the button is hovered, even though its rule now appears earlier.
    - Move the hover rule back to its original position and restore `background-color: #174978`.

8. Find the `body` rule in `styles.css`.
    - Temporarily change its `color` to `#6b3f9b`.
    - Observe the text of the task items, the Task Manager heading and its introductory paragraph.
    - Identify which elements change color and which retain their original color.
    - Use DevTools to determine whether each element's color is explicitly declared or inherited.
    - Restore the original body text color to `#263c55`.

9. Locate the existing `.task-title + p` rule for the introductory paragraph.
    - Temporarily replace its `color: #56738c` declaration with `color: inherit` and inspect the computed color in DevTools.
    - Repeat with `color: initial` and then `color: unset`. Remember that `color` is inherited and `initial` uses its CSS initial value.
    - Compare the three computed values.
    - Restore `color: #56738c` in the existing `.task-title + p` rule.

## Check your result

- The same Task Manager from Exercise 02 remains intact.
- You can distinguish source order, specificity, pseudo-class states, and inheritance in DevTools.
- All temporary experiments are removed; the final CSS does not rely on `!important`.

**Reference solution:** `../../solutions/03-cascade-specificity/`.
