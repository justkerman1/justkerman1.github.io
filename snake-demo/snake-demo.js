let arBodyX = [100];
let arBodyY = [100];
let lastMouseX = 0;
let lastMouseY = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(30);
  if(lastMouseX != mouseX || lastMouseY != mouseY) {
    addBodySegment();
  }
  lastMouseX = mouseX;
  lastMouseY = mouseY;
  drawSnake();
}
function drawSnake() {
  for(let i = 0; i < arBodyX.length; i++) {
    fill(50);
    noStroke();
    circle(arBodyX[i], arBodyY[i], 30);
  }
}

function addBodySegment() {
  arBodyX.push(mouseX);
  arBodyY.push(mouseY);
  if(arBodyX.length > 50) {
    arBodyX.shift();
    arBodyY.shift();
  }
}