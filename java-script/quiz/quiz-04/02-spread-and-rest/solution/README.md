# Quiz 04 — Group B — Spread and Rest : Solution

### 1. Spread in arrays and function calls

- all contains 'Review code', 'Write tests' and 'Deploy'; `planned` is unchanged. 
    - Array spread consumes iterable values. 
    - `Math.max` receives three separate arguments and returns `45`.

### 2. Spread in object literals

- The three minutes values are `60`, `30` and `30`. 
    - A later property overwrites an earlier property of the same name in the new object. 
    - The source object is not mutated.

### 3. Rest parameters

- The results are `Minutes: 60` and `Minutes: 0`. 
    - `values` is an array containing `10`, `20`, `30` in the first call and an empty array in the second. 
    - Rest must be the last parameter. 
    - Spread expands values; rest collects them.

### Optional — Rest in destructuring

- Array rest collects the remaining elements into an array.
    - Object rest collects the remaining own enumerable properties into an object. 
    - Here others contains Write tests and Deploy; details contains `minutes: 30`.

## References

- [Spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
- [Rest parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)
