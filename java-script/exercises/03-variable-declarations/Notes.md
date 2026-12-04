# 03 — Variable Declarations

## Starting point

- Open `http://localhost:5500/java-script/exercises/03-variable-declarations/index.html` in your browser.

## Live coding

*Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change.*

- Open `app.js` and DevTools → Console.
- Log the supplied variables and change their values.

  ```javascript
  console.log(taskTitle, remainingMinutes);

  taskTitle = 'Review pull request';
  remainingMinutes = 20;
  console.log(taskTitle, remainingMinutes);
  ```

    - Declaration creates a binding.
    - Assignment gives it a value.
    - Use camelCase and descriptive names. 
    - Names may contain 
        - letters, 
        - digits after the first character, 
        - `_` 
        - and `$`
    - reserved words are not allowed.

- Demonstrate that primitive values are immutable, even when declared using `let`.

    ```javascript
    console.log(taskTitle[0]);
    ```

    - Access the first character of the string using its index.

- Try to change the first character of the string.

    ```javascript
    taskTitle[0] = 'r';
    ```

    - Reload → `TypeError` (because strict mode is enabled).
    - Strings are immutable.
    - The `let` declaration allows reassignment of the variable but does not make the value mutable.
    - All seven primitive data types are immutable.

- Remove the temporary assignment.

- Convert the string to lowercase and reassign the variable.

    ```javascript
    taskTitle = taskTitle.toLowerCase();
    console.log(taskTitle);
    ```

    - `toLowerCase()` returns a string value without modifying the original string.
    - Reassignment replaces the value held by the variable.

- Declare a value that should not be reassigned.

  ```javascript
  const maxMinutes = 60;
  console.log(maxMinutes);
  ```

    - Prefer `const` if the binding does not need reassignment.
- Try to reassign `maxMinutes` at the end of the file.

  ```javascript
  maxMinutes = 90;
  ```

    - Reload → `TypeError`. 
    - `const` prevents reassignment of the binding

- Remove the temporary code just added.

- Try to declare a constant without an initializer.

  ```javascript
  const deadline;
  ```

    - Reload → `SyntaxError`; the script does not execute at all.

- Remove the temporary code just added.

- Show a legacy `var` declaration and redeclare it.

  ```javascript
  var legacyCount = 1;
  var legacyCount = 2;
  console.log(legacyCount);
  ```

    - Result: `2`. `var` permits redeclaration in this example.
    
- Try to redeclare the existing `let` binding at the end of the file.

  ```javascript
  let remainingMinutes = 10;
  ```

    - Reload → `SyntaxError`
    - Duplicate lexical declaration in the same scope.
    - Remove the temporary code just added.

- Try to redeclare the existing `const` binding at the end of the file.

    ```javascript
    const maxMinutes = 90;
    ```

    - Reload → `SyntaxError`.
    - A `const` binding cannot be redeclared in the same scope.
    - Remove the temporary code just added.

- Summarize when to use each declaration.
    - `const` by default; 
    - `let` when reassignment is needed; 
    - Avoid `var` in new code.
