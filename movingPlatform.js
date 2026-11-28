import Platform from "./platform.js";

// a cloud that moves left and right
export default class MovingPlatform extends Platform {
  direction = 1; // 1 = moving right, -1 = moving left

  constructor(x, y, width, height) {
    super(x, y, width, height);
  }

  // overrides update() from Platform
  update() {
    this.xPos += this.direction * 2; // move 2 pixels per frame
    // turn around at the edges of the canvas
    if (this.xPos < 0 || this.xPos + this.width > width) {
      this.direction *= -1;
    }
  }
}
