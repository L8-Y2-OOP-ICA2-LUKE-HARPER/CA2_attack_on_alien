import Camera from './camera.js';

class Game {
    constructor(canvasId) {
        //where the game will be drawn
        this.canvas = document.getElementById(canvasId);

        //makes it render in 2d
        this.ctx = this.canvas.getContext('2d');

        //used to hold all the game objects within his array
        this.gameObjects = [];

        //the time since the latest frame was rendered
        this.lastFrameTime = 0;

        //the time difference between the last frame and current frame
        this.deltaTime = 0;

        //adjusts canvas size to window size
        this.resizeCanvas();

        //whenever the canvas gets resized whenevr the window does
        window.addEventListener('resize', () => this.resizeCanvas());

        //makes the cameras field of view equal the size of the canvas
        this.camera = new Camera (null, this.canvas.width, this.canvas.height);

        //makes isPaused equal at the start tot trigger something later
        this.isPaused = false;

        //this is used to make a listener for t
        // he click so i can click and activate my replay event
        this.boundClick = this.click.bind(this);
        document.addEventListener('click', this.boundClick, false)

    }

    //resizes the canvas to fill the window
    resizeCanvas(){
        this.canvas.width = window.innerWidth - 50;
        this.canvas.height = window.innerHeight - 50;
    }

    //starts the gameLoop
    start(){
        this.isRunning = true;
        requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
    }

    //called once per frame
    gameLoop(currentFrameTime){
        //this says if the lastframe is over 0 to calculate the deltaTime
        if(this.lastFrameTime != 0) {

            this.deltaTime = (currentFrameTime - this.lastFrameTime) / 1000;
        }
        //updates the lastframeTime
        this.lastFrameTime = currentFrameTime;

        //if the game isnt paused update objects and camera
        if(!this.isPaused){
            this.update();
            this.camera.update(this.deltaTime);
        }
        //draw the objects on the canvas
        this.draw();
        //when the next animation frame is called it call this, running the game loop
        requestAnimationFrame((timestamp) => this.gameLoop(timestamp));
    }


    //update all the game objects
    update(){
        //calling upon game objects update method with delta time
        for(const gameObject of this.gameObjects){
            gameObject.update(this.deltaTime);
        }
    }

    //responsible for drawing all objects within the canvas
    draw(){
        //clears canvas
        this.ctx.clearRect(0,0, this.canvas.width, this.canvas.height);

        //saves the canvas
        this.ctx.save();

        //draws everything -100 from the cameras curent position so
        //it draws the canvas a 100 in the oposite direction
        this.ctx.translate(-this.camera.x, -this.camera.y);

        //draw the game objects onto the canvas
        for(const gameObject of this.gameObjects){
            gameObject.draw(this.ctx);
        }
        //restores the canvas and everythings
        // position to before the camera was translated
        this.ctx.restore();

        //if the game activates the isPaused to true it runs my code to draw an end screen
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
    //if they click the replay button it makes the game isPaused
    // equal false making it run the game again and using respawn() to respawn the player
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

    //adds a game object to game
    addGameObject(gameObject){
        //sets the game projects property within the context
        gameObject.game = this;
        //adds to the array
        this.gameObjects.push(gameObject);
    }


}
export default Game;