# Quiz 01 — Group B — Values and Data Types : Solution

- The first eight results are `number`, `number`, `string`, `boolean`, `boolean`, `string`, `string`, `string`. 
    - Number represents both integer and fractional values.
    - JavaScript has no separate `char` primitive. 
    - Both quote styles delimit strings.

- `typeof` returns a string (the additional `typeof (typeof 42)` example logs `string`).
- The `let` binding declared without an initializer is initialized to `undefined` when its declaration executes. 
    - After assignment, it contains `null`. 
    - The console logs `undefined undefined` and `null object`.
    - The last two expressions log `undefined` and `object` respectively (type names are strings).

## References

- [JavaScript data types and data structures — Primitive values](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures#primitive_values)
- [typeof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)
- [undefined](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined)
- [null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null)
