let startTimer = 180;
let playerCliked = false;
let playerClicks = 0;
let playerLives = 3;
let cardHideTimer = 0;
let firstCardNum = 0;
let secondCardNum = 0;
let arPaterns = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
let arCardsFliped = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

function setup() {
  createCanvas(400, 400);
  colorMode(HSB);
  custumShuffle(arPaterns);
}
function draw() {
  background(30);
  if(startTimer > 0) {
    drawStart();
    startTimer -= 1;
  } else
  if(playerLives > 0) {
    drawCards();
    drawReset();
    checkCardsMatch();
    checkWin();
    if(cardHideTimer > 1) {
      cardHideTimer -= 1;
    }
  } else 
  {
    fill(0);
    textSize(60);
    textAlign(CENTER, CENTER);
    text("Game Over", 200, 200);
    textSize(20);
    text("Click anywhere to play again", 200, 235);
  }
}

function drawStart() {
  fill(100, 0, 100);
  rect(20, 8, startTimer*2, 15);
  fill(0);
  textSize(12);
  textAlign(CENTER, CENTER);
  text("Remember which one is which!", 200, 15);
  for(let i = 0; i < 4; i++) {
    for(let i1 = 0; i1 < 4; i1++) {
      let x = 55 + 95*i1;
      let y = 55 + 95*i;
      fill(255);
      circle(x, y, 60);
      if(arPaterns[(i1+(4*i))] == 1) {
        fill(0, 100, 100);
        rect(x-10, y-10, 20, 20);
      } else
      if(arPaterns[(i1+(4*i))] == 2) {
        fill(55, 100, 100);
        rect(x-15, y-5, 30, 10);
      } else
      if(arPaterns[(i1+(4*i))] == 3) {
        fill(100, 100, 100);
        circle(x, y, 25);
      } else 
      if(arPaterns[(i1+(4*i))] == 4) {
        fill(255, 100, 100);
        triangle(x-10, y+10, x, y-10, x+10, y+10);
      } else
      if(arPaterns[(i1+(4*i))] == 5) {
        fill(0, 100, 100);
        rect(x-14, y-14, 10, 10);
        rect(x+6 , y-14, 10, 10);
        rect(x-14, y+6 , 10, 10);
        rect(x+6 , y+6 , 10, 10);
      } else
      if(arPaterns[(i1+(4*i))] == 6) {
        fill(55, 100, 100);
        rect(x-14, y-15, 10, 30);
        rect(x+6 , y-15, 10, 30);
      } else
      if(arPaterns[(i1+(4*i))] == 7) {
        fill(100, 100, 100);
        circle(x-7, y-7, 10);
        circle(x+7, y-7, 10);
        circle(x-7, y+7, 10);
        circle(x+7, y+7, 10);
      } else 
      if(arPaterns[(i1+(4*i))] == 8) {
        fill(200, 100, 100);
        triangle(x-10, y-10, x, y+10, x+10, y-10);
      }
    }
  }
}
function drawCards() {
  if(playerCliked == false) {
    fill(0);
    textSize(12);
    textAlign(CENTER, CENTER);
    text("Click one", 200, 15);
  } else
  {
    fill(0);
    textSize(12);
    textAlign(CENTER, CENTER);
    text("Mistakes left:" + playerLives, 200, 15);
  }
  for(let i = 0; i < 4; i++) {
    for(let i1 = 0; i1 < 4; i1++) {
      let x = 55 + 95*i1;
      let y = 55 + 95*i;
      if(arCardsFliped[(i1+(4*i))] == 2) {
        fill(100, 0, 80);
        circle(x, y, 60);
      } else
      {
        fill(255);
        circle(x, y, 60);
      }
      if(arCardsFliped[(i1+(4*i))] == 1 || arCardsFliped[(i1+(4*i))] == 2) {
        if(arPaterns[(i1+(4*i))] == 1) {
          fill(0, 100, 100);
          rect(x-10, y-10, 20, 20);
        } else
        if(arPaterns[(i1+(4*i))] == 2) {
          fill(55, 100, 100);
          rect(x-15, y-5, 30, 10);
        } else
        if(arPaterns[(i1+(4*i))] == 3) {
          fill(100, 100, 100);
          circle(x, y, 25);
        } else 
        if(arPaterns[(i1+(4*i))] == 4) {
          fill(255, 100, 100);
          triangle(x-10, y+10, x, y-10, x+10, y+10);
        } else
        if(arPaterns[(i1+(4*i))] == 5) {
          fill(0, 100, 100);
          rect(x-14, y-14, 10, 10);
          rect(x+6 , y-14, 10, 10);
          rect(x-14, y+6 , 10, 10);
          rect(x+6 , y+6 , 10, 10);
        } else
        if(arPaterns[(i1+(4*i))] == 6) {
          fill(55, 100, 100);
          rect(x-14, y-15, 10, 30);
          rect(x+6 , y-15, 10, 30);
        } else
        if(arPaterns[(i1+(4*i))] == 7) {
          fill(100, 100, 100);
          circle(x-7, y-7, 10);
          circle(x+7, y-7, 10);
          circle(x-7, y+7, 10);
          circle(x+7, y+7, 10);
        } else 
        if(arPaterns[(i1+(4*i))] == 8) {
          fill(200, 100, 100);
          triangle(x-10, y-10, x, y+10, x+10, y-10);
        }
      }
    }
  }
}
function drawReset() {
  fill(255);
  circle(380, 380, 35);
  fill(0);
  textSize(12);
  textAlign(CENTER, CENTER);
  text('Reset', 380, 380);
}

function checkCardsMatch() {
  if(playerClicks >= 2) {
    for(let i = 0; i < 16; i++) {
      if(arCardsFliped[i] == 1 && firstCardNum == 0) {
        firstCardNum = arPaterns[i];
      } else
      if(arCardsFliped[i] == 1 && secondCardNum == 0){
        secondCardNum = arPaterns[i];
      }
    }
    if(firstCardNum == secondCardNum) {
      for(let i = 0; i < 16; i++) {
        if(arCardsFliped[i] == 1) {
          arCardsFliped[i] = 2;
        }
      }
      playerClicks = 0;
      firstCardNum = 0;
      secondCardNum = 0;
    } else
    {
      if(cardHideTimer == 1) {
        for(let i = 0; i < 16; i++) {
          if(arCardsFliped[i] == 1) {
            arCardsFliped[i] = 0;
          }
        }
        playerClicks = 0;
        playerLives -= 1;
        firstCardNum = 0;
        secondCardNum = 0;
        cardHideTimer = 0;
      } else
      if(cardHideTimer == 0) {
        cardHideTimer = 61;
      }
    }
  }
}
function checkWin() {
  if(arCardsFliped.indexOf(0) == -1 && arCardsFliped.indexOf(1) == -1) {
    fill(0);
    textSize(60);
    textAlign(CENTER, CENTER);
    text("You Win!", 200, 200);
    textSize(20);
    text("Click anywhere to play again", 200, 235);
    fill((100/255)*100);
    push();
    noStroke();
    circle(380, 380, 40);
    pop();
  }
}

function mouseClicked() {
  if(startTimer <= 0) {
    if(playerLives > 0) {
      playerCliked = true;
      checkCardClick();
      checkResetClick();
      if(arCardsFliped.indexOf(0) == -1 && arCardsFliped.indexOf(1) == -1) {
        startTimer = 180;
        playerCliked = false;
        playerClicks = 0;
        playerLives = 3;
        cardHideTimer = 0;
        firstCardNum = 0;
        secondCardNum = 0;
        arPaterns = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
        arCardsFliped = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        custumShuffle(arPaterns);
      }
    } else {
      startTimer = 180;
      playerCliked = false;
      playerClicks = 0;
      playerLives = 3;
      cardHideTimer = 0;
      firstCardNum = 0;
      secondCardNum = 0;
      arPaterns = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
      arCardsFliped = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      custumShuffle(arPaterns);
    }
  }
}
function checkCardClick() {
  if(playerClicks <= 1) {
    for(let i = 0; i < 4; i++) {
      for(let i1 = 0; i1 < 4; i1++) {
        let x = 55 + 95*i1;
        let y = 55 + 95*i;
        if(dist(mouseX, mouseY, x, y) < 30 && arCardsFliped[(i1+(4*i))] == 0) {
          arCardsFliped[(i1+(4*i))] = 1;
          playerClicks++;
        }
      }
    }
  }
}
function checkResetClick() {
  if(dist(mouseX, mouseY, 380, 380) < 35/2) {
    startTimer = 180;
    playerCliked = false;
    playerClicks = 0;
    playerLives = 3;
    cardHideTimer = 0;
    firstCardNum = 0;
    secondCardNum = 0;
    arPaterns = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
    arCardsFliped = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    custumShuffle(arPaterns);
  }
}

function custumShuffle(array) {
  let currentIndex = array.length;

  // While there remain elements to shuffle...
  while (currentIndex != 0) {

    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
} //this function i copied from this website: https://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array