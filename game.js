const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;

let gameState = "start";
let score = 0;
let level = 1;
let timeLeft = 120;

const player = {
    x: 100,
    y: 220,
    width: 65,
    height: 45,
    speed: 5
};

const keys = {};

// Floating waste
let wastes = [
    { x: 250, y: 100, type: "🧴", size: 30 },
    { x: 420, y: 180, type: "🥫", size: 30 },
    { x: 650, y: 100, type: "🧴", size: 30 },
    { x: 350, y: 350, type: "🥤", size: 30 },
    { x: 750, y: 370, type: "🥫", size: 30 },
    { x: 550, y: 280, type: "🧴", size: 30 }
];

// Ocean background
function drawOcean() {

    ctx.fillStyle = "#0096c7";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 2;

    for (let i = 0; i < 10; i++) {

        let y = 40 + i * 45;

        ctx.beginPath();
        ctx.moveTo(0, y);

        for (let x = 0; x <= canvasWidth; x += 20) {

            let waveY = y + Math.sin(x * 0.02 + i) * 8;
            ctx.lineTo(x, waveY);
        }

        ctx.stroke();
    }
}

// Draw player
function drawPlayer() {

    ctx.fillStyle = "#ff9f1c";

    ctx.beginPath();
    ctx.moveTo(player.x, player.y + 15);
    ctx.lineTo(player.x + player.width, player.y + 15);
    ctx.lineTo(player.x + player.width - 12, player.y + player.height);
    ctx.lineTo(player.x + 12, player.y + player.height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "white";
    ctx.fillRect(player.x + 20, player.y - 5, 27, 20);

    ctx.fillStyle = "#0077b6";
    ctx.fillRect(player.x + 27, player.y, 13, 10);

    ctx.fillStyle = "red";
    ctx.fillRect(player.x + 42, player.y - 17, 3, 15);
    ctx.fillRect(player.x + 45, player.y - 17, 12, 7);
}

// Draw waste
function drawWaste() {

    ctx.font = "30px Arial";
    ctx.textAlign = "center";

    for (let waste of wastes) {

        ctx.fillText(
            waste.type,
            waste.x,
            waste.y
        );
    }
}

// Check waste collision
function checkWasteCollision() {

    for (let i = wastes.length - 1; i >= 0; i--) {

        let waste = wastes[i];

        let distanceX = Math.abs(
            (player.x + player.width / 2) - waste.x
        );

        let distanceY = Math.abs(
            (player.y + player.height / 2) - waste.y
        );

        if (distanceX < 45 && distanceY < 40) {

            wastes.splice(i, 1);

            score += 10;

            document.getElementById("score").textContent = score;

            document.getElementById("message").textContent =
                "Great! Waste collected!";
        }
    }
}

// Move player
function movePlayer() {

    if (keys["ArrowUp"] || keys["w"]) {
        player.y -= player.speed;
    }

    if (keys["ArrowDown"] || keys["s"]) {
        player.y += player.speed;
    }

    if (keys["ArrowLeft"] || keys["a"]) {
        player.x -= player.speed;
    }

    if (keys["ArrowRight"] || keys["d"]) {
        player.x += player.speed;
    }

    checkBoundary();
    checkWasteCollision();
}

// Boundary collision
function checkBoundary() {

    if (player.x < 0) player.x = 0;

    if (player.y < 17) player.y = 17;

    if (player.x + player.width > canvasWidth) {
        player.x = canvasWidth - player.width;
    }

    if (player.y + player.height > canvasHeight) {
        player.y = canvasHeight - player.height;
    }
}

// Keyboard controls
document.addEventListener("keydown", function(event) {
    keys[event.key] = true;
});

document.addEventListener("keyup", function(event) {
    keys[event.key] = false;
});

// Draw game
function drawGame() {

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    drawOcean();

    if (gameState === "start") {

        ctx.fillStyle = "white";
        ctx.textAlign = "center";
        ctx.font = "bold 32px Arial";

        ctx.fillText(
            "OCEAN CLEANUP",
            canvasWidth / 2,
            220
        );

        ctx.font = "20px Arial";

        ctx.fillText(
            "Press START GAME",
            canvasWidth / 2,
            270
        );

        drawPlayer();
        drawWaste();
    }

    if (gameState === "playing") {

        movePlayer();
        drawPlayer();
        drawWaste();
    }

    requestAnimationFrame(drawGame);
}

// Start game
function startGame() {

    gameState = "playing";

    document.getElementById("message").textContent =
        "Collect floating waste and save the ocean!";
}

// Restart game
function restartGame() {

    score = 0;
    level = 1;
    timeLeft = 120;

    player.x = 100;
    player.y = 220;

    wastes = [
        { x: 250, y: 100, type: "🧴", size: 30 },
        { x: 420, y: 180, type: "🥫", size: 30 },
        { x: 650, y: 100, type: "🧴", size: 30 },
        { x: 350, y: 350, type: "🥤", size: 30 },
        { x: 750, y: 370, type: "🥫", size: 30 },
        { x: 550, y: 280, type: "🧴", size: 30 }
    ];

    gameState = "start";

    for (let key in keys) {
        keys[key] = false;
    }

    document.getElementById("score").textContent = score;
    document.getElementById("level").textContent = level;
    document.getElementById("timer").textContent = timeLeft;

    document.getElementById("message").textContent =
        "Press START GAME to begin!";
}

// Buttons
document.getElementById("startBtn").addEventListener(
    "click",
    startGame
);

document.getElementById("restartBtn").addEventListener(
    "click",
    restartGame
);

// Start animation
drawGame();

console.log("Waste Collection Collision Ready!");