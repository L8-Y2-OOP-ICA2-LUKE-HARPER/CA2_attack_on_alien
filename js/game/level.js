import Game from "../engine/game.js";
import {Images} from "../engine/resources.js";
import Platform from "./platform.js"
import Player from "./player.js";
import WinCollision from "./winCollision.js";
import JumpPad from "./jumpPad.js";
import Confiner from "../engine/confiner.js"
import Astro from "./astro.js";

class level extends Game{
    constructor(canvasId) {
        super(canvasId);

        this.player = new Player(10,740,Images.player,1000);
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, 0, 2000, 2000);

        this.addGameObject(new Astro(200,750,50,50,"red",Images.enemey,150));
        this.addGameObject(new Astro(700,700,50,50,"red",Images.enemey,150));
        this.addGameObject(new Astro(1050,500,50,50,"red",Images.enemey,150));



        this.addGameObject(new JumpPad(1550,350,50,50, Images.jumpPad));
        this.addGameObject(new JumpPad(1250,500,50,50, Images.jumpPad));

        this.addGameObject(new WinCollision(1550, 100, 100, 100, Images.ship1));
        let ground = [

            new Platform(0,800,500,32,Images.tiles1),
            new Platform(750,500,100,32,Images.tiles2),
            new Platform(1000,550,300,32,Images.tiles1),
            new Platform(600,750,300,32,Images.tiles1),
            new Platform(1500,400,200,32,Images.tiles1),


        ];

        for(let g of ground){
            this.addGameObject(g);
        }
        this.addGameObject(this.player);

    }
}
export default level;