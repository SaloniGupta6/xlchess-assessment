export function getComputerMove(chess) {
    const moves = chess.moves({ verbose: true });
  
    if (moves.length === 0) return null;
  
    // Prefer captures if available
    const captures = moves.filter((move) => move.captured);
  
    const availableMoves = captures.length ? captures : moves;
  
    const selectedMove =
      availableMoves[Math.floor(Math.random() * availableMoves.length)];
  
    return {
      from: selectedMove.from,
      to: selectedMove.to,
      promotion: selectedMove.promotion || "q",
    };
  }