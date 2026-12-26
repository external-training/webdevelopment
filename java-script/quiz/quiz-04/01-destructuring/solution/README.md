# Quiz 04 — Group A — Destructuring : Solution

### 1. Array destructuring

- The output is `Review code Deploy` and `Review Unassigned`. 
    - Array patterns consume values in iterable order. 
    - The empty position skips the second element. 
    - Missing values or explicit undefined trigger defaults. 
    - The original arrays are unchanged.

### 2. Object destructuring

- The output is `Review code 45 false` and `30 30 null`. 
    - The `minutes` property supplies duration.
    - `title` is shorthand for a binding with the same name. 
    - The absent completed property uses false. 
    - A missing property or undefined triggers a default, but null does not.

### 3. Destructuring a function parameter

- The calls log `Review code: 45 min` and `Deploy: 30 min`.
    - Each call destructures the supplied object into local parameter bindings. 
    - The second object's missing `minutes` property triggers the default.

## References

- [Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
