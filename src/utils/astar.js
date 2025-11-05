export function aStar(grid, start, goal) {
  const openSet = [start];
  const cameFrom = new Map();
  const gScore = new Map();
  const fScore = new Map();

  const key = (p) => `${p.x},${p.y}`;
  const heuristic = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

  const isValid = (x, y) =>
    x >= 0 && y >= 0 && x < grid.length && y < grid[0].length && grid[x][y] === 0;

  // Initialize scores
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
      gScore.set(key({ x: i, y: j }), Infinity);
      fScore.set(key({ x: i, y: j }), Infinity);
    }
  }

  gScore.set(key(start), 0);
  fScore.set(key(start), heuristic(start, goal));

  while (openSet.length > 0) {
    // Sort by lowest f-score
    openSet.sort((a, b) => fScore.get(key(a)) - fScore.get(key(b)));
    let current = openSet.shift(); // ✅ changed to let, not const

    if (current.x === goal.x && current.y === goal.y) {
      // Reconstruct path
      const path = [];
      let temp = key(current);
      while (cameFrom.has(temp)) {
        path.unshift(current);
        current = cameFrom.get(temp); // ✅ now valid because current is 'let'
        temp = key(current);
      }
      return path;
    }

    const directions = [
      { x: 1, y: 0 },
      { x: -1, y: 0 },
      { x: 0, y: 1 },
      { x: 0, y: -1 },
    ];

    for (const d of directions) {
      const neighbor = { x: current.x + d.x, y: current.y + d.y };
      if (!isValid(neighbor.x, neighbor.y)) continue;

      const tentativeG = gScore.get(key(current)) + 1;
      if (tentativeG < gScore.get(key(neighbor))) {
        cameFrom.set(key(neighbor), current);
        gScore.set(key(neighbor), tentativeG);
        fScore.set(key(neighbor), tentativeG + heuristic(neighbor, goal));
        if (!openSet.some((n) => n.x === neighbor.x && n.y === neighbor.y)) {
          openSet.push(neighbor);
        }
      }
    }
  }

  return [];
}
