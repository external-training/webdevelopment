---
layout: pageBarTwoCols
class: content-offset
---

# Quiz 03 - Assignments of object references

::left::

```javascript
const sameTask = task;
sameTask.minutes = 45;

console.log(task.minutes, sameTask.minutes);
console.log(task === sameTask);
console.log(task === { title: 'Review code', minutes: 45 });
```

::right::

- Predict the values and the results of both equality comparisons.
- How many objects does the assignment to `sameTask` create?
- Explain why changing a property through one binding affects the value read through the other.
- What does strict equality compare when both operands are objects?

<img src="/images/question-mark.svg" alt="A large red question mark." class="w-full mx-auto block" style="max-height: 43vh; object-fit: contain;" />

<style>
img {
    position: absolute;
    bottom: 50px;
    right: 50px;
    width: 7.5%;
}

.slidev-code {
  font-size: 0.9rem !important;
  line-height: 1.25 !important;
}

/* Disable programming-font ligatures so == and === remain literal characters. */
.equality-review code,
.equality-review pre,
.equality-review .slidev-code,
.equality-review .slidev-code span,
.equality-review .shiki span,
code, pre {
    font-family: "DejaVu Sans Mono", "Liberation Mono", Consolas, monospace !important;
    font-variant-ligatures: none !important;
    font-feature-settings: "liga" 0, "clig" 0, "calt" 0 !important;
}
</style>
