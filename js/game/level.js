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
        //brings in the game constructore in canvasId

        //makes the player and its starting position
        this.player = new Player(10,740,Images.player,1000);
        //sets the player as the target so the camera follows it
        this.camera.target = this.player;
        //sets how wide and high the confiner is
        this.camera.confiner = new Confiner(0, 0, 2000, 2000);

        //makes and positions astros
        this.addGameObject(new Astro(200,750,50,50,"red",Images.enemey,150));
        this.addGameObject(new Astro(700,700,50,50,"red",Images.enemey,150));
        this.addGameObject(new Astro(1050,500,50,50,"red",Images.enemey,150));


        //makes and positions jumpPads
        this.addGameObject(new JumpPad(1550,350,50,50, Images.jumpPad));
        this.addGameObject(new JumpPad(1250,500,50,50, Images.jumpPad));

        //adds the spaceShip you touch to win
        this.addGameObject(new WinCollision(1550, 100, 100, 100, Images.ship1));

        //adds and ,makes my tiles under "ground"
        let ground = [

            new Platform(0,800,500,32,Images.tiles1),
            new Platform(750,500,100,32,Images.tiles2),
            new Platform(1000,550,300,32,Images.tiles1),
            new Platform(600,750,300,32,Images.tiles1),
            new Platform(1500,400,200,32,Images.tiles1),


        ];

        //adds the game object tiles in
        for(let g of ground){
            this.addGameObject(g);
        }
        //adds the player
        this.addGameObject(this.player);

    }
}
export default level;