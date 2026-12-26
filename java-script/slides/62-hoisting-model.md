---
layout: pageBar
class: content-offset
---

# How Hoisting Works

<div>
  <img src="/images/hoisting-model.svg" alt="Original source and conceptual equivalent for var hoisting." class="w-full mx-auto block" style="max-height: 33vh; object-fit: contain;" />
</div>

- **Mental model:** the declaration appears at the beginning of its scope.
- **What really happens for `var`:** the binding exists before ordinary statements run and starts as `undefined`.
- The initializer still runs at its original position and assigns the value later.
- Function declarations are also initialized early; `let` and `const` stay uninitialized until their declarations run.

<!--
- Start with the mental model shown in the diagram:
  - Declarations appear to be moved to the beginning of their scope.
  - Initializer expressions remain at their original position.
  - In reality, JavaScript does not rearrange the source code.

- What actually happens: Distinguish two conceptual phases
  -  Creation phase 
  - Execution phase.

- Creation Phase (Declaration Instantiation):
  - Before executing the statements of a script or function body,
    the relevant declarations are processed and bindings are established.
  - Entering a block also establishes its block-scoped bindings.
  - The initial state depends on the declaration type:
    - `function`: binding initialized with the function object.
    - `var`: new binding initialized with undefined.
    - `let`: mutable binding created but not initialized.
    - `const`: immutable binding created but not initialized.

- Execution Phase (Code Evaluation):
  - Statements and expressions are evaluated according to control flow.
  - For `var`, the initializer assigns a value to the existing binding.
  - For `let` and `const`, evaluating the declaration initializes the binding.

- Hoisting is the observable consequence of establishing bindings
  before evaluating the statements in their scope.
  - It is not a source-code transformation.
  - The two phases describe language semantics, not a required
    implementation strategy of JavaScript engines.

- Reference: [Hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting)
- Reference: [Environment Records](https://tc39.es/ecma262/#sec-environment-records)
- Reference: [GlobalDeclarationInstantiation](https://tc39.es/ecma262/#sec-globaldeclarationinstantiation)
- Reference: [FunctionDeclarationInstantiation](https://tc39.es/ecma262/#sec-functiondeclarationinstantiation)
-->
