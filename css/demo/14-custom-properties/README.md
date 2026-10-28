# Demo 14 — Custom Properties & Theming

## Preparation

- Open `http://localhost:5500/css/demo/14-custom-properties/index.html` and `styles.css`.
- Retain the existing light color scheme from Demo 12.

## 1. Replace repeated colors

- Search `styles.css` for `#245f9f`.
- Add a token at the top of the stylesheet:

```css
:root {
    --color-primary: #245f9f;
}
```

- Replace the blue literal in the existing `a`, `.task-manager__title`, `.task-manager__dashboard-heading`, shared panel-heading and `.task-form__submit` rules with `var(--color-primary)`.
    - The original colors remain unchanged.
- Temporarily change `--color-primary` to `#6c7d2c`, then restore `#245f9f`.

## 2. Override a token for one task

- Add `--task-accent: #85a7c8;` to `:root` to preserve the original ordinary-task border color.
- In the existing `.task-list__item` rule, replace the left border declaration:

```css
border-left: 4px solid var(--task-accent, #85a7c8);
```

- In the existing high-priority modifier, keep the background and replace `border-left-color` with a local token:

```css
.task-list__item--high-priority {
    background: #fff1dc;
    --task-accent: #a65a0b;
}
```

- Observe the original colors: ordinary tasks inherit the root accent; the high-priority task uses its local accent. The completed task retains its explicit green border color.
    - The custom property only affects the border because the base rule consumes it.
    - The fallback is only used if the referenced token is unavailable.

## 3. Test `var()` fallback behavior

- Temporarily replace the submit button's `background-color` declaration with:

```css
background-color: var(--missing-action-color, #a65a0b);
```

- The button changes from blue to brown because the token is absent.
- Temporarily remove the fallback and observe the transparent background. Restore the fallback.
- Add `--missing-action-color: 20px;` to `:root` while retaining the fallback.
    - **Observe:** the background becomes transparent; the fallback is not used.
    - **Why:** `20px` is a defined custom-property value, but it is invalid for `background-color` at computed-value time.
- Remove the test token and restore `background-color: var(--color-primary)` in `.task-form__submit`.

## 4. Introduce light and dark themes

- Add semantic tokens to `:root` using the existing light colors:

```css
--page-bg: #f2f6fb;
--surface: #ffffff;
--text: #263c55;
--header-text: var(--color-primary);
--panel-bg: #edf5ff;
--button-text: #ffffff;
```

- Replace the existing values in these rules:
    - `body`: background `var(--page-bg)` and color `var(--text)`.
    - `.task-manager` and `.task-list__item`: background `var(--surface)`.
    - `.task-manager__header` and the shared rule for the sidebar, tasks and statistics: background `var(--panel-bg)`.
    - `.task-manager__title`: color `var(--header-text)`.
    - `.task-form__submit`: color `var(--button-text)`.
- Add the following rule after `.task-manager__header nav`:

```css
.task-manager__header nav a {
    color: var(--header-text);
}
```

- Add a dark theme after `:root`:

```css
[data-theme="dark"] {
    --page-bg: #172033;
    --surface: #263c55;
    --text: #f3f6f9;
    --header-text: #ffffff;
    --panel-bg: #34495f;
    --color-primary: #7fa1f0;
    --task-accent: fuchsia;
    --button-text: #172033;
}
```

- Add these dark-theme adjustments at the end of the stylesheet so links and headings remain readable, and the pale priority card retains dark text:

```css
[data-theme="dark"] a {
    color: #c8d8ff;
}

[data-theme="dark"] .task-manager__dashboard-heading,
[data-theme="dark"] .task-manager__sidebar h3,
[data-theme="dark"] .task-manager__tasks h3,
[data-theme="dark"] .task-manager__stats h3 {
    color: var(--text);
}

[data-theme="dark"] .task-list__item--high-priority {
    color: #263c55;
}
```

- Add `data-theme="dark"` to the opening `<html>` tag; remove it afterward to restore the Demo 12 light palette.
