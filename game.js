// OCEAN CLEANUP GAME

// Canvas setup
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;

// Game state
let gameState = "start";

let score = 0;
let level = 1;
let timeLeft = 120;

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

// Draw game state message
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

    else if (gameState === "playing") {

        ctx.fillStyle = "white";
        ctx.font = "bold 24px Arial";

        ctx.fillText(
            "Game Started!",
            canvasWidth / 2,
            250
        );
    }

    else if (gameState === "paused") {

        ctx.fillStyle = "yellow";
        ctx.font = "bold 32px Arial";

        ctx.fillText(
            "GAME PAUSED",
            canvasWidth / 2,
            250
        );
    }

    else if (gameState === "win") {

        ctx.fillStyle = "#90ee90";
        ctx.font = "bold 32px Arial";

        ctx.fillText(
            "YOU WIN!",
            canvasWidth / 2,
            250
        );
    }

    else if (gameState === "lose") {

        ctx.fillStyle = "#ffdddd";
        ctx.font = "bold 32px Arial";

        ctx.fillText(
            "GAME OVER",
            canvasWidth / 2,
            250
        );
    }
}

// Main drawing function
function drawGame() {

    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    drawOcean();

    drawStateMessage();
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

// Initial game display
drawGame();

console.log("Game State Management Ready!");