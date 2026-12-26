# Solution 04 — Closures

## Task 1 — Creating a counter

```javascript
function createCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter(), counter());
```

- Result: `1 2`. 
    - The outer function returns a function value. 
    - This function retains access to the local binding `count` after the outer function has returned, and each call increments the same binding.

## Task 2 — Independent counters

```javascript
const first = createCounter();
const second = createCounter();
console.log(first(), first(), second(), first());
```

 - Result: `1 2 1 3`.
 - Each outer invocation creates a separate `count` binding. 
 - The two returned functions are independent closures.

## Task 3 — Configuring the starting value

Replace the original declaration with:

```javascript
function createCounter(start = 0) {
    let count = start;
    return function () {
        count++;
        return count;
    };
}
```

```javascript
const fromTen = createCounter(10);
const fromZero = createCounter();
console.log(fromTen(), fromZero(), fromTen());
```

- Result: `11 1 12`. 
    - The default applies only to a missing or undefined argument.
    - The two separate calls to the factory still establish independent bindings.

## Task 4 — Captured bindings

```javascript
let title = 'Review code';
const readTitle = () => title;
title = 'Deploy';
console.log(readTitle());
```

- Result: `Deploy`. 
    - The arrow function accesses the current value of the captured binding, rather than a copy of the value from the moment the function was created.

## Key takeaways

- A closure can retain access to bindings after the surrounding function returns.
- Closures capture bindings rather than snapshots of values.
- Reachable captured state can outlive an execution context on the call stack.

## Further reading

- [MDN – Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
