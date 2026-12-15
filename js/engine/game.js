import Camera from './camera.js';

class Game {
    constructor(canvasId) {

        this.canvas = document.getElementById(canvasId);

        this.ctx = this.canvas.getContext('2d');

        this.gameObjects = [];

        this.gameObjectsToRemove = [];

        this.lastFrameTime = 0;

        this.deltaTime = 0;

        this.resizeCanvas();

        window.addEventListener('resize', () => this.resizeCanvas());

        this.camera = new Camera (null, this.canvas.width, this.canvas.height);

        this.isPaused = false;

        this.boundClick = this.click.bind(this);
        document.addEventListener('click', this.boundClick, false)

    }

    resizeCanvas(){
        this.canvas.width = window.innerWidth - 50;
        this.canvas.height = window.innerHeight - 50;
    }
    start(){
        this.isRunning = true;
        requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
    }

    gameLoop(currentFrameTime){
        if(this.lastFrameTime != 0) {

            this.deltaTime = (currentFrameTime - this.lastFrameTime) / 1000;
        }

        this.lastFrameTime = currentFrameTime;

        if(!this.isPaused){
            this.update();
            this.camera.update(this.deltaTime);
        }

        this.draw();

        requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
    }


    update(){
        for(const gameObject of this.gameObjects){
            gameObject.update(this.deltaTime);
        }
    }
    draw(){
        this.ctx.clearRect(0,0, this.canvas.width, this.canvas.height);

        this.ctx.save();

        this.ctx.translate(-this.camera.x, -this.camera.y);

        for(const gameObject of this.gameObjects){
            gameObject.draw(this.ctx);
        }
        this.ctx.restore();

        if(this.isPaused){
            {
                let ctx = this.ctx;
                ctx.clearRect(0,0,this.canvas.width,this.canvas.height)
                ctx.fillStyle = "Yellow";
                ctx.fillRect(this.canvas.width/2-150, this.canvas.height/2-50, 300, 100);

                ctx.font = "50px Arial"
                ctx.textAlign = "center";
                ctx.fillStyle = "black";

                ctx.textBaseline="middle";
                ctx.fillText("Escaped", this.canvas.width/2, this.canvas.height/2);
                ctx.fillStyle = "Red";
                ctx.fillText("Replay",this.canvas.width/2, this.canvas.height/1.5);


            }

        }
    }
    click(event){
        let rect = this.canvas.getBoundingClientRect();
        let mouseX = event.clientX - rect.left;
        let mouseY = event.clientY - rect.top;
        let x = this.canvas.width/2-100;
        let y = this.canvas.height/1.5-25;
        let width = 200;
        let height = 50;
        if(mouseX>x && mouseX<x+width && mouseY>y && mouseY<y+height){
            console.log("Replay clicked");

            this.player.respawn();
            this.isPaused = false;
        }


    }

    addGameObject(gameObject){
        gameObject.game = this;
        this.gameObjects.push(gameObject);
    }
    hide(event) {
        this.pause = !this.pause;
        if (!this.pause) {
            this.lastFrameTime = performance.now();
        }
    }

}
export default Game;