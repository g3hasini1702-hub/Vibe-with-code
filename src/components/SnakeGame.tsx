import React, { useState, useEffect, useCallback } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 15, y: 5 });
  const [dir, setDir] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDir(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameOver) return;
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (dir.y === 0) setDir({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (dir.y === 0) setDir({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (dir.x === 0) setDir({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (dir.x === 0) setDir({ x: 1, y: 0 });
        break;
      case ' ':
        setIsPaused(p => !p);
        break;
    }
  }, [dir, gameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prev => {
        const head = prev[0];
        const newHead = { x: head.x + dir.x, y: head.y + dir.y };

        // Wall collision
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true);
          return prev;
        }

        // Self collision
        if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          let newFood;
          while (true) {
            newFood = { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) };
            // eslint-disable-next-line no-loop-func
            if (!newSnake.some(s => s.x === newFood.x && s.y === newFood.y)) break;
          }
          setFood(newFood);
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, 120);
    return () => clearInterval(intervalId);
  }, [dir, food, gameOver, isPaused]);

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <div className="flex justify-between w-full mb-2 px-2 text-xl font-bold neon-text-cyan">
        <span>SCORE: {score.toString().padStart(4, '0')}</span>
        <span>STATUS: {gameOver ? 'TERMINATED' : isPaused ? 'SUSPENDED' : 'ACTIVE'}</span>
      </div>
      
      <div 
        className="relative bg-black neon-border-magenta p-1 w-full"
        style={{ aspectRatio: '1/1' }}
      >
        <div 
          className="w-full h-full grid" 
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some(s => s.x === x && s.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`
                  ${isHead ? 'bg-cyan-300 shadow-[0_0_8px_#00ffff]' : isSnake ? 'bg-cyan-500 opacity-80' : ''}
                  ${isFood ? 'bg-magenta-500 shadow-[0_0_8px_#ff00ff] animate-pulse' : ''}
                `}
                style={{
                  backgroundColor: isFood ? '#ff00ff' : isHead ? '#ffffff' : isSnake ? '#00ffff' : 'transparent',
                  border: isSnake || isFood ? '1px solid #050505' : '1px solid rgba(0, 255, 255, 0.05)'
                }}
              />
            );
          })}
        </div>

        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10 backdrop-blur-sm">
            <h2 className="text-4xl font-bold text-magenta-500 neon-text-magenta glitch-text mb-4" data-text="SYSTEM FAILURE">SYSTEM FAILURE</h2>
            <button 
              onClick={resetGame}
              className="px-6 py-2 bg-transparent border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-black transition-colors font-bold text-xl uppercase tracking-widest neon-border-cyan"
            >
              REBOOT_SEQUENCE
            </button>
          </div>
        )}
      </div>
      <div className="mt-4 text-sm text-cyan-700 opacity-70 text-center">
        [W,A,S,D] OR [ARROWS] TO INTERFACE. [SPACE] TO SUSPEND.
      </div>
    </div>
  );
}
