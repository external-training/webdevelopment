# Exercise 01 — Memory: Stages 1–4 — Page, layout and card states

## Learning objectives

- Style a complete application using CSS without JavaScript.
- Apply the box model, BEM selectors, Flexbox, Grid and the cascade.

## Starting point

- Open `index.html` in this exercise folder directly in a modern browser.
- Edit **only `style.css`**. Preserve `index.html` and `app.js`; no JavaScript knowledge, installation, server or build step is required.
- Keep the existing `[hidden] { display: none !important; }` rule. The game uses it to hide card faces and markers.
- Play a round before editing. The game has six pairs; mismatches hide automatically and New game resets and shuffles the cards.

## Tasks

The following colours, sizes and spacing values are suggestions. Feel free to choose your own values and create an individual visual design. Ensure that text remains readable and interactive elements are clearly recognizable.

1. Style the page and the main Memory container.
    - Add `box-sizing: border-box` for all elements and pseudo-elements.
    - Style `.page`:
        - Background colour: `#e8edf5`
        - Text colour: `#17243b`
        - Font family: `system-ui, sans-serif`
        - Margin: `0`
        - Padding: `2rem`
        - Minimum height: `100vh`
        - Line height: `1.5`
    - Style `.memory`:
        - Background colour: `#ffffff`
        - Border radius: `0.8rem`
        - Padding: `1.5rem`
        - Optional box shadow: `0 0.5rem 1.5rem rgba(23, 36, 59, 0.1)`
    - Limit its width and centre it:

    ```css
    .memory {
        max-width: 58rem;
        margin-inline: auto;
        padding: 1.5rem;
    }
    ```

    - Resize the browser and explain the difference between `width` and `max-width`.

2. Arrange the header and statistics with Flexbox.
    - Style the heading (`.memory__title`):
        - Font size: `2rem`
        - Font weight: `700`
        - Text colour: `#17243b`
        - Margin: `0 0 0.5rem`
    - Style the description (`.memory__description`):
        - Font size: `1rem`
        - Text colour: `#526078`
        - Margin: `0`
    - Style the eyebrow (`.memory__eyebrow`):
        - Font size: `0.75rem`
        - Font weight: `700`
        - Text colour: `#1d4ed8`
        - Text transformation: uppercase
        - Letter spacing: `0.1em`
    - Style `.button--primary`:
        - Background colour: `#1d4ed8`
        - Text colour: `#ffffff`
        - Padding: `0.75rem 1.25rem`
        - Border: `1px solid #1d4ed8`
        - Border radius: `0.5rem`
        - Font weight: `600`
        - Cursor: `pointer`
    - Add the following rule:

    ```css
    .memory__header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
    }
    ```

    - Apply `flex: 1 1 20rem` and `min-width: 0` to `.memory__intro`.
    - Arrange `.memory__stats` using Flexbox:
        - Gap: `1rem`
        - Allow items to wrap.
        - Vertical margin: `1.5rem`
    - Style each `.stat`:
        - Flex: `1 1 8rem`
        - Background colour: `#f5f7fb`
        - Padding: `1rem`
        - Border: `1px solid #d5deeb`
        - Border radius: `0.8rem`
    - Style `.stat__label`:
        - Font size: `0.85rem`
        - Text colour: `#526078`
    - Style `.stat__value`:
        - Font size: `1.5rem`
        - Font weight: `700`
        - Text colour: `#17243b`
    - Temporarily disable `flex-wrap` on the header and narrow the viewport. Explain what changes, then restore it.

3. Arrange the 12 cards using CSS Grid.
    - Add the following rule:

    ```css
    .board {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1rem;
    }
    ```

    - Give `.card` a background, contrasting text, padding, a border and a border radius. Suggested values:
        - Background colour: `#17243b`
        - Text colour: `#ffffff`
        - Padding: `1rem`
        - Border: `2px solid #17243b`
        - Border radius: `0.8rem`
        - Cursor: `pointer`
    - Use `aspect-ratio: 4 / 3` and `min-height: 7rem` as a starting point.
    - Centre the card contents using Flexbox. Use `overflow-wrap: anywhere` to allow long terms to wrap.
    - Temporarily change the column count to three. Explain how Grid distributes the available space. Restore four columns.

4. Style the different card states.
    - Style `.card__back` (the face-down card):
        - Font size: `2rem`
        - Font weight: `700`
    - Style `.card__front` (the revealed card):
        - Font size: `1rem`
        - Font weight: `600`
        - Text alignment: centre
    - Give revealed, matched and mismatched cards different backgrounds and borders. Place the rules in this order:

    ```css
    .card--revealed {
        background-color: #eef4ff;
        color: #17243b;
        border-color: #1d4ed8;
    }

    .card--matched {
        background-color: #e0f5e8;
        color: #14532d;
        border-color: #3c8656;
    }

    .card--mismatch {
        background-color: #fff0e8;
        color: #9a3412;
        border-color: #c65a29;
    }
    ```

    - Style `.card__marker`, which displays the word “Matched”:
        - Font size: `0.75rem`
        - Font weight: `700`
        - Background colour: `#14532d`
        - Text colour: `#ffffff`
        - Padding: `0.25rem 0.5rem`
        - Border radius: `0.25rem`
    - Arrange the card contents vertically using `flex-direction: column` and a gap of `0.5rem`.
    - Do not rely solely on colour to indicate a match.
    - Play the game and observe the states. Inspect a card in developer tools to see its changing class attribute.
    - Temporarily move `.card--revealed` below `.card--matched`. Explain the effect of source order, then restore the original order.
    - Keep the existing browser focus outline; custom focus styling is covered in Exercise 2.
    - Use ordinary literal colours and lengths for now. Custom properties, responsive media queries and motion are covered later.
