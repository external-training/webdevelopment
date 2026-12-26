---
layout: pageBar
class: content-offset
---

# Regular Functions vs. Arrow Functions

<div>
  <img src="/images/lexical-this.svg" alt="Within task.inspect(), a plain strict regular function has undefined as this; an arrow function accesses the enclosing method receiver, task." class="w-full mx-auto block" style="max-height: 34vh; object-fit: contain;" />
</div>

- Regular functions have their own call-dependent `this` binding.
- Arrow functions use the enclosing lexical `this`.
- Use regular functions for methods that depend on their receiver.

<!--
- Both inner functions are called without an object receiver.
- An arrow stored as an object property does not acquire that object as a receiver.
- Demonstrate in Demo 14.
-->
