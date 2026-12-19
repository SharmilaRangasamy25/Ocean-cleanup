const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const levelDisplay = document.getElementById("level");
const timerDisplay = document.getElementById("timer");
const messageDisplay = document.getElementById("message");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

let score = 0;
let level = 1;
let timeLeft = 120;
let gameRunning = false;
let gameOver = false;
let levelComplete = false;
let timerInterval;

let plasticCollected = 0;
let metalCollected = 0;
let precisionCollected = 0;

const boat = {
    x: 100,
    y: 220,
    width: 65,
    height: 45,
    speed: 5
};

const keys = {};

let waste = [];
let hazards = [];

const obstacles = [
    { x: 200, y: 100, width: 70, height: 55 },
    { x: 430, y: 300, width: 80, height: 55 },
    { x: 680, y: 120, width: 70, height: 55 }
];

const wildlife = [
    { x: 350, y: 80, emoji: "🐢" },
    { x: 550, y: 400, emoji: "🐬" },
    { x: 750, y: 300, emoji: "🐠" },
    { x: 300, y: 420, emoji: "🐟" }
];

function createWaste() {
    waste = [];

    if (level === 1) {
        waste = [
            { x: 150, y: 150, type: "plastic", emoji: "🧴" },
            { x: 350, y: 200, type: "plastic", emoji: "🥤" },
            { x: 500, y: 100, type: "plastic", emoji: "🛍️" },
            { x: 700, y: 250, type: "plastic", emoji: "🧴" },
            { x: 800, y: 400, type: "plastic", emoji: "🥤" },
            { x: 600, y: 350, type: "metal", emoji: "🥫" }
        ];
    } else {
        waste = [
            { x: 150, y: 100, type: "plastic", emoji: "🧴" },
            { x: 300, y: 180, type: "plastic", emoji: "🥤" },
            { x: 450, y: 100, type: "plastic", emoji: "🛍️" },
            { x: 700, y: 200, type: "plastic", emoji: "🧴" },
            { x: 800, y: 400, type: "plastic", emoji: "🥤" },
            { x: 250, y: 350, type: "metal", emoji: "🥫" },
            { x: 550, y: 400, type: "metal", emoji: "🥫" },
            { x: 750, y: 100, type: "metal", emoji: "🥫" }
        ];
    }
}

function createHazards() {
    hazards = [
        { x: 250, y: 250, radius: 18, color: "red", speed: 2, direction: 1 },
        { x: 500, y: 180, radius: 18, color: "orange", speed: 3, direction: -1 },
        { x: 700, y: 350, radius: 18, color: "blue", speed: 2, direction: 1 }
    ];
}

function drawBoat() {
    ctx.font = "45px Arial";
    ctx.fillText("🚤", boat.x, boat.y + boat.height);
}

function drawWaste() {
    waste.forEach(item => {
        ctx.font = "28px Arial";
        ctx.fillText(item.emoji, item.x, item.y);
    });
}

function drawObstacles() {
    obstacles.forEach(item => {
        ctx.font = "45px Arial";
        ctx.fillText("🪨", item.x, item.y + item.height);
    });
}

function drawWildlife() {
    wildlife.forEach(item => {
        ctx.font = "30px Arial";
        ctx.fillText(item.emoji, item.x, item.y);
    });
}

function drawHazards() {
    hazards.forEach(item => {
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
        ctx.fillStyle = item.color;
        ctx.fill();
    });
}

function updateHazards() {
    hazards.forEach(item => {
        item.x += item.speed * item.direction;

        if (item.x > canvas.width - item.radius ||
            item.x < item.radius) {
            item.direction *= -1;
        }
    });
}

function checkHazardCollision() {
    hazards.forEach(item => {
        const boatCenterX = boat.x + boat.width / 2;
        const boatCenterY = boat.y + boat.height / 2;

        const dx = boatCenterX - item.x;
        const dy = boatCenterY - item.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < item.radius + 25) {
            messageDisplay.textContent = "Warning! Avoid the hazard!";
        }
    });
}

function moveBoat() {
    if (keys["ArrowUp"] || keys["w"] || keys["W"]) {
        boat.y -= boat.speed;
    }

    if (keys["ArrowDown"] || keys["s"] || keys["S"]) {
        boat.y += boat.speed;
    }

    if (keys["ArrowLeft"] || keys["a"] || keys["A"]) {
        boat.x -= boat.speed;
    }

    if (keys["ArrowRight"] || keys["d"] || keys["D"]) {
        boat.x += boat.speed;
    }

    if (boat.x < 0) boat.x = 0;
    if (boat.y < 0) boat.y = 0;

    if (boat.x + boat.width > canvas.width) {
        boat.x = canvas.width - boat.width;
    }

    if (boat.y + boat.height > canvas.height) {
        boat.y = canvas.height - boat.height;
    }
}

// Precision collection system
function checkWasteCollision() {
    const boatCenterX = boat.x + boat.width / 2;
    const boatCenterY = boat.y + boat.height / 2;

    for (let i = waste.length - 1; i >= 0; i--) {
        const item = waste[i];

        const wasteCenterX = item.x;
        const wasteCenterY = item.y - 10;

        const dx = boatCenterX - wasteCenterX;
        const dy = boatCenterY - wasteCenterY;

        const distance = Math.sqrt(dx * dx + dy * dy);

        // Waste must be within this distance to be collected
        if (distance < 42) {
            if (item.type === "plastic") {
                score += 10;
                plasticCollected++;
            } else {
                score += 20;
                metalCollected++;
            }

            precisionCollected++;

            waste.splice(i, 1);

            messageDisplay.textContent = "Precise collection! +Score";

            updateDisplay();
        }
    }

    if (waste.length === 0) {
        completeLevel();
    }
}

function updateDisplay() {
    scoreDisplay.textContent = score;
    levelDisplay.textContent = level;
    timerDisplay.textContent = timeLeft;
}

function completeLevel() {
    gameRunning = false;
    clearInterval(timerInterval);

    if (level === 1) {
        level = 2;

        messageDisplay.textContent =
            "Level 1 completed! Level 2 unlocked. Click Start Game.";

        boat.x = 100;
        boat.y = 220;

        plasticCollected = 0;
        metalCollected = 0;

        createWaste();
        updateDisplay();

    } else {
        levelComplete = true;

        messageDisplay.textContent =
            "🏆 YOU WIN! Ocean Cleanup Completed! Final Score: " + score;
    }
}

function updateGame() {
    if (!gameRunning || gameOver || levelComplete) {
        return;
    }

    moveBoat();
    updateHazards();
    checkHazardCollision();
    checkWasteCollision();
}

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawWildlife();
    drawObstacles();
    drawWaste();
    drawHazards();
    drawBoat();

    updateGame();

    requestAnimationFrame(drawGame);
}

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (gameRunning) {
            timeLeft--;
            updateDisplay();

            if (timeLeft <= 0) {
                gameRunning = false;
                gameOver = true;

                messageDisplay.textContent =
                    "Time is over! Game Over! Click Restart.";
                
                clearInterval(timerInterval);
            }
        }
    }, 1000);
}

function startGame() {
    if (gameOver || levelComplete) {
        return;
    }

    if (gameRunning) {
        return;
    }

    gameRunning = true;

    messageDisplay.textContent = "Collect all the ocean waste!";

    startTimer();
}

function restartGame() {
    clearInterval(timerInterval);

    score = 0;
    level = 1;
    timeLeft = 120;

    gameRunning = false;
    gameOver = false;
    levelComplete = false;

    plasticCollected = 0;
    metalCollected = 0;
    precisionCollected = 0;

    boat.x = 100;
    boat.y = 220;

    createWaste();
    createHazards();

    messageDisplay.textContent = "Click Start Game to begin!";

    updateDisplay();
}

document.addEventListener("keydown", event => {
    keys[event.key] = true;
});

document.addEventListener("keyup", event => {
    keys[event.key] = false;
});

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);

createWaste();
createHazards();
updateDisplay();

drawGame();