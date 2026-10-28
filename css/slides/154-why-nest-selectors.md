---
layout: pageBar
class: content-offset
---

# The Problem — Repeating the Parent Selector

```css
.task-list > .task-list__item {
  padding: 0.75rem 1rem;
}

.task-list > .task-list__item:hover {
  background: var(--surface-hover);
}

.task-list > .task-list__item:focus-within {
  outline: 2px solid var(--focus);
}
```

<div class="mt-5"></div>

- The **same parent-child relationship** appears in every rule.
- Repetition makes **related states harder to scan and maintain**.
- **Native nesting** can group these rules — without changing which elements match.

<!--
- Show the three selectors.
  - Ask what each selector has in common.
  - All repeat `.task-list > .task-list__item`.
- Ask what happens when the structure or selector changes.
  - Several rules must be updated together.
- Introduce the motivation for nesting.
  - Group related selector context and states in one place.
  - Preserve the actual selector meaning.
-->
