---
layout: pageBar
class: content-offset
---

# Block Scope vs. Function Scope

<div>
  <img src="/images/block-vs-function-scope.svg" alt="Global scope encloses two independent function examples comparing block-scoped let and function-scoped var." class="w-full mx-auto block" style="max-height: 40vh; object-fit: contain;" />
</div>

<div class="mt-5"></div>

- Scope determines where a binding can be accessed by name.
- `let` and `const` respect block scope
- `var` belongs to the enclosing function in these examples.

<!--
- Scope determines where a name can be resolved in the source code.
    - Global scope: bindings declared outside functions and blocks in a classic script.
    - Function scope: parameters and bindings local to a function.
    - Block scope: bindings declared with `let` or `const` inside a block.
- Compare the two independent examples, each in its own classic script; assume `show()` is called in each.
- Inner code can access enclosing bindings.
- Outer code cannot access inner local bindings.
- `var` inside an ordinary block belongs to the enclosing function or global scope.
- Prefer let and const in modern code. Recognize var when reading legacy code.

- Reference: [Grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types)
- Reference: [Scope](https://developer.mozilla.org/en-US/docs/Glossary/Scope)
-->
