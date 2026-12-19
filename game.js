// OCEAN CLEANUP GAME

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;

// Game variables
let gameState = "start";
let score = 0;
let level = 1;
let timeLeft = 120;

// Player boat
const player = {
    x: 100,
    y: 220,
    width: 65,
    height: 45
};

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

// Draw player boat
function drawPlayer() {

    // Boat body
    ctx.fillStyle = "#ff9f1c";

    ctx.beginPath();

    ctx.moveTo(player.x, player.y + 15);
    ctx.lineTo(player.x + player.width, player.y + 15);
    ctx.lineTo(player.x + player.width - 12, player.y + player.height);
    ctx.lineTo(player.x + 12, player.y + player.height);

    ctx.closePath();
    ctx.fill();

    // Boat cabin
    ctx.fillStyle = "#ffffff";

    ctx.fillRect(
        player.x + 20,
        player.y - 5,
        27,
        20
    );

    // Cabin window
    ctx.fillStyle = "#0077b6";

    ctx.fillRect(
        player.x + 27,
        player.y,
        13,
        10
    );

    // Boat flag
    ctx.fillStyle = "red";

    ctx.fillRect(
        player.x + 42,
        player.y - 17,
        3,
        15
    );

    ctx.fillRect(
        player.x + 45,
        player.y - 17,
        12,
        7
    );
}

// Draw game state
function drawStateMessage() {

    ctx.textAlign = "center";

    if (gameState === "start") {

        ctx.fillStyle = "white";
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
    }
}

// Main game drawing
function drawGame() {

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    drawOcean();

    if (gameState === "start") {
        drawStateMessage();
        drawPlayer();
    }

    else if (gameState === "playing") {
        drawPlayer();
    }
}

// Start game
function startGame() {

    gameState = "playing";

    document.getElementById("message").textContent =
        "Ocean cleanup started!";

    drawGame();
}

// Restart game
function restartGame() {

    score = 0;
    level = 1;
    timeLeft = 120;

    player.x = 100;
    player.y = 220;

    gameState = "start";

    document.getElementById("score").textContent = score;
    document.getElementById("level").textContent = level;
    document.getElementById("timer").textContent = timeLeft;

    document.getElementById("message").textContent =
        "Press START GAME to begin!";

    drawGame();
}

// Button events
document.getElementById("startBtn").addEventListener(
    "click",
    startGame
);

document.getElementById("restartBtn").addEventListener(
    "click",
    restartGame
);

// Initial display
drawGame();

console.log("Player Boat Created!");