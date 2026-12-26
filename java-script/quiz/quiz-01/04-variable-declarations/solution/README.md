# Quiz 01 — Group D — Variable Declarations with let and const : Solution

- A declaration creates a binding
- Initialization supplies its initial value
- Reassignment changes the value associated with an existing binding. 
- `let` permits reassignment. 

- Identifiers may start with a Unicode identifier-start character, `_` or `$`.
    - Digits may follow the first character. 
    - Reserved words cannot be used as ordinary binding names. 
    - Prefer descriptive camelCase names.

- Dynamic typing: `value` first contains `42` (`number`), then `'42'` (`string`). 
    - Values have types
    - The binding has no fixed declared type.

- `maxMinutes = 90;` throws `TypeError`. 
    - `const deadline;` is a `SyntaxError` in this standalone declaration, so the script does not execute at all.

- Adding a duplicate `let remainingMinutes = 10;` or `const maxMinutes = 90;` in the same scope causes `SyntaxError`. Redeclaration is not reassignment. 

- Remove each temporary statement before proceeding.

## References

- [Grammar and types — Declarations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#declarations)
- [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
- [const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)
