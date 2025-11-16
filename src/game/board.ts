export type Cell = "empty" | "ship" | "hit" | "miss"

export class Board {
    size: number;
    grid: Cell[][];

    constructor(size: number) {
        this.size = size;
        this.grid = Array.from({ length: size}, () => 
            Array(size).fill("empty")
        );
    }

    placeShip(x: number, y: number) {
        if(this.grid[x][y] !== "empty") return false;
        this.grid[x][y] = "ship";
        return true;
    }

    attack(x: number, y: number) {
        const cell = this.grid[x][y];
        if(cell === "ship") {
            this.grid[x][y] = "hit";
            return "hit";
        }

        if(cell === "empty") {
            this.grid[x][y] = "miss";
            return "miss";
        }
        return "miss";
    }
}