//creates the object for images to be stored in
const Images = {
    //adds and labels the image in the object
    tiles1: new Image(),
    tiles2: new Image(),
    collectible: new Image(),
    enemey: new Image(),
    player: new Image(),
    ship1: new Image(),
    jumpPad: new Image(),

};
//grabs the label out of image and adds the source directory so when
//soemthing like tiles1 is called it knows where to find the image
Images.player.src = './resources/images/player//idle/alienidle1.png';
Images.tiles1.src = './resources/images/tiles/tile1.png';
Images.tiles2.src = './resources/images/tiles/tile2.png';
Images.collectible.src = './resources/images/collectible/alienEgg.png';
Images.ship1.src = './resources/images/ship1.png';
Images.jumpPad.src= './resources/images/jumpPad/jumpPad1.png'
Images.enemey.src = './resources/images/enemey/idle/Astroidle1.png'


export {Images};