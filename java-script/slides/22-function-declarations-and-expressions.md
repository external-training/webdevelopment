---
layout: pageBarTwoCols
---

# Function Declarations and Expressions

::left::

**Function declaration**

```javascript
function calculateHours(minutes) {
    return minutes / 60;
}

calculateHours(90); // 1.5
```

Declares a function and introduces a binding.

::right::

**Function expression**

```javascript
const calculateHours =
    function (minutes) {
        return minutes / 60;
    };

calculateHours(90); // 1.5
```

Creates a function value assigned to a binding.

<style>
.slidev-code {
    font-size: 1.05rem !important;
    line-height: 1.35 !important;
}
</style>

<!--
- The examples in the two columns are independent alternatives, not successive declarations in one scope.
- A function declaration introduces a function binding. A function expression produces a function value which can be assigned.
- The alias refers to the same function value; there is no function invocation until the parentheses.
- Explain hoisting later in Part V.
- Reference: [function declaration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function)
- Reference: [function expression](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function)
-->
