import StarPlayer from "./Star.js";
import Setting from "./background.js";
import Platform from "./platform.js";
import MovingPlatform from "./movingPlatform.js";
import BreakingPlatform from "./breakingPlatform.js";

let platforms = []; // array that holds all the clouds
let img;
let gameCharacter; //name for object or the star
let setting;

function preload() {
  img = loadImage("star.png"); //image of star
}

function setup() {
  createCanvas(400, 600);
  setting = new Setting(100); //using the setting class
  gameCharacter = new StarPlayer(img); //using the star class
  platforms.push(new Platform(100, 500, 200, 20)); // add a platform
  platforms.push(new MovingPlatform(100, 300, 120, 20)); // add a moving platform
  platforms.push(new MovingPlatform(100, 300, 120, 20)); // add a moving platform
  platforms.push(new BreakingPlatform(200, 400, 120, 20)); // add a breaking platform
}

//displaying our images
function draw() {
  setting.progress = 0.5;
  setting.display();

  // loop that updates and draws every cloud
  for (let i = platforms.length - 1; i >= 0; i--) {
    platforms[i].update();
    platforms[i].draw();

    // remove clouds that have fallen off the screen
    if (platforms[i].isGone()) {
      platforms.splice(i, 1);
    }
  }
  gameCharacter.move();
  gameCharacter.show();
}

function keyPressed() {
  if (key == " " || keyCode == UP_ARROW) {
    gameCharacter.jump();
    console.log("Jumping");
  }
}
//making the functions accessible globally
//this fixed the problem of the functions never being read
window.preload = preload;
window.setup = setup;
window.draw = draw;
window.keyPressed = keyPressed;
