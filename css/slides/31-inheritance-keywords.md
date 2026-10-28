---
layout: pageBarTwoCols
class: content-offset
---

# Controlling Inheritance: `inherit`, `initial`

::left::

```css
.task-list {
  color: navy;
}

.task-item__note--inherit {
  color: inherit;
}

.task-item__note--initial {
  color: initial;
}
```

::right::

- **`inherit`** forces the property to use its parent's computed value.

- **`initial`** sets the property's CSS-defined initial value (not necessarily the browser's default stylesheet value).

<Button
  url="http://localhost:5500/css/demo/06-inheritance-keywords/index.html"
  type="demo"
/>

<!--
- Recall automatic inheritance from slide 30 - We can explicitly control this behavior.
- Explain `inherit`.
  - Forces a property to use its parent's computed value.
  - Works for inherited and non-inherited properties.
  - Example: `.task-item__note--inherit` uses its parent's navy color.
- Explain `initial`.
  - Resets a property to its CSS-defined initial value.
  - Every CSS property has an initial value.
  - The value is defined by the CSS specification.
- Show where to find the initial value.
  - Open [Formal definition of color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color#formal_definition)
  - `CanvasText` is a system color representing the default text color.
  - Its actual appearance can depend on the browser and color scheme.
- Distinguish initial values from browser defaults.
  - CSS defines the property's initial value.
  - The browser's user-agent stylesheet can assign other values.
  - `initial` does not mean "restore the browser's default stylesheet".
- Explain when initial values are used automatically.
  - Inherited property: the root uses the initial value - descendants normally inherit from their parent.
  - Non-inherited property: each element uses the initial value
    unless another declaration applies.
  - `initial` explicitly selects that value on any element.
-->
