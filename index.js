const grid = document.querySelector(".grid");
let levelHeight = 20;
let levelWidth = 20;

const cells = [];

let snakeY = 0;
let snakeX = 10;

let appleX;
let appleY;
let apple;
let dx = 1;
let dy = 0;
for (let i = 0; i < levelHeight * levelWidth; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");

  grid.appendChild(cell);
  cells.push(cell);
}

const snakeCells = [10];
spawnApple();
const initialCell = cells[snakeCells[0]];
initialCell.classList.add("snake");

const gmloop = setInterval(moveSnake, 100);

function moveSnake() {
  const nextX = snakeX + dx;
  const nextY = snakeY + dy;

  if (nextX < 0 || nextX >= levelWidth || nextY < 0 || nextY >= levelHeight) {
    clearInterval(gmloop);
    gameLoose();
    return;
  }
  const eating = eatApple(nextX, nextY);
  const newHead = nextY * levelWidth + nextX;
  if (checkSnakeCollision(newHead)) {
    clearInterval(gmloop);
    gameLoose();
    return;
  }
  snakeCells.unshift(newHead);
  cells[newHead].classList.add("snake");
  if (eating) {
    console.log("ate");
    cells[apple].classList.remove("apple");
    spawnApple();
  } else {
    const tail = snakeCells.pop();
    cells[tail].classList.remove("snake");
  }

  snakeX = nextX;
  snakeY = nextY;
}

document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowDown":
      dx = 0;
      dy = +1;
      break;
    case "ArrowUp":
      dx = 0;
      dy = -1;
      break;
    case "ArrowRight":
      dx = +1;
      dy = 0;
      break;
    case "ArrowLeft":
      dx = -1;
      dy = 0;
      break;
  }
});

function spawnApple() {
  apple = Math.floor(Math.random() * levelWidth * levelHeight);
  console.log(apple);
  cells[apple].classList.add("apple");
}

function eatApple(x, y) {
  const nextCell = y * levelWidth + x;
  if (nextCell == apple) {
    return true;
  }

  return false;
}

function checkCollision(x, y) {
  if (x < 0 || x >= levelWidth || y < 0 || y >= levelHeight) {
    console.log("collide", x);
  }
}

function checkSnakeCollision(head) {
  return snakeCells.includes(head);
}

function gameLoose() {
  const body = document.querySelector("body");
  loseMessage = document.createElement("p");
  loseMessage.innerHTML = "You lost haha";
  body.appendChild(loseMessage);
}
