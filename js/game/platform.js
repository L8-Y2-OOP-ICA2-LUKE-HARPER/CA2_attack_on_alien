import GameObject from "../engine/gameobject.js"

class Platform extends GameObject{

    constructor(x.y.h.img=null,tag="platform"){
        super(x,y);
        super.addComponent(new HorizentalTileRenderer('black',w,h,img));
        this.tag=tag;

    }
}