let text1X = 0;
let text2X = 0;
function setup() {
  createCanvas(400, 100);
  colorMode(HSB);
}

function draw() {
  background(30);
  text1X++;
  text2X = text1X - width;
  if(text1X > width) {
    text1X = text2X;
    text2X = text1X - width;
  }
  fill(50);
  textAlign(LEFT, CENTER);
  textSize(60);
  text("hello", text1X, 50);
  text("hello", text2X, 50);
}