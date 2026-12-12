import Menu from './game/menu.js';

const game = new Menu('gameCanvas');

game.start();

document.onvisibilitychange= async (evt) =>{
    game.hide();
}