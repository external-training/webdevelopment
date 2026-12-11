# Exercise 02 — Memory: Stages 5–6 — Accessibility and responsive layout

## Learning objectives

- Use hover and keyboard focus selectors.
- Adapt the layout for desktop and mobile widths.

## Starting point

- Open `index.html` in this exercise folder directly in a modern browser.
- Edit **only `style.css`**. Preserve `index.html` and `app.js`; no JavaScript knowledge, installation, server or build step is required.
- Keep the existing `[hidden] { display: none !important; }` rule. The game uses it to hide card faces and markers.
- Play a round before editing. The game has six pairs; mismatches hide automatically and New game resets and shuffles the cards.

- This starter stylesheet is exactly the reference solution of Exercise 01. You can continue with your own previous CSS if it meets the earlier acceptance checks.

## Tasks

1. Make the game usable with a mouse and keyboard.
    - Add a hover effect for unrevealed cards and the New game button.
    - Use `.card:not(.card--revealed):hover` to avoid giving matched cards the same hover effect.
    - Add a visible keyboard focus indicator:

    ```css
    .card:focus-visible,
    .button:focus-visible {
        outline: 3px solid #1d4ed8;
        outline-offset: 3px;
    }
    ```

    - Style `.memory__status` and `.memory__hint` so the feedback and instructions are readable.
    - Navigate with Tab and activate cards with Enter or Space. Check that the focus indicator is visible on each card.

2. Make the layout responsive.
    - Add this media query at the end of your stylesheet:

    ```css
    @media (max-width: 40rem) {
        .board {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.65rem;
        }
    }
    ```

    - Test the game at desktop and mobile widths, including 320px.
    - Check long card labels, header wrapping and the New game button. Avoid horizontal scrolling.
    - Reduce the page and container padding on narrow screens, and use `clamp()` for the title and front-face text. For example, `font-size: clamp(0.85rem, 2vw, 1.05rem)` gives a bounded fluid size.
    - Give the footer a top border and spacing; reserve enough space for the status message (for example `min-height: 3em`).

## Check your result

- Hover applies only to hidden cards; Tab focus is visible.
- At 320px there is no horizontal scrolling; board has two columns.
- Desktop retains four columns; game behaviour is unchanged.

**Reference solution:** `../../solutions/02-memory-responsive/`.
