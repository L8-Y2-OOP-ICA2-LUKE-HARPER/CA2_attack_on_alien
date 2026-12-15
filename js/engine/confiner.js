import GameObject from '../engine/gameobject.js';

class Confiner{
//creates confiner with is x,y,width, height values to be filled in to be used to
// help follow the player and stop the camera from leaving the boundary
    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;


    }
}


export default Confiner;
