---
layout: pageBar
class: content-offset
---

# How a JavaScript Engine Executes Code

<div>
  <img src="/images/engine-execution.svg" alt="Illustrative parsing, execution and optional optimization pipeline." class="w-full mx-auto block" style="max-height: 38vh; object-fit: contain;" />
</div>

<p style="text-align:center; font-size: 1.05rem; line-height: 1.35">Engines may interpret and compile code. JIT compilation is an implementation technique, not a language requirement.</p>

<!--
- Source code: the engine receives JavaScript source code.
- Parse:
  - Analyze syntax and build an internal representation, typically an AST (Abstract Syntax Tree).
  - Detect syntax errors.
- Execute:
  - The engine may generate intermediate code, such as bytecode.
  - Execute using an interpreter or compiled machine code.
- Optimize:
  - Frequently executed code is often called hot code.
  - Just-in-Time (JIT) compilation can optimize code at runtime.
  - If optimization assumptions become invalid, the engine can fall back to less optimized execution (deoptimization).
- The exact strategy differs between engines; JIT is not required by ECMAScript.

- Reference: [Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
- Reference: [V8 Maglev](https://v8.dev/blog/maglev)
-->
