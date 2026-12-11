// Provided game logic. No changes are needed for the CSS exercise.
const pairs = [
    ['HTML', 'Markup language'],
    ['CSS', 'Style sheet language'],
    ['DOM', 'Document Object Model'],
    ['<p>', 'Paragraph'],
    ['<img>', 'Embeds an image'],
    ['<ul>', 'Unordered list']
];

const board = document.querySelector('#board');
const template = document.querySelector('#card-template');
const pairsDisplay = document.querySelector('#pairs');
const attemptsDisplay = document.querySelector('#attempts');
const status = document.querySelector('#status');
const restart = document.querySelector('#restart');

let selected = [];
let matched = 0;
let attempts = 0;
let locked = false;
let mismatchTimer;

// Fisher–Yates shuffle.
function shuffle(cards) {
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
}

function updateStats() {
    pairsDisplay.textContent = `${matched} / ${pairs.length}`;
    attemptsDisplay.textContent = attempts;
}

function setRevealed(card, revealed) {
    card.classList.toggle('card--revealed', revealed);
    card.querySelector('.card__back').hidden = revealed;
    card.querySelector('.card__front').hidden = !revealed;
    card.setAttribute('aria-label', revealed
        ? `Card ${card.dataset.position}: ${card.dataset.label}`
        : `Card ${card.dataset.position}: hidden`);
}

function reveal(card) {
    if (locked || card.classList.contains('card--revealed')) return;

    setRevealed(card, true);
    selected.push(card);

    if (selected.length === 1) {
        status.textContent = `Revealed: ${card.dataset.label}. Choose another card.`;
        return;
    }

    attempts++;
    const [first, second] = selected;
    if (first.dataset.pair === second.dataset.pair) {
        for (const item of selected) {
            item.classList.add('card--matched');
            item.querySelector('.card__marker').hidden = false;
            item.setAttribute('aria-disabled', 'true');
            item.setAttribute('aria-label', `Card ${item.dataset.position}: ${item.dataset.label}, matched`);
        }
        matched++;
        selected = [];
        status.textContent = matched === pairs.length
            ? `Well done! You found all ${matched} pairs in ${attempts} attempts.`
            : 'Match found! Choose two more cards.';
    } else {
        locked = true;
        first.classList.add('card--mismatch');
        second.classList.add('card--mismatch');
        status.textContent = `No match: ${first.dataset.label} / ${second.dataset.label}. Try again.`;
        mismatchTimer = setTimeout(() => {
            for (const item of selected) {
                item.classList.remove('card--mismatch');
                setRevealed(item, false);
            }
            selected = [];
            locked = false;
            status.textContent = 'Choose two cards.';
        }, 1200);
    }
    updateStats();
}

function newGame() {
    clearTimeout(mismatchTimer);
    selected = [];
    matched = 0;
    attempts = 0;
    locked = false;
    board.replaceChildren();

    const deck = shuffle(pairs.flatMap((pair, id) =>
        pair.map(label => ({ id, label }))));

    deck.forEach(({ id, label }, index) => {
        const card = template.content.firstElementChild.cloneNode(true);
        card.dataset.pair = id;
        card.dataset.label = label;
        card.dataset.position = index + 1;
        card.querySelector('.card__front').textContent = label;
        setRevealed(card, false);
        card.addEventListener('click', () => reveal(card));
        board.append(card);
    });
    updateStats();
    status.textContent = 'Choose two cards.';
}

restart.addEventListener('click', newGame);
newGame();
