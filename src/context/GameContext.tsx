import { createContext, ReactNode, useContext, useState } from "react";
import { Game } from "../game/game";

interface GameContextType {
    game: Game;
    update: () => void;
}

const GameContext = createContext<GameContextType|null>(null);

export function useGame() {
    const ctx = useContext(GameContext);
    if(!ctx) throw new Error("useGame needs to be inside GameProvider");
    return ctx;
}

export function GameProvider({ children }: { children: ReactNode }) {
    const [game] = useState(() => new Game(10, 5));
    const [, setTick] = useState(0);
    const update = () => {
        setTick(t => t + 1);
    };

    return (
        <GameContext.Provider value={{ game, update }}>
            {children}
        </GameContext.Provider>
    );
}