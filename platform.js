export default class Platform {
  xPos;
  yPos;
  width;
  height;
  cloudColor = "white";

  constructor(x, y, width, height) {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;
  }

  draw() {
    noStroke();
    fill(this.cloudColor);
    rect(this.xPos, this.yPos, this.width, this.height, 10);
    circle(this.xPos + this.width * 0.2, this.yPos, this.height * 1.6);
    circle(this.xPos + this.width * 0.65, this.yPos - 3, this.height * 2);
  }

  update() {}

  canLandOn() {
    return true;
  }

  // this is what happens when the star lands; a normal cloud makes the star jump
  onLanding(star) {
    star.jump();
  }

  // normal clouds don't disappear
  isGone() {
    return false;
  }
}
