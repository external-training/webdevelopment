# Exercise 16 — CSS Architecture

## Learning objectives

- Organize a stylesheet by BEM block using `@import`.
- Control cascade precedence with `@layer`.
- Group related states using native CSS nesting without increasing specificity.

## Starting point

- Open `exercises/16-css-architecture/index.html` in your browser.
- Edit `styles.css` and create the imported stylesheets in a new `css/` directory; keep the HTML and attachment unchanged.
- If needed, copy the WOFF2 files and license from Exercise 13 into `fonts/` next to `styles.css`.
- The supplied stylesheet already contains raw color tokens and semantic tokens; retain both.

## Tasks

1. Create a `css/` directory next to `styles.css` and split the existing stylesheet into these six files:
    - `tokens.css`: the `:root` rule with all raw and semantic tokens.
    - `base.css`: the universal box-sizing rule, `body`, `h2`, `:focus-visible` and both `@font-face` rules.
    - `task-manager.css`: all `.task-manager` and `.task-manager__...` rules, the `#tasks` layout rule and all three media queries. Keep `.task-manager__hero` before `.task-manager__header`.
    - `task-list.css`: all `.task-list` and `.task-list__...` rules.
    - `task-form.css`: all `.task-form` and `.task-form__...` rules, including `input[required]` and `input[type="date"]`.
    - `task-summary.css`: all `.task-summary` and `.task-summary__...` rules, the shared `#tasks, .task-manager__stats` container declaration and the named container query.
    - Split the existing shared hover rule into one rule per component file:

    ```css
    .task-form__submit:hover {
        background-color: var(--button-hover-bg);
    }
    ```

    ```css
    .task-list__action:hover {
        background-color: var(--button-hover-bg);
    }
    ```

    - In `css/base.css`, adjust both font URLs from `fonts/` to `../fonts/` because the stylesheet has moved one directory deeper.
    - Move the rules rather than copying them. Retain all declarations and the order of rules within each file (especially the base elements, modifiers and conditional queries).
    - Replace the contents of `styles.css` with:

    ```css
    @import url("css/tokens.css");
    @import url("css/base.css");
    @import url("css/task-manager.css");
    @import url("css/task-list.css");
    @import url("css/task-form.css");
    @import url("css/task-summary.css");
    ```

    - Reload and compare the appearance with the starting point.

2. Declare the layer order at the beginning of `styles.css`, before the imports:

    ```css
    @layer reset, tokens, base, components;
    ```

    - In `css/base.css`, move the universal box-sizing rule and the body margin into the reset layer:

    ```css
    @layer reset {
        *,
        *::before,
        *::after {
            box-sizing: border-box;
        }

        body {
            margin: 0;
        }
    }
    ```

    - Remove those declarations from their previous locations. Wrap the remaining rules in `css/base.css` in `@layer base { ... }`.
    - Wrap the `:root` rule in `css/tokens.css` in `@layer tokens { ... }`.
    - Wrap all rules (including conditional queries) in each of the four component files in `@layer components { ... }`.
    - Reload and check that the appearance is unchanged.

3. Investigate cascade precedence using the Add task button.
    - Temporarily add the following rule **inside** `@layer base` in `css/base.css`:

    ```css
    .task-manager .task-form__submit {
        background-color: var(--badge-bg);
    }
    ```

    - Move the pointer away from the button. Inspect its background color and the two competing declarations in DevTools.
    - Calculate the specificity of both selectors. Why does the blue background still win?
    - Temporarily change the order in `styles.css` to `@layer reset, tokens, components, base;` and compare the background. Restore the original order.
    - Remove the temporary rule from `css/base.css`.
    - At the end of `styles.css`, outside all layers, temporarily add:

    ```css
    .task-form__submit {
        background-color: var(--badge-bg);
    }
    ```

    - Inspect the button again. Why does the unlayered rule win?
    - Remove the temporary rule.

4. Group the existing hover states using native CSS nesting.
    - In `css/task-form.css`, move the hover declaration into the existing `.task-form__submit` rule, after its other declarations:

    ```css
    &:hover {
        background-color: var(--button-hover-bg);
    }
    ```

    - Delete the separate `.task-form__submit:hover` rule.
    - Repeat the same refactor for `.task-list__action` in `css/task-list.css`.
    - Hover over the Add task button and both featured-task action buttons.
    - Which selectors does `&:hover` represent in the two rules? Does nesting change their specificity?

## Check your result

- `styles.css` contains only the layer order and six imports.
- Each rule belongs to its appropriate file and layer, and there are no temporary overrides.
- The dashboard looks the same at `320px`, `768px` and `1280px` as it did before the refactor.
- The two summary components, button hover states, keyboard focus and native form validation still work.
- The web font loads if the font files are present.

**Reference solution:** `../../solutions/16-css-architecture/`. 

Copy the same WOFF2 files and license into its `fonts/` directory if needed.
