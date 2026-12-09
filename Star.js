import platform from "platform";

export default class StarPlayer {

    constructor(x, y, img) {
        // Appearance
        this.img = img;

        // Size
        this.width = 60;
        this.height = 60;

        // Position
        this.xPos = x;
        this.yPos = y; // Start on the ground

        // Movement
        this.vx = 0;
        this.vy = 0;

        this.speed = 5;
        this.gravity = 1;
        this.jumpForce =15;

        this.currentPlatform = null; //absense of a obejct value or not currently on a platform
    }

    // Display the star image
    show() {
        image(
            this.img,
            this.xPos,
            this.yPos,
            this.width,
            this.height
        );
    }
    // Make the star jump if it's on the ground or on a platform
    jump() {
       if (
        this.yPos == height - this.height || //checking if star is on the ground of also on a platform
        this.currentPlatform !== null //true if the star is on a platform
        ) { // basically if the star is on the ground or on a platform then it can jump
        this.vy = -this.jumpForce;
        this.currentPlatform = null;
        }
            console.log(this.vy);
    }

    move() {

        // Horizontal movement
        if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
            this.vx = -this.speed;
        }
        else if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
            this.vx = this.speed;
        }
        else {
            this.vx = 0;
        }

        // Apply horizontal movement
        this.xPos += this.vx;

        // Apply gravity
        this.vy += this.gravity;
        this.yPos += this.vy;

        if (this.yPos + this.height >= height) {
           this.yPos= height - this.height;
           this.vy = 0;
           this.currentPlatform = null; // Reset ground collision to allow jumping again
       }
    }
    
    // Check if the star overlaps the platform
    checkCollision(platform) {
    if (
        this.xPos + this.width > platform.xPos &&
        this.xPos < platform.xPos + platform.width &&
        this.yPos + this.height > platform.yPos &&
        this.yPos + this.height < platform.yPos + platform.height
        ) {
            return true;
        }
            return false;
    }

    landOnPlatform(platform) {
        // check if the velocity equals or is greater than 0, 
        // then the check collision code above and also the position of the platform
        // then it resets the y position of the star to be on top of the platform and sets the velocity to 0
    if (
        this.vy >= 0 &&
        this.xPos + this.width > platform.xPos &&
        this.xPos < platform.xPos + platform.width &&
        this.yPos + this.height - this.vy <= platform.yPos &&
        this.yPos + this.height >= platform.yPos
        ) {

        this.yPos = platform.yPos - this.height;
        this.vy = 0;

        this.currentPlatform = platform; // set it to have the platform value instead of null so that it can jump again when on a platform

        return true;
    }

    return false;
    }
}

