---
layout: pageBarTwoCols
---

# Truthiness and Logical Operators

::left::

**Falsy values**

```javascript
false
0, -0, 0n
''
null, undefined
NaN
```

::right::

**Truthy values**

```javascript
true
1, -1, 42n
'0'
'false'
' '
```

All other primitive values are truthy.

::below::

**Short-circuit evaluation**

<div>
    <img src="/images/short-circuit-evaluation.svg" alt="Two short-circuit examples: false AND skips the right operand and returns false; true OR skips the right operand and returns true." class="w-full mx-auto block" style="max-height: 22vh; object-fit: contain;" />
</div>

<style>
.slidev-code {
    font-size: 1.05rem !important;
    line-height: 1.35 !important;
}
</style>

<!--
- Falsy primitive values are shown; ordinary objects are truthy and are covered later.
- && returns the first falsy operand or the last operand; || returns the first truthy operand or the last operand.
- In the short-circuit examples, the right operand is skipped.
- ! always returns a Boolean. Double negation converts a value to Boolean.
- Recall the live-coding examples: 0 && 'Ready' returns 0; 30 && 'Ready' returns 'Ready'; '' || 'Default' returns 'Default'.
- Reference: [Falsy](https://developer.mozilla.org/en-US/docs/Glossary/Falsy)
- Reference: [Logical AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND)
- Reference: [Logical OR](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR)
-->
