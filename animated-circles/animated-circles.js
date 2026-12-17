let circle1X = 180;
let circle2X = 220;
let goingRight = true;
let swiches = 0;

function setup() {
  createCanvas(400, 400);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(30);
  if(keyIsDown('Space')) {
    circle2X += 3;
    circle1X -= 3;
  }
  circle2X++;
  circle1X--;
  if(circle1X < 130) {
    circle2X = 130;
    circle1X = 270;
    swiches++;
  }
  fill(255);
  circle(circle1X, 200, 120);
  circle(circle2X, 200, 120);
  if(swiches >= 30 && keyCode !== 32) {
    fill(50);
    text('hold space to make them go faster', 200, 10);
  }
  if(swiches >= 200) {
    fill(50);
    rect(350, 0, 1, 20);
    rect(370, 0, 1, 20);
    text('1', 360, 10);
    rect(120, 0, 1, 20);
    rect(80 , 0, 1, 20);
    text('2', 100, 10);
    rect(220, 0, 1, 20);
    rect(180, 0, 1, 20);
    text('3', 200, 10);
    rect(290, 0, 1, 20);
    rect(250, 0, 1, 20);
    text('4', 270, 10);
  }
}