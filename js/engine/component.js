class Component{
    constructor(){
        //this holds a reference to a gameObject so you can pull and use values like x and y
        this.gameObject = null;
    }

    //update happens onece per frame and is constantly run with
    //this one being used to be overridden by subclasses
    update(deltaTime){

    }
    //draw(ctx) is used to draw whatevers specified, this one is for the gameObject
    // being used to be overridden by subclasses as well
    draw(ctx){

    }
}
//exported to be used in other classes
export default Component;