import "./styles/index.css";
import { useEffect } from "react";
import { useGame } from "./context/GameContext";
import BoardView from "./components/BoardView";

function App() {
  const { game, update } = useGame();
  const handleAttack = (x: number, y: number) => {
    game.attack(x, y);
    update();
  }

  useEffect(() => {
    while(game.shipsLeft > 0) {
      const r1 = Math.floor(Math.random()*(game.board.size-1));
      const r2 = Math.floor(Math.random()*(game.board.size-1));
      game.placeShip(r1, r2);
    }
    update();
  }, [])

  return (
    <div className="w-full h-full">
      <h1>Batalha Naval</h1>
      <BoardView board={game.board} onCellClick={handleAttack} />
    </div>
  );
}

export default App;
