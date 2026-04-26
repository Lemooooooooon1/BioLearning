import { useMemo, useState } from "react";
import { items, shuffle } from "../lib/content";
import { useProgress } from "../hooks/useProgress";

export default function Daily() {
  const { map, record } = useProgress();
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [stats, setStats] = useState({ known: 0, repeat: 0 });

  const queue = useMemo(() => {
    const sorted = [...items].sort((a, b) => {
      const ea = map[a.id];
      const eb = map[b.id];
      const sa = !ea ? 0 : ea.status === "wrong" ? -2 : ea.status === "learning" ? -1 : 2;
      const sb = !eb ? 0 : eb.status === "wrong" ? -2 : eb.status === "learning" ? -1 : 2;
      if (sa !== sb) return sa - sb;
      return (ea?.lastSeen || 0) - (eb?.lastSeen || 0);
    });
    return shuffle(sorted.slice(0, 30)).slice(0, 10);
  }, [map]);

  const current = queue[idx];

  const next = (correct: boolean) => {
    if (current) record(current.id, correct);
    setStats((s) => ({
      known: s.known + (correct ? 1 : 0),
      repeat: s.repeat + (correct ? 0 : 1),
    }));
    setRevealed(false);
    setIdx((i) => Math.min(i + 1, queue.length));
  };

  if (!current && idx === 0) {
    return <div className="card">אין פריטים זמינים.</div>;
  }

  if (idx >= queue.length) {
    const pct = Math.round((stats.known / queue.length) * 100);
    return (
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">🔁 תרגול יומי</h1>
        <div className="card text-center max-w-xl mx-auto mt-6">
          <div className="text-6xl mb-3">🎉</div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">סיימת את הסיבוב!</h2>
          <div className="my-6 grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-leaf-50 dark:bg-leaf-900/30">
              <div className="text-3xl font-bold text-leaf-700 dark:text-leaf-300">{stats.known}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">ידעת</div>
            </div>
            <div className="p-3 rounded-xl bg-coral-50 dark:bg-coral-900/30">
              <div className="text-3xl font-bold text-coral-700 dark:text-coral-300">{stats.repeat}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">לחזרה</div>
            </div>
            <div className="p-3 rounded-xl bg-bio-50 dark:bg-bio-900/30">
              <div className="text-3xl font-bold text-bio-700 dark:text-bio-300">{pct}%</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">הצלחה</div>
            </div>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => {
              setIdx(0);
              setStats({ known: 0, repeat: 0 });
              setRevealed(false);
            }}
          >
            סיבוב חדש
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">🔁 תרגול יומי</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-4">
        10 פריטים נבחרו עבורך — מקדמים פריטים שלא ידועים או לא נראו לאחרונה.
      </p>

      <div className="max-w-2xl mx-auto">
        <div className="mb-3 bg-slate-200/60 dark:bg-slate-700/60 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-gradient-to-l from-emerald-500 to-teal-500 h-full transition-all"
            style={{ width: `${((idx + 1) / queue.length) * 100}%` }}
          />
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 mb-2 text-center">
          {idx + 1} / {queue.length}
        </div>
        <div
          key={current.id + (revealed ? "-r" : "-q")}
          className="card animate-pop min-h-[240px] flex items-center justify-center text-center"
        >
          {!revealed ? (
            <div className="text-xl md:text-2xl font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
              {current.question}
            </div>
          ) : (
            <div className="text-slate-700 dark:text-slate-200 leading-relaxed">{current.answer}</div>
          )}
        </div>
        {!revealed ? (
          <button className="btn btn-primary w-full mt-3" onClick={() => setRevealed(true)}>
            גלי תשובה
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <button className="btn btn-coral" onClick={() => next(false)}>
              ⟲ לחזור עליו
            </button>
            <button className="btn btn-leaf" onClick={() => next(true)}>
              ✓ ידעתי
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
