# Quiz 04 — Variable Declarations with let and const: Reference solution

Open `index.html` to run the final working demonstration. Temporary error examples are described below and are not part of the executable solution.

- A declaration creates a binding; initialization supplies its initial value; reassignment changes the value associated with an existing binding. `let` permits reassignment. Identifiers may start with a Unicode identifier-start character, `_` or `$`; digits may follow the first character. Reserved words cannot be used as ordinary binding names. Prefer descriptive camelCase names.
- Dynamic typing: `value` first contains `42` (`number`), then `'42'` (`string`). Values have types; the binding has no fixed declared type.
- `maxMinutes = 90;` throws `TypeError`. `const deadline;` is a `SyntaxError` in this standalone declaration, so the script does not execute at all.
- Adding a duplicate `let remainingMinutes = 10;` or `const maxMinutes = 90;` in the same scope causes `SyntaxError`. Redeclaration is not reassignment. Remove each temporary statement before proceeding.

## References

- [Grammar and types — Declarations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#declarations)
- [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
- [const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)
