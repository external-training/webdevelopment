---
layout: pageBarTwoCols
---

# Parsing and Validating Numbers

::left::

**With coercion**

```javascript
isNaN('invalid') // true
isFinite('45')   // true
```

::right::

**Without coercion**

```javascript
Number.isNaN('invalid') // false
Number.isFinite('45')   // false
```

::below::

| Input | `Number()` | `parseInt()` | `parseFloat()` |
|---|---:|---:|---:|
| `'45'` | 45 | 45 | 45 |
| `'3.5'` | 3.5 | 3 | 3.5 |
| `'3.5 hours'` | NaN | 3 | 3.5 |
| `''` | 0 | NaN | NaN |

<style>
.slidev-layout table th, .slidev-layout table td {
  font-size: 0.9rem;
  padding: 0.35rem 0.35rem;
  line-height: 1.25;
}
</style>

<style>
.slidev-code {
    font-size: 1.05rem !important;
    line-height: 1.35 !important;
}
</style>

<!--
- Number converts the entire string after trimming; parseInt and parseFloat parse numeric prefixes.
- For the decimal parseInt examples, use radix 10.
- Both parsing functions return Number values.
- The global isNaN and isFinite convert their arguments before checking. Their Number-specific counterparts do not.
- Reference: [parseInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt)
- Reference: [Number.isFinite](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite)
-->
