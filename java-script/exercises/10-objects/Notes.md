# 10 — Objects

## Starting point

- Open `http://localhost:5500/java-script/exercises/10-objects/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.
    - The array does not express what each position means.
    - An object can name the values without a class declaration.
- Create a task object with an object literal.

    ```javascript
    const task = {
        title: 'Review code',
        estimatedMinutes: 45,
        completed: false
    };

    console.log(task.title, task.estimatedMinutes, task.completed);
    console.log(typeof task);
    console.log(Boolean({}));
    ```

    - The object stores key–value pairs.
    - Dot notation accesses named properties.
    - Even an empty object is truthy.

- Access the same property using bracket notation and a dynamic key.

    ```javascript
    console.log(task['title']);
    const prop = 'estimatedMinutes';
    console.log(task[prop]);
    console.log(task.prop);
    ```

    - Results: `Review code`, `45`, `undefined`.
    - Dot notation does not evaluate the name as a variable.

- Add and modify properties without a class definition.

    ```javascript
    task.completed = true;
    console.log(task.completed);

    task.priority = 'high';
    console.log(task.priority);

    task['assigned-to'] = 'Alice';
    console.log(task['assigned-to']);
    ```

    - `completed` changes from `false` to `true`: properties of an ordinary mutable object can be changed even when the binding is declared using `const`.
    - Properties can be added after object creation.
    - Bracket notation handles names that are not valid dot-notation identifiers.

- Remove a property using `delete`.

    ```javascript
    delete task['assigned-to'];
    console.log(task['assigned-to']);
    console.log(task);
    ```

    - Result: `undefined` for the removed property.
    - JavaScript objects can have properties added and removed dynamically.

- Check whether a property exists, even when its value is `undefined`.

    ```javascript
    task.deadline = undefined;

    console.log(task.deadline);
    console.log(task.description);
    console.log('deadline' in task);
    console.log('description' in task);
    ```

    - Results: `undefined`, `undefined`, `true`, `false`.
    - `deadline` exists with the value `undefined`; `description` does not exist.
    - The `in` operator checks for a property, including inherited properties.

    ```javascript
    console.log(Object.hasOwn(task, 'deadline'));
    console.log(Object.hasOwn(task, 'description'));
    ```

    - Results: `true`, `false`.
    - `Object.hasOwn()` checks whether the property belongs directly to the object.
    - Inherited properties are covered in Part XI.

- Add a nested array and an object property.

    ```javascript
    task.tags = ['review', 'backend'];
    task.assignee = {
        name: 'Bob'
    };

    console.log(task.tags[0], task.tags.length);
    console.log(task.assignee.name);
    ```

    - Objects and arrays can contain other objects and arrays.
    - Access can be chained.

- Assign a function to a property and call it as a method.

    ```javascript
    task.calculateRemaining = function (estimated, spent) {
        return estimated - spent;
    };

    console.log(task.calculateRemaining(task.estimatedMinutes, 10));
    ```

    - Result: `35`.
    - A function can be stored in an object property.
    - Use explicit arguments.
