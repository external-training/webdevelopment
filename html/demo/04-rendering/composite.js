(() => {
    document.getElementById('composite-demo')?.remove();

    const container = document.createElement('div');
    container.id = 'composite-demo';
    container.innerHTML = `
        <style>
            #composite-demo {
                position: fixed;
                inset: 0;
                z-index: 2147483647;
                background: #f5f5f5;
                color: #222;
                padding: 20px;
                overflow: hidden;
                font: 16px system-ui, sans-serif;
            }
            #composite-demo button {
                padding: 12px 20px;
                margin: 5px;
                cursor: pointer;
                font-size: 16px;
            }
            #composite-demo .stage {
                position: relative;
                height: 65vh;
                overflow: hidden;
                background: #ddd;
                border-radius: 8px;
            }
            #composite-demo .tiles {
                position: absolute;
                inset: 0;
            }
            #composite-demo .tile {
                position: absolute;
                width: 400px;
                height: 400px;
                opacity: 0.15;
                border-radius: 20px;
                border: 2px solid rgba(0,0,0,0.3);
            }
            /* Animate each element individually. */
            #composite-demo .slow .tile {
                will-change: transform;
                animation: compositeMove 1s infinite alternate ease-in-out;
            }
            /* Animate only the container. */
            #composite-demo .fast {
                will-change: transform;
                animation: compositeMove 1s infinite alternate ease-in-out;
            }
            @keyframes compositeMove {
                from { transform: translateX(0); }
                to { transform: translateX(150px); }
            }
        </style>
        <h1>Composite Performance Demo</h1>
        <button id="slow">Individual Layers</button>
        <button id="fast">Shared Layer</button>
        <button id="stop">Stop</button>
        <button id="close">Close</button>
        <p>
            <label for="count">Number of elements:</label>
            <input id="count" type="range" min="10" max="300" step="10" value="200">
            <strong id="count-label">200</strong>
        </p>
        <h2 id="result">Ready</h2>
        <div class="stage">
            <div class="tiles"></div>
        </div>
    `;
    document.body.appendChild(container);
    const tiles = container.querySelector('.tiles');
    const result = container.querySelector('#result');
    const count = container.querySelector('#count');
    const countLabel = container.querySelector('#count-label');

    // Create overlapping, semi-transparent elements.
    function createTiles(amount) {
        tiles.innerHTML = '';
        const fragment = document.createDocumentFragment();
        for (let i = 0; i < amount; i++) {
            const tile = document.createElement('div');
            tile.className = 'tile';
            tile.style.left = `${(i * 37) % 350}px`;
            tile.style.top = `${(i * 23) % 180}px`;
            tile.style.background = `
                linear-gradient(
                    135deg,
                    hsl(${i * 17 % 360}, 80%, 40%),
                    hsl(${(i * 17 + 90) % 360}, 80%, 60%)
                )
            `;
            fragment.appendChild(tile);
        }
        tiles.appendChild(fragment);
        countLabel.textContent = amount;
    }
    createTiles(Number(count.value));

    container.querySelector('#slow').onclick = () => {
        tiles.className = 'tiles slow';
        result.textContent = `${count.value} individually animated elements`;
    };
    container.querySelector('#fast').onclick = () => {
        tiles.className = 'tiles fast';
        result.textContent = `${count.value} elements animated together`;
    };
    count.oninput = () => {
        tiles.className = 'tiles';
        createTiles(Number(count.value));
        result.textContent = 'Ready';
    };
    container.querySelector('#stop').onclick = () => {
        tiles.className = 'tiles';
        result.textContent = 'Animation stopped';
    };
    container.querySelector('#close').onclick = () => {
        container.remove();
    };
})();
