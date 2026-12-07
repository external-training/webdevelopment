# Demo 04 — Rendering Performance in DevTools

- **Topic: Starting point**
  - **Open the demo page**
    - Serve the repository root with Live Server (port `5500`).
    - Open `http://localhost:5500/html/demo/04-rendering/index.html`.
    - Open DevTools → Console. Use Chromium-based DevTools for the following recordings.
  - **Run each script manually**
    - Open the corresponding script link in a new tab and copy the entire source.
    - Return to the demo page, paste into the Console and execute.
    - Close each demo before starting the next. Reload the page if necessary.

- **Topic: Layout thrashing** ([layout.js](layout.js))
  - **Run the script and compare the two implementations**
    - Ask: What happens when layout reads and writes alternate?
    - Click **Reset**. Record in Performance, click **Layout Thrashing** once, wait for completion and stop recording.
    - Note the displayed duration and inspect repeated Layout events on the main thread.
    - Click **Reset**. Repeat the recording with **Optimized** at the same viewport size.
    - Observe: Batching reads before writes normally reduces forced synchronous layouts and elapsed time.
    - Why: Reading `offsetWidth` after invalidating geometry can force the browser to calculate layout immediately.
    - The displayed duration includes JavaScript and forced layout, not the complete rendering or presentation time.
  - **Finish the comparison**
    - Click **Close**.

- **Topic: Paint performance** ([paint.js](paint.js))
  - **Run the script and compare the animations**
    - Open DevTools → More tools → Rendering; enable **Paint flashing**.
    - Click **Paint (box-shadow)**; observe the visible boxes and record several seconds in Performance after the animation starts.
    - Click **Stop**. Click **Composite (opacity)**; allow the initial rendering to settle, then record the same duration.
    - Observe: Animating the shadow can repeatedly repaint visible pixels; animating the opacity of a fixed shadow can avoid repeated painting when composited.
    - Why: The optimized version animates a pseudo-element with a pre-existing shadow rather than recalculating the shadow each frame.
  - **Finish the comparison**
    - Click **Stop**, disable Paint flashing and click **Close**.

- **Topic: Composite performance** ([composite.js](composite.js))
  - **Run the script and compare the animation strategies**
    - Leave the slider at 200 elements. Click **Individual Layers** and open DevTools → More tools → Layers (if available).
    - Inspect the layer tree and record several seconds in Performance after the animation starts.
    - Click **Stop**, then **Shared Layer**. Inspect the layer tree and record the same duration after initial rendering settles.
    - Ask: Can an animation be expensive even when it avoids repeated layout and paint?
    - Observe: Compare layer counts, frame timings and compositor activity where available. Individually animated overlapping elements can increase compositing and memory costs.
    - Why: All tiles move together; animating the parent can reduce the number of independently animated layers.
  - **Repeat with different element counts**
    - Move the slider to 300 (this stops the animation) and repeat both recordings with the same count and viewport.
    - Click **Stop**, then **Close**.

- **Topic: Key observation**
  - **Compare the traces rather than relying on a fixed speedup**
    - Layer promotion, rasterization, paint flashing and exact trace events depend on the browser, hardware and viewport.
    - `will-change` is a hint, not a guarantee of a separate layer; excessive layer promotion can itself be costly.
