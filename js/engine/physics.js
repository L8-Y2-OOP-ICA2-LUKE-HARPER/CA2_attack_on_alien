import Component from './component.js';
import Renderer from './renderer.js';

//extends components to be able to reference its values
class Physics extends Component {
    constructor(velocity = { x: 0, y: 0 }, acceleration = { x: 0, y: 0 }, gravity = { x: 0, y: 300 }) {
        //intilizes parent constructor and its following values
        super();
        this.velocity = velocity;
        this.acceleration = acceleration;
        this.gravity = gravity;
        this.maxFallSpeed = 240;
    }

    //update changes the components values for physics throughout
    update(deltaTime) {
        //updates the y and x velocity based off of acceleration or acceleration and gravity
        //* the current frames to calculate y and x velocities
        this.velocity.x += this.acceleration.x * deltaTime;
        this.velocity.y += (this.acceleration.y + this.gravity.y) * deltaTime;

        //changes max velocity of y if it goes over maxFallSpeed*2 to maxFallSpeed*2
        if (this.velocity.y > this.maxFallSpeed*2) {

            this.velocity.y = this.maxFallSpeed*2;
        }

        //moves gameObject at a certain speed based off of the velocity
        this.gameObject.x += this.velocity.x * deltaTime;
        this.gameObject.y += this.velocity.y * deltaTime;
    }

    //check if a game object is colliding or touching with another
    isColliding(otherPhysics) {
        //bounding box of both game objects
        const [left, right, top, bottom] = this.getBoundingBox();
        const [otherLeft, otherRight, otherTop, otherBottom] = otherPhysics.getBoundingBox();

        //compares if they are touch and returning true or false if they or arnt
        return left < otherRight && right > otherLeft && top < otherBottom && bottom > otherTop;
    }

    //returns objects bounding box
    getBoundingBox() {
        //uses renderer to get the objects dimensions(height and width)
        const renderer = this.gameObject.getComponent(Renderer);
        //gives values to left right top and down by calculating its edges
        //then returning the calculated values to get the bounding box
        const left = this.gameObject.x;
        const right = this.gameObject.x + renderer.width;
        const top = this.gameObject.y;
        const bottom = this.gameObject.y + renderer.height;

        return [left, right, top, bottom];
    }

}
export default Physics;
