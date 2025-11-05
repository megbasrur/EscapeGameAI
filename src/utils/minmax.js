// Simple evaluation-based Minimax prediction for alien movement

function minimaxDecision(alien, player, grid, depth = 2, maximizing = true) {
  const rows = grid.length;
  const cols = grid[0].length;

  const moves = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ];

  const evaluate = (a, p) => -(Math.abs(a.x - p.x) + Math.abs(a.y - p.y));

  if (depth === 0) return evaluate(alien, player);

  if (maximizing) {
    let maxEval = -Infinity;
    for (const move of moves) {
      const newP = { x: player.x + move.x, y: player.y + move.y };
      if (newP.x >= 0 && newP.x < rows && newP.y >= 0 && newP.y < cols && grid[newP.x][newP.y] !== 1) {
        const evalScore = minimaxDecision(alien, newP, grid, depth - 1, false);
        maxEval = Math.max(maxEval, evalScore);
      }
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const move of moves) {
      const newA = { x: alien.x + move.x, y: alien.y + move.y };
      if (newA.x >= 0 && newA.x < rows && newA.y >= 0 && newA.y < cols && grid[newA.x][newA.y] !== 1) {
        const evalScore = minimaxDecision(newA, player, grid, depth - 1, true);
        minEval = Math.min(minEval, evalScore);
      }
    }
    return minEval;
  }
}

export function bestMoveByMinimax(alien, player, grid) {
  const moves = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ];

  let bestScore = Infinity;
  let bestMove = { ...alien };

  for (const move of moves) {
    const newA = { x: alien.x + move.x, y: alien.y + move.y };
    if (newA.x >= 0 && newA.x < grid.length && newA.y >= 0 && newA.y < grid[0].length && grid[newA.x][newA.y] !== 1) {
      const score = minimaxDecision(newA, player, grid, 2, true);
      if (score < bestScore) {
        bestScore = score;
        bestMove = newA;
      }
    }
  }

  return bestMove;
}
