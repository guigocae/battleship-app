import { Board } from "./board";

export class Game {
    board: Board;
    shipsLeft: number;

    constructor(size: number, initialShips: number) {
        this.board = new Board(size);
        this.shipsLeft = initialShips;
    }

    placeShip(x: number, y: number) {
        const success = this.board.placeShip(x, y);
        if(success) this.shipsLeft--;
        return success;
    }

    attack(x: number, y: number): "hit"|"miss" {
        return this.board.attack(x, y);
    }
}