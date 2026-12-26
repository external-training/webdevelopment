---
layout: pageBar
class: content-offset
---

# How Closures Work

<div>
  <img src="/images/closures-lexical-environment.svg" alt="During makeFormatter the inner function accesses prefix; after the outer invocation returns, the returned function still retains access to the reachable lexical environment." class="w-full mx-auto block" style="max-height: 34vh; object-fit: contain;" />
</div>

- A **closure** is a function together with access to its lexical environment.
- Returning removes the outer execution context from the call stack.
- Reachable captured bindings remain accessible.

<!--
- Functions capture access to lexical environments when created, not only when returned.
- The diagram shows semantic access, not literal physical memory layout or preservation of a stack frame.
- When the returned function and captured state are no longer reachable, garbage collection may reclaim them.
-->
