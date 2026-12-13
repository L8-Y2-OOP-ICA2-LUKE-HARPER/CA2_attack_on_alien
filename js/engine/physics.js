// Import the required modules and classes.
import Component from './component.js';
import Renderer from './renderer.js';

class Physics extends Component {
    constructor(velocity = { x: 0, y: 0 }, acceleration = { x: 0, y: 0 }, gravity = { x: 0, y: 300 }) {
        super();
        this.velocity = velocity;
        this.acceleration = acceleration;
        this.gravity = gravity;
        this.maxFallSpeed = 240;
    }

    update(deltaTime) {
        this.velocity.x += this.acceleration.x * deltaTime;
        this.velocity.y += (this.acceleration.y + this.gravity.y) * deltaTime;

        if (this.velocity.y > this.maxFallSpeed*2) {
            this.velocity.y = this.maxFallSpeed*2;
        }

        this.gameObject.x += this.velocity.x * deltaTime;
        this.gameObject.y += this.velocity.y * deltaTime;
    }

    isColliding(otherPhysics) {
        const [left, right, top, bottom] = this.getBoundingBox();
        const [otherLeft, otherRight, otherTop, otherBottom] = otherPhysics.getBoundingBox();

        return left < otherRight && right > otherLeft && top < otherBottom && bottom > otherTop;
    }

    getBoundingBox() {
        const renderer = this.gameObject.getComponent(Renderer);
        const left = this.gameObject.x;
        const right = this.gameObject.x + renderer.width;
        const top = this.gameObject.y;
        const bottom = this.gameObject.y + renderer.height;

        return [left, right, top, bottom];
    }

    AABBCollision(otherPhysics) {
        let center = {x: this.gameObject.x + this.gameObject.getComponent(Renderer).width/2, y:this.gameObject.y + this.gameObject.getComponent(Renderer).height/2 };
        let otherCenter = {x: otherPhysics.gameObject.x + otherPhysics.gameObject.getComponent(Renderer).width/2, y:otherPhysics.gameObject.y + otherPhysics.gameObject.getComponent(Renderer).height/2 };
        let diffX = center.x - otherCenter.x;
        let diffY = center.y - otherCenter.y;

        const overlapX = (this.gameObject.getComponent(Renderer).width/2 + otherPhysics.width/2) - Math.abs(diffX);
        const overlapY = (this.gameObject.getComponent(Renderer).height/2 + otherPhysics.height/2) - Math.abs(diffY);

        if(overlapX < overlapY) {
            return diffX < 0 ? "left": "right";
        }
        else {
            return diffY < 0 ? "top": "bottom";
        }


    }
}
export default Physics;
