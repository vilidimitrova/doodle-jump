import StarPlayer from "./Star.js";
import Setting from "./background.js";
import Platform from "./platform.js";
import MovingPlatform from "./movingPlatform.js";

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
}

//displaying our images
function draw() {
  setting.progress = 0.5;
  setting.display();
  gameCharacter.move();
  gameCharacter.show();

  // loop that updates and draws every cloud
  for (let i = 0; i < platforms.length; i++) {
    platforms[i].update();
    platforms[i].draw();
  }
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
