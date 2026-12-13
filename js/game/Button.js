import GameObject from "../engine/gameobject.js";

class Button extends GameObject{
    constructor(x, y, w, h, col, text){
        super(x, y);
        this.width = w;
        this.height = h;
        this.color = col;
        this.text = text;
    }

    draw(ctx){
        let cam = this.game.camera;
        ctx.fillStyle = this.color;
        ctx.fillRect(cam.x+this.x, cam.y+this.y, this.width, this.height);
        ctx.font = "20px Arial"
        ctx.textAlign = "center";
        ctx.fillStyle = "black";
        let metrics = ctx.measureText(this.text);
        let fontHeight = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
        ctx.textBaseline="bottom";
        ctx.fillText(this.text, cam.x+this.x+this.width/2, cam.y+this.y+(fontHeight));
    }
}

export default Button