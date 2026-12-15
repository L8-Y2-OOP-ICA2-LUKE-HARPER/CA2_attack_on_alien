import Renderer from "./renderer.js";
import Confiner from "./confiner.js";

class Camera{
    constructor(target, width, height, confiner = null) {

        this.target=target;
        this.width=width;
        this.height=height;
        this.x=0;
        this.y=0;
        this.confiner = confiner;

    }
    update(){

        this.x = this.target.x + this.target.getComponent(Renderer).width / 2 - this.width / 2;

        if(this.confiner !==null && this.x < this.confiner.x ) {
            this.x = this.confiner.x;
        }

        if(this.confiner !==null &&this.x + this.width>= this.confiner.x + this.confiner.width) {
            this.x =this.confiner.x + this.confiner.width - this.width;
        }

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