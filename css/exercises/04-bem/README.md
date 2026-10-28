# Exercise 04 — Refactor the Task Manager using BEM

## Learning objectives

- Separate blocks, elements and modifiers in an existing page.
- Rename HTML classes and their matching CSS selectors without changing semantics.
- Preserve working form controls and accessible interaction states during a refactor.

## Starting point

- Open `exercises/04-bem/index.html` in your browser.
- Edit `index.html` and `styles.css` together; do not change the semantic elements or form labels.
- The starter includes supplied spacing and appearance declarations; keep these unchanged while refactoring the selectors.

## Tasks

1. In `index.html`, locate the main header, task list and form.
    - Identify three blocks: `task-manager`, `task-list` and `task-form`.
    - Add a `<div class="task-manager">` wrapper around the existing header and main content if it isn't present.

2. Change the main heading's class from `task-title` to `task-manager__title`.
    - Give the paragraph directly under it the class `task-manager__intro`.
    - Change the header and main container classes to `task-manager__header` and `task-manager__main`.

3. Locate the `<ul class="task-list">` and its two `<li class="task-item">` children.
    - Decide which represents an independent block and which represents elements belonging to that block.
    - Keep the existing block name and rename the item classes according to BEM.

4. Give the first task both `task-list__item` **and** `task-list__item--high-priority`.
    - Give the second both `task-list__item` **and** `task-list__item--completed`.
    - Keep the existing textual task descriptions, and add readable high-priority/completed wording if desired.

5. Locate the `<form>`, the **New task** `<label>` and its required task-name `<input>`.
    - Decide which represents an independent block and which are elements of that block.
    - Assign BEM class names using the block name `task-form` and the element names `label` and `input` where appropriate.
    - Keep the existing label association and input attributes.

6. Locate the **Add task** button with the class `submit-button`.
    - Decide whether the submit button is a block, an element of the form or a modifier.
    - Replace its old class with a corresponding BEM class using `submit` as the descriptive name.
    - Keep `type="submit"` and the input's `required` attribute.

7. Open `styles.css` and update the selectors to match your new HTML classes.
    - Replace the old selectors with their corresponding BEM class selectors:
        - `.task-title`
        - `.task-title + p`
        - `.task-list > .task-item`
        - `#task-name`
        - `.submit-button`
        - `.submit-button:hover`
        - `.submit-button:focus-visible`
    - Update the button's existing hover and focus-visible selectors. Keep the required-input and date-input attribute selectors.
    - Move the decorative checkmark rule (`.task-list > .task-item::before { content: "✓ "; ... }`) to the completed-task modifier in Task 8.
    - The layout and appearance declarations are already supplied in `styles.css`. Keep them and rename the selectors to match your BEM classes.
    - Keep the hover background `#174978`. Set the focus-visible outline to `3px solid #ad6a08` and retain `outline-offset: 3px`.
    - Check each renamed selector in DevTools.

8. Style the high-priority and completed task variants using the modifier classes from Task 4.
    - High-priority task: `background-color: #fff1dc` and `border-left-color: #a65a0b`.
    - Completed task: `background-color: #e6f4e9`, `border-left-color: #32834c`, `color: #345f45` and `text-decoration: line-through`.
    - Restrict the existing decorative `::before` checkmark to completed tasks and set its color to `#27664a`. Keep the existing `content: "✓ "` declaration.
    - Keep both modifiers alongside the base class. Make sure that priority and completion are also communicated in readable HTML text, not just through color or the generated checkmark.

9. Press **Tab** through the form to test the button's `:focus-visible` style.
    - Submit the empty required **task-name** input and verify native validation still operates.

10. Search both edited files for the old classes `task-title`, `task-item` and `submit-button`.
    - Remove stale selectors only once their replacement works; do not accidentally keep duplicate naming schemes.
    - Check that the new class names distinguish blocks, elements and modifiers and that the modifiers retain their base classes.

## Check your result

- HTML and CSS use the same BEM block/element/modifier names.
- Both task variants are visibly distinct and retain their base task-item styling.
- Form labels, validation, focus indicators and navigation still work.

**Reference solution:** `../../solutions/04-bem/`.
