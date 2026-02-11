const countriesData = {
    Japan: {
        name: "JAPAN",
        emoji: "🇯🇵",
        letters: ["J", "A", "P", "A", "N"],
        games: [
            {
                type: "memory",
                title: "🎴 Crazy Tourist Card Match",
                pairs: ["🍣", "🍣", "🗻", "🗻", "🌸", "🌸", "🚄", "🚄", "🏮", "🏮", "👹", "👹"]
            },
            {
                type: "puzzle",
                title: "🧩 Landmark Jigsaw Puzzle",
                image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=600&h=600&fit=crop",
                funFact: "Mount Fuji is Japan's highest mountain at 3,776 meters and is considered sacred!"
            },
            {
                type: "suitcase",
                title: "🎒 Pack the Silly Suitcase",
                correctItems: [
                    { emoji: "🍣", label: "Sushi" },
                    { emoji: "🥢", label: "Chopsticks" },
                    { emoji: "👘", label: "Kimono" },
                    { emoji: "🌸", label: "Sakura" }
                ],
                wrongItems: [
                    { emoji: "⛄", label: "Snowman" },
                    { emoji: "🏄", label: "Surfboard" },
                    { emoji: "🐧", label: "Penguin" },
                    { emoji: "🥨", label: "Pretzel" }
                ]
            },
            {
                type: "reflex",
                title: "😂 Tourist Reflex Challenge",
                correct: ["🍣", "🍱", "🍜", "🌸", "🗻", "🏮"],
                wrong: ["🍕", "🍔", "🌮", "🧀", "🥨", "🍟"]
            },
            {
                type: "emoji",
                title: "🎭 Emoji Travel Riddle",
                puzzle: "🍣 🗻 🌸 🚄",
                options: ["Japan", "China", "Korea"],
                correct: 0
            }
        ],
        facts: [
            "Japan is an island country in East Asia. The capital city is Tokyo, one of the most modern cities in the world.",
            "It is famous for Mount Fuji, a beautiful snow-capped volcano, and cherry blossoms (sakura) that bloom every spring.",
            "Japanese culture combines modern technology with ancient traditions. People respect nature, history, and each other.",
            "Traditional Japanese food includes sushi, ramen, tempura, and mochi. Green tea is a popular drink.",
            "Japan has many festivals throughout the year. The most famous is Hanami, when people celebrate cherry blossoms.",
            "The country has four main islands: Honshu, Hokkaido, Kyushu, and Shikoku.",
            "Japan experiences all four seasons clearly. Spring brings cherry blossoms, summer is hot, autumn has colorful leaves, and winter can be snowy.",
            "Famous landmarks include ancient temples, modern skyscrapers, the bullet train (Shinkansen), and traditional gardens."
        ],
        vocab: "Arigato (Thank you), Konnichiwa (Hello), Sakura (Cherry blossom), Kawaii (Cute), Shinkansen (Bullet train)",
        profile: {
            location: "Tokyo, Japan",
            weather: "15°C Spring Breezy 🌸",
            vibe: "Land of the Rising Sun: Where ancient temples meet neon lights, and tradition dances with innovation.",
            spots: ["Mount Fuji", "Fushimi Inari Shrine", "Shibuya Crossing", "Osaka Castle", "Kyoto Bamboo Forest"],
            localTip: "Bowing is a sign of respect in Japan. A slight nod when greeting someone shows good manners!"
        }
    }
};


let gameState = {
    currentCountry: null,
    currentStep: 0,
    unlockedLetters: [],
    timer: 30,
    timerInterval: null
};

// UI Elements
const screens = document.querySelectorAll('.screen');
const startBtn = document.getElementById('start-btn');
const planeProgress = document.getElementById('plane-progress');
const progressLine = document.getElementById('progress-line');
const lettersContainer = document.getElementById('letters-container');
const gameContent = document.getElementById('game-content');
const gameTitle = document.getElementById('game-title');
const timerDisplay = document.getElementById('mission-timer');

// Navigation
function showScreen(screenId) {
    screens.forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function startTransition(callback) {
    const overlay = document.getElementById('transition-overlay');
    overlay.style.display = 'flex';
    setTimeout(() => {
        callback();
        setTimeout(() => overlay.style.display = 'none', 800);
    }, 1800);
}

// Start Game
startBtn.addEventListener('click', () => {
    // Always select Japan as the mystery country
    gameState.currentCountry = countriesData.Japan;
    gameState.currentStep = 0;
    gameState.unlockedLetters = [];
    lettersContainer.innerHTML = '';
    document.getElementById('passport-stamps').innerHTML = '';

    startTransition(() => {
        showScreen('game-screen');
        loadNextGame();
    });
});

function loadNextGame() {
    const country = gameState.currentCountry;
    if (gameState.currentStep >= country.games.length) {
        showScreen('decode-screen');
        initDecode();
        return;
    }

    const game = country.games[gameState.currentStep];
    gameTitle.innerText = game.title;
    gameContent.innerHTML = '';
    updateProgress();

    switch (game.type) {
        case 'memory': initMemory(game); break;
        case 'puzzle': initPuzzle(game); break;
        case 'suitcase': initSuitcase(game); break;
        case 'reflex': initReflex(game); break;
        case 'riddle': initRiddle(game); break;
        case 'shuffle': initShuffle(game); break;
        case 'emoji': initEmoji(game); break;
        case 'swipe': initSwipe(game); break;
    }
}

function updateProgress() {
    const pct = (gameState.currentStep / gameState.currentCountry.games.length) * 100;
    progressLine.style.width = `${pct}%`;
    planeProgress.style.left = `${pct}%`;
}

function unlockLetter() {
    const country = gameState.currentCountry;
    const letter = country.letters[gameState.currentStep % country.letters.length];
    gameState.unlockedLetters.push(letter);

    // UI Update
    const slot = document.createElement('div');
    slot.className = 'letter-slot-p';
    slot.innerText = letter;
    lettersContainer.appendChild(slot);

    const stamp = document.createElement('div');
    stamp.className = 'premium-stamp active';
    stamp.innerText = '🗺️';
    document.getElementById('passport-stamps').appendChild(stamp);

    gameState.currentStep++;
    setTimeout(loadNextGame, 1000);
}

// --- Premium Mini Games ---

function initMemory(config) {
    const grid = document.createElement('div');
    grid.className = 'memory-grid';
    const items = [...config.pairs].sort(() => 0.5 - Math.random());
    let flipped = [];

    items.forEach(icon => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `<div class="card-inner"><div class="card-front">?</div><div class="card-back">${icon}</div></div>`;
        card.onclick = () => {
            if (flipped.length < 2 && !card.classList.contains('flipped')) {
                card.classList.add('flipped');
                flipped.push(card);
                if (flipped.length === 2) {
                    if (flipped[0].querySelector('.card-back').innerText === flipped[1].querySelector('.card-back').innerText) {
                        flipped = [];
                        if (grid.querySelectorAll('.flipped').length === config.pairs.length) unlockLetter();
                    } else {
                        setTimeout(() => { flipped.forEach(c => c.classList.remove('flipped')); flipped = []; }, 1000);
                    }
                }
            }
        };
        grid.appendChild(card);
    });
    gameContent.appendChild(grid);
}

function initSwipe(config) {
    const stack = document.createElement('div');
    stack.className = 'tinder-stack';
    let idx = 0;

    function render() {
        if (idx >= config.items.length) { unlockLetter(); return; }
        const item = config.items[idx];
        stack.innerHTML = `
            <div class="swipe-card-premium">
                <div class="card-img">${item.emoji}</div>
                <h3>${item.name}</h3>
                <div class="swipe-actions">
                    <button class="swipe-btn-p dislike">✖</button>
                    <button class="swipe-btn-p like">♥</button>
                </div>
            </div>
        `;
        stack.querySelector('.like').onclick = () => check(true);
        stack.querySelector('.dislike').onclick = () => check(false);
    }

    function check(isLike) {
        if (isLike === config.items[idx].belongs) { idx++; render(); }
        else { stack.querySelector('.swipe-card-premium').classList.add('shake'); setTimeout(() => stack.querySelector('.swipe-card-premium').classList.remove('shake'), 400); }
    }

    render();
    gameContent.appendChild(stack);
}

// Jigsaw Puzzle Game
function initPuzzle(config) {
    const container = document.createElement('div');
    container.className = 'puzzle-container';

    const grid = document.createElement('div');
    grid.className = 'puzzle-grid';

    const bank = document.createElement('div');
    bank.className = 'puzzle-pieces-bank';

    // Create 9 puzzle pieces (3x3 grid)
    const positions = [];
    for (let i = 0; i < 9; i++) {
        positions.push(i);
    }

    // Shuffle positions
    const shuffled = [...positions].sort(() => 0.5 - Math.random());

    // Create grid slots
    for (let i = 0; i < 9; i++) {
        const slot = document.createElement('div');
        slot.className = 'puzzle-slot';
        slot.dataset.position = i;
        grid.appendChild(slot);
    }

    // Create draggable pieces
    shuffled.forEach((pos, idx) => {
        const piece = document.createElement('div');
        piece.className = 'puzzle-piece-draggable';
        piece.draggable = true;
        piece.dataset.correctPosition = pos;

        const row = Math.floor(pos / 3);
        const col = pos % 3;
        piece.style.backgroundImage = `url(${config.image})`;
        piece.style.backgroundPosition = `${-col * 100}% ${-row * 100}%`;

        piece.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('position', piece.dataset.correctPosition);
        });

        bank.appendChild(piece);
    });

    // Handle drop on slots
    grid.querySelectorAll('.puzzle-slot').forEach(slot => {
        slot.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        slot.addEventListener('drop', (e) => {
            e.preventDefault();
            const correctPos = e.dataTransfer.getData('position');

            if (correctPos === slot.dataset.position) {
                const piece = document.createElement('div');
                piece.className = 'puzzle-piece';
                const row = Math.floor(correctPos / 3);
                const col = correctPos % 3;
                piece.style.backgroundImage = `url(${config.image})`;
                piece.style.backgroundPosition = `${-col * 100}% ${-row * 100}%`;
                slot.appendChild(piece);
                slot.classList.add('filled');

                // Remove from bank
                const draggable = [...bank.children].find(p => p.dataset.correctPosition === correctPos);
                if (draggable) draggable.remove();

                // Check if complete
                if (grid.querySelectorAll('.filled').length === 9) {
                    setTimeout(() => {
                        alert(config.funFact);
                        unlockLetter();
                    }, 500);
                }
            }
        });
    });

    container.appendChild(grid);
    container.appendChild(bank);
    gameContent.appendChild(container);
}

// Suitcase Drag & Drop Game
function initSuitcase(config) {
    const container = document.createElement('div');
    container.className = 'suitcase-game';

    const suitcase = document.createElement('div');
    suitcase.className = 'suitcase-drop-zone';

    const itemsContainer = document.createElement('div');
    itemsContainer.className = 'suitcase-items';
    suitcase.appendChild(itemsContainer);

    const bank = document.createElement('div');
    bank.className = 'items-bank';

    let correctCount = 0;
    const allItems = [...config.correctItems, ...config.wrongItems].sort(() => 0.5 - Math.random());

    allItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'draggable-item';
        div.draggable = true;
        div.innerHTML = `
            <div class="item-emoji">${item.emoji}</div>
            <div class="item-label">${item.label}</div>
        `;

        const isCorrect = config.correctItems.some(c => c.emoji === item.emoji);

        div.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('emoji', item.emoji);
            e.dataTransfer.setData('isCorrect', isCorrect);
        });

        bank.appendChild(div);
    });

    suitcase.addEventListener('dragover', (e) => {
        e.preventDefault();
        suitcase.classList.add('drag-over');
    });

    suitcase.addEventListener('dragleave', () => {
        suitcase.classList.remove('drag-over');
    });

    suitcase.addEventListener('drop', (e) => {
        e.preventDefault();
        suitcase.classList.remove('drag-over');

        const emoji = e.dataTransfer.getData('emoji');
        const isCorrect = e.dataTransfer.getData('isCorrect') === 'true';

        if (isCorrect) {
            const item = document.createElement('div');
            item.className = 'suitcase-item';
            item.innerText = emoji;
            itemsContainer.appendChild(item);

            // Remove from bank
            const draggable = [...bank.children].find(d => d.querySelector('.item-emoji').innerText === emoji);
            if (draggable) draggable.remove();

            correctCount++;

            if (correctCount === config.correctItems.length) {
                setTimeout(() => unlockLetter(), 500);
            }
        } else {
            suitcase.classList.add('shake');
            setTimeout(() => suitcase.classList.remove('shake'), 400);
        }
    });

    container.appendChild(suitcase);
    container.appendChild(bank);
    gameContent.appendChild(container);
}

// Simple implementations for others
function initReflex(config) {
    const zone = document.createElement('div');
    zone.style.height = '300px'; zone.style.position = 'relative'; zone.style.width = '100%';
    let count = 0;
    const spawn = setInterval(() => {
        const isGood = Math.random() > 0.4;
        const el = document.createElement('div');
        el.innerText = isGood ? config.correct[0] : config.wrong[0];
        el.style.position = 'absolute'; el.style.top = '0'; el.style.left = Math.random() * 90 + '%';
        el.style.fontSize = '3rem'; el.style.cursor = 'pointer';
        el.onclick = () => { if (isGood) { count++; el.remove(); if (count >= 3) { clearInterval(spawn); unlockLetter(); } } };
        zone.appendChild(el);
        let pos = 0; const fall = setInterval(() => { pos += 5; el.style.top = pos + 'px'; if (pos > 300) { clearInterval(fall); el.remove(); } }, 50);
    }, 1000);
    gameContent.appendChild(zone);
}

function initRiddle(config) {
    const q = config.questions[0];
    const div = document.createElement('div'); div.style.textAlign = 'center';
    div.innerHTML = `<h2>${q.q}</h2>`;
    q.a.forEach((opt, i) => {
        const btn = document.createElement('button'); btn.className = 'btn-primary'; btn.innerText = opt;
        btn.onclick = () => { if (i === q.correct) unlockLetter(); else btn.style.opacity = '0.5'; };
        div.appendChild(btn);
    });
    gameContent.appendChild(div);
}

function initShuffle(config) {
    const div = document.createElement('div'); div.innerHTML = `<p>${config.clue}</p>`;
    config.gates.forEach((g, i) => {
        const btn = document.createElement('button'); btn.className = 'btn-primary'; btn.innerText = g;
        btn.onclick = () => { if (i === config.correct) unlockLetter(); };
        div.appendChild(btn);
    });
    gameContent.appendChild(div);
}

function initEmoji(config) {
    const div = document.createElement('div'); div.style.textAlign = 'center';
    div.innerHTML = `<h1 style="font-size:4rem">${config.puzzle}</h1>`;
    config.options.forEach((opt, i) => {
        const btn = document.createElement('button'); btn.className = 'btn-primary'; btn.innerText = opt;
        btn.onclick = () => { if (i === config.correct) unlockLetter(); };
        div.appendChild(btn);
    });
    gameContent.appendChild(div);
}

// Decode
function initDecode() {
    const area = document.getElementById('shuffle-area');
    area.innerHTML = '';
    [...gameState.unlockedLetters].sort(() => 0.5 - Math.random()).forEach(l => {
        const s = document.createElement('div'); s.className = 'letter-slot'; s.innerText = l;
        area.appendChild(s);
    });
}

document.getElementById('submit-guess').onclick = () => {
    const g = document.getElementById('destination-guess').value.trim().toUpperCase();
    if (g === gameState.currentCountry.name) revealEnd();
    else document.getElementById('guess-hint').innerText = "Mission intel suggests checking the letters again!";
};

function revealEnd() {
    showScreen('result-screen');
    const c = gameState.currentCountry;
    document.getElementById('reveal-country-name').innerText = c.name;
    document.getElementById('reveal-flag').innerText = c.emoji;
    document.getElementById('country-facts').innerHTML = c.facts.map(f => `<p>📍 ${f}</p>`).join('');
    document.getElementById('country-vocab').innerText = c.vocab;

    const widget = document.getElementById('profile-widget');
    widget.innerHTML = `
        <div class="premium-widget">
            <h3 style="margin-bottom:15px; color:var(--deep-blue)">DESTINATION DOSSIER</h3>
            <div class="widget-item-p"><span>Location:</span> <strong>${c.profile.location}</strong></div>
            <div class="widget-item-p"><span>Weather:</span> <strong>${c.profile.weather}</strong></div>
            <div class="widget-spots-p">
                <h5>Must-See Intel:</h5>
                <ul style="list-style:none; padding:10px 0; font-size:0.9rem">
                    ${c.profile.spots.map(s => `<li>• ${s}</li>`).join('')}
                </ul>
            </div>
            <div class="widget-vibe">${c.profile.vibe}</div>
            <p style="margin-top:10px; font-size:0.8rem; font-style:italic">💡 ${c.profile.localTip}</p>
        </div>
    `;
}
