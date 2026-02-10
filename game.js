// ==================== CONFIGURAÇÕES ====================
const TILE_SIZE = 64;
const CANVAS_WIDTH = 1600;
const CANVAS_HEIGHT = 900;
const TILES_X = Math.floor(CANVAS_WIDTH / TILE_SIZE);
const TILES_Y = Math.floor(CANVAS_HEIGHT / TILE_SIZE);

// ==================== DADOS DOS ANIMAIS ====================
const ANIMAL_DATABASE = {
    leao: {
        name: 'LEAO',
        sprite: '🦁',
        type: 'normal',
        baseStats: { hp: 45, attack: 52, defense: 43, speed: 65 },
        skills: [
            { name: 'RUGIDO', power: 40, type: 'normal' },
            { name: 'MORDIDA', power: 60, type: 'normal' }
        ],
        evolution: { level: 16, into: 'leao_alpha' }
    },
    leao_alpha: {
        name: 'LEAO ALPHA',
        sprite: '🦁',
        type: 'normal',
        baseStats: { hp: 65, attack: 82, defense: 58, speed: 80 },
        skills: [
            { name: 'RUGIDO', power: 40, type: 'normal' },
            { name: 'MORDIDA', power: 60, type: 'normal' },
            { name: 'GARRA FORTE', power: 85, type: 'normal' }
        ]
    },
    lobo: {
        name: 'LOBO',
        sprite: '🐺',
        type: 'normal',
        baseStats: { hp: 42, attack: 49, defense: 45, speed: 70 },
        skills: [
            { name: 'UIVO', power: 35, type: 'normal' },
            { name: 'INVESTIDA', power: 55, type: 'normal' }
        ],
        evolution: { level: 16, into: 'lobo_alpha' }
    },
    lobo_alpha: {
        name: 'LOBO ALPHA',
        sprite: '🐺',
        type: 'normal',
        baseStats: { hp: 62, attack: 79, defense: 60, speed: 85 },
        skills: [
            { name: 'UIVO', power: 35, type: 'normal' },
            { name: 'INVESTIDA', power: 55, type: 'normal' },
            { name: 'CACADA', power: 80, type: 'normal' }
        ]
    },
    tigre: {
        name: 'TIGRE',
        sprite: '🐅',
        type: 'lutador',
        baseStats: { hp: 44, attack: 58, defense: 40, speed: 68 },
        skills: [
            { name: 'ARRANHAR', power: 40, type: 'normal' },
            { name: 'GOLPE DUPLO', power: 65, type: 'lutador' }
        ],
        evolution: { level: 18, into: 'tigre_branco' }
    },
    tigre_branco: {
        name: 'TIGRE BRANCO',
        sprite: '🐅',
        type: 'lutador',
        baseStats: { hp: 64, attack: 88, defense: 55, speed: 83 },
        skills: [
            { name: 'ARRANHAR', power: 40, type: 'normal' },
            { name: 'GOLPE DUPLO', power: 65, type: 'lutador' },
            { name: 'FURIA', power: 90, type: 'lutador' }
        ]
    },
    aguia: {
        name: 'AGUIA',
        sprite: '🦅',
        type: 'voador',
        baseStats: { hp: 40, attack: 45, defense: 40, speed: 75 },
        skills: [
            { name: 'BICADA', power: 35, type: 'voador' },
            { name: 'MERGULHO', power: 60, type: 'voador' }
        ],
        evolution: { level: 18, into: 'aguia_real' }
    },
    aguia_real: {
        name: 'AGUIA REAL',
        sprite: '🦅',
        type: 'voador',
        baseStats: { hp: 60, attack: 75, defense: 55, speed: 95 },
        skills: [
            { name: 'BICADA', power: 35, type: 'voador' },
            { name: 'MERGULHO', power: 60, type: 'voador' },
            { name: 'VOO RASANTE', power: 85, type: 'voador' }
        ]
    },
    cobra: {
        name: 'COBRA',
        sprite: '🐍',
        type: 'venenoso',
        baseStats: { hp: 35, attack: 60, defense: 44, speed: 55 },
        skills: [
            { name: 'VENENO', power: 45, type: 'venenoso' },
            { name: 'CONSTRICAO', power: 50, type: 'normal' }
        ],
        evolution: { level: 20, into: 'jiboia' }
    },
    urso: {
        name: 'URSO',
        sprite: '🐻',
        type: 'normal',
        baseStats: { hp: 60, attack: 65, defense: 50, speed: 40 },
        skills: [
            { name: 'ARRANHAO', power: 40, type: 'normal' },
            { name: 'ABRACO', power: 70, type: 'normal' }
        ]
    },
    gorila: {
        name: 'GORILA',
        sprite: '🦍',
        type: 'lutador',
        baseStats: { hp: 65, attack: 70, defense: 55, speed: 60 },
        skills: [
            { name: 'SOCO', power: 50, type: 'lutador' },
            { name: 'KONG', power: 75, type: 'lutador' }
        ]
    }
};

// ==================== MAPA ====================
// 0 = grama, 1 = água, 2 = árvore, 3 = caminho, 4 = flores, 5 = grama escura
const WORLD_MAP = [
    [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
    [2,0,0,0,5,0,3,3,3,3,3,0,0,0,0,0,5,0,0,0,4,0,0,0,2],
    [2,0,4,0,0,0,3,0,0,0,3,0,0,1,1,0,0,0,0,0,0,0,4,0,2],
    [2,0,0,0,5,0,3,0,4,0,3,0,1,1,1,1,0,5,0,0,0,4,0,0,2],
    [2,0,0,4,0,0,3,0,0,0,3,0,1,1,1,1,1,0,0,5,0,0,0,0,2],
    [2,3,3,3,3,3,3,3,3,3,3,3,1,1,1,1,1,3,3,3,3,3,3,3,2],
    [2,0,0,0,5,0,3,0,0,0,0,0,1,1,1,1,1,0,0,0,5,0,0,0,2],
    [2,0,4,0,0,0,3,0,4,0,0,1,1,1,1,1,0,0,0,4,0,0,4,0,2],
    [2,0,0,0,0,5,3,0,0,0,1,1,1,1,0,0,0,5,0,0,0,0,0,0,2],
    [2,0,0,4,0,0,3,3,3,3,1,1,1,0,0,5,0,0,4,0,0,5,0,0,2],
    [2,0,5,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,5,2],
    [2,0,0,0,4,0,3,3,3,3,3,3,3,3,3,0,4,0,5,0,4,0,0,0,2],
    [2,0,0,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,0,2],
    [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2]
];

const TILE_COLORS = {
    0: '#78c850', // grama clara
    1: '#4a90e2', // água
    2: '#5d4e37', // árvore
    3: '#f4d03f', // caminho
    4: '#ff69b4', // flores
    5: '#5fa640'  // grama escura
};

const WALKABLE = [0, 3, 4, 5]; // Tiles que podem andar
const GRASS = [0, 4, 5]; // Tiles que podem ter encontros

// ==================== GAME STATE ====================
let gameState = {
    player: {
        name: 'RED',
        x: 3,
        y: 1,
        direction: 'down', // up, down, left, right
        money: 500,
        wins: 0,
        team: [],
        inventory: {
            pokeball: 3,
            potion: 2,
            food: 1
        }
    },
    currentScreen: 'start-screen',
    battle: null,
    menuOpen: false,
    isMoving: false,
    stepCounter: 0,
    animFrame: 0
};

// ==================== CANVAS & RENDERING ====================
let canvas, ctx;

function initCanvas() {
    canvas = document.getElementById('game-canvas');
    if (!canvas) return;
    
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
}

function drawMap() {
    // Desenhar tiles
    for (let y = 0; y < WORLD_MAP.length; y++) {
        for (let x = 0; x < WORLD_MAP[y].length; x++) {
            const tile = WORLD_MAP[y][x];
            const baseColor = TILE_COLORS[tile];
            
            // Gradiente sutil para cada tile
            const gradient = ctx.createLinearGradient(
                x * TILE_SIZE, y * TILE_SIZE,
                x * TILE_SIZE, (y + 1) * TILE_SIZE
            );
            
            if (tile === 1) {
                // Água com gradiente azul
                gradient.addColorStop(0, '#5dade2');
                gradient.addColorStop(1, '#3498db');
            } else if (tile === 2) {
                // Árvore com gradiente marrom
                gradient.addColorStop(0, '#6d5d4b');
                gradient.addColorStop(1, '#4e3d2e');
            } else if (tile === 3) {
                // Caminho com gradiente amarelo
                gradient.addColorStop(0, '#f9e79f');
                gradient.addColorStop(1, '#f4d03f');
            } else {
                gradient.addColorStop(0, baseColor);
                gradient.addColorStop(1, shadeColor(baseColor, -20));
            }
            
            ctx.fillStyle = gradient;
            ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
            
            // Borda dos tiles
            ctx.strokeStyle = 'rgba(0,0,0,0.08)';
            ctx.lineWidth = 2;
            ctx.strokeRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
            
            // Decoração detalhada
            if (tile === 0 || tile === 5) {
                // Grama - detalhes mais elaborados
                ctx.fillStyle = shadeColor(baseColor, -30);
                const grassCount = 8;
                for (let i = 0; i < grassCount; i++) {
                    const gx = x * TILE_SIZE + (i % 4) * 16 + 4;
                    const gy = y * TILE_SIZE + Math.floor(i / 4) * 32 + 8;
                    ctx.fillRect(gx, gy, 6, 12);
                    ctx.fillRect(gx + 2, gy - 4, 2, 6);
                }
            } else if (tile === 1) {
                // Água - ondulações animadas
                ctx.fillStyle = 'rgba(255,255,255,0.2)';
                const wave1 = Math.sin(Date.now() / 500 + x + y) * 4;
                const wave2 = Math.cos(Date.now() / 700 + x - y) * 4;
                ctx.fillRect(x * TILE_SIZE + 8 + wave1, y * TILE_SIZE + 16, TILE_SIZE - 16, 4);
                ctx.fillRect(x * TILE_SIZE + 12 + wave2, y * TILE_SIZE + 40, TILE_SIZE - 24, 4);
            } else if (tile === 2) {
                // Árvore - copa e tronco
                // Tronco
                ctx.fillStyle = '#3d2817';
                ctx.fillRect(x * TILE_SIZE + 24, y * TILE_SIZE + 32, 16, 24);
                // Copa
                ctx.fillStyle = '#2d5016';
                ctx.beginPath();
                ctx.arc(x * TILE_SIZE + 32, y * TILE_SIZE + 28, 24, 0, Math.PI * 2);
                ctx.fill();
                // Sombra
                ctx.fillStyle = 'rgba(0,0,0,0.3)';
                ctx.beginPath();
                ctx.ellipse(x * TILE_SIZE + 32, y * TILE_SIZE + 56, 20, 8, 0, 0, Math.PI * 2);
                ctx.fill();
            } else if (tile === 4) {
                // Flores - múltiplas coloridas
                const flowerPositions = [
                    [16, 16], [48, 16], [16, 48], [48, 48], [32, 32]
                ];
                const flowerColors = ['#ff1493', '#ff69b4', '#ff1493', '#ff69b4', '#ff1493'];
                flowerPositions.forEach((pos, i) => {
                    ctx.fillStyle = flowerColors[i];
                    ctx.beginPath();
                    ctx.arc(x * TILE_SIZE + pos[0], y * TILE_SIZE + pos[1], 4, 0, Math.PI * 2);
                    ctx.fill();
                    // Pétalas
                    for (let p = 0; p < 6; p++) {
                        const angle = (p * Math.PI * 2) / 6;
                        const px = x * TILE_SIZE + pos[0] + Math.cos(angle) * 6;
                        const py = y * TILE_SIZE + pos[1] + Math.sin(angle) * 6;
                        ctx.beginPath();
                        ctx.arc(px, py, 3, 0, Math.PI * 2);
                        ctx.fill();
                    }
                });
            } else if (tile === 3) {
                // Caminho - texturas de pedrinhas
                ctx.fillStyle = 'rgba(0,0,0,0.05)';
                for (let i = 0; i < 20; i++) {
                    const px = x * TILE_SIZE + (Math.random() * TILE_SIZE);
                    const py = y * TILE_SIZE + (Math.random() * TILE_SIZE);
                    ctx.fillRect(px, py, 2, 2);
                }
            }
        }
    }
}

function shadeColor(color, percent) {
    const num = parseInt(color.replace('#',''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 +
        (G<255?G<1?0:G:255)*0x100 + (B<255?B<1?0:B:255))
        .toString(16).slice(1);
}

function drawPlayer() {
    const px = gameState.player.x * TILE_SIZE;
    const py = gameState.player.y * TILE_SIZE;
    
    // Sombra mais elaborada
    const shadowGradient = ctx.createRadialGradient(
        px + TILE_SIZE/2, py + TILE_SIZE - 10,
        0,
        px + TILE_SIZE/2, py + TILE_SIZE - 10,
        25
    );
    shadowGradient.addColorStop(0, 'rgba(0,0,0,0.4)');
    shadowGradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shadowGradient;
    ctx.beginPath();
    ctx.ellipse(px + TILE_SIZE/2, py + TILE_SIZE - 10, 20, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Corpo do personagem com outline
    const bodyY = gameState.isMoving ? py + 14 + Math.sin(gameState.animFrame) * 2 : py + 14;
    
    // Outline preto
    ctx.fillStyle = '#000';
    ctx.fillRect(px + 17, bodyY - 1, 30, 34);
    
    // Corpo vermelho
    const bodyGradient = ctx.createLinearGradient(px + 18, bodyY, px + 18, bodyY + 32);
    bodyGradient.addColorStop(0, '#ff3333');
    bodyGradient.addColorStop(1, '#cc0000');
    ctx.fillStyle = bodyGradient;
    ctx.fillRect(px + 18, bodyY, 28, 32);
    
    // Botões da camisa
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px + 30, bodyY + 8, 4, 4);
    ctx.fillRect(px + 30, bodyY + 18, 4, 4);
    
    // Outline da cabeça
    ctx.fillStyle = '#000';
    ctx.fillRect(px + 21, py + 5, 22, 20);
    
    // Cabeça
    const headGradient = ctx.createLinearGradient(px + 22, py + 6, px + 22, py + 24);
    headGradient.addColorStop(0, '#ffd4a3');
    headGradient.addColorStop(1, '#ffb380');
    ctx.fillStyle = headGradient;
    ctx.fillRect(px + 22, py + 6, 20, 18);
    
    // Olhos
    ctx.fillStyle = '#000';
    ctx.fillRect(px + 26, py + 12, 4, 4);
    ctx.fillRect(px + 34, py + 12, 4, 4);
    
    // Brilho nos olhos
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px + 27, py + 13, 2, 2);
    ctx.fillRect(px + 35, py + 13, 2, 2);
    
    // Boca
    ctx.fillStyle = '#000';
    ctx.fillRect(px + 28, py + 19, 8, 2);
    
    // Boné outline
    ctx.fillStyle = '#000';
    ctx.fillRect(px + 17, py + 1, 30, 9);
    
    // Boné
    const capGradient = ctx.createLinearGradient(px + 18, py + 2, px + 18, py + 8);
    capGradient.addColorStop(0, '#ff3333');
    capGradient.addColorStop(1, '#cc0000');
    ctx.fillStyle = capGradient;
    ctx.fillRect(px + 18, py + 2, 28, 7);
    
    // Logo do boné
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px + 30, py + 4, 4, 4);
    
    // Pernas com animação de caminhada
    const legOffset = gameState.isMoving ? Math.sin(gameState.animFrame) * 4 : 0;
    
    // Outline pernas
    ctx.fillStyle = '#000';
    ctx.fillRect(px + 17, py + 45, 12, 16);
    ctx.fillRect(px + 35, py + 45 + legOffset, 12, 16);
    
    // Pernas azuis
    const legGradient = ctx.createLinearGradient(px + 18, py + 46, px + 18, py + 60);
    legGradient.addColorStop(0, '#3366ff');
    legGradient.addColorStop(1, '#0033cc');
    ctx.fillStyle = legGradient;
    ctx.fillRect(px + 18, py + 46, 10, 14);
    ctx.fillRect(px + 36, py + 46 + legOffset, 10, 14);
    
    // Sapatos
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(px + 16, py + 60, 12, 4);
    ctx.fillRect(px + 36, py + 60 + legOffset, 12, 4);
}

function render() {
    if (!ctx) return;
    
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    drawMap();
    drawPlayer();
    
    if (gameState.isMoving) {
        gameState.animFrame += 0.3;
    }
    
    requestAnimationFrame(render);
}

// ==================== MOVIMENTO ====================
function canWalkOn(x, y) {
    if (y < 0 || y >= WORLD_MAP.length || x < 0 || x >= WORLD_MAP[0].length) {
        return false;
    }
    return WALKABLE.includes(WORLD_MAP[y][x]);
}

function movePlayer(dx, dy) {
    if (gameState.isMoving || gameState.menuOpen) return;
    
    const newX = gameState.player.x + dx;
    const newY = gameState.player.y + dy;
    
    // Atualizar direção
    if (dy < 0) gameState.player.direction = 'up';
    if (dy > 0) gameState.player.direction = 'down';
    if (dx < 0) gameState.player.direction = 'left';
    if (dx > 0) gameState.player.direction = 'right';
    
    if (canWalkOn(newX, newY)) {
        gameState.isMoving = true;
        gameState.player.x = newX;
        gameState.player.y = newY;
        gameState.stepCounter++;
        
        setTimeout(() => {
            gameState.isMoving = false;
            checkRandomEncounter();
        }, 300);
    }
}

function checkRandomEncounter() {
    const currentTile = WORLD_MAP[gameState.player.y][gameState.player.x];
    
    if (GRASS.includes(currentTile) && gameState.stepCounter >= 3) {
        if (Math.random() < 0.15) { // 15% chance
            gameState.stepCounter = 0;
            startBattle();
        }
    }
}

// ==================== UTILITÁRIOS ====================
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.add('active');
        gameState.currentScreen = screenId;
    }
}

function createAnimal(speciesId, level = 5) {
    const species = ANIMAL_DATABASE[speciesId];
    return {
        id: Date.now() + Math.random(),
        species: speciesId,
        name: species.name,
        sprite: species.sprite,
        type: species.type,
        level: level,
        xp: 0,
        xpToNext: level * 20,
        hp: Math.floor(species.baseStats.hp + (level * 2)),
        maxHp: Math.floor(species.baseStats.hp + (level * 2)),
        attack: Math.floor(species.baseStats.attack + (level * 1.5)),
        defense: Math.floor(species.baseStats.defense + (level * 1.5)),
        speed: Math.floor(species.baseStats.speed + (level * 1.5)),
        skills: [...species.skills],
        evolution: species.evolution ? { ...species.evolution } : null
    };
}

function calculateDamage(attacker, defender, skillPower) {
    const baseDamage = Math.floor(((attacker.attack * skillPower) / defender.defense) / 5);
    const randomFactor = 0.85 + Math.random() * 0.15;
    return Math.max(1, Math.floor(baseDamage * randomFactor));
}

function gainXP(animal, amount) {
    animal.xp += amount;
    while (animal.xp >= animal.xpToNext) {
        animal.xp -= animal.xpToNext;
        levelUp(animal);
    }
}

function levelUp(animal) {
    animal.level++;
    animal.xpToNext = animal.level * 20;
    
    const species = ANIMAL_DATABASE[animal.species];
    animal.maxHp = Math.floor(species.baseStats.hp + (animal.level * 2));
    animal.attack = Math.floor(species.baseStats.attack + (animal.level * 1.5));
    animal.defense = Math.floor(species.baseStats.defense + (animal.level * 1.5));
    animal.speed = Math.floor(species.baseStats.speed + (animal.level * 1.5));
    animal.hp = animal.maxHp;
    
    setBattleMessage(`${animal.name} subiu para nivel ${animal.level}!`);
    
    if (animal.evolution && animal.level >= animal.evolution.level) {
        setTimeout(() => evolveAnimal(animal), 1500);
    }
}

function evolveAnimal(animal) {
    const newSpeciesId = animal.evolution.into;
    const newSpecies = ANIMAL_DATABASE[newSpeciesId];
    
    animal.species = newSpeciesId;
    animal.name = newSpecies.name;
    animal.sprite = newSpecies.sprite;
    animal.type = newSpecies.type;
    animal.skills = [...newSpecies.skills];
    animal.evolution = newSpecies.evolution ? { ...newSpecies.evolution } : null;
    
    animal.maxHp = Math.floor(newSpecies.baseStats.hp + (animal.level * 2));
    animal.attack = Math.floor(newSpecies.baseStats.attack + (animal.level * 1.5));
    animal.defense = Math.floor(newSpecies.baseStats.defense + (animal.level * 1.5));
    animal.speed = Math.floor(newSpecies.baseStats.speed + (animal.level * 1.5));
    animal.hp = animal.maxHp;
    
    setBattleMessage(`Parabens! ${animal.name} evoluiu!`);
}

// ==================== SAVE/LOAD ====================
function saveGame() {
    localStorage.setItem('animalQuestSave', JSON.stringify(gameState.player));
    alert('Jogo salvo!');
    closeGameMenu();
}

function loadGame() {
    const saved = localStorage.getItem('animalQuestSave');
    if (saved) {
        gameState.player = JSON.parse(saved);
        return true;
    }
    return false;
}

// ==================== UI UPDATES ====================
function updateHUD() {
    const moneyEl = document.getElementById('hud-money');
    const ballsEl = document.getElementById('hud-balls');
    if (moneyEl) moneyEl.textContent = gameState.player.money;
    if (ballsEl) ballsEl.textContent = gameState.player.inventory.pokeball;
    
    // Battle items
    const battleBallsEl = document.getElementById('battle-balls');
    const battlePotionsEl = document.getElementById('battle-potions');
    if (battleBallsEl) battleBallsEl.textContent = gameState.player.inventory.pokeball;
    if (battlePotionsEl) battlePotionsEl.textContent = gameState.player.inventory.potion;
    
    // Bag screen
    document.getElementById('inv-pokeball').textContent = gameState.player.inventory.pokeball;
    document.getElementById('inv-potion').textContent = gameState.player.inventory.potion;
    document.getElementById('inv-food').textContent = gameState.player.inventory.food;
    document.getElementById('bag-money').textContent = gameState.player.money;
}

function updateTeamScreen() {
    const teamList = document.getElementById('team-list');
    teamList.innerHTML = '';
    
    if (gameState.player.team.length === 0) {
        teamList.innerHTML = '<p style="text-align: center; padding: 20px;">Nenhum animal no time.</p>';
        return;
    }
    
    gameState.player.team.forEach((animal, index) => {
        const item = document.createElement('div');
        item.className = 'team-item';
        item.innerHTML = `
            <div class="sprite">${animal.sprite}</div>
            <div class="team-info">
                <h4>${animal.name}</h4>
                <p>Nv ${animal.level} | HP: ${animal.hp}/${animal.maxHp}</p>
                <p>XP: ${animal.xp}/${animal.xpToNext}</p>
            </div>
            <div>${animal.hp < animal.maxHp && gameState.player.inventory.potion > 0 ? 
                `<div class="battle-option" onclick="healAnimal(${index})">CURAR</div>` : ''}</div>
        `;
        teamList.appendChild(item);
    });
}

function healAnimal(index) {
    if (gameState.player.inventory.potion <= 0) return;
    
    const animal = gameState.player.team[index];
    animal.hp = Math.min(animal.maxHp, animal.hp + 50);
    gameState.player.inventory.potion--;
    
    updateHUD();
    updateTeamScreen();
    alert(`${animal.name} foi curado!`);
}

// ==================== GAME MENU ====================
function openGameMenu() {
    gameState.menuOpen = true;
    document.getElementById('game-menu').classList.remove('hidden');
}

function closeGameMenu() {
    gameState.menuOpen = false;
    document.getElementById('game-menu').classList.add('hidden');
}

// ==================== BATTLE SYSTEM ====================
let battleState = {
    turn: 'player',
    playerAction: null,
    enemyAction: null,
    waitingForInput: true
};

function setBattleMessage(message) {
    const el = document.getElementById('battle-message');
    if (el) el.textContent = message;
}

function updateBattleUI() {
    const battle = gameState.battle;
    if (!battle) return;
    
    // Enemy
    document.getElementById('enemy-sprite').textContent = battle.enemyAnimal.sprite;
    document.getElementById('enemy-name').textContent = battle.enemyAnimal.name;
    document.getElementById('enemy-level').textContent = battle.enemyAnimal.level;
    
    const enemyHpPercent = (battle.enemyAnimal.hp / battle.enemyAnimal.maxHp) * 100;
    const enemyHpBar = document.getElementById('enemy-hp-bar');
    enemyHpBar.style.width = enemyHpPercent + '%';
    if (enemyHpPercent < 20) enemyHpBar.className = 'hp-fill critical';
    else if (enemyHpPercent < 50) enemyHpBar.className = 'hp-fill low';
    else enemyHpBar.className = 'hp-fill';
    
    // Player
    document.getElementById('player-sprite').textContent = battle.playerAnimal.sprite;
    document.getElementById('player-battle-name').textContent = battle.playerAnimal.name;
    document.getElementById('player-battle-level').textContent = battle.playerAnimal.level;
    document.getElementById('player-hp').textContent = battle.playerAnimal.hp;
    document.getElementById('player-max-hp').textContent = battle.playerAnimal.maxHp;
    
    const playerHpPercent = (battle.playerAnimal.hp / battle.playerAnimal.maxHp) * 100;
    const playerHpBar = document.getElementById('player-hp-bar');
    playerHpBar.style.width = playerHpPercent + '%';
    if (playerHpPercent < 20) playerHpBar.className = 'hp-fill critical';
    else if (playerHpPercent < 50) playerHpBar.className = 'hp-fill low';
    else playerHpBar.className = 'hp-fill';
    
    const xpPercent = (battle.playerAnimal.xp / battle.playerAnimal.xpToNext) * 100;
    document.getElementById('player-xp-bar').style.width = xpPercent + '%';
    
    updateHUD();
}

function startBattle() {
    if (gameState.player.team.length === 0) return;
    
    const wildSpecies = ['lobo', 'aguia', 'cobra', 'urso', 'gorila'];
    const randomSpecies = wildSpecies[Math.floor(Math.random() * wildSpecies.length)];
    const wildLevel = Math.max(1, gameState.player.team[0].level + Math.floor(Math.random() * 5 - 2));
    
    gameState.battle = {
        playerAnimal: gameState.player.team[0],
        enemyAnimal: createAnimal(randomSpecies, wildLevel),
        isWild: true
    };
    
    battleState.turn = 'player';
    battleState.waitingForInput = true;
    
    showScreen('battle-screen');
    updateBattleUI();
    setBattleMessage(`Um ${gameState.battle.enemyAnimal.name} selvagem apareceu!`);
    showBattleMenu('actions');
}

function showBattleMenu(menu) {
    document.getElementById('battle-actions').classList.add('hidden');
    document.getElementById('attack-menu').classList.add('hidden');
    document.getElementById('battle-bag-menu').classList.add('hidden');
    document.getElementById('switch-menu').classList.add('hidden');
    
    if (menu === 'actions') {
        document.getElementById('battle-actions').classList.remove('hidden');
    } else if (menu === 'attacks') {
        document.getElementById('attack-menu').classList.remove('hidden');
    } else if (menu === 'bag') {
        document.getElementById('battle-bag-menu').classList.remove('hidden');
    } else if (menu === 'switch') {
        document.getElementById('switch-menu').classList.remove('hidden');
    }
    // Se for 'none', todos ficam escondidos
}

function playerAttack(skillIndex) {
    if (!battleState.waitingForInput) return;
    battleState.waitingForInput = false;
    
    // Fechar menu de ataques imediatamente
    showBattleMenu('none');
    
    const battle = gameState.battle;
    const skill = battle.playerAnimal.skills[skillIndex];
    const damage = calculateDamage(battle.playerAnimal, battle.enemyAnimal, skill.power);
    
    battle.enemyAnimal.hp = Math.max(0, battle.enemyAnimal.hp - damage);
    setBattleMessage(`${battle.playerAnimal.name} usou ${skill.name}! Causou ${damage} de dano!`);
    updateBattleUI();
    
    if (battle.enemyAnimal.hp <= 0) {
        setTimeout(endBattle, 1500);
    } else {
        setTimeout(enemyTurn, 2000);
    }
}

function enemyTurn() {
    const battle = gameState.battle;
    
    // Verificar se o animal do jogador morreu e precisa trocar
    if (battle.playerAnimal.hp <= 0) {
        const aliveAnimals = gameState.player.team.filter(a => a.hp > 0);
        
        if (aliveAnimals.length === 0) {
            setTimeout(() => {
                setBattleMessage('Todos seus animais foram derrotados!');
                setTimeout(() => {
                    alert('Voce perdeu a batalha!');
                    // Curar um pouco todos os animais
                    gameState.player.team.forEach(a => {
                        a.hp = Math.floor(a.maxHp * 0.3);
                    });
                    gameState.battle = null;
                    showScreen('world-screen');
                }, 2000);
            }, 1000);
            return;
        }
        
        // Forçar troca se ainda tem animais vivos
        setBattleMessage(`${battle.playerAnimal.name} foi derrotado! Escolha outro animal!`);
        setTimeout(() => {
            setupSwitchMenu();
            showBattleMenu('switch');
            battleState.waitingForInput = true;
        }, 2000);
        return;
    }
    
    const skill = battle.enemyAnimal.skills[Math.floor(Math.random() * battle.enemyAnimal.skills.length)];
    const damage = calculateDamage(battle.enemyAnimal, battle.playerAnimal, skill.power);
    
    battle.playerAnimal.hp = Math.max(0, battle.playerAnimal.hp - damage);
    setBattleMessage(`${battle.enemyAnimal.name} usou ${skill.name}! Causou ${damage} de dano!`);
    updateBattleUI();
    
    if (battle.playerAnimal.hp <= 0) {
        setTimeout(() => {
            const aliveAnimals = gameState.player.team.filter(a => a.hp > 0);
            
            if (aliveAnimals.length === 0) {
                setBattleMessage('Todos seus animais foram derrotados!');
                setTimeout(() => {
                    alert('Voce perdeu a batalha!');
                    gameState.player.team.forEach(a => {
                        a.hp = Math.floor(a.maxHp * 0.3);
                    });
                    gameState.battle = null;
                    showScreen('world-screen');
                }, 2000);
            } else {
                setBattleMessage(`${battle.playerAnimal.name} foi derrotado! Escolha outro animal!`);
                setTimeout(() => {
                    setupSwitchMenu();
                    showBattleMenu('switch');
                    battleState.waitingForInput = true;
                }, 2000);
            }
        }, 1500);
    } else {
        battleState.waitingForInput = true;
        setTimeout(() => showBattleMenu('actions'), 1500);
    }
}

function attemptCatch() {
    if (gameState.player.inventory.pokeball <= 0) {
        alert('Voce nao tem armadilhas!');
        return;
    }
    
    battleState.waitingForInput = false;
    showBattleMenu('none'); // Fechar menu imediatamente
    
    const battle = gameState.battle;
    const catchRate = (1 - (battle.enemyAnimal.hp / battle.enemyAnimal.maxHp)) * 0.7 + 0.2;
    
    gameState.player.inventory.pokeball--;
    updateHUD();
    
    // Mostrar animação da armadilha
    const trapAnim = document.getElementById('trap-animation');
    trapAnim.classList.remove('hidden');
    
    setBattleMessage('Lancando armadilha...');
    
    setTimeout(() => {
        trapAnim.classList.add('hidden');
        
        if (Math.random() < catchRate) {
            battle.enemyAnimal.hp = battle.enemyAnimal.maxHp;
            gameState.player.team.push(battle.enemyAnimal);
            setBattleMessage(`Capturou ${battle.enemyAnimal.name}!`);
            
            setTimeout(() => {
                gameState.battle = null;
                showScreen('world-screen');
            }, 2000);
        } else {
            setBattleMessage('Oh nao! O animal escapou da armadilha!');
            setTimeout(enemyTurn, 2000);
        }
    }, 1500);
}

function usePotion() {
    if (gameState.player.inventory.potion <= 0) {
        alert('Voce nao tem pocoes!');
        return;
    }
    
    battleState.waitingForInput = false;
    showBattleMenu('none'); // Fechar menu imediatamente
    
    const battle = gameState.battle;
    battle.playerAnimal.hp = Math.min(battle.playerAnimal.maxHp, battle.playerAnimal.hp + 50);
    gameState.player.inventory.potion--;
    
    setBattleMessage(`${battle.playerAnimal.name} recuperou 50 HP!`);
    updateBattleUI();
    
    setTimeout(enemyTurn, 2000);
}

function runFromBattle() {
    battleState.waitingForInput = false;
    showBattleMenu('none'); // Fechar menu imediatamente
    
    if (Math.random() < 0.7) {
        setBattleMessage('Fugiu com sucesso!');
        setTimeout(() => {
            gameState.battle = null;
            showScreen('world-screen');
        }, 1500);
    } else {
        setBattleMessage('Nao conseguiu fugir!');
        setTimeout(enemyTurn, 2000);
    }
}

function endBattle() {
    const battle = gameState.battle;
    const xpGained = battle.enemyAnimal.level * 15;
    const moneyGained = battle.enemyAnimal.level * 10;
    
    setBattleMessage(`Vitoria! Ganhou ${xpGained} XP e $${moneyGained}!`);
    gainXP(battle.playerAnimal, xpGained);
    gameState.player.money += moneyGained;
    gameState.player.wins++;
    updateBattleUI();
    
    setTimeout(() => {
        gameState.battle = null;
        battleState.waitingForInput = true;
        showScreen('world-screen');
    }, 3000);
}

// ==================== EVENT HANDLERS ====================
function setupEventListeners() {
    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (gameState.currentScreen !== 'world-screen') return;
        
        switch(e.key) {
            case 'w':
            case 'W':
            case 'ArrowUp':
                e.preventDefault();
                movePlayer(0, -1);
                break;
            case 's':
            case 'S':
            case 'ArrowDown':
                e.preventDefault();
                movePlayer(0, 1);
                break;
            case 'a':
            case 'A':
            case 'ArrowLeft':
                e.preventDefault();
                movePlayer(-1, 0);
                break;
            case 'd':
            case 'D':
            case 'ArrowRight':
                e.preventDefault();
                movePlayer(1, 0);
                break;
            case 'Escape':
                e.preventDefault();
                if (gameState.menuOpen) {
                    closeGameMenu();
                } else {
                    openGameMenu();
                }
                break;
        }
    });
    
    // Start screen
    document.getElementById('new-game-btn').addEventListener('click', () => {
        gameState.player = {
            name: 'RED',
            x: 3,
            y: 1,
            direction: 'down',
            money: 500,
            wins: 0,
            team: [],
            inventory: { pokeball: 3, potion: 2, food: 1 }
        };
        
        showStarterSelection();
    });
    
    document.getElementById('continue-btn').addEventListener('click', () => {
        if (loadGame()) {
            updateHUD();
            showScreen('world-screen');
            initCanvas();
            render();
        } else {
            alert('Nenhum save encontrado!');
        }
    });
    
    // Game menu
    document.querySelectorAll('#game-menu .menu-option').forEach(el => {
        el.addEventListener('click', () => {
            const action = el.dataset.action;
            if (action === 'team') {
                updateTeamScreen();
                showScreen('team-screen');
                closeGameMenu();
            } else if (action === 'bag') {
                showScreen('bag-screen');
                closeGameMenu();
            } else if (action === 'save') {
                saveGame();
            } else if (action === 'close') {
                closeGameMenu();
            }
        });
    });
    
    // Team screen
    document.getElementById('back-team-btn').addEventListener('click', () => {
        showScreen('world-screen');
    });
    
    // Bag screen
    document.getElementById('back-bag-btn').addEventListener('click', () => {
        showScreen('world-screen');
    });
    
    // Battle actions
    document.querySelectorAll('#battle-actions .battle-option').forEach(el => {
        el.addEventListener('click', () => {
            const action = el.dataset.action;
            if (action === 'fight') {
                setupAttackMenu();
                showBattleMenu('attacks');
            } else if (action === 'bag') {
                showBattleMenu('bag');
            } else if (action === 'pokemon') {
                setupSwitchMenu();
                showBattleMenu('switch');
            } else if (action === 'run') {
                runFromBattle();
            }
        });
    });
    
    // Battle bag menu
    document.querySelectorAll('#battle-bag-menu .battle-option').forEach(el => {
        el.addEventListener('click', () => {
            const action = el.dataset.action;
            if (action === 'use-pokeball') {
                attemptCatch();
            } else if (action === 'use-potion') {
                usePotion();
            } else if (action === 'back') {
                showBattleMenu('actions');
            }
        });
    });
}

function showStarterSelection() {
    const container = document.getElementById('starter-selection');
    container.innerHTML = '';
    
    const starters = ['leao', 'lobo', 'tigre'];
    starters.forEach(speciesId => {
        const species = ANIMAL_DATABASE[speciesId];
        const card = document.createElement('div');
        card.className = 'starter-card';
        card.innerHTML = `
            <div class="sprite">${species.sprite}</div>
            <h3>${species.name}</h3>
            <p>${species.type}</p>
        `;
        card.addEventListener('click', () => {
            const starter = createAnimal(speciesId, 5);
            gameState.player.team.push(starter);
            updateHUD();
            showScreen('world-screen');
            initCanvas();
            render();
        });
        container.appendChild(card);
    });
    
    showScreen('starter-screen');
}

function setupAttackMenu() {
    const battle = gameState.battle;
    const menu = document.getElementById('attack-menu');
    menu.innerHTML = '';
    
    battle.playerAnimal.skills.forEach((skill, index) => {
        const btn = document.createElement('div');
        btn.className = 'battle-option';
        btn.textContent = `${skill.name} (${skill.power})`;
        btn.addEventListener('click', () => playerAttack(index));
        menu.appendChild(btn);
    });
    
    const backBtn = document.createElement('div');
    backBtn.className = 'battle-option';
    backBtn.textContent = 'VOLTAR';
    backBtn.addEventListener('click', () => showBattleMenu('actions'));
    menu.appendChild(backBtn);
}

function setupSwitchMenu() {
    const battle = gameState.battle;
    const menu = document.getElementById('switch-menu');
    menu.innerHTML = '<h3 style="margin-bottom: 15px; border-bottom: 3px solid #000; padding-bottom: 10px;">ESCOLHA UM ANIMAL</h3>';
    
    gameState.player.team.forEach((animal, index) => {
        const isActive = animal.id === battle.playerAnimal.id;
        const isFainted = animal.hp <= 0;
        
        const option = document.createElement('div');
        option.className = 'switch-option';
        if (isActive || isFainted) {
            option.classList.add('disabled');
        }
        
        option.innerHTML = `
            <div class="sprite">${animal.sprite}</div>
            <div class="switch-info">
                <h4>${animal.name}${isActive ? ' (ATIVO)' : ''}${isFainted ? ' (MORTO)' : ''}</h4>
                <p>Nv ${animal.level} | HP: ${animal.hp}/${animal.maxHp}</p>
                <div style="background: #666; height: 8px; border: 2px solid #000; margin-top: 5px;">
                    <div style="width: ${(animal.hp / animal.maxHp) * 100}%; height: 100%; background: ${animal.hp > animal.maxHp * 0.5 ? '#7cfc00' : animal.hp > animal.maxHp * 0.2 ? '#ffd700' : '#ff6347'};"></div>
                </div>
            </div>
        `;
        
        if (!isActive && !isFainted) {
            option.addEventListener('click', () => switchAnimal(index));
        }
        
        menu.appendChild(option);
    });
    
    const backBtn = document.createElement('div');
    backBtn.className = 'battle-option';
    backBtn.textContent = 'VOLTAR';
    backBtn.style.marginTop = '15px';
    backBtn.addEventListener('click', () => showBattleMenu('actions'));
    menu.appendChild(backBtn);
}

function switchAnimal(index) {
    if (!battleState.waitingForInput) return;
    battleState.waitingForInput = false;
    showBattleMenu('none');
    
    const battle = gameState.battle;
    const newAnimal = gameState.player.team[index];
    
    setBattleMessage(`${battle.playerAnimal.name}, volte! Va, ${newAnimal.name}!`);
    
    setTimeout(() => {
        battle.playerAnimal = newAnimal;
        updateBattleUI();
        setBattleMessage(`${newAnimal.name} entrou em campo!`);
        
        setTimeout(() => {
            enemyTurn();
        }, 1500);
    }, 1000);
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    updateHUD();
});
