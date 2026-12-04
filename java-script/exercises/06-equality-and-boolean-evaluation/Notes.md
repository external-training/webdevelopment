# 06 — Equality and Boolean Evaluation

## Starting point

- Open `http://localhost:5500/java-script/exercises/06-equality-and-boolean-evaluation/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Ask attendees to predict each result.

- Compare loose and strict equality.

    ```javascript
    console.log(rawMinutes == minutes);
    console.log(rawMinutes === minutes);
    console.log(0 == false, 0 === false);
    console.log(null == undefined, null === undefined);
    console.log('' == 0, '' === 0);
    ```

    - Results: `true`, `false`; `true`, `false`; `true`, `false`; `true`, `false`.
    - `==` may coerce operands.
    - `===` does not coerce.
    - Prefer strict equality and explicit conversion.

- Compare loose and strict inequality.

    ```javascript
    console.log(rawMinutes != minutes);
    console.log(rawMinutes !== minutes);
    ```

    - Results: `false`, `true`.
    - `!=` negates `==`; `!==` negates `===`.
    - Prefer strict equality and strict inequality.

- Show two exceptions to a simplistic equality rule.

    ```javascript
    console.log(NaN === NaN);
    console.log(0 === -0);
    ```

    - Results: `false`, `true`.
    - `Number.isNaN()` is the appropriate NaN check.
    - According to the IEEE 754 floating-point standard, NaN is unordered and is not equal to any value, including itself.

- Compare equality across Number and BigInt.

    ```javascript
    console.log(1n == 1, 1n === 1);
    ```

    - Results: `true`, `false`.

- Convert falsy values explicitly to booleans.

    ```javascript
    console.log(Boolean(false), Boolean(0), Boolean(-0));
    console.log(Boolean(''), Boolean(undefined), Boolean(null));
    console.log(Boolean(NaN), Boolean(0n));
    ```

    - All results are false.

- Compare them with truthy values.

    ```javascript
    console.log(Boolean('0'), Boolean('false'));
    console.log(Boolean(-1), Boolean(' '));
    ```

    - All results are true.
    - Non-empty strings are truthy, even when their text looks like a false value.

- Distinguish truthiness from loose equality.

    ```javascript
    console.log(Boolean('0'));
    console.log('0' == false);
    ```

    - Both results are `true`, but for different reasons.
    - `Boolean('0')` converts a non-empty string to `true`, regardless of its content.
    - Loose equality follows its own coercion rules (for the primitive operands used here):
        - Operands of the same type are compared using strict equality rules.
        - If one operand is a boolean, it is converted to a number (`false` → `0`, `true` → `1`), then the comparison is repeated.
        - When comparing a string with a number, the string is converted to a number, then the numbers are compared.
        - `null` and `undefined` are loosely equal to each other, but not to other primitive types.
        - BigInt and Number are compared by mathematical value (NaN and infinities do not equal any BigInt); a string compared with BigInt is parsed as a BigInt, and an invalid integer string results in `false`.
        - Other unmatched primitive types compare unequal.
    - Trace `'0' == false`:
        - Convert `false` to `0`: `'0' == 0`.
        - Convert `'0'` to `0`: `0 == 0`.
        - Result: `true`.
    - Loose equality does not convert both operands to booleans. A truthy value can be loosely equal to `false`.
    - Object comparison rules will be covered later.

- Use a conditional to illustrate implicit boolean conversion.

    ```javascript
    if (rawMinutes) {
        console.log('Input supplied');
    }

    if (minutes) {
        console.log('Minutes supplied');
    } else {
        console.log('Minutes are zero');
    }
    ```

    - The string `0` is truthy.
    - The number `0` is falsy.

- Use logical operators with boolean and non-boolean operands.

    ```javascript
    console.log(true && false, true || false, !rawMinutes);
    console.log('' || 'Default title');
    console.log('Review code' || 'Default title');
    console.log(0 && 'Ready');
    console.log(30 && 'Ready');
    ```

    - Results: `false`, `true`, `false`; `Default title`; `Review code`; `0`; `Ready`.
    - `&&` returns its first falsy operand or its last operand.
    - `||` returns its first truthy operand or its last operand.
    - `!` produces a boolean.

- Demonstrate double negation.

    ```javascript
    console.log(!rawMinutes);
    console.log(!!rawMinutes);
    console.log(!!minutes);
    ```

    - Results: `false`, `true`, `false`.
    - The first `!` converts the operand to a boolean and negates it.
    - The second `!` negates that boolean again.
    - `!!value` is equivalent to `Boolean(value)`.

- Demonstrate short-circuit evaluation using an assignment as a visible side effect.

    ```javascript
    let checks = 0;
    false && (checks += 1);
    true || (checks += 1);
    console.log(checks);

    true && (checks += 1);
    false || (checks += 1);
    console.log(checks);
    ```

    - Results: `0`, then `2`.
    - The right operand is skipped when the left operand determines the result.
