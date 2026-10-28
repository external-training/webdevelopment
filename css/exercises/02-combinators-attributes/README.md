# Exercise 02 — Combinators, attributes and pseudo-selectors

## Learning objectives

- Select elements using the child (`>`), descendant (space) and adjacent-sibling (`+`) combinators.

- Use HTML attributes to target inputs without adding new classes.

- Discover how pseudo-classes match states and structural relationships, while pseudo-elements target parts of elements or generated boxes.

- Preserve visible keyboard focus and keep meaningful content in HTML.

## Starting point

- Open `exercises/02-combinators-attributes/index.html` in your browser.
- Edit `styles.css`; do not change the semantic markup or form labels.
- Tasks 5–9 are guided discovery experiments with pseudo-classes and pseudo-elements; no prior knowledge of these selectors is required.
    - Use the hints, observe the results and consult the MDN references for [pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes) and [pseudo-elements](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-elements) when needed.

## Tasks

1. In `index.html`, locate the `<ul class="task-list">` and its two `<li class="task-item">` children.
    - In `styles.css`, style all task items (`.task-item`) that are direct children of `.task-list` with padding.

```css
padding-top: 7px;
padding-bottom: 7px;
padding-left: 10px;
padding-right: 10px;
```

2. Under the Task Manager heading, find the introductory paragraph immediately after the `<h1 class="task-title">`.
    - In `styles.css`, use a combinator to select only the paragraph that immediately follows `.task-title` and shares the same parent.

```css
color: #56738c;
```

    - Confirm that other paragraphs are unaffected.

3. Find the required task-name `<input>`.
    - In `styles.css`, use an attribute selector to give all input elements that have the `required` attribute a border.

```css
border: 2px solid #317aa6;
```

    - Confirm that only required inputs receive this border.

4. Find the due-date input (`type="date"`).
    - In `styles.css`, use an attribute selector to give all input elements whose `type` attribute has the value `date` a distinctive background.

```css
background-color: #edf5ff;
```

5. Locate the existing `.submit-button` rule. Add the following rule after it:

```css
.submit-button:hover {
    background-color: #174978;
}
```

   - Move the pointer over the button, then away. Does its HTML `class` attribute change?
   - In DevTools, select the button and force `:hover` using the element state controls (usually `:hov`). Toggle it off again.

6. Add:

```css
.submit-button:focus-visible {
    outline: 3px solid #efab36;
    outline-offset: 3px;
}
```

   - Press Tab repeatedly until the Add task button receives focus. 
   - Move the pointer away from it. Can you still tell which element has focus?
   - Click the button or another control and compare the focus indication.

7. Locate the two task items in `.task-list` again.
    - In `styles.css`, temporarily change the text color of a `.task-item` that is a direct child of `.task-list` and is the first child of its parent.
    - Hint: Combine the selector from Task 1 with the `:first-child` pseudo-class.

```css
color: #a65a0b;
```

   - Identify which item changes. 
   - Move the second `<li>` above the first in `index.html` and reload. Does the rule follow the original task or its new position?
   - Change the pseudo-class so that it matches the last child instead of the first and predict the result. 
   - Restore the original list order and remove this experimental rule.
   - Note that these pseudo-classes match actual elements based on their position among siblings, not text fragments.

8. Find the introductory paragraph immediately after `.task-title`.
    - In `styles.css`, temporarily change the color and font size of only the first letter of that paragraph, without adding any HTML elements.
    - Hint: Combine the selector from Task 2 with the `::first-letter` pseudo-element.

```css
color: #a65a0b;
font-size: 32px;
```

   - Reload and compare the first letter with the rest of the paragraph. Did you have to add a `<span>` around that letter?
   - Replace your pseudo-element with `:first-child` and observe the result.
   - Restore the original paragraph styling by deleting the temporary rule.

9. Locate the task items that are direct children of `.task-list`.
    - In `styles.css`, use a pseudo-element to insert a green checkmark followed by a space before the text of each of these task items, without changing `index.html`.
    - Hint: `::before` and `::after` generate boxes before and after an element's content, respectively. Combine the appropriate pseudo-element with the selector from Task 1.

```css
content: "✓ ";
color: #267b5a;
```

    - Inspect a task item in DevTools. Look for the generated `::before` box. Compare with the actual `index.html`: no new HTML element was added.
    - Change the pseudo-element so that the symbol appears after the task text instead. Temporarily disable `content` and observe what disappears.
    - Restore `::before` and its `content` declaration. The checkmark is only a decorative demo marker, not an indication of task completion. Essential status must be communicated in HTML, not through generated CSS content alone.

## Check your result

- The direct list items are visibly spaced; the heading's next paragraph has its own color.
- Required and date inputs are distinguishable by appropriate attribute selectors.
- Hover and keyboard focus states work; the checkmark does not replace real task text.

**Reference solution:** `../../solutions/02-combinators-attributes/`.
