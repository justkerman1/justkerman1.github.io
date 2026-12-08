let arNumbers = [0, 0];
let typing1stNum = false;
let typing2ndNum = false;
let operation = 0; //0=adding, 1=subtracting, 2=multiplying, 3=dividing
let answer = 0;

function setup() {
  createCanvas(400, 400);
}
function draw() {
  background(30);
  textSize(40);
  textAlign(CENTER, CENTER);
  text('Calculator', 200, 50); //title
  rect(105, 95 , 90, 30); //operations buttons
  textSize(15);
  text('add', 150, 110);
  rect(105, 135, 90, 30);
  text('multiply', 150, 150);
  rect(205, 95 , 90, 30);
  text('subtract', 250, 110);
  rect(205, 135, 90, 30);
  text('divide', 250, 150);
  rect(140, 205, 40, 40); //typing boxes
  rect(220, 205, 40, 40);
  push();
  fill(0);
  if(operation == 0) {
    rect(197, 212, 6, 26);
    rect(187, 222, 26, 6);
  } else
  if(operation == 1) {
    rect(187, 222, 26, 6);
  } else
  if(operation == 2) {
    rotate(QUARTER_PI);
    rect(298, 5, 6, 26);
    rect(288, 15, 26, 6);
  } else
  if(operation == 3) {
    circle(200, 215, 10);
    rect(187, 222, 26, 6);
    circle(200, 235, 10);
  }
  rect(190, 250, 6, 26);
  rect(204, 250, 6, 26);
  pop();
  textSize(25);
  text(arNumbers[0], 160, 225);
  text(arNumbers[1], 240, 225);
  if(keyIsPressed && keyCode == 13) {
    if(operation == 0) {
      answer = arNumbers[0] + arNumbers[1];
    } else
    if(operation == 1) {
      answer = arNumbers[0] - arNumbers[1];
    } else
    if(operation == 2) {
      answer = arNumbers[0] * arNumbers[1];
    } else
    if(operation == 3) {
      answer = arNumbers[0] / arNumbers[1];
    }
  }
  rect(180, 281, 40, 40);
  text(answer, 200, 301);
}

function keyPressed() {
  if(typing1stNum) {
    if(keyCode==48) {
      arNumbers[0] = 10*arNumbers[0] + 0;
    } else
    if(keyCode==49) {
      arNumbers[0] = 10*arNumbers[0] + 1;
    } else
    if(keyCode==50) {
      arNumbers[0]= 10*arNumbers[0] + 2;
    } else
    if(keyCode==51) {
      arNumbers[0]= 10*arNumbers[0] + 3;
    } else
    if(keyCode==52) {
      arNumbers[0]= 10*arNumbers[0] + 4;
    } else
    if(keyCode==53) {
      arNumbers[0]= 10*arNumbers[0] + 5;
    } else
    if(keyCode==54) {
      arNumbers[0]= 10*arNumbers[0] + 6;
    } else
    if(keyCode==55) {
      arNumbers[0]= 10*arNumbers[0] + 7;
    } else
    if(keyCode==56) {
      arNumbers[0]= 10*arNumbers[0] + 8;
    } else
    if(keyCode==57) {
      arNumbers[0]= 10*arNumbers[0] + 9;
    }
  } else
  if(typing2ndNum) {
    if(keyCode==48) {
      arNumbers[1] = 10*arNumbers[1] + 0
    } else
    if(keyCode==49) {
      arNumbers[1]= 10*arNumbers[1] + 1;
    } else
    if(keyCode==50) {
      arNumbers[1]= 10*arNumbers[1] + 2;
    } else
    if(keyCode==51) {
      arNumbers[1]= 10*arNumbers[1] + 3;
    } else
    if(keyCode==52) {
      arNumbers[1]= 10*arNumbers[1] + 4;
    } else
    if(keyCode==53) {
      arNumbers[1]= 10*arNumbers[1] + 5;
    } else
    if(keyCode==54) {
      arNumbers[1]= 10*arNumbers[1] + 6;
    } else
    if(keyCode==55) {
      arNumbers[1]= 10*arNumbers[1] + 7;
    } else
    if(keyCode==56) {
      arNumbers[1]= 10*arNumbers[1] + 8;
    } else
    if(keyCode==57) {
      arNumbers[1]= 10*arNumbers[1] + 9;
    }
  }
}

function mouseClicked() {
  checkOperationButtonClicked();
  checkTypingClick();
}
function checkOperationButtonClicked() {
  if(checkMouseContact(105, 95 , 90, 30)) {
    operation = 0;
  } else
  if(checkMouseContact(105, 135, 90, 30)) {
    operation = 2;
  } else
  if(checkMouseContact(205, 95 , 90, 30)) {
    operation = 1;
  } else
  if(checkMouseContact(205, 135, 90, 30)) {
    operation = 3;
  }
}
function checkTypingClick() {
  if(checkMouseContact(140, 205, 40, 40)) {
    typing1stNum = true;
    typing2ndNum = false;
    arNumbers[0] = 0;
  } else
  if(checkMouseContact(220, 205, 40, 40)) {
    typing1stNum = false;
    typing2ndNum = true;
    arNumbers[1] = 0;
  } else {
    typing1stNum = false;
    typing2ndNum = false;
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