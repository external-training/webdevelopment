---
layout: pageBarTwoCols
class: content-offset
---

# Quiz 03 - Argument passing

::left::

```javascript
let minutes = 30;
const task = { title: 'Review code', minutes: 30 };

function changeMinutes(value) {
    value = 60;
}
function changeTask(value) {
    value.minutes = 60;
    value = { title: 'Replacement', minutes: 90 };
    console.log(value.title);
}
changeMinutes(minutes);
changeTask(task);
console.log(minutes, task.title, task.minutes);
```

::right::

- Predict both console outputs.
- Does assigning a new value to the parameter in `changeMinutes()` change the original binding?
- Which statement in `changeTask()` modifies the original object?
- Does reassigning the parameter in `changeTask()` replace the original object referred to by `task`?
- Explain how JavaScript passes arguments in both cases.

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
