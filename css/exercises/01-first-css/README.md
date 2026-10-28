# Exercise 01 — Your first CSS rules

## Learning objectives

- Connect an external stylesheet to a semantic HTML page.
- Use element and class selectors for a readable Task Manager.
- Compare hex, `rgb()`, and `hsl()` color values and inspect the results in DevTools.
- Recognize an invalid CSS declaration without losing the rest of the stylesheet.

## Starting point

- Open `exercises/01-first-css/index.html` in your browser.
- Edit `styles.css`; do not change the semantic markup or form labels.

## Tasks

1. Open `index.html`. In `<head>`, find `<link rel="stylesheet" href="styles.css">`.

2. In `styles.css`:
   - Create a `body` rule.
   - Set

   ```css
   body {
       background-color: #f2f6fb;
       font-family: Arial, sans-serif;
       color: #263c55;
   }
   ```

   - Reload and identify the areas affected.

3. Find `<h1 class="task-title">` in `index.html`.
   - Add a `.task-title` rule in `styles.css` with `color: #245f9f`.

4. Find the `<button class="submit-button">` element.
   - Add a `.submit-button` rule with `background-color: rgb(36, 95, 159)` and `color: white`.
   - Add a CSS comment above the rule using `/* ... */` to describe its purpose.

5. Use the **type selector** `h2` to style the Tasks heading.
   - Set `color: hsl(211.2, 63.1%, 38.2%)` to give the section heading the same blue accent as the Task Manager heading.

6. Reload and compare the Task Manager heading, the Add task button background and the Tasks heading.
   - Identify the hex, `rgb()`, and `hsl()` color values in your three rules.
   - Observe that different color notations can produce visually identical colors. Keep all three rules unchanged.

7. Open DevTools.
   - Select the Task Manager `<h1>` and find its winning `color` declaration in the Styles pane.
   - Locate the corresponding rule in `styles.css`.

8. Deliberately misspell `background-color` as `backgroun-color` in the `body` rule, reload, and observe what is ignored. Restore the correct property name.

## Check your result

- The external stylesheet is loaded and the background changes.
- Both headings and the button have visible, legible colors and share the same blue accent.
- You can point to one type selector, two class selectors and one CSS comment.
- Hex, `rgb()`, and `hsl()` color values are used in separate rules.
- DevTools identifies the source of the applied heading color.

**Reference solution:** `../../solutions/01-first-css/index.html` and `styles.css`.
