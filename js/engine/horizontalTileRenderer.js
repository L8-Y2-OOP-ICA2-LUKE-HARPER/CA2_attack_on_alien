import Renderer from './renderer.js';

class HorizontalTileRenderer extends Renderer{
    constructor(color = 'white', width = 50, height = 50, image = null) {
        super();
        this.color = color;
        this.width = width;
        this.height = height;
        this.image = image;


    }
    draw(ctx){

        if(this.image && this.image.complete){

            const x = this.gameObject.x;
            const y = this.gameObject.y;
            const w = this.width;
            const h = this.height

            const flipX = this.gameObject.direction ===-1;
            if(!flipX){
                let scale = h/this.image.naturalHeight;
                let xPos = x;
                let scaleW = this.image.naturalWidth*scale;
                while(xPos+scaleW<x+w){
                    ctx.drawImage(this.image, xPos, y, scaleW, h);
                    xPos+= scaleW;
                }
                if(xPos<x+w){
                    let wLeft = ((x+w)-xPos);
                    ctx.drawImage(this.image,0,0,wLeft/scale,this.image.naturalHeight,xPos,y,wLeft,h)
                }
            }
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
                ctx.restore();

            }
        }
        else{
            ctx.fillStyle = this.color;
            ctx.fillRect(this.gameObject.x, this.gameObject.y, this.width, this.height)
        }
    }
}
export default HorizontalTileRenderer;