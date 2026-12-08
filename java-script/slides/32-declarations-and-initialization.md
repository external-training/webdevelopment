---
layout: pageBarTwoCols
class: content-offset
---

# Declaration, Initialization and Assignment

::left::

```javascript
let count;
count = 10;

let total = 20;
```

::right::

- **Declaration** — introduces a named binding.
- **Initialization** — establishes its initial value.
- **Assignment** — changes the value of an existing mutable binding.

::below::

<!--
- Declaration introduces a named binding: `let count`.
- Evaluating `let count;` initializes the binding to `undefined`.
- The later assignment `count = 10` changes the initialized binding.
- `let total = 20;` combines declaration and initialization with an explicit value.
- Initialization establishes the first value
- Assignment changes an existing mutable binding.
- An uninitialized lexical binding is not the same as a binding containing `undefined`.

- Reference: [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
-->
