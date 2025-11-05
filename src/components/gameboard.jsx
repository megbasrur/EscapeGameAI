import React from "react";

const GameBoard = ({ grid, playerPos, aliens }) => {
  return (
    <div className="grid grid-cols-10 gap-1 bg-gray-900 border-2 border-white p-4 rounded-2xl shadow-xl w-fit mx-auto">
      {grid.map((row, y) =>
        row.map((cell, x) => {
          const isPlayer = playerPos.x === x && playerPos.y === y;
          const isAlien = aliens.some((a) => a.x === x && a.y === y);
          const isWall = cell === 1;
          const isExit = cell === 2;

          let content = null;
          let bgColor = "bg-gray-200";

          if (isWall) bgColor = "bg-gray-700";

          if (isPlayer) {
            content = (
              <img
                src="/assets/human.png"
                alt="player"
                className="w-7 h-7 object-contain"
              />
            );
            bgColor = "bg-transparent";
          } else if (isAlien) {
            content = (
              <img
                src="/assets/alien.png"
                alt="alien"
                className="w-7 h-7 object-contain"
              />
            );
            bgColor = "bg-transparent";
          } else if (isExit) {
            content = (
              <img
                src="/assets/exit.png"
                alt="exit"
                className="w-7 h-7 object-contain"
              />
            );
            bgColor = "bg-transparent";
          }

          return (
            <div
              key={`${y}-${x}`}
              className={`w-8 h-8 flex items-center justify-center rounded-md ${bgColor}`}
            >
              {content}
            </div>
          );
        })
      )}
    </div>
  );
};

export default GameBoard;
