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

const gameState = {
  lose: "gameLose",
  intro: "gameIntro",
  active: "gameActive",
};
//  Track the current gamestate, intro by default
let currentGameState = gameState.intro;
// Make an introductory button
const startButton = new Button(100, 150, 200, 100, "Start");
const restartButton = new Button(100, 150, 200, 100, "Restart");

function preload() {
  img = loadImage("star.png"); //image of star
}

function setup() {
  createCanvas(400, 600);
  setting = new Setting(100); //using the setting class
  platforms.push(new BreakingPlatform(200, 400, 120, 20)); // add a breaking platform
  gameCharacter = new StarPlayer(100, 500, img); //using the star class
  platforms.push(new Platform(100, 500, 200, 20));
  platforms.push(new MovingPlatform(220, 400, 120, 20));
  platforms.push(new MovingPlatform(40, 300, 120, 20));
  platforms.push(new BreakingPlatform(200, 200, 120, 20));
  // Find the highest existing platform
    highestPlatformY = Math.min(
        ...platforms.map(platform => platform.yPos));
    
  cameraY=0;
}

function keyPressed() {
    if (key == " " || keyCode == UP_ARROW) {
        gameCharacter.jump();
    } 
}

//displaying our images
function draw() {
  setting.progress = 0.5;
  setting.display();

  if (currentGameState === gameState.intro) {
        startButton.draw();
  }else if (currentGameState === gameState.active) {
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
    } else if (currentGameState === gameState.lose) {
        restartButton.draw();

        // Death screen
        fill(255, 0, 0);
        textSize(40);
        textAlign (CENTER);
        text("GAME OVER", width / 2, 300);

        fill(255);
        textSize(20);
        text("You fell!", width / 2, 350);

    }
}

function generatePlatforms() {

    // Find a random horizontal position
    let randomX = random(0, width - 120);

    // Create a platform above the highest platform
    let newY = highestPlatformY - platformGap;

    // Add the new platform
    platforms.push(
        new Platform(randomX, newY, 120, 20)
    );

    // Update the highest platform position
    highestPlatformY = newY;
}

function removeOldPlatforms() {

    for (let i = platforms.length - 1; i >= 0; i--) {

        // Check if platform is below the screen
        if (platforms[i].yPos + cameraY > height) {

            // Remove platform
            platforms.splice(i, 1);
        }
    }
}

function mouseClicked() {
    if (currentGameState === gameState.intro && startButton.isHovered()) {
        currentGameState = gameState.active;
        cameraY = 0;
    }
    else if (currentGameState === gameState.lose && restartButton.isHovered()) {
    currentGameState = gameState.active;
    cameraY = 0;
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
