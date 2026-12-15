import Game from "../engine/game.js"
import Button from "./Button.js"

class Menu extends Game{
    constructor (canvasId){
        super(canvasId);
        //calls in the game constructor and makes the start button
        let start = new Button(this.canvas.width/2-50,100,100,30,"yellow", "Start");
        //then adds start and makes it the target while on the menu screen
        this.addGameObject(start);
        this.camera.target = start;
    }
}

export default Menu;