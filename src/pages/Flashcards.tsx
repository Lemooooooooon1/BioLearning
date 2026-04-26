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
  const { record } = useProgress();

  const pool = useMemo(() => {
    const arr = topics.flatMap((t) =>
      selected.has(t.id) ? itemsByTopic[t.id] || [] : [],
    );
    return arr;
  }, [selected]);

  const start = () => {
    setOrder(shuffle(pool).map((i) => i.id));
    setIdx(0);
    setRevealed(false);
  };

  const current = order.length > 0 ? pool.find((p) => p.id === order[idx]) : null;

  const advance = (correct: boolean) => {
    if (current) record(current.id, correct);
    setRevealed(false);
    setIdx((i) => (i + 1 < order.length ? i + 1 : 0));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">🃏 כרטיסיות זיכרון</h1>
      <TopicPicker selected={selected} onChange={setSelected} />

      {!current && (
        <div className="card text-center">
          <p className="mb-4 text-slate-600">
            במאגר הנבחר: {pool.length} פריטים. לחצי "התחילי" כדי לערבב ולהתחיל.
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
        <div className="card max-w-3xl mx-auto">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>
              {idx + 1} / {order.length}
            </span>
            <span>{topics.find((t) => t.id === current.topicId)?.name}</span>
          </div>
          <div className="min-h-[200px] flex items-center justify-center text-center py-6">
            {!revealed ? (
              <div>
                <div className="text-sm text-slate-400 mb-2">{current.term}</div>
                <div className="text-xl font-semibold text-slate-800 leading-relaxed">
                  {current.question}
                </div>
              </div>
            ) : (
              <div className="text-slate-700 leading-relaxed text-right">
                {current.answer}
                {current.keywords && (
                  <div className="mt-3 flex flex-wrap gap-1 justify-center">
                    {current.keywords.map((k) => (
                      <span key={k} className="chip bg-slate-100 text-slate-700">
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
              className="btn btn-primary w-full"
              onClick={() => setRevealed(true)}
            >
              גלי תשובה
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <button
                className="btn bg-rose-100 text-rose-800 hover:bg-rose-200"
                onClick={() => advance(false)}
              >
                לא ידעתי — חזרה עליו
              </button>
              <button className="btn btn-leaf" onClick={() => advance(true)}>
                ידעתי
              </button>
            </div>
          )}
          <button
            className="btn btn-secondary w-full mt-2"
            onClick={start}
          >
            ערבבי מחדש
          </button>
        </div>
      )}
    </div>
  );
}
