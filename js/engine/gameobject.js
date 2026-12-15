class GameObject{

    constructor(x = 0, y = 0) {
        //intializes the new game object with its x y position along side an array,
        //components to hold all the components of the current game object
        this.x=x;
        this.y=y;
        this.components = [];
    }
    //attaches new component to the current game object
    addComponent(component){

        //adds component to game object
        this.components.push(component);
        //reference to attach the component to the current game object
        component.gameObject = this;
    }

    //used to update the components of the current game object once per frame
    update(deltaTime){
        for (const component of this.components){
            component.update(deltaTime);
        }
    }
    //draws the components after update onto the canvas
    draw(ctx){
        for(const component of this.components){
            component.draw(ctx);
        }
    }
    //this is called to grab a component
    getComponent(componentClass){
        //first component instance of the specified componentClass
        return this.components.find((component) =>component instanceof componentClass)
    }

    //return game objects with the same tag
    getByTag(tag) {
        return this.game.gameObjects.filter(obj => obj.tag == tag);
    }
}
export default GameObject;