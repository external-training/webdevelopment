# Demo 06 — Strings and Template Literals

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/06-strings/README.md` in your browser.

- Start the demo with the help of the `./start-demo.sh` in the current working directory.

## Live coding

- Demonstrate additional string methods:
    - `indexOf()` returns the first matching index or `-1`; 
    - `slice()` excludes the end index; 
    - `replace()` with a string pattern replaces the first match; 
    - `trim()` removes leading and trailing whitespace.

    ```javascript
    'use strict';

    const taskTitle = 'Review code';
    const userInput = '   Review code   ';

    console.log(taskTitle.startsWith('Review')); // true
    console.log(taskTitle.endsWith('code')); // true
    console.log(taskTitle.indexOf('code')); // 7
    console.log(taskTitle.slice(0, 6)); // Review
    console.log(taskTitle.replace('code', 'pull request')); // Review pull request
    console.log(userInput.trim()); // Review code
    console.log(userInput.trim().toLowerCase()); // review code
    console.log(taskTitle); // Review code
    ```

    - Explain the emoji result from the group's demonstration: 
    - JavaScript string length counts UTF-16 code units, not Unicode code points or user-perceived characters. 
- The emoji `😀` uses a surrogate pair (two code units).

    ```javascript
    console.log('A'.length, '😀'.length); // 1 2
    ```

- Reference: [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)
- Reference: [String: length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length)

- Optional:
    - Each unicode character has as Unicode Point.
    - The Emoji has `0x1F600`
        - UTF-16 represents a Unicode scalar value using one or two 16-bit code units.
        - `0x1F600` requires 17 bits and therefore cannot be represented by a single UTF-16 code unit.
    - UTF-16 uses Surrogate Pairs to solve this problem
    - Subtrakt the offset from the code point to make it a 20 bit value
```
0x1F600 - 0x10000 = 0xF600
```
- Use binary representation of `0xF600` to split it into Low Bits and High Bits
```
0xF600 = 00001111011000000000
High Bits = 0000111101
Low Bits = 1000000000
```
- Add Surrogate-Base values
```
High Surrogate Base = 0xD800
Low Surrogate Base  = 0xDC00

High Surrogate = 0xD800 + 0x003D = 0xD83D
Low Surrogate  = 0xDC00 + 0x0200 = 0xDE00
```
- `0xD83D` and `0xDE00` are the two UTF-16 code units that represent the emoji

```javascript
console.log('😀' === '\uD83D\uDE00');
console.log('\uD83D\uDE00');
```
