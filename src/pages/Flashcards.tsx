import { useMemo, useState } from "react";
import TopicPicker from "../components/TopicPicker";
import { itemsByTopic, shuffle, topics } from "../lib/content";
import { useProgress } from "../hooks/useProgress";

export default function Flashcards() {
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(topics.map((t) => t.id)),
  );
  const [order, setOrder] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [stats, setStats] = useState({ known: 0, repeat: 0 });
  const { record } = useProgress();

  const pool = useMemo(
    () =>
      topics.flatMap((t) =>
        selected.has(t.id) ? itemsByTopic[t.id] || [] : [],
      ),
    [selected],
  );

  const start = () => {
    setOrder(shuffle(pool).map((i) => i.id));
    setIdx(0);
    setRevealed(false);
    setStats({ known: 0, repeat: 0 });
  };

  const current = order.length > 0 ? pool.find((p) => p.id === order[idx]) : null;

  const advance = (correct: boolean) => {
    if (current) record(current.id, correct);
    setStats((s) => ({
      known: s.known + (correct ? 1 : 0),
      repeat: s.repeat + (correct ? 0 : 1),
    }));
    setRevealed(false);
    setIdx((i) => (i + 1 < order.length ? i + 1 : 0));
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-end justify-between mb-4 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">🃏 כרטיסיות זיכרון</h1>
          <p className="text-slate-600 dark:text-slate-400">חשבי תשובה, גלי, וסמני אם ידעת.</p>
        </div>
        {current && (
          <div className="flex gap-2 text-sm">
            <span className="chip bg-leaf-100 dark:bg-leaf-900/30 text-leaf-700 dark:text-leaf-300">
              ✓ {stats.known}
            </span>
            <span className="chip bg-coral-100 dark:bg-coral-900/30 text-coral-700 dark:text-coral-300">
              ⟲ {stats.repeat}
            </span>
          </div>
        )}
      </div>
      <TopicPicker selected={selected} onChange={setSelected} />

      {!current && (
        <div className="card text-center">
          <div className="text-5xl mb-3">🃏</div>
          <p className="mb-4 text-slate-600 dark:text-slate-300">
            במאגר הנבחר: <span className="font-bold text-slate-900 dark:text-slate-100">{pool.length}</span> פריטים.
          </p>
          <button
            className="btn btn-primary"
            onClick={start}
            disabled={pool.length === 0}
          >
            התחילי תרגול
          </button>
        </div>
      )}

      {current && (
        <div className="max-w-3xl mx-auto">
          <div className="mb-3 bg-slate-200/60 dark:bg-slate-700/60 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-l from-bio-600 to-leaf-500 h-full transition-all"
              style={{ width: `${((idx + 1) / order.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span>{idx + 1} / {order.length}</span>
            <span>{topics.find((t) => t.id === current.topicId)?.name}</span>
          </div>

          <div
            key={current.id + (revealed ? "-r" : "-q")}
            className="card animate-pop min-h-[260px] flex items-center justify-center text-center"
          >
            {!revealed ? (
              <div>
                {current.term && (
                  <div className="text-sm text-slate-400 dark:text-slate-500 mb-3">{current.term}</div>
                )}
                <div className="text-xl md:text-2xl font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                  {current.question}
                </div>
              </div>
            ) : (
              <div className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {current.answer}
                {current.keywords && (
                  <div className="mt-4 flex flex-wrap gap-1.5 justify-center">
                    {current.keywords.map((k) => (
                      <span key={k} className="chip bg-bio-50 text-bio-700 dark:bg-bio-900/30 dark:text-bio-300 border border-bio-200 dark:border-bio-700">
                        {k}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {!revealed ? (
            <button
              className="btn btn-primary w-full mt-3 text-base"
              onClick={() => setRevealed(true)}
            >
              גלי תשובה
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-3 mt-3">
              <button className="btn btn-coral text-base" onClick={() => advance(false)}>
                ⟲ לחזור עליו
              </button>
              <button className="btn btn-leaf text-base" onClick={() => advance(true)}>
                ✓ ידעתי
              </button>
            </div>
          )}
          <button className="btn btn-ghost w-full mt-2 text-sm" onClick={start}>
            🔀 ערבבי מחדש
          </button>
        </div>
      )}
    </div>
  );
}
