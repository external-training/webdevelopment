---
layout: pageBar
class: content-offset
---

# Script and Function Execution Contexts

<div>
  <img src="/images/execution-context.svg" alt="Two calls to remaining have independent parameters and local result." class="w-full mx-auto block" style="max-height: 38vh; object-fit: contain;" />
</div>

<p style="text-align:center; font-size: 1.05rem; line-height: 1.35">A classic script has its own context. Each ordinary function invocation establishes its own execution state and local bindings.</p>

<!--
- A classic script has its own execution context.
  - There is no implicit `main()` function.
- Compare the two successive invocations of `remaining()`:
  - Same function definition, different arguments and local bindings.
  - Independent execution contexts.
- Returning removes the context from the Call Stack.

- Reference: [Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
-->
