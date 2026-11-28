import starPlayer from "./Star.js";
import Setting from "./background.js";
import Platform from "./platform.js";
import MovingPlatform from "./movingPlatform.js";

let platforms = []; // array that holds all the clouds

let gameCharacter; //name for object or the star
let setting;
let starImage;

function preload() {
  starImage = loadImage("star.png"); //image of star
}

function setup() {
  createCanvas(400, 600);
  setting = new Setting(100); //using the setting class
  gameCharacter = new starPlayer(starImage); //using the star class
  platforms.push(new Platform(100, 500, 200, 20)); // add a platform
  platforms.push(new MovingPlatform(100, 300, 120, 20)); // add a moving platform
}

//jump function
function keyPressed() {
  if (key == " ") {
    gameCharacter.jump();
  }
}

//displaying our images
function draw() {
  setting.progress = 0.5;
  setting.display();
  gameCharacter.show();
  gameCharacter.move();

  // loop that updates and draws every cloud
  for (let i = 0; i < platforms.length; i++) {
    platforms[i].update();
    platforms[i].draw();
  }

  gameCharacter.show();
  gameCharacter.move();
}

//making the functions accessible globally
//this fixed the problem of the functions never being read
window.preload = preload;
window.setup = setup;
window.draw = draw;
window.keyPressed = keyPressed;
