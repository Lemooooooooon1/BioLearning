import { useMemo, useState } from "react";
import { items, shuffle } from "../lib/content";
import { useProgress } from "../hooks/useProgress";

export default function Daily() {
  const { map, record } = useProgress();
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  // Pick 10: prioritise items that are 'wrong', 'learning', or 'new' — least recently seen first
  const queue = useMemo(() => {
    const sorted = [...items].sort((a, b) => {
      const ea = map[a.id];
      const eb = map[b.id];
      const sa =
        !ea ? 0 : ea.status === "wrong" ? -2 : ea.status === "learning" ? -1 : 2;
      const sb =
        !eb ? 0 : eb.status === "wrong" ? -2 : eb.status === "learning" ? -1 : 2;
      if (sa !== sb) return sa - sb;
      return (ea?.lastSeen || 0) - (eb?.lastSeen || 0);
    });
    return shuffle(sorted.slice(0, 30)).slice(0, 10);
  }, [map]);

  const current = queue[idx];

  if (!current) {
    return <div className="card">אין פריטים זמינים.</div>;
  }

  const next = (correct: boolean) => {
    record(current.id, correct);
    setRevealed(false);
    setIdx((i) => Math.min(i + 1, queue.length));
  };

  if (idx >= queue.length) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">🔁 תרגול יומי</h1>
        <div className="card text-center">
          <div className="text-5xl mb-2">🎉</div>
          <h2 className="text-xl font-bold">סיימת את הסיבוב!</h2>
          <p className="text-slate-600 mt-2">
            חזרי בעוד מספר שעות לסיבוב חדש של 10 פריטים אקראיים.
          </p>
          <button
            className="btn btn-primary mt-3"
            onClick={() => {
              setIdx(0);
              setRevealed(false);
            }}
          >
            התחלת סיבוב חדש
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">🔁 תרגול יומי</h1>
      <div className="card max-w-2xl mx-auto">
        <div className="text-xs text-slate-500 mb-2">
          {idx + 1} / {queue.length}
        </div>
        <div className="min-h-[180px] flex items-center justify-center text-center py-4">
          {!revealed ? (
            <div className="text-xl font-semibold">{current.question}</div>
          ) : (
            <div className="text-slate-700 leading-relaxed">{current.answer}</div>
          )}
        </div>
        {!revealed ? (
          <button
            className="btn btn-primary w-full"
            onClick={() => setRevealed(true)}
          >
            גלי תשובה
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <button
              className="btn bg-rose-100 text-rose-800 hover:bg-rose-200"
              onClick={() => next(false)}
            >
              לחזור עליו
            </button>
            <button className="btn btn-leaf" onClick={() => next(true)}>
              ידעתי
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
