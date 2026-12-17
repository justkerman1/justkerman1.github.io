let shown = false;

function setup() {
  createCanvas(110, 70);
}

function draw() {
  background(10);
  textAlign(CENTER, CENTER);
  fill(40);
  if(shown) {
    text('^', 10, 13);
  } else {
    rotate(PI);
    text('^', -10, -10);
    rotate(-1*PI);
  }
  if(shown) {
    text('animated circles', 55, 25)
    text('20w14infinite  ant', 55, 40);
    text('(0, 3, 0)', 55, 55);
  }
}

function mouseClicked() {
  if(dist(mouseX, mouseY, 10, 10) < 10) {
    if(shown) {
      shown = false;
    } else {
      shown = true;
    }
  }
}