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
        if(this.lastFrameTime != 0)
        {
            this.deltaTime = (currentFrameTime - this.lastFrameTime) / 1000;
        }

        this.lastFrameTime = currentFrameTime;

        this.update();
        this.camera.update(this.deltaTime);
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