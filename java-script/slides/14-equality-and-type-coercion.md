---
layout: pageBarTwoCols
class: equality-review
---

# Equality and Type Coercion

::left::

**Loose equality (`==`)**

```javascript
'45' == 45   // true
0 == false   // true
1n == 1      // true
```

Allows type coercion.

::right::

**Strict equality (`===`)**

```javascript
'45' === 45  // false
0 === false  // false
1n === 1     // false
```

Does not perform type coercion.

::below::

**How loose equality works**

<div>
    <img src="/images/loose-equality-coercion.svg" alt="Vertical sequence: '0' equals false loosely, then '0' equals 0 after Boolean conversion, then 0 equals 0 after String conversion, resulting in true." class="w-full mx-auto block" style="max-height: 29vh; object-fit: contain;" />
</div>

<style>
.slidev-code {
    font-size: 1.05rem !important;
    line-height: 1.35 !important;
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

<!--
- Loose equality follows its own coercion rules, not a conversion of both operands to Boolean.
- Walk through the two conversions in the example. Boolean('0') is true even though '0' == false is also true.
- Prefer strict equality and explicit conversion. The special cases from the demo remain useful: NaN === NaN is false, 0 === -0 is true, null == undefined is true.
- Reference: [Equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality)
- Reference: [Strict equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality)
-->
