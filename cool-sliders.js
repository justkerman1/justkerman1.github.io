let arSliderXs = [35, 35];
let curentSlider = -1;
let timer = 200;
let easterEggFound = false;

function setup() {
  createCanvas(400, 400);
}
function draw() {
  background(30);
  for(let i = 0; i < arSliderXs.length; i++) {
    fill(255);
    rect(30, (i+1)*30, 340, 10);
  }
  for(let i = 0; i < arSliderXs.length; i++) {
    fill(255);
    circle(arSliderXs[i], (i+1)*30 + 5, 25);
  }
  drawEasterEgg();
}

function drawEasterEgg() {
if(easterEggFound) {
  if(timer > 0) {
    timer--;
  }
  fill(50);
  stroke(30);
  rect(40, 160, 320, 200);
  fill(0, 0, 200);
  textSize(50);
  textAlign(CENTER, CENTER);
  text('secret page!', 200, 260);
  fill(30);
  rect(40, 160, 320, timer);
}
}

function mousePressed() {
  for(let i = 0; i < arSliderXs.length; i++) {
    if(dist(mouseX, mouseY, arSliderXs[i], (i+1)*30 + 5) < 25/2) {
      curentSlider = i;
    } else if(mouseY > (arSliderXs.length+1)*30 + 15) {
      curentSlider = -1;
    }
  }
  if(easterEggFound && checkMouseContact(60, 230, 280, 60)) {
    window.location = 'https://justkerman1.github.io/five-circles/';
  }
}
function mouseDragged() {
  if(curentSlider > -1 && mouseX < 370 && mouseX > 30) {
    arSliderXs[curentSlider] = mouseX;
  }
}

function keyPressed() {
  if(keyCode == 38) {
    arSliderXs.pop();
  } else 
  if(keyCode == 40) {
    arSliderXs.push(35);
  } else 
  if(keyCode == 32) {
    if(arSliderXs[0] > 350) {
    if(arSliderXs[1] < 120 && arSliderXs[1] >  80) {
    if(arSliderXs[2] < 220 && arSliderXs[2] > 180) {
    if(arSliderXs[3] < 290 && arSliderXs[3] > 250) {
      easterEggFound = true;
    }
    }
    }
    }
  }
}

function checkMouseContact(x1, y1, w1, h1) {
  if(mouseX > x1 && mouseX < x1+w1) {
    if(mouseY >y1 && mouseY < y1+h1) {
      return true;
    } else {
      return false;
    }
  } else {
    return false;
  }
}