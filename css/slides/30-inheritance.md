---
layout: pageBar
class: content-offset
---

# CSS Inheritance

<div>
    <img
      src="/images/inheritance-diagram.svg"
      alt="CSS inheritance diagram showing a parent .task-manager with color: navy and a gray border. Arrows point to three child elements: an h2 that inherits the navy text color, a p with an explicitly declared teal text color, and a button that does not inherit the parent's border."
      class="w-full mx-auto block" style="max-height: 39vh; object-fit: contain;"
    />
</div>

<p style="text-align: center;"><strong>Inherited properties can flow down the DOM tree; direct declarations take precedence.</strong></p>

<!--
- Explain automatic inheritance.
  - Some CSS properties inherit their parent's computed value.
  - Others do not inherit automatically.
  - Inheritance applies when no value is specified directly for the child.
- Explain the diagram.
  - The parent defines `color: navy`.
  - The heading inherits the navy text color.
  - The paragraph declares its own teal color.
    - Its declaration overrides the inherited color.
  - The button does not inherit the parent's border.
    - `border` is not inherited by default.
- Explain how to find out.
  - Open the MDN reference for `color`: 
    [Formal definition of color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color#formal_definition)
  - Compare with [border](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border#formal_definition): "Inherited: no".
  - Every CSS property defines its own inheritance behavior.
-->
