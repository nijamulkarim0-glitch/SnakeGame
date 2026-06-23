// =========================
// DOM ELEMENTS
// =========================

const gameBoard = document.getElementById("game-board");
const scoreElement = document.getElementById("score");

// =========================
// GAME VARIABLES
// =========================

let score = 0;

// Snake body coordinates
// [row, column]
let snake = [
    [13, 13]
];

// Food coordinate
let food = generateFood();

// Velocity
let velocityX = 0;
let velocityY = 0;

// Game speed (milliseconds)
const GAME_SPEED = 120;

// =========================
// FOOD GENERATION
// =========================

function generateFood() {

    return [
        Math.floor(Math.random() * 25) + 1,
        Math.floor(Math.random() * 25) + 1
    ];
}

// =========================
// DRAW GAME
// =========================

function drawGame() {

    gameBoard.innerHTML = "";

    // Draw Food
    const foodElement = document.createElement("div");

    foodElement.classList.add("food");

    foodElement.style.gridArea =
        `${food[0]} / ${food[1]}`;

    gameBoard.appendChild(foodElement);

    // Draw Snake
    snake.forEach(segment => {

        const snakeElement = document.createElement("div");

        snakeElement.classList.add("snake");

        snakeElement.style.gridArea =
            `${segment[0]} / ${segment[1]}`;

        gameBoard.appendChild(snakeElement);
    });
}

// =========================
// MOVE SNAKE
// =========================

function moveSnake() {

    // Don't move until key pressed
    if (velocityX === 0 && velocityY === 0) {
        drawGame();
        return;
    }

    const head = snake[0];

    const newHead = [
        head[0] + velocityY,
        head[1] + velocityX
    ];

    // =========================
    // FOOD COLLISION
    // =========================

    const ateFood =
        newHead[0] === food[0] &&
        newHead[1] === food[1];

    // Add new head
    snake.unshift(newHead);

    if (ateFood) {

        score += 10;
        scoreElement.textContent = score;

        food = generateFood();

        // Skip pop() so snake grows

    } else {

        // Remove tail block
        snake.pop();
    }

    // Check collisions
    checkGameOver();

    drawGame();
}

// =========================
// GAME OVER CHECK
// =========================

function checkGameOver() {

    const head = snake[0];

    // =========================
    // WALL COLLISION
    // =========================

    if (
        head[0] < 1 ||
        head[0] > 25 ||
        head[1] < 1 ||
        head[1] > 25
    ) {
        gameOver();
        return;
    }

    // =========================
    // SELF COLLISION
    // =========================

    for (let i = 1; i < snake.length; i++) {

        if (
            head[0] === snake[i][0] &&
            head[1] === snake[i][1]
        ) {
            gameOver();
            return;
        }
    }
}

// =========================
// RESET GAME
// =========================

function gameOver() {

    alert(`Game Over! Final Score: ${score}`);

    score = 0;
    scoreElement.textContent = score;

    snake = [
        [13, 13]
    ];

    velocityX = 0;
    velocityY = 0;

    food = generateFood();

    drawGame();
}

// =========================
// KEYBOARD CONTROLS
// =========================

document.addEventListener("keydown", (event) => {

    switch (event.key) {

        case "ArrowUp":

            // Ignore reverse movement
            if (velocityY !== 1) {
                velocityX = 0;
                velocityY = -1;
            }
            break;

        case "ArrowDown":

            if (velocityY !== -1) {
                velocityX = 0;
                velocityY = 1;
            }
            break;

        case "ArrowLeft":

            if (velocityX !== 1) {
                velocityX = -1;
                velocityY = 0;
            }
            break;

        case "ArrowRight":

            if (velocityX !== -1) {
                velocityX = 1;
                velocityY = 0;
            }
            break;
    }
});

// =========================
// INITIAL DRAW
// =========================

drawGame();

// =========================
// GAME LOOP
// =========================

setInterval(moveSnake, GAME_SPEED);
