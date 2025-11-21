import { useState, useCallback } from "react";

const DEFAULT_HISTORY_SIZE = 50;

export function useHistory<T>(initialValue: T, maxSize: number = DEFAULT_HISTORY_SIZE) {
  const [history, setHistory] = useState<T[]>([initialValue]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const push = useCallback(
    (value: T) => {
      setHistory((prev) => {
        // Remove any redo history
        const newHistory = prev.slice(0, currentIndex + 1);
        newHistory.push(value);

        // Limit history size
        if (newHistory.length > maxSize) {
          newHistory.shift();
        } else {
          setCurrentIndex((prev) => prev + 1);
        }

        return newHistory;
      });
    },
    [currentIndex, maxSize]
  );

  const undo = useCallback(() => {
    setCurrentIndex((prev) => {
      const newIndex = Math.max(0, prev - 1);
      return newIndex;
    });
  }, []);

  const redo = useCallback(() => {
    setCurrentIndex((prev) => {
      const newIndex = Math.min(history.length - 1, prev + 1);
      return newIndex;
    });
  }, [history.length]);

  const canUndo = currentIndex > 0;
  const canRedo = currentIndex < history.length - 1;
  const current = history[currentIndex];

  return {
    current,
    push,
    undo,
    redo,
    canUndo,
    canRedo,
  };
}
