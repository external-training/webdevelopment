---
layout: pageBarTwoCols
class: content-offset
---

# Lexical Scope and the Scope Chain

::left::

```javascript
const course = 'JavaScript';

function outer() {
    const topic = 'Scope';

    function inner() {
        const detail = 'Lexical scope';

        console.log(course, topic, detail);
    }

    inner();
}

outer();
```

::right::

<div>
  <img src="/images/lexical-lookup.svg" alt="Three lookup steps from inner through outer to global scope." class="w-full mx-auto block" style="max-height: 43vh; object-fit: contain;" />
</div>

::below::

- Lexical nesting determines the search path - Not invocation order.

<style>
.slidev-code {
  font-size: 0.85rem !important;
  line-height: 1.25 !important;
}
</style>

<!--
- Lexical means that scope is determined by the nesting of the source code,
  not by the order in which functions are invoked.
- Follow the example:
  - `course` belongs to the global scope.
  - `topic` belongs to `outer()`.
  - `detail` belongs to `inner()`.
- The log prints **JavaScript**, **Scope**, **Lexical scope**.
- Each identifier is resolved independently
    - `detail` stops locally,
    - `topic` at outer(), 
    - and `course` at global scope.
- Inside `inner()`, lookup starts locally.
  - If a name is missing, search `outer()` and then the global scope.
  - Stop at the first matching binding.
  - If no binding exists, an ordinary read throws `ReferenceError`.
- Lookup does not search inward into nested functions.
- The chain follows where a function is defined, not where it is called.

- Reference: [Lexical scoping](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures#lexical_scoping)
-->
