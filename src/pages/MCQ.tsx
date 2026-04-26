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
        selected.has(t.id) ? (itemsByTopic[t.id] || []).filter((i) => i.mcq) : [],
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

  const pct = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  return (
    <div className="animate-fade-in">
      <div className="flex items-end justify-between mb-4 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">🎯 שאלות אמריקאיות</h1>
          <p className="text-slate-600 dark:text-slate-400">בחירת תשובה — פידבק מיידי + הסבר.</p>
        </div>
        {current && (
          <div className="flex items-center gap-2 text-sm">
            <span className={`chip ${pct >= 70 ? "bg-leaf-100 text-leaf-700 dark:bg-leaf-900/30 dark:text-leaf-300" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}`}>
              ציון: {score.correct}/{score.total} ({pct}%)
            </span>
          </div>
        )}
      </div>
      <TopicPicker selected={selected} onChange={setSelected} />

      {!current && (
        <div className="card text-center">
          <div className="text-5xl mb-3">🎯</div>
          <p className="mb-4 text-slate-600 dark:text-slate-300">
            <span className="font-bold text-slate-900 dark:text-slate-100">{pool.length}</span> שאלות זמינות.
          </p>
          <button className="btn btn-primary" onClick={start} disabled={pool.length === 0}>
            התחילי
          </button>
        </div>
      )}

      {current && current.mcq && (
        <div className="max-w-3xl mx-auto">
          <div className="mb-3 bg-slate-200/60 dark:bg-slate-700/60 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-l from-coral-500 to-bio-500 h-full transition-all"
              style={{ width: `${((idx + 1) / order.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span>{idx + 1} / {order.length}</span>
            <span>{topics.find((t) => t.id === current.topicId)?.name}</span>
          </div>

          <div key={current.id} className="card animate-pop">
            <div className="text-lg md:text-xl font-semibold mb-4 text-slate-800 dark:text-slate-100 leading-relaxed">
              {current.question}
            </div>
            <ul className="space-y-2">
              {current.mcq.options.map((opt, i) => {
                const isPicked = pick === i;
                const isCorrect = i === current.mcq!.correctIndex;
                const showState = pick !== null;
                let cls =
                  "border-slate-200 dark:border-slate-700 hover:border-bio-400 dark:hover:border-bio-500 hover:bg-slate-50 dark:hover:bg-slate-800";
                if (showState && isCorrect)
                  cls = "border-leaf-500 bg-leaf-50 dark:bg-leaf-900/30";
                else if (showState && isPicked && !isCorrect)
                  cls = "border-coral-500 bg-coral-50 dark:bg-coral-900/30";
                return (
                  <li key={i}>
                    <button
                      className={`w-full text-right border-2 rounded-xl p-3.5 transition-all ${cls}`}
                      onClick={() => choose(i)}
                      disabled={pick !== null}
                    >
                      <span className="font-bold ml-2 text-slate-500 dark:text-slate-400">
                        {String.fromCharCode(1488 + i)}.
                      </span>
                      <span className="text-slate-800 dark:text-slate-200">{opt}</span>
                      {showState && isCorrect && <span className="text-leaf-600 mr-1">✓</span>}
                      {showState && isPicked && !isCorrect && <span className="text-coral-600 mr-1">✗</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
            {pick !== null && (
              <div
                className={`mt-4 p-4 rounded-xl border-2 animate-fade-in ${
                  pick === current.mcq.correctIndex
                    ? "bg-leaf-50 dark:bg-leaf-900/30 border-leaf-200 dark:border-leaf-700"
                    : "bg-coral-50 dark:bg-coral-900/30 border-coral-200 dark:border-coral-700"
                }`}
              >
                <div
                  className={`font-bold mb-1.5 ${
                    pick === current.mcq.correctIndex
                      ? "text-leaf-700 dark:text-leaf-300"
                      : "text-coral-700 dark:text-coral-300"
                  }`}
                >
                  {pick === current.mcq.correctIndex ? "תשובה נכונה ✓" : "תשובה שגויה ✗"}
                </div>
                {current.mcq.rationale && (
                  <div className="text-sm text-slate-700 dark:text-slate-200 mb-2">
                    {current.mcq.rationale}
                  </div>
                )}
                <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span className="font-semibold">הסבר מלא: </span>
                  {current.answer}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3">
            <button className="btn btn-ghost" onClick={start}>🔀 ערבבי מחדש</button>
            <button className="btn btn-primary" onClick={next} disabled={pick === null}>
              שאלה הבאה ←
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
