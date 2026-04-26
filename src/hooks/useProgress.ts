import { useCallback, useEffect, useState } from "react";

export type ItemStatus = "new" | "learning" | "known" | "wrong";

export interface ProgressEntry {
  status: ItemStatus;
  correct: number;
  attempts: number;
  lastSeen: number;
}

const STORAGE_KEY = "biolearning_progress_v1";

function loadAll(): Record<string, ProgressEntry> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, ProgressEntry>) : {};
  } catch {
    return {};
  }
}

function saveAll(map: Record<string, ProgressEntry>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    /* ignore quota */
  }
}

export function useProgress() {
  const [map, setMap] = useState<Record<string, ProgressEntry>>(() => loadAll());

  useEffect(() => {
    saveAll(map);
  }, [map]);

  const record = useCallback(
    (id: string, correct: boolean) => {
      setMap((prev) => {
        const cur = prev[id] || {
          status: "new" as ItemStatus,
          correct: 0,
          attempts: 0,
          lastSeen: 0,
        };
        const attempts = cur.attempts + 1;
        const correctCount = cur.correct + (correct ? 1 : 0);
        let status: ItemStatus = "learning";
        if (correctCount >= 2 && correctCount / attempts >= 0.7) status = "known";
        else if (!correct) status = "wrong";
        return {
          ...prev,
          [id]: {
            status,
            correct: correctCount,
            attempts,
            lastSeen: Date.now(),
          },
        };
      });
    },
    [],
  );

  const reset = useCallback(() => {
    setMap({});
  }, []);

  return { map, record, reset };
}
