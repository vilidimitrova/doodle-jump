import StarPlayer from "./Star.js";
import Setting from "./background.js";
import Platform from "./platform.js";
import MovingPlatform from "./movingPlatform.js";
import BreakingPlatform from "./breakingPlatform.js";
import Button from "./button.js";

let platforms = []; // array that holds all the clouds
let img;
let gameCharacter; //name for object or the star
let setting;

const gameState = {
  lose: "gameLose",
  intro: "gameIntro",
  active: "gameActive",
};
//  Track the current gamestate, intro by default
let currentGameState = gameState.intro;
// Make an introductory button
const startButton = new Button(100, 150, 200, 100, "Start");

function preload() {
  img = loadImage("star.png"); //image of star
}

function setup() {
  createCanvas(400, 600);
  setting = new Setting(100); //using the setting class
  platforms.push(new BreakingPlatform(200, 400, 120, 20)); // add a breaking platform
  gameCharacter = new StarPlayer(100, 500, img); //using the star class
  platforms.push(new Platform(100, 500, 200, 20)); // add a platform
  platforms.push(new MovingPlatform(100, 300, 120, 20)); // add a moving platform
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
  } else if (currentGameState === gameState.active) {
    // loop that updates and draws every cloud
    for (let i = platforms.length - 1; i >= 0; i--) {
      platforms[i].update();
      platforms[i].draw();
      if (platforms[i].isGone()) {
        platforms.splice(i, 1);
      }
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
    gameCharacter.show();
  }
}

function mouseClicked() {
  if (currentGameState === gameState.intro && startButton.isHovered()) {
    currentGameState = gameState.active;
  }
}

//making the functions accessible globally
//this fixed the problem of the functions never being read
window.preload = preload;
window.setup = setup;
window.draw = draw;
window.keyPressed = keyPressed;
window.mouseClicked = mouseClicked;
