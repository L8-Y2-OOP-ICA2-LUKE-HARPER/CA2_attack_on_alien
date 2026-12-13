import GameObject from "../engine/gameobject.js"
import HorizontalTileRenderer from "../engine/HorizontalTileRenderer.js"

class Platform extends GameObject{

    constructor(x,y,w,h,img=null,tag="platform"){
        super(x,y);
        this.addComponent(new HorizontalTileRenderer('black',w,h,img));
        this.tag=tag;

    }

}
export default Platform;