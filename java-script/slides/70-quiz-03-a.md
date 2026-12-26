---
layout: pageBarTwoCols
class: content-offset
---

# Quiz 03 - Assignments of primitive values

::left::

```javascript
let minutes = 30;
const task = { title: 'Review code', minutes: 30 };

let copiedMinutes = minutes;
copiedMinutes = 45;
console.log(minutes, copiedMinutes);
```

::right::

- Predict the two values logged to the console.
- Does the reassignment of `copiedMinutes` change the value of `minutes`?
- Explain the relationship between the two bindings.

<img src="/images/question-mark.svg" alt="A large red question mark." class="w-full mx-auto block" style="max-height: 43vh; object-fit: contain;" />

<style>
img {
    position: absolute;
    bottom: 50px;
    right: 50px;
    width: 7.5%;
}

.slidev-code {
  font-size: 1.1rem !important;
  line-height: 1.4 !important;
}
</style>
