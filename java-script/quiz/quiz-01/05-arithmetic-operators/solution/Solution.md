# Quiz 05 — Arithmetic Operations: Reference solution

Open `index.html` to run the final working demonstration. Temporary error examples are described below and are not part of the executable solution.

- Results: `9 9n`, `5 5n`, `14 14n`, `3.5 3n`, `1 1n`. Each Number expression returns `number`; each BigInt expression returns `bigint`. The division examples differ numerically because BigInt division truncates towards zero.
- Negative examples: `-3.5`, `-3n`, `-1`, `-1n`. A nonzero remainder has the sign of the dividend.
- `7n + 2` throws `TypeError`. Replace it with `7n + 2n` (result `9n`); the final solution contains only the corrected expression.
- `0.1 + 0.2` logs `0.30000000000000004`: these fractions do not have exact finite binary representations. Java's `double` has the same binary64 precision limitation.

## References

- [Expressions and operators — Arithmetic operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#arithmetic_operators)
- [Division](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division)
- [Remainder](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder)
- [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [BigInt — Operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt#operators)
