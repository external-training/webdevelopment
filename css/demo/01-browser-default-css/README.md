# Demo 01 — Browser default CSS

## Starting point

- Open DevTools and select the `h1` element containing **Task Manager**.
    - Find the browser's **user agent stylesheet** in the Styles panel.
    - Look at the computed `font-size`, `font-weight` and margins.

- Inspect the adjacent paragraph. Compare its computed font size and margins.
    - Its `font-size` is `16px` / `medium`. This is the default `font-size`.
    - It does not come from the user agent styles.
    - [font-size - em](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size#ems)

- Inspect the `ul` and one of its `li` children.
    - Explain that markers and indentation result from browser styles.

- Inspect the **Tasks** link.
    - Links typically have a color and underline.

- Inspect the **Add task** button.
    - Form controls have their own default appearance.
    - Tab through the form to show that the browser also provides a keyboard focus indication.

## Override a default

- In DevTools, select `h1`. Add these temporary declarations in the element's Styles panel:

    ```css
    color: #245f9f;
    font-size: 24px;
    ```

    - The author-provided inline declarations override the ordinary defaults for those properties.

    - Disable the two declarations using their checkboxes. The heading returns to its default appearance.

- Reload the page. Changes made only in DevTools are not stored in `index.html`.

## Explain

- A page without an author stylesheet is not a page without styles. The browser supplies default presentation.

- Browser and platform defaults can differ. The point is to inspect the running browser, not memorize its pixel values.
