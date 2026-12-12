import StarPlayer from "./Star.js";
import Setting from "./background.js";
import Platform from "./platform.js";
import MovingPlatform from "./movingPlatform.js";
import BreakingPlatform from "./breakingPlatform.js";
import Button from "./button.js";

let platforms = []; // array that holds all the clouds
let platformGap = 100;
let highestPlatformY = 0;
let img;
let gameCharacter; //name for object or the star
let setting;
let cameraY = 0;
let score = 0;

const gameState = {
  lose: "gameLose",
  intro: "gameIntro",
  active: "gameActive",
};
//  Track the current gamestate, intro by default
let currentGameState = gameState.intro;
// Make an introductory button
const startButton = new Button(100, 150, 200, 100, "Start");
const restartButton = new Button(100, 400, 200, 60, "Restart");

function preload() {
  img = loadImage("star.png"); //image of star
}

function setup() {
  createCanvas(400, 600);
  setting = new Setting(100); //using the setting class
  gameCharacter = new StarPlayer(100, 500, img); //using the star class
  platforms.push(new Platform(100, 500, 200, 20));
  platforms.push(new MovingPlatform(220, 400, 120, 20));
  platforms.push(new MovingPlatform(40, 300, 120, 20));
  platforms.push(new BreakingPlatform(200, 200, 120, 20));
  // Find the highest existing platform
  //usuing the array platforms and using .map to go through every collections yPos
  highestPlatformY = Math.min(...platforms.map((platform) => platform.yPos));

  cameraY = 0;
}

function keyPressed() {
  if (key == " " || keyCode == UP_ARROW) {
    gameCharacter.jump();
  }
}

//displaying our images
function draw() {
  if (currentGameState !== gameState.lose) {
    setting.progress = Math.min(cameraY / 3000, 1);
    setting.display();
  } //allows for the death screen to pop up in front of the setting

  if (currentGameState === gameState.intro) {
    startButton.draw();
  } else if (currentGameState === gameState.active) {
    // loop that updates and draws every cloud
    for (let i = platforms.length - 1; i >= 0; i--) {
      platforms[i].update();

      if (platforms[i].isGone()) {
        platforms.splice(i, 1);
      }
    }

    // Generate platforms when needed
    if (highestPlatformY + cameraY > -100) {
      generatePlatforms();
      removeOldPlatforms();
    }

    gameCharacter.move();

    // Check collision with every platform
    for (let i = 0; i < platforms.length; i++) {
      if (
        platforms[i].canLandOn() &&
        gameCharacter.landOnPlatform(platforms[i])
      ) {
        platforms[i].onLanding(gameCharacter);
      }
    }

    // Camera follows player upwards
    if (gameCharacter.yPos < height * 0.4 - cameraY) {
      cameraY = height * 0.4 - gameCharacter.yPos;
    }

    score = Math.floor(cameraY / 10); // adds 1 point for every 10 pixels climbed

    // Check if player falls off the screen
    if (gameCharacter.yPos + cameraY > height) {
      currentGameState = gameState.lose;
    }
    push();
    translate(0, cameraY);

    for (let i = platforms.length - 1; i >= 0; i--) {
      platforms[i].draw();
    }

    gameCharacter.show();

    pop();

    // score counter in the top left
    push();
    fill("white");
    stroke("black");
    strokeWeight(3);
    textSize(24);
    textAlign(LEFT, TOP);
    text(`Score: ${score}`, 10, 10);
    pop();
  } else if (currentGameState === gameState.lose) {
    // Death screen
    fill(255, 0, 0);
    textSize(40);
    textAlign(CENTER);
    text("GAME OVER", width / 2, 300);

    fill(255);
    textSize(20);
    text("You fell!", width / 2, 350);
    text(`Score: ${score}`, width / 2, 385);
    //drawing the restart button manually
    // Draw restart button manually
    push();

    fill(200);
    rect(100, 400, 200, 60);

    fill(0);
    textSize(30);
    textAlign(CENTER, CENTER);
    text("Restart", 200, 430);

    pop();
  }
}

function generatePlatforms() {
  // Find a random horizontal position
  let randomX = random(0, width - 120);

  // Create a platform above the highest platform
  let newY = highestPlatformY - platformGap;

  // Randomly choose a platform type out of the three options
  let platformType = random(0, 3);

  if (platformType < 1) {
    platforms.push(new Platform(randomX, newY, 120, 20));
  } else if (platformType < 2) {
    platforms.push(new BreakingPlatform(randomX, newY, 120, 20));
  } else {
    platforms.push(new MovingPlatform(randomX, newY, 120, 20));
  }

  // Update the highest platform position
  highestPlatformY = newY;
}

function removeOldPlatforms() {
  for (let i = platforms.length - 1; i >= 0; i--) {
    // Check if platform is below the screen
    if (platforms[i].yPos + cameraY > height) {
      // Remove 1 platform
      platforms.splice(i, 1);
    }
  }
}

function resetGame() {
  // Clear all existing platforms
  platforms.length = 0;

  // Recreate the starting platforms
  platforms.push(new Platform(100, 500, 200, 20));
  platforms.push(new MovingPlatform(220, 400, 120, 20));
  platforms.push(new MovingPlatform(40, 300, 120, 20));
  platforms.push(new BreakingPlatform(200, 200, 120, 20));

  // Reset the star
  gameCharacter = new StarPlayer(100, 500, img);

  // Reset camera
  cameraY = 0;

  // Reset score
  score = 0;

  // Reset highest platform position
  highestPlatformY = Math.min(...platforms.map((platform) => platform.yPos));
}

function mouseClicked() {
  if (currentGameState === gameState.intro && startButton.isHovered()) {
    currentGameState = gameState.active;
    cameraY = 0;
  } else if (currentGameState === gameState.lose && restartButton.isHovered()) {
    //using the resetgame function
    resetGame();
    currentGameState = gameState.active;
  }
}

//making the functions accessible globally
//this fixed the problem of the functions never being read
window.preload = preload;
window.setup = setup;
window.draw = draw;
window.removeOldPlatforms = removeOldPlatforms;
window.keyPressed = keyPressed;
window.mouseClicked = mouseClicked;
window.resetGame = resetGame;
