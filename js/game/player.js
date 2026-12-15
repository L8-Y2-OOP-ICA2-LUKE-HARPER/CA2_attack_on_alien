import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Input from "./input.js";
import Physics from "../engine/physics.js"

class Player extends GameObject{
    constructor(x, y, img, gl) {
        super(x,y);
        //gets the constructor from game object and assigns how
        // the player is to be rendered
        this.renderer = new Renderer('blue', 35,50, img);
        this.addComponent(this.renderer);
        //the players gravity
        this.addComponent(new Physics({x:0,y:0},{x:0,y:0},{x:0,y:300}));
        //to use input keys for movement
        this.addComponent(new Input());

        //players tag
        this.tag = "player";
        //players speed
        this.speed = 100;
        //direction theyre facing
        this.direction=-1;
        //if they are on the platform
        this.isOnPlatform = false;
        //if they are jumping
        this.isJumping = false;
        //jump height
        this.jumpForce = 300;
        //to calculate how long they are in the air for
        this.jumpTime = 1;
        //to reset jump time
        this.jumpTimer = 0;
        //coordinates of spawn
        this.lastSpot = {x:x, y:y};

    }




    //updates every frame
    update(deltaTime) {
        //assigns the phyysics and input components with phy and inp
        const phy = this.getComponent(Physics);
        const inp = this.getComponent(Input);

        //if the left arrow or a is down it changes
        //velocities value to a minus so it moves left
        // and the direction to 1 so it also then faces left
        if(inp.isKeyDown('ArrowLeft')||inp.isKeyDown('KeyA')) {

            phy.velocity.x = -this.speed;
            this.direction=1;
        }

        //same as the arrow left just in the opposite direction
        else if(inp.isKeyDown('ArrowRight')||inp.isKeyDown('KeyD')) {
            phy.velocity.x = this.speed;
            this.direction=-1;
        }
        //else if its none of these the player isnt moving so the velocity is 0
        else {
            phy.velocity.x = 0;
        }
        //if the player presses space it activates start jump
        if(inp.isKeyDown('Space') && this.isOnPlatform) {
            this.startJump();
        }
        //if start jump is used it well use is
        //jumping and then will use update jump and super update
        //to calculate and display by updating the jump frames
        if(this.isJumping) {

            this.updateJump(deltaTime);
        }
        //updates the components
        super.update(deltaTime)


        let ground = this.game.gameObjects.filter((obj) => obj.tag == 'platform');
        for(const g of ground) {
            //if the player is colliding with the ground
            if(phy.isColliding(g.getComponent(Physics))) {
                //if jumping is fals
                if(this.isJumping==false) {
                    //sets the velocity and acceleration to
                    // 0 so they arnt going through the floor
                    phy.velocity.y = 0;
                    phy.acceleration.y = 0;
                    //players y level is set to the ground
                    // y level minus the players height they are always above the platform
                    this.y = g.y - this.renderer.height;
                    this.isOnPlatform = true;
                }
            }
        }


    }
    //method to make the player jump by saying if they are on the platform
    //set jumping to true and reset jump timer to jumptime.
    startJump() {

        if(this.isOnPlatform) {

            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            //this then calculates how far in the air the player can jump
            this.getComponent(Physics).velocity.y = -this.jumpForce;
            //since they are in the air this is now false
            this.isOnPlatform = false;
        }
    }
    updateJump(deltaTime) {
        //adds physics and the jumptimer is updated each frame
        // - itself by the currnt frame count so the player will eventually fall
        const phy = this.getComponent(Physics);
        this.jumpTimer -= deltaTime;
        //this then says of y velocity is 0 or jumptimer is less
        // than 0 jumping is false since the player would be on the ground again
        if(this.jumpTimer <0 || phy.velocity.y >=0) {
            this.isJumping = false;
        }
    }
    //simple calculation so when respawn is activated it sends the player back to spawn
    respawn(){
        this.x = this.lastSpot.x;
        this.y = this.lastSpot.y;
    }


}


export default Player;