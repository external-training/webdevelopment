---
layout: pageBarTwoCols
class: content-offset
---

# Variable Shadowing

::left::

```javascript
const discount = 0.05;
const isPremiumCustomer = true;
const isBlackFriday = true;

if (isPremiumCustomer) {
    const discount = 0.10;

    if (isBlackFriday) {
        const discount = 0.25;

        console.log(discount);
    }

    console.log(discount);
}

console.log(discount);
```

::right::

<div>
  <img src="/images/lexical-scope.svg" alt="Nested global and if-block scopes each have a separate title binding." class="w-full mx-auto block" style="max-height: 43vh; object-fit: contain;" />
</div>

::below::

- The nearest binding wins. Outer bindings are not overwritten.

<style>
.slidev-code {
  font-size: 0.85rem !important;
  line-height: 1.25 !important;
}
</style>

<!--
- Shadowing occurs when an inner scope declares a binding
  with the same name as a binding in an enclosing scope.

- Walk through the three discount levels:
  - Standard discount: 5%.
  - Premium customer discount: 10%.
  - Black Friday discount: 25%.

- Each block declares its own independent discount binding.
  - Name resolution stops at the nearest matching binding.
  - The inner binding hides the outer binding without modifying it.
  - After leaving a block, the enclosing binding is visible again.

- Distinguish shadowing from reassignment:
  - Shadowing introduces a new binding.
  - Reassignment changes an existing mutable binding.

- Reference: [Scope](https://developer.mozilla.org/en-US/docs/Glossary/Scope)
-->