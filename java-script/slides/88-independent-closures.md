---
layout: pageBar
class: content-offset
---

# Independent Closures

<div>
  <img src="/images/independent-closures.svg" alt="Two invocations of createCounter return two functions that retain independent count bindings. The example state has counts 3 and 1." class="w-full mx-auto block" style="max-height: 34vh; object-fit: contain;" />
</div>

- Each outer invocation establishes its own local bindings.
- Closures can retain and modify captured bindings.
- Closures access bindings, not snapshots of their values.

<!--
- Preview the counter example without revealing the implementation.
- The two returned functions can be called independently.
- Contrast an updated captured binding in the exercise.
-->
