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
        selected.has(t.id)
          ? (itemsByTopic[t.id] || []).filter((i) => i.cloze)
          : [],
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

  // Initialize answers when item changes
  useEffect(() => {
    setAnswers(new Array(blanks.length).fill(""));
  }, [blanks.length, current?.id]);

  const submit = () => {
    if (!current?.cloze) return;
    const allCorrect = blanks.every(
      (b, i) => (answers[i] || "").trim() === b,
    );
    record(current.id, allCorrect);
    setSubmitted(true);
  };

  const next = () => {
    setSubmitted(false);
    setAnswers([]);
    setIdx((i) => (i + 1 < order.length ? i + 1 : 0));
  };

  // Render text with input boxes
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
            className={`mx-1 w-32 px-2 py-1 rounded-md border outline-none ${
              isOk
                ? "border-leaf-500 bg-leaf-50"
                : isBad
                ? "border-rose-500 bg-rose-50"
                : "border-slate-300 focus:border-bio-500"
            }`}
          />,
        );
      }
    });
    return out;
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">✏️ השלם את החסר</h1>
      <TopicPicker selected={selected} onChange={setSelected} />

      {!current && (
        <div className="card text-center">
          <p className="mb-4 text-slate-600">
            {pool.length} השלמות זמינות.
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
            <span>{idx + 1} / {order.length}</span>
            <span>{topics.find((t) => t.id === current.topicId)?.name}</span>
          </div>
          <div className="text-lg leading-loose">{renderText()}</div>
          {submitted && (
            <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-bold mb-1">תשובות נכונות:</div>
              <div className="flex flex-wrap gap-2">
                {blanks.map((b, i) => (
                  <span key={i} className="chip bg-leaf-100 text-leaf-800">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-2 mt-3">
            {!submitted ? (
              <>
                <button className="btn btn-secondary" onClick={start}>
                  ערבבי מחדש
                </button>
                <button className="btn btn-primary" onClick={submit}>
                  בדקי
                </button>
              </>
            ) : (
              <>
                <button className="btn btn-secondary" onClick={start}>
                  ערבבי מחדש
                </button>
                <button className="btn btn-primary" onClick={next}>
                  שאלה הבאה
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
