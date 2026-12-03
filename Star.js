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
        this.jumpForce = 25;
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

    jump() {
        if (this.yPos == height - this.height) {
            this.vy = -this.jumpForce;
            console.log(this.vy);
        }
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
       }
        // Keep character inside canvas
        //this.xPos = constrain( this.xPos,0, width - this.width );
    }
}