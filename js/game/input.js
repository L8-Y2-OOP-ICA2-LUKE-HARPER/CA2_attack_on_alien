import Component from '../engine/component.js';

class Input extends Component {
    constructor() {
        //gets the components constructor and initilizes the other following values
        super();
        this.keys = {};


        //adds listener to track if the player is pressing down on a key or not with a true if it is or false if not
        document.addEventListener('keydown', (event) => (this.keys[event.code] = true));

        document.addEventListener('keyup', (event) => (this.keys[event.code] = false));


    }

    //return true or false for if the key is down
    isKeyDown(key) {
        return this.keys[key] || false;
    }



}

export default Input;
