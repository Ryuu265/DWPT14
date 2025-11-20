const canvas = document.getElementById("gamecanvas");
const ctx = canvas.getContext("2d");
const restartButton = document.getElementById("restartButton");
const currentScoreElement = document.getElementById("currentScore");
const topScoreElement = document.getElementById("topScore");

const box = 20;
let snake;
let food;
let score;
let direction;
let game;
let gameSpeed = 100;

let topScore = localStorage.getItem("topScore") || 0;

// --- SETUP ---
function startGame() {
  snake = [];
  snake[0] = { x: 10 * box, y: 10 * box };

  score = 0;
  direction = null;

  // Perbarui tampilan skor saat game dimulai
  updateScoreDisplay();

  generateFood();

  if (game) clearInterval(game);
  game = setInterval(draw, gameSpeed);
}

function generateFood() {
  let newFoodPosition;
  do {
    newFoodPosition = {
      x: Math.floor(Math.random() * (canvas.width / box - 2) + 1) * box,
      y: Math.floor(Math.random() * (canvas.height / box - 2) + 1) * box,
    };
  } while (isFoodOnSnake(newFoodPosition));

  food = newFoodPosition;
}

function isFoodOnSnake(pos) {
  for (let i = 0; i < snake.length; i++) {
    if (pos.x === snake[i].x && pos.y === snake[i].y) {
      return true;
    }
  }
  return false;
}

// Fungsi baru untuk memperbarui tampilan skor di HTML
function updateScoreDisplay() {
  currentScoreElement.textContent = `SKOR: ${score}`;
  topScoreElement.textContent = `TOP SKOR: ${topScore}`;
}

// --- CONTROL ---
document.addEventListener("keydown", (e) => {
  if (e.key.startsWith("Arrow")) e.preventDefault();

  if (e.key === "ArrowLeft" && direction !== "right") direction = "left";
  else if (e.key === "ArrowUp" && direction !== "down") direction = "up";
  else if (e.key === "ArrowRight" && direction !== "left") direction = "right";
  else if (e.key === "ArrowDown" && direction !== "up") direction = "down";
});

function collision(head, array) {
  for (let i = 1; i < array.length; i++) {
    if (head.x === array[i].x && head.y === array[i].y) return true;
  }
  return false;
}

// --- GAME LOOP ---
function draw() {
  ctx.fillStyle = "#333";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#0f0";
  ctx.lineWidth = 2;
  ctx.strokeRect(box, box, canvas.width - 2 * box, canvas.height - 2 * box);

  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "#00FF00" : "#00CC00";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
    ctx.strokeStyle = "#004d00";
    ctx.strokeRect(snake[i].x, snake[i].y, box, box);
  }

  ctx.fillStyle = "#FF0000";
  ctx.fillRect(food.x, food.y, box, box);
  ctx.strokeStyle = "#CC0000";
  ctx.strokeRect(food.x, food.y, box, box);

  if (!direction) {
    ctx.fillStyle = "white";
    ctx.font = "16px 'Press Start 2P', Arial";
    ctx.textAlign = "center";
    ctx.fillText(
      "TEKAN PANAH UNTUK MULAI",
      canvas.width / 2,
      canvas.height / 2
    );
    return;
  }

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "left") snakeX -= box;
  if (direction === "up") snakeY -= box;
  if (direction === "right") snakeX += box;
  if (direction === "down") snakeY += box;

  let newHead = { x: snakeX, y: snakeY };

  if (
    snakeX < box ||
    snakeX >= canvas.width - box ||
    snakeY < box ||
    snakeY >= canvas.height - box ||
    collision(newHead, snake)
  ) {
    clearInterval(game);

    if (score > topScore) {
      topScore = score;
      localStorage.setItem("topScore", topScore);
      updateScoreDisplay();
    }

    ctx.fillStyle = "white";
    ctx.font = "30px 'Press Start 2P', Arial";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER!", canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = "20px 'Press Start 2P', Arial";
    ctx.fillText(
      "Skor Akhir: " + score,
      canvas.width / 2,
      canvas.height / 2 + 20
    );
    return;
  }

  if (newHead.x === food.x && newHead.y === food.y) {
    score++;
    updateScoreDisplay();
    generateFood();
  } else {
    snake.pop();
  }

  snake.unshift(newHead);
}

restartButton.addEventListener("click", startGame);

startGame();
