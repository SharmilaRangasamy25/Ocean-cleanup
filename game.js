// OCEAN CLEANUP GAME

// Canvas setup
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Canvas dimensions
const canvasWidth = canvas.width;
const canvasHeight = canvas.height;

// Ocean background
function drawOcean() {

    // Main ocean color
    ctx.fillStyle = "#0096c7";

    ctx.fillRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    // Ocean waves
    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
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

// Draw game screen
function drawGame() {

    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    drawOcean();
}

// Initial display
drawGame();

console.log("Ocean Canvas Initialized!");