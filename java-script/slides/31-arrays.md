---
layout: pageBar
class: content-offset
---

# Arrays

- Arrays are objects with zero-based indexed elements.
- Their length can change, and elements may have different types.
- Empty slots contribute to `length` but do not contain elements.

<div class="mx-auto mt-3" style="max-width: 720px">
  <table style="width: 100%; text-align: center">
    <thead><tr><th>Index</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead>
    <tbody><tr><th>Value</th><td><code>'Review'</code></td><td><code>42</code></td><td style="background: #f0f0f0"><em>empty slot</em></td><td><code>false</code></td></tr></tbody>
  </table>
  <p style="text-align: center; margin-top: 0.6rem"><code>length = 4</code></p>
</div>

<style scoped>
table th, table td { padding: 0.3rem 0.7rem; text-align: center; }
</style>

<!--
- Contrast JavaScript arrays with fixed-size Java arrays.
- Reading the empty slot returns undefined, although there is no own property at index 2.
- Introduce the exercise without demonstrating its method tasks.
-->
