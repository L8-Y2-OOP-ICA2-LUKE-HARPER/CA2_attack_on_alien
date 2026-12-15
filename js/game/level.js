import Game from "../engine/game.js";
import {Images} from "../engine/resources.js";
import Platform from "./platform.js"
import Player from "./player.js";
import WinCollision from "./winCollision.js";
import JumpPad from "./jumpPad.js";

class level extends Game{
    constructor(canvasId) {
        super(canvasId);

        this.player = new Player(10,740,Images.player,1000);
        this.addGameObject(new JumpPad(300,750,50,50, Images.jumpPad));

        this.addGameObject(new WinCollision(400, 700, 100, 100, Images.ship1));
        let ground = [

            new Platform(0,800,500,32,Images.tiles1),
            new Platform(750,500,100,32,Images.tiles2),
            new Platform(1000,550,300,32,Images.tiles1),
            new Platform(1200,700,100,32,Images.tiles2),
            new Platform(600,750,300,32,Images.tiles1),
            new Platform(1500,200,400,32,Images.tiles2),
            new Platform(1200,375,200,32,Images.tiles1),


        ];

        for(let g of ground){
            this.addGameObject(g);
        }
        this.addGameObject(this.player);
        this.camera.target = this.player;

    }
}
export default level;