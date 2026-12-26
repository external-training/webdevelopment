---
layout: pageBarTwoCols
---

# Type Conversion and Coercion

::left::

**Implicit conversion (coercion)**

```javascript
'45' + 5    // '455'
'45' - 5    // 40
'45' * 2    // 90
'45' / 5    // 9
```

The operator determines the conversion.

::right::

**Explicit conversion**

```javascript
Number('45') // 45
String(45)   // '45'
Boolean(0)   // false
BigInt('45') // 45n
```

The developer determines the conversion.

::below::

<p style="text-align: center"><strong>Prefer explicit conversion when the expected data type matters.</strong></p>

<style>
.slidev-code {
    font-size: 1.05rem !important;
    line-height: 1.35 !important;
}
</style>

<!--
- Compare the operator-specific coercion rules. The plus operator concatenates when a string operand is involved after primitive conversion; subtraction, multiplication and division use numeric conversion.
- Explain that empty or whitespace-only strings become zero when converted using Number.
- NaN is a Number value. Boolean conversion is explored in the next demo.
- Reference: [Type coercion](https://developer.mozilla.org/en-US/docs/Glossary/Type_coercion)
- Reference: [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)
-->
