# Demo 07 — Type Conversion and Coercion

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/07-type-conversion-and-coercion/README.md` in your browser.

- Start the demo with the help of the `./start-demo.sh` in the current working directory.

## Live coding

- Ask for predictions before running each block.

- Use the supplied string in arithmetic expressions.

    ```javascript
    const rawMinutes = '45';
    
    console.log(rawMinutes + 5);
    console.log(rawMinutes - 5);
    console.log(rawMinutes * 2);
    console.log(rawMinutes / 5);
    ```

    - Results: `455` (string), `40`, `90`, `9` (numbers).
    - `+` can concatenate.
    - The other arithmetic operators coerce the string to a number here.

- Convert the input explicitly before adding.

    ```javascript
    const minutes = Number(rawMinutes);
    console.log(minutes + 5, typeof minutes);
    console.log(String(rawMinutes - 5), typeof String(rawMinutes - 5));
    ```

    - Result: `50`, `number`; `String()` produces a string.

- Compare conversion of several values.

    ```javascript
    console.log(Number(''), Number('   '));
    console.log(Number(true), Number(false));
    console.log(Number(null), Number(undefined));
    console.log(Number(invalidInput));
    ```

    - Results: `0`, `0`; `1`, `0`; `0`, `NaN`; `NaN`.
    - Empty input becoming zero is a common trap.

- Explain the difference between `NaN` and `Infinity`.
    - `NaN` (Not-a-Number) represents an invalid or undefined numerical result, e.g. a failed conversion.
    - `Infinity` and `-Infinity` represent positive and negative mathematical infinity, e.g. as a result of division by zero or numeric overflow.
    - Unlike `Infinity`, `NaN` does not represent a numerical magnitude.

- Inspect `NaN` and distinguish valid finite numbers from invalid results.

    ```javascript
    const parsedMinutes = Number(invalidInput);
    console.log(parsedMinutes, typeof parsedMinutes);
    console.log(Number.isNaN(parsedMinutes));
    console.log(Number.isFinite(minutes), Number.isFinite(parsedMinutes));
    console.log(Number.isFinite(rawMinutes), Number.isFinite(Infinity));
    ```

    - `NaN` is a Number value. `Number.isNaN()` tests for that value without coercion.
    - `Number.isFinite()` returns false for strings, NaN and infinities.

- Compare the global checking functions with the Number-specific functions.

    ```javascript
    console.log(isNaN(invalidInput));
    console.log(Number.isNaN(invalidInput));
    console.log(isFinite(rawMinutes));
    console.log(Number.isFinite(rawMinutes));
    ```

    - Results: `true`, `false`, `true`, `false`.
    - The global functions convert their arguments to numbers before checking them.
    - `Number.isNaN()` and `Number.isFinite()` do not perform type conversion.
    - Prefer the Number-specific functions when checking numeric values.

- Compare alternative conversions.

    ```javascript
    console.log(+rawMinutes);
    console.log(parseInt(invalidInput, 10));
    console.log(parseInt('3.5 hours', 10));
    console.log(parseFloat('3.5 hours'));
    console.log(Number('3.5 hours'));
    console.log(Number('1_000'));
    ```

    - Results: `45`, `45`, `3`, `3.5`, `NaN`, `NaN`.
    - `parseInt()` parses an integer prefix; `parseFloat()` parses a floating-point prefix.
    - Both return values of the `number` type, not separate integer and floating-point types.
    - `Number()` requires the entire non-empty, trimmed string to represent a valid numeric value. Empty or whitespace-only strings become zero.

- Investigate Number precision and BigInt.

    ```javascript
    console.log(0.1 + 0.2);
    console.log(Number.MAX_SAFE_INTEGER);
    console.log(Number.MAX_SAFE_INTEGER + 1);
    console.log(Number.MAX_SAFE_INTEGER + 2);
    console.log(9007199254740992n + 1n);
    console.log(BigInt('9007199254740993'));
    ```

    - Results: `0.30000000000000004`, `9007199254740991`, `9007199254740992`, `9007199254740992`, `9007199254740993n`, `9007199254740993n`.
    - Two mathematically different integers produce the same Number value.
    - Number uses binary floating-point representation.
    - BigInt is for integers, not decimal fractions.

- Demonstrate precision loss when converting between Number and BigInt.

    ```javascript
    console.log(BigInt(9007199254740993));
    console.log(BigInt('9007199254740993'));
    console.log(Number(9007199254740993n));
    ```

    - Results: `9007199254740992n`, `9007199254740993n`, `9007199254740992`.
    - Converting an imprecise Number to BigInt cannot recover the original integer.
    - Converting BigInt to Number may lose precision.
    - Use a BigInt literal or a string to create large integers exactly.

- Temporarily try converting a fractional string to BigInt.

    ```javascript
    console.log(BigInt('3.5'));
    ```

    - Reload → `SyntaxError`. The string is not a valid integer representation.
    - Remove the temporary statement.

- Try mixing Number and BigInt in arithmetic.

    ```javascript
    console.log(1n + 1);
    ```

    - Reload → `TypeError`. Convert explicitly when mixing the types is intentional.

- Remove the temporary code just added.
