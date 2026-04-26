import { useMemo, useState } from "react";
import TopicPicker from "../components/TopicPicker";
import { itemsByTopic, shuffle, topics } from "../lib/content";
import { useProgress } from "../hooks/useProgress";

export default function Written() {
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(topics.map((t) => t.id)),
  );
  const [order, setOrder] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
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
    setText("");
    setShowAnswer(false);
  };

  const current = order.length > 0 ? pool.find((p) => p.id === order[idx]) : null;

  const next = (correct: boolean) => {
    if (current) record(current.id, correct);
    setIdx((i) => (i + 1 < order.length ? i + 1 : 0));
    setText("");
    setShowAnswer(false);
  };

  const coverage = useMemo(() => {
    if (!current?.keywords || !text) return 0;
    const hits = current.keywords.filter((k) => text.includes(k)).length;
    return Math.round((hits / current.keywords.length) * 100);
  }, [current, text]);

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">✍️ תשובה פתוחה</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-4">
        כתבי תשובה מלאה. נספר לך כמה ממונחי-המפתח שילבת — והשווי לתשובה הרשמית.
      </p>
      <TopicPicker selected={selected} onChange={setSelected} />

      {!current && (
        <div className="card text-center">
          <div className="text-5xl mb-3">✍️</div>
          <p className="mb-4 text-slate-600 dark:text-slate-300">
            <span className="font-bold text-slate-900 dark:text-slate-100">{pool.length}</span> פריטים נבחרו.
          </p>
          <button className="btn btn-primary" onClick={start} disabled={pool.length === 0}>
            התחילי
          </button>
        </div>
      )}

      {current && (
        <div className="max-w-3xl mx-auto">
          <div className="mb-3 bg-slate-200/60 dark:bg-slate-700/60 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-l from-leaf-500 to-bio-500 h-full transition-all"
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
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="כתבי כאן את תשובתך..."
              className="input-field min-h-[180px] leading-relaxed"
            />
            {current.keywords && current.keywords.length > 0 && (
              <div className="mt-3 flex items-center justify-between flex-wrap gap-2">
                <div className="flex flex-wrap gap-1">
                  {current.keywords.map((k) => {
                    const hit = text.includes(k);
                    return (
                      <span
                        key={k}
                        className={`chip border ${
                          hit
                            ? "bg-leaf-100 text-leaf-800 border-leaf-300 dark:bg-leaf-900/30 dark:text-leaf-300 dark:border-leaf-700"
                            : "bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-500 dark:border-slate-700"
                        }`}
                      >
                        {hit && "✓ "}{k}
                      </span>
                    );
                  })}
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  כיסוי: <span className="font-bold text-bio-600 dark:text-bio-400">{coverage}%</span>
                </span>
              </div>
            )}

            {!showAnswer ? (
              <button className="btn btn-primary w-full mt-4" onClick={() => setShowAnswer(true)}>
                השוואה לתשובת המקור
              </button>
            ) : (
              <div className="mt-4 space-y-3 animate-fade-in">
                <div className="rounded-xl bg-leaf-50 dark:bg-leaf-900/30 border border-leaf-200 dark:border-leaf-700 p-4">
                  <div className="font-bold text-leaf-800 dark:text-leaf-300 mb-1.5">
                    📘 תשובה רשמית
                  </div>
                  <div className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {current.answer}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button className="btn btn-coral" onClick={() => next(false)}>
                    לא הצלחתי
                  </button>
                  <button className="btn btn-leaf" onClick={() => next(true)}>
                    ✓ ידעתי
                  </button>
                </div>
              </div>
            )}
            <button className="btn btn-ghost w-full mt-2 text-sm" onClick={start}>
              🔀 ערבבי מחדש
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
