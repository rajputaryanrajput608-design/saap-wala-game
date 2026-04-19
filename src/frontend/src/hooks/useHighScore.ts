import { useCallback, useEffect, useState } from "react";

const LS_KEY = "saap-high-score";

export function useHighScore() {
  const [highScore, setHighScoreState] = useState<number>(() => {
    try {
      return Number.parseInt(localStorage.getItem(LS_KEY) ?? "0", 10) || 0;
    } catch {
      return 0;
    }
  });

  // Sync with localStorage on mount in case another tab updated it
  useEffect(() => {
    try {
      const stored =
        Number.parseInt(localStorage.getItem(LS_KEY) ?? "0", 10) || 0;
      setHighScoreState(stored);
    } catch {
      // ignore
    }
  }, []);

  const updateHighScore = useCallback((score: number) => {
    setHighScoreState((prev) => {
      if (score > prev) {
        try {
          localStorage.setItem(LS_KEY, String(score));
        } catch {
          // ignore
        }
        return score;
      }
      return prev;
    });
  }, []);

  return { highScore, updateHighScore };
}
