---
layout: pageBarTwoCols
class: content-offset
---

# Quiz 02 - Investigate variable shadowing

::left::

```javascript
const title = 'Global task';

function showScope() {
    const title = 'Local task';

    if (true) {
        const title = 'Block task';
        console.log(title);
    }

    console.log(title);
}

showScope();
console.log(title);
```

::right::

- Identify the scope to which each declaration belongs.
- Trace the three accesses to `title`. Which declaration supplies each value?
- Does declaring a new binding named `title` modify either of the enclosing bindings?

<img src="/images/question-mark.svg" alt="A large red question mark." class="w-full mx-auto block" style="max-height: 43vh; object-fit: contain;" />

<style>
img {
    position: absolute;
    bottom: 50px;
    right: 50px;
    width: 7.5%;
}
</style>
