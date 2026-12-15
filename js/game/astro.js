import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";

class Astro extends GameObject{
    constructor(x, y, w, h, color, img,moveLimit){
        super(x,y);
        this.addComponent(new Renderer(color, w, h, img));
        this.addComponent(new Physics({x:50, y:0}, {x:0, y:0},{x:0,y:0}));
        this.tag = "astro";
        this.moveLimit = moveLimit;
        this.amountMoved = 0;
        this.direction = -1;
    }

    update(deltaTime){
        const phy = this.getComponent(Physics);

        let plyr = this.game.gameObjects.filter((obj)=>obj.tag=="player")[0];

        if(plyr && phy.isColliding(plyr.getComponent(Physics))){
            plyr.respawn();
        }

        if(this.amountMoved < this.moveLimit) {
            this.amountMoved += Math.abs(phy.velocity.x) * deltaTime;
        }
        else
        {
            phy.velocity.x *=-1;
            this.direction *=-1;
            this.amountMoved=0;
        }

        super.update(deltaTime);
    }
}

export default Astro;