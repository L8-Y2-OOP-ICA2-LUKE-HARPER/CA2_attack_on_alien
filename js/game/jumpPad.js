import Physics from "../engine/physics.js";
import Gameobject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";


class JumpPad extends Gameobject{

    constructor(x,y,w,h,img){

        super(x,y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}))
        this.addComponent(new Renderer('red', w, h, img));
        this.tag="jumpPad";


    }

    update(deltaTime){
        let phy = this.getComponent(Physics)
        let plyr = this.getByTag("player")[0];

        if(plyr && phy.isColliding(plyr.getComponent(Physics))){
            plyr.isJumping = true;
            plyr.jumpTimer = plyr.jumpTime;
            plyr.getComponent(Physics).velocity.y = -600;
            plyr.isOnPlatform = false;
            console.log("Collision detected");


        }
        super.update(deltaTime);
    }


}

export default JumpPad;