import Component from './component.js';

class Renderer extends Component{
    constructor(color='white',width=50,height=50,image=null){
        //gets its parent classes constructor and its own constructor values
        super();
        this.color=color;
        this.width=width;
        this.height=height;
        this.image = image;
    }
    //used to draw objects onto the canvas
    draw(ctx){
        //if theres a complete image draw it
        if(this.image && this.image.complete){
            //gets the dimensions and location of the game object
            const x = this.gameObject.x;
            const y = this.gameObject.y;
            const w = this.width;
            const h = this.height;

            //checks if the game objects x of the image should be flipped based off the direction
            const flipX = this.gameObject.direction === -1;
            if(!!flipX){
                //if its fine just draw it
                ctx.drawImage(this.image, x, y, w, h)
            }
            else{
                //else save its current state, translate it, scale it to flip it,
                //draw it then restore the drawing state
                ctx.save();
                ctx.translate(x+w,y);
                ctx.scale(-1,1);
                ctx.drawImage(this.image,0,0,w,h);
                ctx.restore();

        }
        }
        else{
            //if theres no image or complete one it draws a rectangle with whatever colour is said
        ctx.fillStyle = this.color;
        ctx.fillRect(this.gameObject.x, this.gameObject.y, this.width, this.height);

        }
    }

}
export default Renderer;