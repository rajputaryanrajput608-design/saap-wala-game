import { useEffect, useRef } from "react";
import { useHighScore } from "../hooks/useHighScore";
import { useSnakeGame } from "../hooks/useSnakeGame";
import { CELL_SIZE, GRID_SIZE } from "../types/game";
import type { Direction } from "../types/game";

const GRID_CELLS = GRID_SIZE;
const BOARD_SIZE = GRID_CELLS * CELL_SIZE; // 320px — fits all phones

function padScore(n: number, len = 6) {
  return String(n).padStart(len, "0");
}

export default function GamePage() {
  const { state, startGame, restartGame, pauseGame, changeDirection } =
    useSnakeGame();
  const { highScore, updateHighScore } = useHighScore();
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "GAME_OVER") {
      updateHighScore(state.score);
    }
  }, [state.status, state.score, updateHighScore]);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function handleTouchStart(e: React.TouchEvent) {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);
    if (Math.max(absDx, absDy) < 20) return;
    let dir: Direction;
    if (absDx > absDy) {
      dir = dx > 0 ? "RIGHT" : "LEFT";
    } else {
      dir = dy > 0 ? "DOWN" : "UP";
    }
    changeDirection(dir);
    touchStart.current = null;
  }

  const snakeSet = new Set(state.snake.map((p) => `${p.x},${p.y}`));
  const isFood = (x: number, y: number) =>
    state.food.x === x && state.food.y === y;
  const isSnakeHead = (x: number, y: number) =>
    state.snake.length > 0 && state.snake[0].x === x && state.snake[0].y === y;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-2 sm:p-4 select-none">
      <div
        className="relative rounded-2xl p-4 sm:p-6 border-2 border-border shadow-2xl w-full max-w-xs sm:max-w-sm"
        style={{
          background: "oklch(0.15 0.01 142 / 0.9)",
          boxShadow:
            "0 0 60px oklch(0.72 0.20 142 / 0.15), 0 0 120px oklch(0 0 0 / 0.8)",
        }}
      >
        {/* Title */}
        <div className="text-center mb-4">
          <h1
            className="font-display text-2xl md:text-3xl font-bold tracking-[0.25em] uppercase"
            style={{
              color: "oklch(0.85 0.12 70)",
              textShadow: "0 0 12px oklch(0.85 0.12 70 / 0.7)",
            }}
          >
            साप वाला गेम
          </h1>
        </div>

        {/* Score Bar */}
        <div
          className="flex justify-between items-center mb-4 px-4 py-2 rounded font-mono"
          style={{
            background: "oklch(0.10 0 0 / 0.8)",
            border: "1px solid oklch(0.30 0 0)",
          }}
        >
          <div className="text-center">
            <div
              className="text-xs font-display uppercase tracking-widest mb-1"
              style={{ color: "oklch(0.70 0 0)" }}
            >
              SCORE
            </div>
            <div
              data-ocid="score.display"
              className="score-display"
              style={{ textShadow: "0 0 8px oklch(0.72 0.20 142 / 0.8)" }}
            >
              {padScore(state.score)}
            </div>
          </div>

          <div
            className="font-display text-sm tracking-widest px-3 py-1 rounded"
            style={{
              color: "oklch(0.85 0.12 70)",
              background: "oklch(0.85 0.12 70 / 0.1)",
              border: "1px solid oklch(0.85 0.12 70 / 0.3)",
            }}
          >
            {state.status === "IDLE" && "READY"}
            {state.status === "RUNNING" && "PLAY"}
            {state.status === "PAUSED" && "PAUSE"}
            {state.status === "GAME_OVER" && "GAME OVER"}
          </div>

          <div className="text-center">
            <div
              className="text-xs font-display uppercase tracking-widest mb-1"
              style={{ color: "oklch(0.70 0 0)" }}
            >
              BEST
            </div>
            <div
              data-ocid="highscore.display"
              className="score-display"
              style={{ textShadow: "0 0 8px oklch(0.72 0.20 142 / 0.8)" }}
            >
              {padScore(Math.max(highScore, state.score))}
            </div>
          </div>
        </div>

        {/* Game Board */}
        <div
          ref={boardRef}
          data-ocid="game.canvas_target"
          className="relative mx-auto overflow-hidden rounded"
          style={{
            width: BOARD_SIZE,
            height: BOARD_SIZE,
            maxWidth: "100%",
            background: "oklch(0.09 0.01 142 / 0.95)",
            border: "2px solid oklch(0.30 0.05 142 / 0.6)",
            boxShadow:
              "inset 0 0 40px oklch(0 0 0 / 0.6), 0 0 20px oklch(0.72 0.20 142 / 0.1)",
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Grid lines */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            width={BOARD_SIZE}
            height={BOARD_SIZE}
            style={{ opacity: 0.12 }}
          >
            {Array.from({ length: GRID_CELLS + 1 }, (_, i) => i).map((i) => (
              <g key={`grid-line-${i}`}>
                <line
                  x1={i * CELL_SIZE}
                  y1={0}
                  x2={i * CELL_SIZE}
                  y2={BOARD_SIZE}
                  stroke="oklch(0.72 0.20 142)"
                  strokeWidth={0.5}
                />
                <line
                  x1={0}
                  y1={i * CELL_SIZE}
                  x2={BOARD_SIZE}
                  y2={i * CELL_SIZE}
                  stroke="oklch(0.72 0.20 142)"
                  strokeWidth={0.5}
                />
              </g>
            ))}
          </svg>

          {/* Snake & food cells */}
          {Array.from({ length: GRID_CELLS }, (_, row) => row).map((row) =>
            Array.from({ length: GRID_CELLS }, (_, col) => col).map((col) => {
              const inSnake = snakeSet.has(`${col},${row}`);
              const isHead = isSnakeHead(col, row);
              const food = isFood(col, row);
              if (!inSnake && !food) return null;
              return (
                <div
                  key={`cell-${col}-${row}`}
                  className="absolute"
                  style={{
                    left: col * CELL_SIZE + 1,
                    top: row * CELL_SIZE + 1,
                    width: CELL_SIZE - 2,
                    height: CELL_SIZE - 2,
                    borderRadius: food ? "50%" : isHead ? 3 : 2,
                    background: food
                      ? "oklch(0.60 0.28 20)"
                      : isHead
                        ? "oklch(0.85 0.22 142)"
                        : "oklch(0.72 0.20 142)",
                    boxShadow: food
                      ? "0 0 8px oklch(0.60 0.28 20 / 0.9)"
                      : isHead
                        ? "0 0 6px oklch(0.85 0.22 142 / 0.9)"
                        : "0 0 4px oklch(0.72 0.20 142 / 0.5)",
                  }}
                />
              );
            }),
          )}

          {/* Overlay: IDLE — Start screen */}
          {state.status === "IDLE" && (
            <div
              data-ocid="game.start_overlay"
              className="absolute inset-0 flex flex-col items-center justify-center gap-4"
              style={{ background: "oklch(0.09 0 0 / 0.88)" }}
            >
              <h2
                className="font-display text-3xl font-bold tracking-[0.3em] uppercase"
                style={{
                  color: "oklch(0.72 0.20 142)",
                  textShadow: "0 0 20px oklch(0.72 0.20 142 / 0.9)",
                }}
              >
                🐍 SNAKE
              </h2>
              <p
                className="font-display text-sm tracking-widest uppercase"
                style={{
                  color: "oklch(0.85 0.12 70)",
                  textShadow: "0 0 10px oklch(0.85 0.12 70 / 0.7)",
                }}
              >
                Arrow Keys / WASD
              </p>
              <p
                className="font-mono text-xs"
                style={{ color: "oklch(0.55 0 0)" }}
              >
                Space = Pause
              </p>
              <button
                type="button"
                data-ocid="game.start_button"
                className="arcade-button uppercase tracking-[0.2em] text-sm mt-2"
                style={{
                  background: "oklch(0.85 0.12 70)",
                  color: "oklch(0.10 0 0)",
                  border: "none",
                  boxShadow:
                    "0 4px 0 oklch(0.55 0.10 70), 0 0 16px oklch(0.85 0.12 70 / 0.5)",
                }}
                onClick={startGame}
              >
                START
              </button>
            </div>
          )}

          {/* Overlay: PAUSED */}
          {state.status === "PAUSED" && (
            <div
              data-ocid="game.paused_overlay"
              className="absolute inset-0 flex flex-col items-center justify-center gap-3"
              style={{ background: "oklch(0.09 0 0 / 0.75)" }}
            >
              <p
                className="font-display text-2xl tracking-[0.3em] uppercase"
                style={{
                  color: "oklch(0.85 0.12 70)",
                  textShadow: "0 0 14px oklch(0.85 0.12 70 / 0.8)",
                }}
              >
                PAUSED
              </p>
              <p
                className="font-mono text-xs"
                style={{ color: "oklch(0.55 0 0)" }}
              >
                Space या ESC दबाएं
              </p>
            </div>
          )}

          {/* Overlay: GAME OVER */}
          {state.status === "GAME_OVER" && (
            <div
              data-ocid="game.gameover_overlay"
              className="absolute inset-0 flex flex-col items-center justify-center gap-3"
              style={{ background: "oklch(0.09 0 0 / 0.88)" }}
            >
              <p
                className="font-display text-2xl tracking-[0.2em] uppercase"
                style={{
                  color: "oklch(0.60 0.28 20)",
                  textShadow: "0 0 14px oklch(0.60 0.28 20 / 0.9)",
                }}
              >
                GAME OVER
              </p>
              <p
                className="font-mono text-base"
                style={{ color: "oklch(0.72 0.20 142)" }}
              >
                Score: {padScore(state.score)}
              </p>
              <p
                className="font-mono text-sm"
                style={{ color: "oklch(0.60 0 0)" }}
              >
                Best: {padScore(Math.max(highScore, state.score))}
              </p>
              {state.score >= highScore && state.score > 0 && (
                <p
                  className="font-display text-sm tracking-widest uppercase"
                  style={{
                    color: "oklch(0.85 0.12 70)",
                    textShadow: "0 0 10px oklch(0.85 0.12 70 / 0.6)",
                  }}
                >
                  🏆 New High Score!
                </p>
              )}
              <button
                type="button"
                data-ocid="game.restart_button"
                className="arcade-button uppercase tracking-[0.2em] text-sm mt-1"
                style={{
                  background: "oklch(0.85 0.12 70)",
                  color: "oklch(0.10 0 0)",
                  border: "none",
                  boxShadow:
                    "0 4px 0 oklch(0.55 0.10 70), 0 0 16px oklch(0.85 0.12 70 / 0.5)",
                }}
                onClick={restartGame}
              >
                फिर खेलो
              </button>
            </div>
          )}

          {/* CRT scanlines overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(0 0 0 / 0.06) 2px, oklch(0 0 0 / 0.06) 4px)",
            }}
          />
        </div>

        {/* Controls — shown when game is running or paused */}
        <div className="flex gap-4 justify-center mt-5">
          {state.status === "RUNNING" && (
            <button
              type="button"
              data-ocid="game.pause_button"
              className="arcade-button-secondary uppercase tracking-[0.2em] text-sm"
              onClick={pauseGame}
            >
              PAUSE
            </button>
          )}
          {state.status === "PAUSED" && (
            <>
              <button
                type="button"
                data-ocid="game.resume_button"
                className="arcade-button uppercase tracking-[0.2em] text-sm"
                style={{
                  background: "oklch(0.85 0.12 70)",
                  color: "oklch(0.10 0 0)",
                  border: "none",
                  boxShadow:
                    "0 4px 0 oklch(0.55 0.10 70), 0 0 12px oklch(0.85 0.12 70 / 0.4)",
                }}
                onClick={pauseGame}
              >
                RESUME
              </button>
              <button
                type="button"
                data-ocid="game.restart_from_pause_button"
                className="arcade-button-secondary uppercase tracking-[0.2em] text-sm"
                onClick={restartGame}
              >
                RESTART
              </button>
            </>
          )}
          {/* Spacer so layout doesn't collapse when no buttons shown */}
          {(state.status === "IDLE" || state.status === "GAME_OVER") && (
            <div className="h-11" />
          )}
        </div>

        {/* Mobile D-Pad */}
        <div className="flex flex-col items-center mt-4 lg:hidden gap-1">
          <button
            type="button"
            aria-label="Up"
            data-ocid="dpad.up_button"
            className="arcade-button-secondary w-12 h-12 flex items-center justify-center text-xl"
            onTouchStart={(e) => {
              e.preventDefault();
              changeDirection("UP");
            }}
          >
            ▲
          </button>
          <div className="flex gap-1">
            <button
              type="button"
              aria-label="Left"
              data-ocid="dpad.left_button"
              className="arcade-button-secondary w-12 h-12 flex items-center justify-center text-xl"
              onTouchStart={(e) => {
                e.preventDefault();
                changeDirection("LEFT");
              }}
            >
              ◀
            </button>
            <div className="w-12 h-12" />
            <button
              type="button"
              aria-label="Right"
              data-ocid="dpad.right_button"
              className="arcade-button-secondary w-12 h-12 flex items-center justify-center text-xl"
              onTouchStart={(e) => {
                e.preventDefault();
                changeDirection("RIGHT");
              }}
            >
              ▶
            </button>
          </div>
          <button
            type="button"
            aria-label="Down"
            data-ocid="dpad.down_button"
            className="arcade-button-secondary w-12 h-12 flex items-center justify-center text-xl"
            onTouchStart={(e) => {
              e.preventDefault();
              changeDirection("DOWN");
            }}
          >
            ▼
          </button>
        </div>

        {/* Branding footer */}
        <div className="text-center mt-4">
          <p className="font-mono text-xs" style={{ color: "oklch(0.40 0 0)" }}>
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "oklch(0.60 0.10 142)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
