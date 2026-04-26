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

  // simple coverage heuristic — how many of the answer's keywords appear in the user's text
  const coverage = useMemo(() => {
    if (!current?.keywords || !text) return 0;
    const lower = text;
    const hits = current.keywords.filter((k) => lower.includes(k)).length;
    return Math.round((hits / current.keywords.length) * 100);
  }, [current, text]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">✍️ תשובה פתוחה</h1>
      <TopicPicker selected={selected} onChange={setSelected} />

      {!current && (
        <div className="card text-center">
          <p className="mb-4 text-slate-600">
            כיתבי תשובה מלאה לכל שאלה והשווי לתשובת המקור. {pool.length} פריטים נבחרו.
          </p>
          <button
            className="btn btn-primary"
            onClick={start}
            disabled={pool.length === 0}
          >
            התחילי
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
          <div className="text-lg font-semibold mb-3">{current.question}</div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="כתבי כאן את תשובתך..."
            className="w-full border border-slate-300 rounded-xl p-3 min-h-[160px] focus:ring-2 focus:ring-bio-400 focus:border-bio-500 outline-none"
          />
          {current.keywords && current.keywords.length > 0 && (
            <div className="text-xs text-slate-500 mt-2">
              כיסוי מונחי-מפתח בתשובה שלך:{" "}
              <span className="font-bold">{coverage}%</span>
              <span className="mr-1">({current.keywords.join(", ")})</span>
            </div>
          )}

          {!showAnswer ? (
            <button
              className="btn btn-primary mt-3 w-full"
              onClick={() => setShowAnswer(true)}
            >
              השוואה לתשובת המקור
            </button>
          ) : (
            <div className="mt-4 space-y-3">
              <div className="rounded-xl bg-leaf-50 border border-leaf-200 p-3">
                <div className="font-bold text-leaf-800 mb-1">תשובה רשמית</div>
                <div className="text-slate-700 leading-relaxed">
                  {current.answer}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  className="btn bg-rose-100 text-rose-800 hover:bg-rose-200"
                  onClick={() => next(false)}
                >
                  לא הצלחתי
                </button>
                <button className="btn btn-leaf" onClick={() => next(true)}>
                  ידעתי בעיקר
                </button>
              </div>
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
