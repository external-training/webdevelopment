# Exercise 14 — Accessibility Audit

## Learning objectives

- Identify accessibility issues using automated and manual checks.
- Improve contrast and keyboard focus.

## Starting point

- Open `exercises/14-accessibility-audit/index.html` in your browser.
- Edit `styles.css`; retain the existing tasks, form, attachment and responsive layout.
- If needed, copy the two WOFF2 files and license downloaded in Exercise 13 into `fonts/` next to `styles.css`.

## Tasks

1. Record a baseline.
    - Open DevTools > Lighthouse in Chrome or Edge.
    - Select the following settings:
        - Mode: **Navigation (default)**
        - Device: **Desktop**
        - Categories: **Accessibility** only
    - Run the audit and record the accessibility score and up to two findings, if any.
    - Continue with the manual checks even if the score is 100.

2. Inspect semantics and contrast using the following sample elements.
    - In Elements > Accessibility, check:
        - The **New task** input: accessible name.
        - The **Tasks** heading: heading level.
        - The `<main>` element: landmark role.
        - The attachment image: accessible name from its alternative text.
    - Check that the first and second tasks communicate high priority and completion through text, not just color.
    - Use the DevTools color picker or [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) to measure:
        - The **Add task** button text against its blue background (`4.5:1` for normal text).
        - The **Task Manager** heading against its header background (`3:1` for large text).
        - The **Priority** select border against the adjacent form background (`3:1` for a boundary needed to identify the control).
    - Update the existing rules to make the input and select boundaries more distinct:

    ```css
    .task-form__input,
    .task-form__select {
        border-color: #526b80;
    }

    input[required] {
        border-color: #526b80;
    }
    ```

    - Retain all other declarations and measure the **Priority** select border contrast again.

3. Test keyboard focus.
    - Use Tab to inspect focus on the **Tasks** navigation link and the **Add task** button.
    - Delete the three existing focus rules: `.task-form__submit:focus-visible`, `.task-list__action:focus-visible` and the shared input/select `:focus-visible` rule.
    - Add this shared rule:

    ```css
    :focus-visible {
        outline: 3px solid #263c55;
        outline-offset: 3px;
        box-shadow: 0 0 0 3px #ffffff;
    }
    ```

    - Repeat the check on the same two elements. Why are two contrasting colors useful for a focus indicator?

4. Repeat the audit.
    - Run Lighthouse again using the settings from Task 1.
    - Compare the score and recorded findings with the baseline.
    - Record pass, fail or not tested for the sampled checks in Tasks 2 and 3.
    - Explain one issue that automated testing alone cannot establish.

## Check your result

- The tested navigation link and button have visible focus.
- The form control borders are more distinct.
- Task status remains understandable without color alone.
- The dashboard retains its responsive layouts and native validation.

**Reference solution:** `../../solutions/14-accessibility-audit/`.

An automated score alone does not demonstrate WCAG conformance.

## Resources

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/)
- [Chrome DevTools accessibility reference](https://developer.chrome.com/docs/devtools/accessibility/reference)
