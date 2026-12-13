import Game from "../engine/game.js";
import {Images} from "../engine/resources.js";
import Platform from "./platform.js"

class level extends Game{
    constructor(canvasId) {
        super(canvasId);


        let ground = [

            new Platform(0,0,2000,32,Images.tiles1),

        ];

        for(let g of ground){
            this.addGameObject(g);
        }

    }
}
export default level;