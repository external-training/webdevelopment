# Quiz 03 — Values and References

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-03/README.md` in your browser.

- Start the quiz with the help of the `./start-quiz.sh` in the current working directory.

- Follow the instructor through the three tasks.

## Tasks

1. Investigate assignments of primitive values.

    ```javascript
    let copiedMinutes = minutes;
    copiedMinutes = 45;
    console.log(minutes, copiedMinutes);
    ```

    - Predict the two values logged to the console.
    - Does the reassignment of `copiedMinutes` change the value of `minutes`?
    - Explain the relationship between the two bindings.

2. Investigate assignments of object references.

    ```javascript
    const sameTask = task;
    sameTask.minutes = 45;

    console.log(task.minutes, sameTask.minutes);
    console.log(task === sameTask);
    console.log(task === { title: 'Review code', minutes: 45 });
    ```

    - Predict the values and the results of both equality comparisons.
    - How many objects does the assignment to `sameTask` create?
    - Explain why changing a property through one binding affects the value read through the other.
    - What does strict equality compare when both operands are objects?

3. Investigate argument passing.

    ```javascript
    function changeMinutes(value) {
        value = 60;
    }
    function changeTask(value) {
        value.minutes = 60;
        value = { title: 'Replacement', minutes: 90 };
        console.log(value.title);
    }
    changeMinutes(minutes);
    changeTask(task);
    console.log(minutes, task.title, task.minutes);
    ```

    - Predict both console outputs.
    - Does assigning a new value to the parameter in `changeMinutes()` change the original binding?
    - Which statement in `changeTask()` modifies the original object?
    - Does reassigning the parameter in `changeTask()` replace the original object referred to by `task`?
    - Explain how JavaScript passes arguments in both cases.
