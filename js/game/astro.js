import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";

class Astro extends GameObject{
    constructor(x, y, w, h, color, img,moveLimit){
        //brings in the game objects x,y
        super(x,y);
        //this component is called to be able to render my astro
        this.addComponent(new Renderer(color, w, h, img));
        //this component is added to handle its velocity, acceleration, and gravity
        // but i only have velocity with a number since i dont need the other values since the
        // astro wont be jumping or falling
        this.addComponent(new Physics({x:50, y:0}, {x:0, y:0},{x:0,y:0}));
        this.tag = "astro";
        //to be assigned a value later to limit how far astro moves in one direction
        this.moveLimit = moveLimit;
        //tracks how much its moved
        this.amountMoved = 0;
        //tracks its direction
        this.direction = -1;
    }

    update(deltaTime){
        //calls and assigns physics as phy and the player game object as plyr
        const phy = this.getComponent(Physics);
        let plyr = this.game.gameObjects.filter((obj)=>obj.tag=="player")[0];

        //uses the collider method from physics to check if the player is touching the astro
        if(plyr && phy.isColliding(plyr.getComponent(Physics))){
            //uses respawn to send back to spawn
            plyr.respawn();
        }
        //if the amountmoved hasnt gone over the limit its adds
        //the velocity of x*deltaTime calculate the amount moved each frame
        if(this.amountMoved < this.moveLimit) {
            this.amountMoved += Math.abs(phy.velocity.x) * deltaTime;
        }
        else
        {
            //if it goes over it changes velocity to minus so it moves the
            // oposite direction, direction to the opositre direction so it
            // can be flipped, and resets the amountmoved back to zero
            phy.velocity.x *=-1;
            this.direction *=-1;
            this.amountMoved=0;
        }

        //gets the parents classes update to update astros components values
        super.update(deltaTime);
    }
}

export default Astro;