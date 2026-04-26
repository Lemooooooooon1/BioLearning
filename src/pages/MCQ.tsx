import { useMemo, useState } from "react";
import TopicPicker from "../components/TopicPicker";
import { itemsByTopic, shuffle, topics } from "../lib/content";
import { useProgress } from "../hooks/useProgress";

export default function MCQ() {
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(topics.map((t) => t.id)),
  );
  const [order, setOrder] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const { record } = useProgress();

  const pool = useMemo(
    () =>
      topics.flatMap((t) =>
        selected.has(t.id)
          ? (itemsByTopic[t.id] || []).filter((i) => i.mcq)
          : [],
      ),
    [selected],
  );

  const start = () => {
    setOrder(shuffle(pool).map((i) => i.id));
    setIdx(0);
    setPick(null);
    setScore({ correct: 0, total: 0 });
  };

  const current = order.length > 0 ? pool.find((p) => p.id === order[idx]) : null;

  const choose = (n: number) => {
    if (pick !== null || !current?.mcq) return;
    setPick(n);
    const correct = n === current.mcq.correctIndex;
    if (current) record(current.id, correct);
    setScore((s) => ({
      correct: s.correct + (correct ? 1 : 0),
      total: s.total + 1,
    }));
  };

  const next = () => {
    setPick(null);
    setIdx((i) => (i + 1 < order.length ? i + 1 : 0));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">🎯 שאלות אמריקאיות</h1>
      <TopicPicker selected={selected} onChange={setSelected} />

      {!current && (
        <div className="card text-center">
          <p className="mb-4 text-slate-600">{pool.length} שאלות זמינות.</p>
          <button
            className="btn btn-primary"
            onClick={start}
            disabled={pool.length === 0}
          >
            התחילי
          </button>
        </div>
      )}

      {current && current.mcq && (
        <div className="card max-w-3xl mx-auto">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>{idx + 1} / {order.length}</span>
            <span>
              ציון: {score.correct}/{score.total}
            </span>
          </div>
          <div className="text-lg font-semibold mb-4">{current.question}</div>
          <ul className="space-y-2">
            {current.mcq.options.map((opt, i) => {
              const isPicked = pick === i;
              const isCorrect = i === current.mcq!.correctIndex;
              const showState = pick !== null;
              let cls = "border-slate-300 hover:bg-slate-50";
              if (showState && isCorrect) cls = "border-leaf-500 bg-leaf-50";
              else if (showState && isPicked && !isCorrect)
                cls = "border-rose-500 bg-rose-50";
              return (
                <li key={i}>
                  <button
                    className={`w-full text-right border rounded-xl p-3 transition-colors ${cls}`}
                    onClick={() => choose(i)}
                    disabled={pick !== null}
                  >
                    <span className="font-bold ml-2">
                      {String.fromCharCode(1488 + i)}.
                    </span>
                    {opt}
                  </button>
                </li>
              );
            })}
          </ul>
          {pick !== null && (
            <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div
                className={`font-bold mb-1 ${
                  pick === current.mcq.correctIndex
                    ? "text-leaf-700"
                    : "text-rose-700"
                }`}
              >
                {pick === current.mcq.correctIndex ? "תשובה נכונה ✓" : "תשובה שגויה ✗"}
              </div>
              {current.mcq.rationale && (
                <div className="text-sm text-slate-700 mb-2">
                  {current.mcq.rationale}
                </div>
              )}
              <div className="text-sm text-slate-600 leading-relaxed">
                <span className="font-semibold">הסבר מורחב: </span>
                {current.answer}
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <button className="btn btn-secondary" onClick={start}>
              ערבבי מחדש
            </button>
            <button
              className="btn btn-primary"
              onClick={next}
              disabled={pick === null}
            >
              שאלה הבאה
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
