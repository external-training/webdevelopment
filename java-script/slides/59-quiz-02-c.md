---
layout: pageBarTwoCols
class: content-offset
---

# Quiz 02 - Investigate lexical scope and the call site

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

- Trace the calls to `caller()` and `readTitle()`.
- Which scope does the engine search first when resolving `title` inside `readTitle()`?
- Which enclosing scope is searched next?
- Explain whether `readTitle()` accesses the global binding or the binding local to `caller()`.
- Compare the lexical scope chain of `readTitle()` with the call stack at the moment it runs.

<img src="/images/question-mark.svg" alt="A large red question mark." class="w-full mx-auto block" style="max-height: 43vh; object-fit: contain;" />

<style>
img {
    position: absolute;
    bottom: 50px;
    right: 50px;
    width: 7.5%;
}
</style>
