---
layout: pageBarTwoCols
class: content-offset
---

# What Is `this`?

::left::

```javascript
const task = {
    title: 'Review code',

    describe() {
        return this.title;
    }
};

task.describe(); // 'Review code'
```

::right::

- `this` is a special binding available during regular function execution.
- In a method call, it refers to the receiver (the object on which the method is called).
- It provides access to the receiver's properties and methods.
- Its value can differ between invocations of the same regular function.

<style>
.slidev-code {
    font-size: 1.0rem !important;
    line-height: 1.35 !important;
}
</style>

<!--
- Unlike Java instance methods, JavaScript regular functions do not have a permanently fixed receiver.
- Reserve constructor calls for the OOP unit.
-->
