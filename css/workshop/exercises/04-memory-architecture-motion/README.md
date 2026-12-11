# Exercise 04 — Memory: Stages 8–9 — Architecture, transitions and animations

## Learning objectives

- Organise CSS using cascade layers and native nesting.
- Understand the difference between transitions and animations.
- Understand animation durations, timing functions and delays.
- Use transforms to change the visual appearance of elements.
- Create animations using keyframes.
- Respect reduced-motion preferences without losing game feedback.

## Starting point

- Open `index.html` in this exercise folder directly in a modern browser.
- Edit **only `style.css`**.
- Keep the existing `[hidden] { display: none !important; }` rule.
- The starter stylesheet contains the complete design token system from Exercise 03, including base colours, derived colours, semantic tokens, spacing and border radii.
- You can continue with your own previous CSS if it meets the earlier acceptance checks.

## Tasks

The suggested durations, timing functions and transform values are optional. Feel free to choose your own values while keeping the animations subtle and consistent.

1. Organise the stylesheet using cascade layers.
    - Define the layer order at the beginning of the stylesheet:

    ```css
    @layer tokens, base, components, responsive, motion;
    ```

    - Organise the existing rules according to their responsibilities:

    | Layer        | Contents                                                           |
    | ------------ | ------------------------------------------------------------------ |
    | `tokens`     | Primitive, derived and semantic design tokens                      |
    | `base`       | Box-sizing, page styles and global defaults                        |
    | `components` | Memory, buttons, statistics, board, cards, footer and focus styles |
    | `responsive` | Viewport-based media queries                                       |
    | `motion`     | Transitions, animations, keyframes and reduced-motion styles       |
    - Move the existing rules into their corresponding layers.
    - Keep all existing design tokens together in the `:root` rule inside `@layer tokens`.
    - Leave the functional `[hidden]` rule outside the layers, unchanged.
    - Remove the original copies of the moved rules.
    - Preserve the order of the card-state rules within the components layer.
    - Refresh the page and verify that the visual appearance remains unchanged.

2. Refactor selectors using native CSS nesting.
    - Move the existing hover rule into `.button--primary`:

    ```css
    .button--primary {
        /* Existing declarations */

        &:hover {
            background-color: var(--color-accent-hover);
        }
    }
    ```

    - Move the existing card hover rule into `.card`:

    ```css
    .card {
        /* Existing declarations */

        &:not(.card--revealed):hover {
            /* Existing hover declarations */
        }
    }
    ```

    - The `&` represents the parent selector. No descendant combinator is inserted between `&` and the pseudo-class.
    - Consider nesting other related selectors where appropriate.
    - Preserve the existing semantic colour tokens and selector specificity.
    - Avoid unnecessary levels of nesting.
    - Verify that hovering, revealing and matching cards still work correctly.

3. Understand and implement CSS transitions.

    ### CSS transitions

    A transition smoothly interpolates an animatable CSS property from its previous value to its new value when a state changes.

    Without a transition, a button's background colour changes immediately when the mouse enters or leaves the button. With a transition, the browser generates intermediate colour values over a specified duration.

    The `transition` shorthand combines the following properties:

    | Property                     | Description                      | Example            |
    | ---------------------------- | -------------------------------- | ------------------ |
    | `transition-property`        | The property to transition       | `background-color` |
    | `transition-duration`        | How long the transition takes    | `150ms`            |
    | `transition-timing-function` | How progress changes over time   | `ease`             |
    | `transition-delay`           | How long to wait before starting | `0ms`              |

    Common timing functions:

    | Timing function | Behaviour                                               |
    | --------------- | ------------------------------------------------------- |
    | `linear`        | Constant progress                                       |
    | `ease`          | Starts slowly, accelerates and slows down               |
    | `ease-in`       | Starts slowly and accelerates                           |
    | `ease-out`      | Starts quickly and slows down                           |
    | `ease-in-out`   | Accelerates from a slow start and slows towards the end |

    ### Motion tokens

    As with colours and spacing, animation durations and timing functions can be centralized using CSS custom properties.
    - Extend the existing `:root` rule in the tokens layer:

    ```css
    --duration-fast: 150ms;
    --duration-normal: 220ms;
    --duration-slow: 300ms;

    --easing-standard: ease;
    --easing-enter: ease-out;
    ```

    ### Transition the button background
    - Create the motion layer at the end of the stylesheet.
    - Add a transition to the button:

    ```css
    @layer motion {
        .button {
            transition: background-color var(--duration-fast)
                var(--easing-standard);
        }
    }
    ```

    - Hover over the New game button and move the mouse away.
    - Observe how the background colour changes smoothly in both directions.

    Define transitions on the base selector rather than only on the hover selector. This ensures that both entering and leaving the hover state are animated.

    ### Transition the card states
    - Extend the motion layer with transitions for the card:

    ```css
    .card {
        transition:
            background-color var(--duration-fast) var(--easing-standard),
            border-color var(--duration-fast) var(--easing-standard),
            transform var(--duration-fast) var(--easing-standard);
    }
    ```

    Multiple transitions are separated by commas. Each property can have its own duration, timing function and delay.
    - Hover over an unrevealed card and observe the background and border transitions.
    - Reveal a card and observe how its appearance changes.
    - Temporarily change `--duration-fast` to `1000ms`.
    - Compare the timing functions `ease` and `linear`.
    - Restore the original values.

    Avoid `transition: all`. Explicitly specify the properties you want to animate.

4. Use CSS transforms.

    ### CSS transforms

    The `transform` property changes the visual presentation of an element without changing its normal layout dimensions.

    Common transform functions include:

    | Function       | Description                      | Example            |
    | -------------- | -------------------------------- | ------------------ |
    | `translateX()` | Move horizontally                | `translateX(10px)` |
    | `translateY()` | Move vertically                  | `translateY(-2px)` |
    | `scale()`      | Increase or decrease visual size | `scale(1.05)`      |
    | `rotate()`     | Rotate an element                | `rotate(5deg)`     |

    For example:
    - `translateY(-2px)` moves an element upwards by two pixels.
    - `scale(0.94)` displays an element at 94% of its original size.
    - `scale(1.08)` displays an element at 108% of its original size.

    Unlike changing margins, padding or dimensions, transforms do not normally cause surrounding elements to be repositioned.

    ### Add a hover movement
    - Extend the existing `.card` rule in the motion layer with a nested hover selector:

    ```css
    .card {
        /* Existing transition declarations */

        &:not(.card--revealed):hover {
            transform: translateY(-2px);
        }
    }
    ```

    - Hover over an unrevealed card.
    - Observe how the card moves upwards and returns to its original position.
    - Notice that the surrounding cards remain in their original positions.
    - Temporarily try `translateY(-5px)` or `scale(1.05)`.
    - Choose a subtle transform for your final design.

5. Understand and implement CSS animations.

    ### CSS animations

    Unlike transitions, animations do not require a change between two property values.

    An animation follows a named timeline defined using `@keyframes`. It can contain multiple intermediate states and starts when the corresponding animation declaration begins to apply or when an animated element becomes visible after `display: none`.

    A keyframe describes the property values at a particular point in the animation timeline.
    - `from` represents 0% of the animation duration.
    - `to` represents 100% of the animation duration.
    - Intermediate percentages define additional keyframes.

    The browser interpolates animatable property values between these keyframes.

    The most important animation properties are:

    | Property                    | Description                                                           |
    | --------------------------- | --------------------------------------------------------------------- |
    | `animation-name`            | Name of the keyframe animation                                        |
    | `animation-duration`        | Duration of one iteration                                             |
    | `animation-timing-function` | Progress between keyframes                                            |
    | `animation-delay`           | Delay before the animation starts                                     |
    | `animation-iteration-count` | Number of repetitions                                                 |
    | `animation-direction`       | Direction of the animation                                            |
    | `animation-fill-mode`       | Whether keyframe styles apply outside the animation's active duration |

    ### Animate the revealed card face

    The game uses the `hidden` attribute to switch between the back and front faces of a card.

    The existing `[hidden]` rule sets `display: none`. An ordinary opacity transition alone cannot smoothly animate an element appearing from `display: none`.

    Instead, we will animate the front face when it becomes visible.
    - Add the following keyframe animation inside the motion layer:

    ```css
    @keyframes reveal-in {
        from {
            opacity: 0;
            transform: scale(0.94);
        }

        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    ```

    The `opacity` property controls the transparency of an element:
    - `0`: completely transparent.
    - `1`: completely opaque.

    The animation combines a change in opacity with a small increase in visual size.
    - Apply the animation to the front face of a revealed card inside the motion layer:

    ```css
    .card--revealed .card__front {
        animation: reveal-in var(--duration-normal) var(--easing-enter);
    }
    ```

    The shorthand defines the animation name, duration and timing function.

    The default iteration count is one and the default delay is zero. No fill mode is required because the final keyframe matches the normal visible appearance of the element.
    - Reveal a card and observe how its answer appears.
    - Find a mismatch and wait until both cards are hidden again.
    - Reveal the same card and verify that the animation replays.
    - Do not modify the existing `[hidden]` rule or the game's behaviour.

6. Animate a successful match.

    A keyframe animation can contain more than two states. This allows us to create effects that cannot be described by a single transition between two values.

    We will create a small bounce effect for the matched marker.
    - Add a second keyframe animation inside the motion layer:

    ```css
    @keyframes match-in {
        0% {
            opacity: 0;
            transform: scale(0.8);
        }

        70% {
            opacity: 1;
            transform: scale(1.08);
        }

        100% {
            opacity: 1;
            transform: scale(1);
        }
    }
    ```

    During this animation, the marker:
    - Starts transparent and smaller than its normal size.
    - Becomes visible and grows slightly beyond its normal size.
    - Returns to its normal size.

    Keyframe percentages describe relative positions within the animation duration. With a duration of `300ms`, the 70% keyframe is reached after `210ms`.
    - Apply the animation to `.card__marker` inside the motion layer:

    ```css
    .card__marker {
        animation: match-in var(--duration-slow) var(--easing-enter);
    }
    ```

    - Find a matching pair and observe the animation.
    - Verify that both markers animate once and remain visible.
    - Temporarily change the intermediate scale to `1.2` and compare the effect.
    - Choose a subtle animation for your final design.
    - Do not animate the marker indefinitely or rely solely on animation to indicate a successful match.

7. Respect reduced-motion preferences.

    Some users experience discomfort or distraction when interfaces contain unnecessary movement.

    The `prefers-reduced-motion` media feature allows CSS to respond to the user's operating system or browser preference for reduced motion.

    Disabling animations must not remove important information or prevent users from interacting with the application.
    - Add the following media query at the end of the motion layer:

    ```css
    @media (prefers-reduced-motion: reduce) {
        .button,
        .card {
            transition: none;
        }

        .card:not(.card--revealed):hover {
            transform: none;
        }

        .card--revealed .card__front,
        .card__marker {
            animation: none;
        }
    }
    ```

    - In Chromium developer tools, open the Rendering panel and emulate `prefers-reduced-motion: reduce`.
    - Alternatively, enable the reduced-motion preference in your operating system.
    - Hover over, reveal and match cards.
    - Verify that movement is disabled while colours, text and state indicators remain visible.
    - Restore the normal motion preference afterwards.

## Check your result

- CSS rules are organised into cascade layers.
- Related selectors use native CSS nesting.
- The existing design token system and pastel colour palette are preserved.
- Animation durations and timing functions use reusable custom properties.
- Hover transitions work in both directions.
- Card transforms do not reposition surrounding cards.
- Revealed card faces and matched markers animate once per appearance.
- Reduced-motion preferences are respected.
- Keyboard accessibility, responsive layout and game behaviour are preserved.
- Only `style.css` changed.

**Reference solution:** `../../solutions/04-memory-architecture-motion/`.
