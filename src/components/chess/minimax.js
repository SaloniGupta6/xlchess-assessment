import { Chess } from "chess.js";

const values = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

function evaluateBoard(chess) {
  let score = 0;

  const board = chess.board();

  for (let row of board) {
    for (let piece of row) {
      if (!piece) continue;

      const value = values[piece.type];

      score += piece.color === "b" ? value : -value;
    }
  }

  return score;
}

function minimax(game, depth, alpha, beta, maximizingPlayer) {
  if (depth === 0 || game.isGameOver()) {
    return evaluateBoard(game);
  }

  const moves = game.moves();

  if (maximizingPlayer) {
    let best = -Infinity;

    for (const move of moves) {
      const copy = new Chess(game.fen());

      copy.move(move);

      best = Math.max(
        best,
        minimax(copy, depth - 1, alpha, beta, false)
      );

      alpha = Math.max(alpha, best);

      if (beta <= alpha) break;
    }

    return best;
  }

  let best = Infinity;

  for (const move of moves) {
    const copy = new Chess(game.fen());

    copy.move(move);

    best = Math.min(
      best,
      minimax(copy, depth - 1, alpha, beta, true)
    );

    beta = Math.min(beta, best);

    if (beta <= alpha) break;
  }

  return best;
}

export function getBestMove(game, depth = 2) {
  const moves = game.moves();

  let bestMove = null;

  let bestValue = -Infinity;

  for (const move of moves) {
    const copy = new Chess(game.fen());

    copy.move(move);

    const value = minimax(
      copy,
      depth - 1,
      -Infinity,
      Infinity,
      false
    );

    if (value > bestValue) {
      bestValue = value;
      bestMove = move;
    }
  }

  return bestMove;
}