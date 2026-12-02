export default class StarPlayer {

    constructor(img) {
        // Appearance
        this.img = img;

        // Size
        this.width = 60;
        this.height = 60;

        // Position
        this.xPos = 50;
        this.yPos = height - this.height; // Start on the ground

        // Movement
        this.vx = 0;
        this.vy = 0;

        this.speed = 5;
        this.jumpForce = 15;
        this.gravity = 1;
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
        this.yPos += this.vy;
        this.vy += this.gravity;
        if (this.vy > 0  ) {
          this.vy = 0;
           this.yPos= height - this.height;
           console.log(this.vy);
           console.log(this.yPos);
       }

        // Keep character inside canvas
        //this.xPos = constrain( this.xPos,0, width - this.width );
}

    jump() {
        if (this.yPos == height - this.height) {
        this.vy -= this.jumpForce
        }
    }
}