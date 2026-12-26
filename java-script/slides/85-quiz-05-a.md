---
layout: pageBarTwoCols
class: content-offset
---

# Quiz 05 - Returning Functions

::left::

```javascript
function makeFormatter(prefix) {
    return function (text) {
        return `${prefix}: ${text}`;
    };
}

const warning = makeFormatter('Warning');
const info = makeFormatter('Info');

console.log(warning('Deploy'));
console.log(info('Review code'));
```

::right::

- What does `makeFormatter()` return?
- What does each `console.log()` statement produce?
- Has `makeFormatter()` already finished when `warning()` is called?
- Why is `prefix` still accessible?

<img src="/images/question-mark.svg" alt="A large red question mark." class="w-full mx-auto block" style="position: absolute; bottom: 50px; right: 50px; width: 7.5%;" />

<style>
.slidev-code {
    font-size: 0.95rem !important;
    line-height: 1.35 !important;
}
</style>

<!--
- The returned value is a function.
- Outputs: Warning: Deploy; Info: Review code.
- makeFormatter has returned before the returned function is called.
- Invite attendees to identify the lexical binding. Explain retained access on the next theory slide.
-->
