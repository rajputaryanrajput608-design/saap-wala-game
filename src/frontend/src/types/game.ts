export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export interface Position {
  x: number;
  y: number;
}

export type GameStatus = "IDLE" | "RUNNING" | "PAUSED" | "GAME_OVER";

export interface GameState {
  snake: Position[];
  food: Position;
  direction: Direction;
  nextDirection: Direction;
  status: GameStatus;
  score: number;
  speed: number;
}

export const GRID_SIZE = 20;
export const CELL_SIZE = 16;
export const INITIAL_SPEED = 150;
export const SPEED_INCREMENT = 5;
export const MIN_SPEED = 60;
export const SCORE_PER_FOOD = 10;
