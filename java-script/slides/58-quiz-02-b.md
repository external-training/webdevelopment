---
layout: pageBarTwoCols
class: content-offset
---

# Quiz 02 - Compare block scope and function scope

::left::

```javascript
function compareDeclarations() {
    if (true) {
        var legacy = 10;
        let modern = 20;
        console.log(modern);
    }

    console.log(legacy);
}

compareDeclarations();
```

::right::

- Which declaration belongs to the block and which belongs to the function?
- Why is `legacy` accessible after the block has completed?
- Predict what would happen if the function tried to read `modern` after the block instead. If you test this, remove the temporary statement after observing the error.
- Can code outside the function access `legacy`?

<img src="/images/question-mark.svg" alt="A large red question mark." class="w-full mx-auto block" style="max-height: 43vh; object-fit: contain;" />

<style>
img {
    position: absolute;
    bottom: 50px;
    right: 50px;
    width: 7.5%;
}
</style>
