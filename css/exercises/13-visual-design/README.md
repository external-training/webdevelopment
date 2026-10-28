# Exercise 13 — Visual Design

## Learning objectives

- Establish a readable typographic hierarchy.
- Build a complementary color palette and assign colors to interface roles.
- Use backgrounds, borders and shadows to distinguish components.
- Load a licensed web font and investigate font fallbacks.

## Starting point

- Open `exercises/13-visual-design/index.html` in your browser.
- Edit `styles.css`; keep the HTML, attachment, media queries and container queries.

## Tasks

1. Update the existing rules. Retain the fluid title size and all other declarations:

    ```css
    body {
        font-family: Arial, Helvetica, sans-serif;
        line-height: 1.5;
    }

    .task-manager__title {
        line-height: 1.2;
        margin-block: 0 0.35rem;
    }

    .task-list__description {
        max-inline-size: 65ch;
    }
    ```

    - Inspect the text at `320px` and `1280px`.
    - Which information is most prominent?
    - Which generic font families are available in CSS? Where can you find an overview of them?

2. Create a complementary color scheme using [Paletton](https://paletton.com/#uid=23H0u0kzfKZkrOeqqMaJZvXJHoC).
    - Keep the blue base hue and enable **add complementary** if it is not already enabled.
    - Click **Tables / Export** to display the generated colors and their hexadecimal values. If that's not possible copy the hex values for each color.
    - Identify the following colors and assign them to interface roles:

    | Color | Usage |
    | --- | --- |
    | `#073482` | Header background and headings |
    | `#125AD4` | Action and submit buttons |
    | `#0844A9` | Button hover states |
    | `#5D8CDD` | Component borders and completed-card background |
    | `#FFC55C` | High-priority task background |
    | `#FFA400` | Priority badge and focus indicators |
    | `#C47E00` | High-priority task border |

    - Supplement the generated palette with these neutral colors:

    | Color | Usage |
    | --- | --- |
    | `#E8EDF2` | Page background |
    | `#FAFBFC` | Application background |
    | `#FFFFFF` | Task cards, form background and text on dark blue surfaces |
    | `#263C55` | Default text on light surfaces |
    | `#000000` | Text on completed cards |

    - Use neutral colors for large surfaces, blue for structure and actions, and orange for priority emphasis.
    - Update the existing rules. Retain all other declarations:

    ```css
    body {
        background-color: #E8EDF2;
        color: #263C55;
    }

    .task-manager {
        background-color: #FAFBFC;
    }

    .task-manager__header {
        background-color: #073482;
        color: #FFFFFF;
        border-radius: 0.5rem;
    }

    .task-manager__title {
        color: #FFFFFF;
    }

    .task-manager__intro {
        color: #FFFFFF;
        margin-block: 0 0.75rem;
    }

    h2 {
        color: #073482;
    }

    .task-manager__attachment figcaption {
        color: #073482;
    }

    .task-form__submit,
    .task-list__action {
        background-color: #125AD4;
        color: #FFFFFF;
    }

    .task-form__submit:hover,
    .task-list__action:hover {
        background-color: #0844A9;
    }
    ```

    - Find `.task-manager__nav` in `styles.css` and add the following rule immediately after it to make the navigation links white:

    ```css
    .task-manager__nav a {
        color: #FFFFFF;
    }
    ```

    - Find the existing `.task-manager__hero` rule and remove the following declaration:

    ```css
    background-color: #e7f1fd;
    ```

        - Retain all other declarations.
        - The `<header>` has both the `task-manager__header` and `task-manager__hero` classes. Removing the old background declaration ensures that the new dark blue background (`#073482`) from `.task-manager__header` is applied.
    - Update the existing button rules rather than duplicating them. Set the color of the existing focus outlines to `#FFA400`.
    - Why is the complementary orange used selectively rather than as the background color of the entire application?
    - Use the [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) to check white on the header, button and hover backgrounds, and default text on the neutral surfaces. As a preview of the next lesson, aim for `4.5:1` for normal text.

3. Reuse the colors from Task 2 for the task cards, badge and form. Retain all other declarations:

    ```css
    .task-list__item {
        background-color: #FFFFFF;
        border-left-color: #5D8CDD;
        border-radius: 0.5rem;
        box-shadow: 0 2px 6px rgb(7 52 130 / 12%);
    }

    .task-list__item--high-priority {
        background-color: #FFC55C;
        border-left-color: #C47E00;
    }

    .task-list__item--completed {
        background-color: #5D8CDD;
        border-left-color: #0844A9;
        color: #000000;
    }

    .task-list__item--completed::before {
        color: #000000;
    }

    .task-list__badge {
        background-color: #FFA400;
        color: #263C55;
        border-color: #C47E00;
    }

    .task-form {
        background-color: #FFFFFF;
        border-radius: 0.5rem;
    }
    ```

    - Use black (`#000000`) on the completed-card background to maintain readable text contrast.
    - Check text contrast on the priority and completed backgrounds. Keep the existing status text, checkmark and line-through.

4. Load the Atkinson Hyperlegible web font (SIL Open Font License 1.1).
    - Open the [official font repository](https://github.com/googlefonts/atkinson-hyperlegible).
    - In `fonts/webfonts`, download `AtkinsonHyperlegible-Regular.woff2` and `AtkinsonHyperlegible-Bold.woff2` using GitHub's raw-file download. Keep the repository's [OFL.txt](https://github.com/googlefonts/atkinson-hyperlegible/blob/main/OFL.txt) with the fonts.
    - Create a `fonts/` directory next to `styles.css` and save both WOFF2 files and the license there. Use the same files in the reference solution directory if you open it separately.
    - Add these rules at the beginning of `styles.css`:

    ```css
    @font-face {
        font-family: "Atkinson Hyperlegible";
        src: url("fonts/AtkinsonHyperlegible-Regular.woff2") format("woff2");
        font-weight: 400;
        font-display: swap;
    }

    @font-face {
        font-family: "Atkinson Hyperlegible";
        src: url("fonts/AtkinsonHyperlegible-Bold.woff2") format("woff2");
        font-weight: 700;
        font-display: swap;
    }
    ```

    - Update the existing body rule:

    ```css
    body {
        font-family: "Atkinson Hyperlegible", Arial, Helvetica, sans-serif;
    }
    ```

    - Explain what `font-display: swap` does and why fallback font metrics matter.

## Check your result

- The dashboard has a readable hierarchy, coherent colors, subtle card elevation and consistent controls.
- Task status remains understandable without relying on color alone.
- The web font loads and the fallback fonts remain usable.
- The responsive layouts, BEM classes, keyboard focus and native validation remain intact.

**Reference solution:** `../../solutions/13-visual-design/`. Use the palette specified in Tasks 2 and 3. Download the same WOFF2 files into the solution's `fonts/` directory to see the web font there.
