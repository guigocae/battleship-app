interface BoardViewType {
  board: {
    size: number;
    grid: string[][];
  };
  onCellClick: (x: number, y: number) => void;
}

export default function BoardView({ board, onCellClick }: BoardViewType) {
  return (
    <div 
      className={`grid justify-items-center gap-1`}
      style={{ gridTemplateColumns: `repeat(${board.size}, 28px)` }}
    >
      {board.grid.map((row, y) => 
        row.map((cell, x) => (
          <div 
            key={`${x}-${y}`} 
            onClick={() => onCellClick(y, x)}
            className={`w-7 h-7 border box-border ${
              cell==="ship"?"bg-yellow-200":
              cell==="hit"?"bg-red-500":
              cell==="miss"?"bg-blue-400":"bg-white"
            }`}
          >
          </div>
        ))
      )}
    </div>
  )
}