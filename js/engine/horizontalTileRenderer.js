import Renderer from './renderer.js';

class HorizontalTileRenderer extends Renderer{
    constructor(color = 'white', width = 50, height = 50, image = null) {
        //intiliazes the following values with the parent classes constructor
        super();
        this.color = color;
        this.width = width;
        this.height = height;
        this.image = image;


    }
    //draws the game objects onto the canvas
    draw(ctx){
        //if there is a fully loaded image draw it
        if(this.image && this.image.complete){
        //the specifications of the object to draw
            const x = this.gameObject.x;
            const y = this.gameObject.y;
            const w = this.width;
            const h = this.height

            //based off the direction of the game object it decides if it should be flipped
            // and draws it
            const flipX = this.gameObject.direction ===-1;
            if(!flipX){
                //calculates the scale to match the height
                let scale = h/this.image.naturalHeight;
                //the starting position for the first object
                let xPos = x;
                //width of the tile after scaling
                let scaleW = this.image.naturalWidth*scale;
                //while aslong as the postion of the first objects x and scale is less than
                //x+w it will keep drawing the image and updating the xPos to the next object so it doesnt loop
                while(xPos+scaleW<x+w){
                    ctx.drawImage(this.image, xPos, y, scaleW, h);
                    xPos+= scaleW;
                }
                //checks for empty space and fills it with the filler being cut off
                if(xPos<x+w){
                    let wLeft = ((x+w)-xPos);
                    ctx.drawImage(this.image,0,0,wLeft/scale,this.image.naturalHeight,xPos,y,wLeft,h)
                }
            }
            //if it should be flipped it saves the canvas,
            // translates and scales it to flip the image
            else if(flipX){
                ctx.save();
                ctx.translate(x+w,y);
                ctx.scale(-1,1);
                let scale =h/this.image.naturalHeight;
                let xPos = x;
                let scaleW = this.image.naturalWidth*scale;
                console.log(this.image.naturalWidth+" , "+ scale);
                while(xPos+scaleW<x+w){
                    ctx.drawImage(this.image,xPos,y,scaleW,h);
                    xPos+= scaleW;
                }
                if(xPos<x+w){
                    let wLeft = ((x+w)-xPos);
                    ctx.drawImage(this.image,0,0,wLeft/scale,this.image.naturalHeight,xPos,y,wLeft,h);
                }
                //it then restores the original state of the drwaing
                ctx.restore();

            }
        }
        else{
            //draws a rectangle if theres no image
            ctx.fillStyle = this.color;
            ctx.fillRect(this.gameObject.x, this.gameObject.y, this.width, this.height)
        }
    }
}
export default HorizontalTileRenderer;