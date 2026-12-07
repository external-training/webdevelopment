# Questions & Answers — Accessibility & WAI-ARIA

## 1. What is an accessible name, and how is it determined?

### Answer

An **accessible name** is the short label exposed to assistive technologies to identify a particular element. The browser computes it using rules that depend on the element and its role. Common sources include visible element text, an associated `<label>`, an image's `alt` attribute, `aria-labelledby`, or `aria-label`.

```html
<button type="button">Add task</button>

<label for="task-name">New task</label>
<input id="task-name" name="task" type="text">
```

The button's accessible name comes from its text. The input's name comes from the associated `<label>`.

When visible label text exists elsewhere in the document, it can sometimes be referenced with `aria-labelledby`:

```html
<h2 id="tasks-heading">Tasks</h2>
<section aria-labelledby="tasks-heading">
    <!-- Task content -->
</section>
```

An `aria-label` supplies a name directly, often useful for an otherwise unlabeled icon button or for distinguishing navigation regions. It is not a substitute for a visible label when one can be provided.

**Key distinction:** Accessible names are not necessarily displayed visually, and not every element supports naming in the same way.

---

## 2. What is the difference between `aria-label` and `aria-describedby`?

### Answer

- **`aria-label`** supplies an accessible **name** as a string, when naming is supported for the element.
- **`aria-describedby`** references one or more elements whose text supplies an accessible **description**.

```html
<label for="task-name">New task</label>
<input id="task-name" name="task" type="text"
       aria-describedby="task-help">
<p id="task-help">Enter a short description of the task.</p>
```

The input's **name** is "New task" (from the `<label>`), while its **description** is "Enter a short description of the task." (from `aria-describedby`). An `aria-label` is not needed here.

**Key distinction:** A name identifies the control; a description gives additional context.

---
