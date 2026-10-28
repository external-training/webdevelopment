# Exercise 15 — Design Tokens

## Learning objectives

- Extract color values into raw and semantic custom properties.
- Re-scope a custom property for individual component variants.

## Starting point

- Open `exercises/15-design-tokens/index.html` in your browser.
- Edit `styles.css`; keep `index.html` unchanged and retain the existing dashboard and accessibility improvements.
- If needed, copy the WOFF2 files and license from Exercise 13 into `fonts/` next to `styles.css`.

## Tasks

1. Find repeated colors in `styles.css`.
    - Search for `#263c55` and count its occurrences.
    - Add a `:root` rule at the beginning of the stylesheet.
    - Declare the raw color tokens below. Use the same values as in the starter CSS.

    ```css
    :root {
        --color-slate-200: #e8edf2;
        --color-slate-900: #263c55;
        --color-slate-50: #fafbfc;
        --color-white: #ffffff;
        --color-slate-300: #b1c7da;
        --color-blue-300: #85a7c8;
        --color-shadow: rgb(7 52 130 / 12%);
        --color-slate-500: #7e99b5;
        --color-slate-700: #526b80;
        --color-blue-500: #317aa6;
        --color-blue-50: #edf5ff;
        --color-blue-700: #245f9f;
        --color-blue-150: #dceafa;
        --color-orange-700: #a65a0b;
        --color-black: #000000;
        --color-blue-800: #073482;
        --color-blue-400: #5d8cdd;
        --color-orange-200: #ffc55c;
        --color-orange-500: #ffa400;
        --color-orange-600: #c47e00;
        --color-0844a9: #0844a9;
        --color-125ad4: #125ad4;
    }
    ```

    - Replace each corresponding color literal with `var()` using its raw token. Include colors in borders, outlines and shadows. Keep the rendering unchanged.
    - Temporarily change `--color-slate-900` to `#073482`. Which interface elements change and why?
    - Restore `#263c55`.

2. Copy the following semantic token declarations into the existing `:root` rule, after the raw color tokens.

    ```css
    --page-bg: var(--color-slate-200);
    --text: var(--color-slate-900);
    --surface: var(--color-white);
    --status-high-bg: var(--color-orange-200);
    --status-done-bg: var(--color-blue-400);
    ```

    - Update only the following five existing rules.
    - Replace the matching declarations in their original locations; retain all other declarations.
    - Do not append duplicate rules. Keep the raw tokens from Task 1 in the remaining rules.

    ```css
    body {
        background-color: var(--page-bg);
        color: var(--text);
    }

    .task-form {
        background-color: var(--surface);
    }

    .task-list__item {
        background-color: var(--surface);
    }

    .task-list__item--high-priority {
        background-color: var(--status-high-bg);
    }

    .task-list__item--completed {
        background-color: var(--status-done-bg);
    }
    ```

    - Temporarily declare `--surface: #ecf0dc` on `.task-form`. Which components change and why? Remove the temporary declaration.

3. Scope the task background to each card variant.
    - Update the base task item and both modifiers:

    ```css
    .task-list__item {
        --item-bg: var(--surface);
        background-color: var(--item-bg);
    }

    .task-list__item--high-priority {
        --item-bg: var(--status-high-bg);
    }

    .task-list__item--completed {
        --item-bg: var(--status-done-bg);
    }
    ```

    - Remove the old `background-color` declarations from the two modifiers; retain their other declarations.
    - Explain why the same base declaration produces different backgrounds.
    - Temporarily change the base declaration to `background-color: var(--missing-bg, #ffffff);`. What happens? Define `--missing-bg: 20px` on `.task-list__item` and compare. Remove the temporary token and restore `background-color: var(--item-bg);`.

## Check your result

- The Task Manager retains the Exercise 14 appearance.
- All color values are centralized, and selected components use semantic color tokens.
- Task variants override their local background token.

**Reference solution:** `../../solutions/15-design-tokens/`.
