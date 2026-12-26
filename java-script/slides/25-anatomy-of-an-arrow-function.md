---
layout: pageBarTwoCols
---

# Anatomy of an Arrow Function

::left::

**Parameters**

- Empty parentheses for no parameters.
- Optional parentheses for a single simple parameter.
- Required parentheses for multiple parameters and default values.

::right::

**Function Body**

- **Expression body:** Implicitly returns the expression's result.
- **Block body:** Enclosed in curly braces.
- Explicit `return` required to return a value other than `undefined` from a block body.

::below::

<div>
  <img src="/images/arrow-function-anatomy.svg" alt="An arrow function with parameters (minutes), arrow token and expression body minutes divided by 60." class="w-full mx-auto block" style="max-height: 22vh; object-fit: contain;" />
</div>

<!--
- Parentheses may only be omitted for a single simple identifier parameter without a default.
- An expression body implicitly returns the evaluated result. A block body does not implicitly return its final expression.
- Defer lexical this, arguments and constructor behavior to the relevant later lessons.
- Reference: [Arrow function expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
-->
