# Quiz 03 — Number and BigInt: Reference solution

Open `index.html` to run the final working demonstration. Temporary error examples are described below and are not part of the executable solution.

- The first three values have type `number`; the last two in the first block have type `bigint`. The `n` suffix creates an integer BigInt literal. Number supports fractional values; BigInt does not. Java's `double` and `BigInteger` are useful comparisons, but BigInt is a JavaScript primitive.
- The three Number literals log `9007199254740991`, `9007199254740992`, `9007199254740992`. Safe integer bounds are ±9007199254740991 (±(2⁵³ − 1)). Within this range integers can be represented exactly and distinguished from adjacent integers. Some integers outside the range are exactly representable but not all are distinguishable. The maximum finite Number is much larger.
- BigInt preserves all three integer literals exactly; `typeof` returns `'bigint'`. `3.5n` is a `SyntaxError` and prevents the script from executing. Remove it before continuing.

## References

- [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [Number.MAX_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER)
- [Number.MIN_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_SAFE_INTEGER)
- [BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt)
