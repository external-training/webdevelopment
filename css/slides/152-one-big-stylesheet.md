---
layout: pageBar
class: content-offset
---

# One Component, Rules Everywhere

```css
/* styles.css — feature A */
.task-list__item { padding: 1rem; }

/* ... 200 lines later — feature B */
.task-list__item { background: var(--surface); }

/* ... another 100 lines — bug fix */
.task-list__item { padding: 0.75rem; }
```

<div class="mt-5"></div>

- **Which padding wins?** The later declaration: `0.75rem`.
- To change one component, you must **search the whole file**.
- The problem is **scattered ownership**, not the number of lines.

<!--
- Open with the story behind the code comments.
  - Feature A wrote the component; feature B decorated it; a bug fix changed the padding 300 lines later.
  - Every author acted reasonably — the file grew one task at a time.
- Ask which padding applies and why.
  - `0.75rem`: same selector, same specificity → the cascade resolves it by source order.
  - **Why this is dangerous:** the bug fix silently overrides feature A's intentional design; nothing in the file signals the conflict.
- Explain the real cost: searching, not reading.
  - To change `.task-list__item`, you must find every rule for it across the file first.
  - Miss one later occurrence and your "fix" loses to source order again.
- Ask where a new rule for this component should go.
  - Any answer is defensible → nobody knows the convention → everyone appends somewhere.
  - The component has no home; its rules have no single owner.
- Name the problem: scattered ownership, organized by *when* rules were written, not by *what* they style.
  - Not a line-count problem — a 200-line file with the same scattering has the same pain.
- Bridge: the fix is structural — give each component one predictable location.
-->
