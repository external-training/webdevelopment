(() => {
    document.getElementById('paint-demo')?.remove();

    const container = document.createElement('div');
    container.id = 'paint-demo';
    container.innerHTML = `
        <style>
            #paint-demo {
                position: fixed;
                inset: 0;
                z-index: 2147483647;
                background: #f5f5f5;
                color: #222;
                padding: 20px;
                overflow: auto;
                font: 16px system-ui, sans-serif;
            }
            #paint-demo button {
                padding: 12px 20px;
                margin: 5px;
                cursor: pointer;
                font-size: 16px;
            }
            #paint-demo .boxes {
                display: flex;
                flex-wrap: wrap;
                gap: 20px;
                padding: 20px;
            }
            #paint-demo .box {
                position: relative;
                width: 65px;
                height: 65px;
                border-radius: 8px;
                background: steelblue;
            }
            /* Animate the shadow itself. */
            #paint-demo .slow .box {
                animation: paintPulse 1s infinite alternate;
            }
            @keyframes paintPulse {
                from { box-shadow: 0 0 30px 10px transparent; }
                to { box-shadow: 0 0 30px 10px steelblue; }
            }
            /* Animate only the opacity of a fixed shadow. */
            #paint-demo .fast .box::after {
                content: "";
                position: absolute;
                inset: 0;
                border-radius: inherit;
                box-shadow: 0 0 30px 10px steelblue;
                pointer-events: none;
                will-change: opacity;
                animation: opacityPulse 1s infinite alternate;
            }
            @keyframes opacityPulse {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        </style>
        <h1>Paint Performance Demo</h1>
        <button id="slow">Paint (box-shadow)</button>
        <button id="fast">Composite (opacity)</button>
        <button id="stop">Stop</button>
        <button id="close">Close</button>
        <h2 id="result">300 boxes – ready</h2>
        <div class="boxes"></div>
    `;
    document.body.appendChild(container);
    const grid = container.querySelector('.boxes');
    const result = container.querySelector('#result');
    grid.innerHTML = '<div class="box"></div>'.repeat(300);

    container.querySelector('#slow').onclick = () => {
        grid.className = 'boxes slow';
        result.textContent = 'Paint: box-shadow animation';
    };
    container.querySelector('#fast').onclick = () => {
        grid.className = 'boxes fast';
        result.textContent = 'Composite: opacity animation';
    };
    container.querySelector('#stop').onclick = () => {
        grid.className = 'boxes';
        result.textContent = 'Animation stopped';
    };
    container.querySelector('#close').onclick = () => {
        container.remove();
    };
})();
