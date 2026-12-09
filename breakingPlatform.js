import Platform from "./platform.js";

// a cloud that falls apart when the star lands on it
export default class BreakingPlatform extends Platform {
  broken = false; //  breaks when the star lands on it

  constructor(x, y, width, height) {
    super(x, y, width, height);
    this.cloudColor = "lightgray";
  }

  // calls when the star lands on the cloud
  //0.5 second delay because it breaks to fast without one
  breakApart() {
    setTimeout(() => {
      this.broken = true;
    }, 500);
  }

  // overrides update() from Platform
  update() {
    if (this.broken) {
      this.yPos += 8; // a broken cloud falls down
    }
  }

  // true when the cloud has fallen off the bottom of the canvas
  isGone() {
    return this.yPos > height;
  }

  // overrides canLandOn(): a broken cloud can't hold the star
  canLandOn() {
    return !this.broken;
  }

  // overrides onLanding(): the cloud breaks and the star doesn't jump
  onLanding(platform) {
    this.breakApart();
    this.currentPlatform = platform; // the star is no longer standing on anything
  }
}
