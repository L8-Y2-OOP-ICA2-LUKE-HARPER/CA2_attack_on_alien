import GameObject from "../engine/gameobject.js"
import HorizontalTileRenderer from "../engine/HorizontalTileRenderer.js"
import Physics from "../engine/physics.js";

class Platform extends GameObject{

    constructor(x,y,w,h,img=null,tag="platform"){
        super(x,y);
        //adds the game object constructor and adds physics and horizontaltilerenderer
        //so the tiles can be collided with and drawn
        this.addComponent(new Physics({x:0,y:0},{x:0,y:0},{x:0,y:0}))
        this.addComponent(new HorizontalTileRenderer('black',w,h,img));
        //adds a tag so tiles can be used or referenced through tag
        this.tag=tag;

    }

}
export default Platform;