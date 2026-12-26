# Demo 03 — Number and BigInt

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/03-number-and-bigint/README.md` in your browser.

- Start the demo with the help of the `./start-demo.sh` in the current working directory.

## Live coding

- Reinforce why Number precision is limited: 
    - IEEE 754 Double-Precision Floating-Point (binary64) has 53 bits of significand precision, 
    - including the implicit leading bit for normal values. 
    - Above the safe integer range, adjacent mathematical integers may map to the same Number.
- Demonstrate maximum finite Number versus maximum safe integer, without introducing arithmetic:

    ```javascript
    'use strict';

    console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
    console.log(Number.MAX_VALUE); // 1.7976931348623157e+308
    console.log(9007199254740992); // 9007199254740992
    console.log(9007199254740993); // 9007199254740992
    console.log(9007199254740993n); // 9007199254740993n
    ```

- BigInt was introduced in ES2020; 
    - it represents integers without the Number safe-integer limit (subject to implementation/resource limits).
- Summarize all seven primitive types: 
    - `number`, 
    - `bigint`, 
    - `string`, 
    - `boolean`, 
    - `undefined`, 
    - `null`, 
    - `symbol`. Mention `symbol` for completeness only. Objects are covered later.

- Reference: [Number.MAX_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER)
- Reference: [Number.MAX_VALUE](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_VALUE)

- Optional: How IEEE 754 Double-Precision Floating-Point works; An example with 4 bits
     - With 4 bits all numbers up to 15 could safely be represented
```
0000 x 2^0 = 0
0001 x 2^0 = 1
0010 x 2^0 = 2
...
1111 x 2^0 = 15
1000 x 2^1 = 16
1001 x 2^1 = 18 -> 17 can not be represented
...
1111 x 2^1 = 30
...
1000 x 2^2 = 32
1001 x 2^2 = 36 -> 33, 34, 35 can not be represented
...
1111 x 2^2 = 64