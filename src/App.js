import React, { useState, useEffect } from "react";
import GameBoard from "./components/gameboard";
import { aStar } from "./utils/astar";
import { bestMoveByMinimax } from "./utils/minmax";
import bg from "./ship.png";

export default function App() {
  const initialGrid = [
  [0, 0, 0, 1, 0, 0, 0, 1, 0, 0],
  [0, 1, 0, 1, 1, 1, 0, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 1, 1, 0],
  [1, 0, 0, 0, 0, 1, 0, 0, 1, 0],
  [0, 0, 0, 1, 0, 1, 0, 1, 1, 0],
  [0, 1, 0, 0, 0, 1, 0, 0, 0, 0],
  [0, 1, 1, 1, 0, 0, 0, 1, 1, 1],
  [0, 0, 0, 1, 0, 1, 0, 0, 0, 2],
  [1, 1, 0, 0, 0, 1, 1, 1, 0, 1],
  [0, 0, 0, 1, 0, 0, 0, 1, 0, 0],
];


  const initialPlayerPos = { x: 0, y: 0 };
  const initialAliens = [
    { x: 4, y: 4 },
    { x: 8, y: 6 },
  ];

  const [grid] = useState(initialGrid);
  const [playerPos, setPlayerPos] = useState(initialPlayerPos);
  const [aliens, setAliens] = useState(initialAliens);
  const [gameOver, setGameOver] = useState(false);
  const [win, setWin] = useState(false);

  const movePlayer = (dx, dy) => {
  const newX = playerPos.x + dx;
  const newY = playerPos.y + dy;

  if (
    newX < 0 ||
    newY < 0 ||
    newY >= grid.length ||
    newX >= grid[0].length ||
    grid[newY][newX] === 1
  )
    return;

  const newPos = { x: newX, y: newY };
  setPlayerPos(newPos); // ✅ Move position first

  if (grid[newY][newX] === 2) {
    setWin(true);
    return; // stop alien movement after winning
  }

  moveAliens(newPos);
};


  const moveAliens = (playerPosition) => {
    const newAliens = aliens.map((alien, index) => {
      if (index === 0) {
        const next = bestMoveByMinimax(alien, playerPosition, grid);
        return next;
      } else {
        const path = aStar(grid, alien, playerPosition);
        if (path.length > 0) return path[0];
        return alien;
      }
    });

    setAliens(newAliens);

    const caught = newAliens.some(
      (a) => a.x === playerPosition.x && a.y === playerPosition.y
    );
    if (caught) setGameOver(true);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameOver || win) return;
      if (e.key === "ArrowUp") movePlayer(0, -1);
      if (e.key === "ArrowDown") movePlayer(0, 1);
      if (e.key === "ArrowLeft") movePlayer(-1, 0);
      if (e.key === "ArrowRight") movePlayer(1, 0);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  // 🔁 Reset the game
  const handlePlayAgain = () => {
    setPlayerPos(initialPlayerPos);
    setAliens(initialAliens);
    setGameOver(false);
    setWin(false);
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat text-white space-y-4"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center space-y-4">
        <h1 className="text-3xl font-extrabold drop-shadow-lg">
          Escape from Xylar 👽
        </h1>

        {gameOver && (
          <p className="text-white text-xl font-semibold bg-red-500 p-2 rounded-md animate-pulse">
            Game Over! You were caught.
          </p>
        )}
        {win && (
          <p className="text-green-400 text-xl font-semibold animate-bounce">
            You Escaped! 🎉
          </p>
        )}

        <GameBoard grid={grid} playerPos={playerPos} aliens={aliens} />

        {!gameOver && !win && (
          <p className="text-gray-300 font-medium mt-4">
            Use Arrow Keys to Move
          </p>
        )}

        {(gameOver || win) && (
          <button
            onClick={handlePlayAgain}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl mt-4 font-semibold transition-transform hover:scale-105"
          >
            🔁 Play Again
          </button>
        )}
      </div>
    </div>
  );
}
