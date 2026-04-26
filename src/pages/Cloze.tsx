import { useEffect, useMemo, useState } from "react";
import TopicPicker from "../components/TopicPicker";
import { itemsByTopic, shuffle, topics } from "../lib/content";
import { useProgress } from "../hooks/useProgress";

export default function Cloze() {
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(topics.map((t) => t.id)),
  );
  const [order, setOrder] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const { record } = useProgress();

  const pool = useMemo(
    () =>
      topics.flatMap((t) =>
        selected.has(t.id) ? (itemsByTopic[t.id] || []).filter((i) => i.cloze) : [],
      ),
    [selected],
  );

  const start = () => {
    setOrder(shuffle(pool).map((i) => i.id));
    setIdx(0);
    setSubmitted(false);
    setAnswers([]);
  };

  const current = order.length > 0 ? pool.find((p) => p.id === order[idx]) : null;
  const blanks = useMemo(() => current?.cloze?.blanks || [], [current]);

  useEffect(() => {
    setAnswers(new Array(blanks.length).fill(""));
  }, [blanks.length, current?.id]);

  const submit = () => {
    if (!current?.cloze) return;
    const allCorrect = blanks.every((b, i) => (answers[i] || "").trim() === b);
    record(current.id, allCorrect);
    setSubmitted(true);
  };

  const next = () => {
    setSubmitted(false);
    setAnswers([]);
    setIdx((i) => (i + 1 < order.length ? i + 1 : 0));
  };

  const renderText = () => {
    if (!current?.cloze) return null;
    const parts = current.cloze.text.split("_____");
    const out: React.ReactNode[] = [];
    parts.forEach((p, i) => {
      out.push(<span key={`p${i}`}>{p}</span>);
      if (i < parts.length - 1) {
        const correct = blanks[i];
        const ans = (answers[i] || "").trim();
        const isOk = submitted && ans === correct;
        const isBad = submitted && ans !== correct;
        out.push(
          <input
            key={`b${i}`}
            value={answers[i] || ""}
            onChange={(e) => {
              const next = [...answers];
              next[i] = e.target.value;
              setAnswers(next);
            }}
            disabled={submitted}
            className={`mx-1.5 w-32 px-2.5 py-1 rounded-lg border-2 outline-none transition-colors text-center ${
              isOk
                ? "border-leaf-500 bg-leaf-50 dark:bg-leaf-900/30 text-leaf-800 dark:text-leaf-300 font-semibold"
                : isBad
                ? "border-coral-500 bg-coral-50 dark:bg-coral-900/30 text-coral-800 dark:text-coral-300"
                : "border-slate-300 dark:border-slate-600 dark:bg-slate-800 focus:border-bio-500 focus:bg-bio-50/50 dark:focus:bg-bio-900/30"
            }`}
            placeholder="..."
          />,
        );
      }
    });
    return out;
  };

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">✏️ השלם את החסר</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-4">
        מלאי את מילות-המפתח החסרות במשפט.
      </p>
      <TopicPicker selected={selected} onChange={setSelected} />

      {!current && (
        <div className="card text-center">
          <div className="text-5xl mb-3">✏️</div>
          <p className="mb-4 text-slate-600 dark:text-slate-300">
            <span className="font-bold text-slate-900 dark:text-slate-100">{pool.length}</span> השלמות זמינות.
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
              className="bg-gradient-to-l from-purple-500 to-bio-500 h-full transition-all"
              style={{ width: `${((idx + 1) / order.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span>{idx + 1} / {order.length}</span>
            <span>{topics.find((t) => t.id === current.topicId)?.name}</span>
          </div>
          <div key={current.id} className="card animate-pop">
            <div className="text-lg leading-loose text-slate-800 dark:text-slate-100">
              {renderText()}
            </div>
            {submitted && (
              <div className="mt-4 p-3 rounded-xl bg-leaf-50 dark:bg-leaf-900/30 border border-leaf-200 dark:border-leaf-700 animate-fade-in">
                <div className="font-bold mb-1.5 text-leaf-800 dark:text-leaf-300">תשובות נכונות</div>
                <div className="flex flex-wrap gap-1.5">
                  {blanks.map((b, i) => (
                    <span key={i} className="chip bg-white dark:bg-slate-800 text-leaf-800 dark:text-leaf-300 border border-leaf-300 dark:border-leaf-700">
                      {i + 1}. {b}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2 mt-4">
              {!submitted ? (
                <>
                  <button className="btn btn-ghost" onClick={start}>🔀 ערבבי מחדש</button>
                  <button className="btn btn-primary" onClick={submit}>בדקי</button>
                </>
              ) : (
                <>
                  <button className="btn btn-ghost" onClick={start}>🔀 ערבבי מחדש</button>
                  <button className="btn btn-primary" onClick={next}>שאלה הבאה ←</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
