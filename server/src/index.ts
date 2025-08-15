import Game from "./entities/Game";

const game = new Game([1,2,3,4])
game.start()
console.log('game', game);
console.log('game', game.players[0].hand.at(0));
