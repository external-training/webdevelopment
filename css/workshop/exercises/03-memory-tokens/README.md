# Exercise 03 — Memory: Stage 7 — CSS custom properties

## Learning objectives

- Understand primitive and semantic colour tokens.
- Generate tints, tones and shades using `color-mix()`.
- Create a consistent colour palette from a small set of base colours.

## Starting point

- Open `index.html` in this exercise folder directly in a modern browser.
- Edit **only `style.css`**.
- The base colours, semantic tokens and component styles are already defined.
- Only the derived colour tokens are missing.

## Tasks

1. Examine the existing base colour palette in `:root`:

    ```css
    --white: #ffffff;
    --black: #000000;
    --gray: #808080;

    --neutral: #94a3b8;
    --primary: #7a9fd9;
    --success: #8fb8a0;
    --warning: #dfb580;
    --error: #d49a9a;
    ```

2. Complete the missing colour tokens using `color-mix()`.
    - Use `oklch` as the interpolation colour space.
    - Create **tints** by mixing a base colour with white.
    - Create **tones** by mixing a base colour with grey.
    - Create **shades** by mixing a base colour with black.

    Use the following example as a starting point:

    ```css
    --primary-tint: color-mix(in oklch, var(--primary) 25%, var(--white));
    ```

    Calculate the following custom properties:

    | Base colour | Tint | Tone | Shade |
    | --- | --- | --- | --- |
    | Neutral | `--neutral-tint` | `--neutral-tone` | `--neutral-shade` |
    | Primary | `--primary-tint` | `--primary-tone` | `--primary-shade` |
    | Success | `--success-tint` | `--success-tone` | `--success-shade` |
    | Warning | `--warning-tint` | `--warning-tone` | `--warning-shade` |
    | Error | `--error-tint` | `--error-tone` | `--error-shade` |

    Suggested mixing proportions:

    - Tint: 25% base colour, 75% white.
    - Tone: 70% base colour, 30% grey.
    - Shade: 60% base colour, 40% black.

    Feel free to choose your own mixing proportions.

    The semantic tokens already reference the derived colours. Once you
    complete the missing custom properties, the application should display
    its complete colour theme without any further changes.

## Check your result

- All derived colour tokens are defined using `color-mix()`.
- The application displays a consistent colour palette.
- Text remains readable and focus indicators are clearly visible.
- Card states are visually distinguishable.
- Responsive layout and game behaviour are preserved.

**Reference solution:** `../../solutions/03-memory-tokens/`.