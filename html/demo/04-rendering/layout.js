(() => {
    document.getElementById('layout-demo')?.remove();

    const container = document.createElement('div');
    container.id = 'layout-demo';
    container.innerHTML = `
        <style>
            #layout-demo {
                position: fixed;
                inset: 0;
                z-index: 2147483647;
                background: #f5f5f5;
                color: #222;
                padding: 20px;
                overflow: auto;
                font: 16px system-ui, sans-serif;
            }
            #layout-demo button {
                padding: 12px 20px;
                margin: 5px;
                cursor: pointer;
                font-size: 16px;
            }
            #layout-demo .boxes {
                display: flex;
                flex-wrap: wrap;
                gap: 4px;
                margin-top: 20px;
            }
            #layout-demo .box {
                width: 30px;
                height: 20px;
                background: steelblue;
                border-radius: 3px;
                box-sizing: border-box;
            }
        </style>
        <h1>Layout Thrashing Demo</h1>
        <button id="slow">Layout Thrashing</button>
        <button id="fast">Optimized</button>
        <button id="reset">Reset</button>
        <button id="close">Close</button>
        <h2 id="result">2,000 boxes – ready</h2>
        <div class="boxes"></div>
    `;
    document.body.appendChild(container);
    const grid = container.querySelector('.boxes');
    grid.innerHTML = '<div class="box"></div>'.repeat(2000);
    const boxes = [...grid.children];
    const result = container.querySelector('#result');

    // Alternate layout reads and writes.
    container.querySelector('#slow').onclick = () => {
        const start = performance.now();
        boxes.forEach(box => {
            const width = box.offsetWidth;
            box.style.width = `${width + 1}px`;
        });
        // Force the final layout calculation.
        void grid.offsetHeight;
        const duration = performance.now() - start;
        result.textContent = `Layout Thrashing: ${duration.toFixed(2)} ms`;
    };

    // Batch all reads before all writes.
    container.querySelector('#fast').onclick = () => {
        const start = performance.now();
        const widths = boxes.map(box => box.offsetWidth);
        boxes.forEach((box, i) => {
            box.style.width = `${widths[i] + 1}px`;
        });
        void grid.offsetHeight;
        const duration = performance.now() - start;
        result.textContent = `Optimized: ${duration.toFixed(2)} ms`;
    };
    container.querySelector('#reset').onclick = () => {
        boxes.forEach(box => {
            box.style.width = '30px';
        });
        void grid.offsetHeight;
        result.textContent = '2,000 boxes – ready';
    };
    container.querySelector('#close').onclick = () => {
        container.remove();
    };
})();
