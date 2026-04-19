import { useCallback, useEffect, useRef, useState } from "react";
import type { Direction, GameState } from "../types/game";
import {
  GRID_SIZE,
  INITIAL_SPEED,
  MIN_SPEED,
  SCORE_PER_FOOD,
  SPEED_INCREMENT,
} from "../types/game";
import type { Position } from "../types/game";

const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];

function randomFood(snake: Position[]): Position {
  let pos: Position;
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (snake.some((s) => s.x === pos.x && s.y === pos.y));
  return pos;
}

function getNextHead(head: Position, direction: Direction): Position {
  switch (direction) {
    case "UP":
      return { x: head.x, y: head.y - 1 };
    case "DOWN":
      return { x: head.x, y: head.y + 1 };
    case "LEFT":
      return { x: head.x - 1, y: head.y };
    case "RIGHT":
      return { x: head.x + 1, y: head.y };
  }
}

function hasCollision(pos: Position, snake: Position[]): boolean {
  if (pos.x < 0 || pos.x >= GRID_SIZE || pos.y < 0 || pos.y >= GRID_SIZE)
    return true;
  return snake.some((s) => s.x === pos.x && s.y === pos.y);
}

const OPPOSITE: Record<Direction, Direction> = {
  UP: "DOWN",
  DOWN: "UP",
  LEFT: "RIGHT",
  RIGHT: "LEFT",
};

function createInitialState(): GameState {
  return {
    snake: [...INITIAL_SNAKE],
    food: randomFood(INITIAL_SNAKE),
    direction: "RIGHT",
    nextDirection: "RIGHT",
    status: "IDLE",
    score: 0,
    speed: INITIAL_SPEED,
  };
}

export function useSnakeGame() {
  const [state, setState] = useState<GameState>(createInitialState);
  const stateRef = useRef<GameState>(state);
  stateRef.current = state;

  const tickRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTick = useCallback(() => {
    if (tickRef.current !== null) {
      clearTimeout(tickRef.current);
      tickRef.current = null;
    }
  }, []);

  const tick = useCallback(() => {
    setState((prev) => {
      if (prev.status !== "RUNNING") return prev;

      const direction = prev.nextDirection;
      const nextHead = getNextHead(prev.snake[0], direction);

      if (hasCollision(nextHead, prev.snake)) {
        return { ...prev, status: "GAME_OVER" };
      }

      const ateFood = nextHead.x === prev.food.x && nextHead.y === prev.food.y;
      const newSnake = ateFood
        ? [nextHead, ...prev.snake]
        : [nextHead, ...prev.snake.slice(0, -1)];

      const newScore = ateFood ? prev.score + SCORE_PER_FOOD : prev.score;
      const newSpeed = ateFood
        ? Math.max(MIN_SPEED, prev.speed - SPEED_INCREMENT)
        : prev.speed;
      const newFood = ateFood ? randomFood(newSnake) : prev.food;

      return {
        ...prev,
        snake: newSnake,
        food: newFood,
        direction,
        score: newScore,
        speed: newSpeed,
      };
    });
  }, []);

  // Scheduling loop — re-schedules on every state change so speed changes take effect
  useEffect(() => {
    if (state.status !== "RUNNING") {
      clearTick();
      return;
    }
    tickRef.current = setTimeout(tick, state.speed);
    return clearTick;
  });

  const startGame = useCallback(() => {
    setState({ ...createInitialState(), status: "RUNNING" });
  }, []);

  const restartGame = useCallback(() => {
    setState({ ...createInitialState(), status: "RUNNING" });
  }, []);

  const pauseGame = useCallback(() => {
    setState((prev) =>
      prev.status === "RUNNING"
        ? { ...prev, status: "PAUSED" }
        : prev.status === "PAUSED"
          ? { ...prev, status: "RUNNING" }
          : prev,
    );
  }, []);

  const changeDirection = useCallback((newDir: Direction) => {
    setState((prev) => {
      if (prev.status !== "RUNNING") return prev;
      if (OPPOSITE[newDir] === prev.direction) return prev;
      return { ...prev, nextDirection: newDir };
    });
  }, []);

  // Keyboard handler
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const dirMap: Record<string, Direction> = {
        ArrowUp: "UP",
        ArrowDown: "DOWN",
        ArrowLeft: "LEFT",
        ArrowRight: "RIGHT",
        w: "UP",
        s: "DOWN",
        a: "LEFT",
        d: "RIGHT",
        W: "UP",
        S: "DOWN",
        A: "LEFT",
        D: "RIGHT",
      };
      const dir = dirMap[e.key];
      if (dir) {
        e.preventDefault();
        changeDirection(dir);
      }
      if (e.key === " " || e.key === "Escape") {
        e.preventDefault();
        pauseGame();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [changeDirection, pauseGame]);

  return { state, startGame, restartGame, pauseGame, changeDirection };
}
