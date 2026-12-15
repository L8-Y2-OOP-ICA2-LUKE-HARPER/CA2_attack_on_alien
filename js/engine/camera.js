import Renderer from "./renderer.js";
import Confiner from "./confiner.js";


class Camera{
    //creating my constructor with the following values
    constructor(target, width, height, confiner = null) {
        //player
        this.target=target;

        //width and height of cameras fov()field of view)
        this.width=width;
        this.height=height;

        //cameras position
        this.x=0;
        this.y=0;

        this.confiner = confiner;

    }
    update(){

        //assigning the x value of the camera to equal the target(players) x coordinate + the half width
        // of the target to center it and minus half the width adjusting for the size of the camera
        this.x = this.target.x + this.target.getComponent(Renderer).width / 2 - this.width / 2;


        //this stops the camera from leaving the left boundary by saying if the cameras x is less than the confiners make it equal the confiners so the camera never leaves
        if(this.confiner !==null && this.x < this.confiner.x ) {
            this.x = this.confiner.x;
        }

        //this stops the camera from leaving the confiner by saying if its x and width is greater than the
        // confiners x and width it makes the cameras x equal the confiners x + confiners width and - cameras width stooping the camera from leaving
        if(this.confiner !==null &&this.x + this.width>= this.confiner.x + this.confiner.width) {
            this.x =this.confiner.x + this.confiner.width - this.width;
        }

        //same with the fist part just with y and height
        this.y = this.target.y + (this.target.getComponent(Renderer).height / 2) - this.height *.75;

        if(this.confiner !==null &&this.y < this.confiner.y ) {
            this.y = this.confiner.y;
        }

        if(this.confiner !==null &&this.y + this.height >= this.confiner.y + this.confiner.height) {
            this.y = this.confiner.y + this.confiner.height- this.height ;
        }

    }
}
export default Camera;