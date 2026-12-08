---
layout: pageBar
class: content-offset
---

# What Is an Execution Context?

<div>
  <img src="/images/execution-context-state.svg" alt="remaining invocation paused at return result with parameter values and local result." class="w-full mx-auto block" style="max-height: 38vh; object-fit: contain;" />
</div>

<p style="text-align:center; font-size: 1.05rem; line-height: 1.35">An execution context tracks the state needed to evaluate code. Here, the engine must know the bindings and where execution resumes.</p>

<!--
- An execution context tracks the information needed to execute code.
- Examine `remaining()`, paused just before returning:
  - Parameters: `estimated = 45, spent = 15`.
  - Local binding: `result = 30`.
  - Current execution position: `return result`.
  - Access to bindings in enclosing scopes.
- Each ordinary function invocation establishes its own context.
  - The caller is suspended until the function returns.
- Contexts also track information such as the applicable this binding.

- Reference: [Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
-->
