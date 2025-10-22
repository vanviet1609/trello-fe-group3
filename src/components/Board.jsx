function Board({ board }) {
  return (
    <div className="board p-1 w-25 h-60 rounded-md border-2 bg-zinc-700 border-zinc-900">
      <div className="board-text items-center">
        <p className="board-title text-center">{board.title}</p>
      </div>
    </div>
  );
}

export default Board;
