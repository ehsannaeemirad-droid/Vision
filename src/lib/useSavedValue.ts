import { useEffect, useState } from "react";

const PREFIX = "vision3.lesson1.";

/**
 * Keeps a learner's written answer in localStorage so the lesson can be
 * closed and resumed. Every field is keyed by its exercise id.
 */
export function useSavedValue(key: string): [string, (value: string) => void] {
  const [value, setValue] = useState(() => {
    try {
      return window.localStorage.getItem(PREFIX + key) ?? "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    try {
      if (value) {
        window.localStorage.setItem(PREFIX + key, value);
      } else {
        window.localStorage.removeItem(PREFIX + key);
      }
    } catch {
      // Storage can be unavailable in private browsing; answers still work in memory.
    }
  }, [key, value]);

  return [value, setValue];
}
