---
layout: pageBarTwoCols
class: content-offset
---

# Calculating Specificity

::left::

```css
button { color: blue; }

.submit-button {
  color: green;
}

button { color: red; }
```

::right::

| Selector | Weight |
|---|---|
| `button` | 0-0-1 |
| `.submit-button` | **0-1-0** |
| `button` | 0-0-1 |

**Winner: green**

::below::

<p style="text-align: center;"><strong>The more specific class rule wins despite appearing before the final <code>button</code> rule.</strong></p>

<Button url="http://localhost:5500/css/demo/04-specificity/index.html" type="demo" />

<!--
- Use the demo icon to open the Task Manager specificity demo
  - inspect crossed-out declarations and computed values in DevTools.
- Calculate weights with ordinary author declarations of equal cascade priority
  - do not repeat Demo 05's `!important` experiment here.
- Same origin, importance, and layer are assumed.
- Source order only settles ties after higher cascade criteria and specificity.
- Simple class selectors yield predictable specificity.
- Invite someone to explain why red does not win.
-->
