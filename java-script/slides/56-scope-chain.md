---
layout: pageBarTwoCols
class: content-offset
---

# Scope Chain vs. Call Stack

::left::

```javascript
const title = 'Global task';

function readTitle() {
    return title;
}

function caller() {
    const title = 'Caller task';
    return readTitle();
}
console.log(caller());
```

::right::

<div>
  <img src="/images/scope-chain.svg" alt="The call stack includes caller; the lexical lookup path skips caller and reaches global scope." class="w-full mx-auto block" style="max-height: 45vh; object-fit: contain;" />
</div>

::below::

- The call stack follows invocation order. 
- The scope chain follows the definition site.

<style>
.slidev-code {
  font-size: 0.85rem !important;
  line-height: 1.25 !important;
}
</style>

<!--
- Both functions are defined in the global scope.
- Read the left column first:
  - The script calls `caller()`, which calls `readTitle()`.
- In the diagram, the Call Stack therefore contains three execution contexts:
  - script,
  - caller(),
  - readTitle().
- Now resolve `title` inside `readTitle()`:
  - `readTitle()` has no local `title` binding.
  - Its scope is global, because that is where the function was defined.
  - The local `title` inside `caller()` is on the Call Stack, but not in `readTitle()`'s scope chain.
- Therefore `readTitle()` returns **Global task**.
- The Call Stack tracks invocation order.
- The Scope Chain determines name lookup.

- Reference: [Lexical scoping](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures#lexical_scoping)
-->
