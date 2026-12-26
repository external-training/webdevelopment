---
layout: pageBar
class: content-offset
---

# Hoisting and the Temporal Dead Zone

```javascript
{
    console.log(title); // ReferenceError
    const title = 'Block task';
    console.log(title); // 'Block task'
}
```

<div>
  <img src="/images/hoisting.svg" alt="Execution timeline highlighting the inaccessible temporal dead zone from scope entry until initialization." class="w-full mx-auto block" style="max-height: 35vh; object-fit: contain;" />
</div>

<p style="text-align:center;">
The binding already exists at scope entry, but it is inaccessible until the declaration initializes it.
</p>

<style>
.slidev-code {
  font-size: 0.9rem !important;
  line-height: 1.25 !important;
}
</style>

<!--
- Start with the code sample.
  - The `const title` binding already belongs to this block.
  - The first read happens before initialization, so it throws `ReferenceError`.
- Now connect the code to the timeline:
  - The TDZ starts at scope entry.
  - During the TDZ, the binding exists but is uninitialized and inaccessible.
  - When execution reaches `const title = 'Block task';`, initialization happens and the TDZ ends.
  - A later read can access the value normally.
- The same TDZ idea applies to `let`.
- Contrast this with `var`, which is initialized early to `undefined`, and with ordinary function declarations, which are initialized early with the function value.

- Reference: [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
-->
