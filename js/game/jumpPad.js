import Physics from "../engine/physics.js";
import Gameobject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";


class JumpPad extends Gameobject{

    constructor(x,y,w,h,img){

        //gets my gameobjects constructor then initilizes the following values
        super(x,y);
        //same with astro adding physics and renderer to render my image
        // and another to help calculate velocity, acceleration, and gravity.
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}))
        this.addComponent(new Renderer('red', w, h, img));
        this.tag="jumpPad";


    }
    //this updates every frame
    update(deltaTime){
        //calls physics component phy and gets the player
        //by using getByTag and calling it plyr
        let phy = this.getComponent(Physics)
        let plyr = this.getByTag("player")[0];

        //uses the same is colliding again comparing the
        //plyr and the current physics component to check if they are colliding
        if(plyr && phy.isColliding(plyr.getComponent(Physics))){
            //using the same method as start jumping in
            // player i set jumping to true to force the player to jump
            plyr.isJumping = true;
            //sets the jump timer back to the regular jump time
            plyr.jumpTimer = plyr.jumpTime;
            //calculates the y velocity so the player is not only able to jump but now can jump higher
            //with adding to the velocity -400 so the player jumps higher than a regular jump
            plyr.getComponent(Physics).velocity.y = -400;
            //makes is on platform false so the player doesnt get another jump till it reaches the platform
            plyr.isOnPlatform = false;
            console.log("Collision detected");


        }
        super.update(deltaTime);
    }


}

export default JumpPad;