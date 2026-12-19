const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const levelDisplay = document.getElementById("level");
const timerDisplay = document.getElementById("timer");
const messageDisplay = document.getElementById("message");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

let gameState = "ready";
let score = 0;
let level = 1;
let timeLeft = 120;
let collectedWaste = 0;
let plasticCollected = 0;
let metalCollected = 0;
let timerInterval = null;

const player = {
    x: 100,
    y: 220,
    width: 65,
    height: 45,
    speed: 5
};

const keys = {};
let waste = [];

const obstacles = [
    { x: 300, y: 220, width: 55, height: 45 },
    { x: 500, y: 100, width: 55, height: 45 },
    { x: 650, y: 330, width: 55, height: 45 }
];

const wildlife = [
    { x: 180, y: 80, emoji: "🐢" },
    { x: 450, y: 250, emoji: "🐬" },
    { x: 780, y: 180, emoji: "🐠" },
    { x: 200, y: 400, emoji: "🐟" }
];

const hazards = [
    { x: 250, y: 250, radius: 18, color: "red", speed: 2, direction: 1 },
    { x: 500, y: 350, radius: 18, color: "orange", speed: 2, direction: -1 },
    { x: 700, y: 180, radius: 18, color: "blue", speed: 1.5, direction: 1 }
];

function createWaste() {
    if (level === 1) {
        waste = [
            { x: 250, y: 100, emoji: "🧴", type: "plastic" },
            { x: 400, y: 180, emoji: "🥤", type: "plastic" },
            { x: 550, y: 300, emoji: "🛍️", type: "plastic" },
            { x: 700, y: 120, emoji: "🧃", type: "plastic" },
            { x: 350, y: 380, emoji: "🥫", type: "metal" },
            { x: 750, y: 400, emoji: "🧴", type: "plastic" }
        ];
    } else {
        waste = [
            { x: 180, y: 120, emoji: "🧴", type: "plastic" },
            { x: 350, y: 90, emoji: "🥤", type: "plastic" },
            { x: 520, y: 200, emoji: "🥫", type: "metal" },
            { x: 700, y: 250, emoji: "🧃", type: "plastic" },
            { x: 300, y: 400, emoji: "🥫", type: "metal" },
            { x: 780, y: 400, emoji: "🧴", type: "plastic" },
            { x: 600, y: 80, emoji: "🥫", type: "metal" },
            { x: 450, y: 350, emoji: "🛍️", type: "plastic" }
        ];
    }
}

function updateScore() {
    score = plasticCollected * 10 + metalCollected * 20;
    scoreDisplay.textContent = score;
}

function drawPlayer() {
    ctx.font = "45px Arial";
    ctx.fillText("🚤", player.x, player.y + player.height);
}

function drawWaste() {
    ctx.font = "30px Arial";

    waste.forEach(item => {
        ctx.fillText(item.emoji, item.x, item.y);
    });
}

function drawObstacles() {
    ctx.font = "40px Arial";

    obstacles.forEach(obstacle => {
        ctx.fillText("🪨", obstacle.x, obstacle.y + obstacle.height);
    });
}

function drawWildlife() {
    ctx.font = "35px Arial";

    wildlife.forEach(animal => {
        ctx.fillText(animal.emoji, animal.x, animal.y);
    });
}

function updateHazards() {
    hazards.forEach(hazard => {
        hazard.x += hazard.speed * hazard.direction;

        if (hazard.x > 850 || hazard.x < 50) {
            hazard.direction *= -1;
        }
    });
}

function drawHazards() {
    hazards.forEach(hazard => {
        ctx.beginPath();
        ctx.arc(hazard.x, hazard.y, hazard.radius, 0, Math.PI * 2);
        ctx.fillStyle = hazard.color;
        ctx.fill();
        ctx.closePath();
    });
}

function checkHazardCollision() {
    for (let hazard of hazards) {
        const distanceX = player.x + player.width / 2 - hazard.x;
        const distanceY = player.y + player.height / 2 - hazard.y;

        const distance = Math.sqrt(
            distanceX * distanceX + distanceY * distanceY
        );

        if (distance < hazard.radius + 30) {
            messageDisplay.textContent =
                "Warning! Moving ocean hazard nearby!";
            return;
        }
    }
}

function movePlayer() {
    if (keys["ArrowUp"] || keys["w"]) player.y -= player.speed;
    if (keys["ArrowDown"] || keys["s"]) player.y += player.speed;
    if (keys["ArrowLeft"] || keys["a"]) player.x -= player.speed;
    if (keys["ArrowRight"] || keys["d"]) player.x += player.speed;

    player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
    player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));
}

function completeLevel() {
    clearInterval(timerInterval);
    timerInterval = null;

    if (level === 1) {
        level = 2;
        gameState = "ready";

        collectedWaste = 0;
        plasticCollected = 0;
        metalCollected = 0;
        timeLeft = 120;

        player.x = 100;
        player.y = 220;

        createWaste();
        updateScore();

        levelDisplay.textContent = level;
        timerDisplay.textContent = timeLeft;

        messageDisplay.textContent =
            "Level 1 Completed! Level 2 Unlocked! Click Start Game.";
    } else {
        gameState = "levelComplete";

        messageDisplay.textContent =
            "Congratulations! All Levels Completed! Score: " + score;
    }
}

function checkWasteCollision() {
    for (let i = waste.length - 1; i >= 0; i--) {
        const distanceX = Math.abs(player.x - waste[i].x);
        const distanceY = Math.abs(player.y - waste[i].y);

        if (distanceX < 45 && distanceY < 40) {
            const collectedItem = waste[i];

            if (collectedItem.type === "plastic") {
                plasticCollected++;
            } else {
                metalCollected++;
            }

            collectedWaste++;
            waste.splice(i, 1);

            updateScore();

            messageDisplay.textContent =
                "Plastic: " + plasticCollected +
                " | Metal: " + metalCollected +
                " | Score: " + score;

            if (waste.length === 0) {
                completeLevel();
                return;
            }
        }
    }
}

function checkObstacleCollision() {
    for (let obstacle of obstacles) {
        const collision =
            player.x < obstacle.x + obstacle.width &&
            player.x + player.width > obstacle.x &&
            player.y < obstacle.y + obstacle.height &&
            player.y + player.height > obstacle.y;

        if (collision) {
            messageDisplay.textContent = "Warning! Rock obstacle nearby!";
            return;
        }
    }
}

function checkWildlifeCollision() {
    for (let animal of wildlife) {
        const distanceX = Math.abs(player.x - animal.x);
        const distanceY = Math.abs(player.y - animal.y);

        if (distanceX < 50 && distanceY < 40) {
            messageDisplay.textContent =
                "Careful! Protect the ocean wildlife!";
            return;
        }
    }
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function() {
        if (gameState !== "playing") return;

        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            timeLeft = 0;
            timerDisplay.textContent = 0;

            gameState = "gameover";
            clearInterval(timerInterval);
            timerInterval = null;

            messageDisplay.textContent =
                "Time Up! Final Score: " + score;
        }
    }, 1000);
}

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (gameState === "playing") {
        movePlayer();
        updateHazards();

        checkWasteCollision();

        if (gameState === "playing") {
            checkObstacleCollision();
            checkWildlifeCollision();
            checkHazardCollision();
        }
    }

    drawWildlife();
    drawObstacles();
    drawWaste();
    drawHazards();
    drawPlayer();

    requestAnimationFrame(drawGame);
}

document.addEventListener("keydown", function(event) {
    keys[event.key] = true;

    if (event.key.startsWith("Arrow")) {
        event.preventDefault();
    }
});

document.addEventListener("keyup", function(event) {
    keys[event.key] = false;
});

startBtn.addEventListener("click", function() {
    if (gameState === "ready") {
        gameState = "playing";
        messageDisplay.textContent =
            "Level " + level + ": Collect all the waste!";
        startTimer();
    }
});

restartBtn.addEventListener("click", function() {
    clearInterval(timerInterval);
    timerInterval = null;

    gameState = "ready";
    score = 0;
    collectedWaste = 0;
    plasticCollected = 0;
    metalCollected = 0;
    level = 1;
    timeLeft = 120;

    player.x = 100;
    player.y = 220;

    hazards[0].x = 250;
    hazards[1].x = 500;
    hazards[2].x = 700;

    updateScore();

    levelDisplay.textContent = level;
    timerDisplay.textContent = timeLeft;

    createWaste();

    messageDisplay.textContent = "Click Start Game to play!";
});

createWaste();
updateScore();
drawGame();