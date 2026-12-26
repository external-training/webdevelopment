---
layout: pageBarTwoCols
class: content-offset
---

# Quiz 05 - Nested Arrow Functions

::left::

```javascript
const createFormatter = prefix => text =>
    `${prefix}: ${text}`;

console.log(createFormatter('Done')('Deploy'));
```

::right::

- Identify the outer and inner arrow function.
- What does the first call return?
- What does the second call return?
- Predict the console output.

<img src="/images/question-mark.svg" alt="A large red question mark." class="w-full mx-auto block" style="position: absolute; bottom: 50px; right: 50px; width: 7.5%;" />

<style>
.slidev-code {
    font-size: 1.0rem !important;
    line-height: 1.35 !important;
}
</style>

<!--
- Outer arrow accepts prefix and returns an inner arrow accepting text.
- First call returns a function; the next call returns the string Done: Deploy.
- Use a new binding createFormatter to avoid redeclaration in the REPL.
-->
