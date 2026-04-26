import { useEffect, useMemo, useState } from "react";
import { items, pick, topicById } from "../lib/content";

interface Question {
  id: string;
  q: string;
  options: string[];
  correctIndex: number;
  rationale?: string;
  topicName: string;
  answerFull: string;
}

function buildQuestions(): { mcq15: Question[]; open7: any[]; open3: any[] } {
  const all = items.filter((i) => i.mcq);
  const mcq15: Question[] = pick(all, 20).map((it) => ({
    id: it.id,
    q: it.question,
    options: it.mcq!.options,
    correctIndex: it.mcq!.correctIndex,
    rationale: it.mcq!.rationale,
    topicName: topicById[it.topicId]?.name || "",
    answerFull: it.answer,
  }));
  const open7 = pick(items, 7);
  const open3 = pick(items.filter((i) => topicById[i.topicId]?.section === "deep"), 3);
  return { mcq15, open7, open3 };
}

export default function Exam() {
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(60 * 60); // 60 min
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState(() => buildQuestions());
  const [answers, setAnswers] = useState<Record<string, number | string>>({});

  useEffect(() => {
    if (!started || submitted) return;
    if (time <= 0) {
      setSubmitted(true);
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [started, time, submitted]);

  const start = () => {
    setData(buildQuestions());
    setAnswers({});
    setSubmitted(false);
    setStarted(true);
    setTime(60 * 60);
  };

  const score = useMemo(() => {
    let correct = 0;
    data.mcq15.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct++;
    });
    return { correct, total: data.mcq15.length };
  }, [data, answers]);

  const fmt = (s: number) =>
    `${Math.floor(s / 60)
      .toString()
      .padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  if (!started) {
    return (
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">⏱️ דמה-בגרות מתוזמן</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-4">
          סימולציה למבנה הבחינה הרשמית בתשפ״ו, עם טיימר ותוצאות מיידיות.
        </p>
        <div className="card max-w-2xl mx-auto">
          <div className="text-5xl text-center mb-3">⏱️</div>
          <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
            הדמה בנוי לפי שאלון 043381/043387/043371 בתשפ״ו:
          </p>
          <ul className="space-y-2 mt-3">
            <li className="flex gap-2 items-start">
              <span className="chip bg-bio-100 dark:bg-bio-900/30 text-bio-700 dark:text-bio-300">פרק 1</span>
              <span className="text-slate-700 dark:text-slate-200 flex-1">
                20 שאלות אמריקאיות. ניקוד מלא — 15 תשובות נכונות מתוך 20.
              </span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="chip bg-leaf-100 dark:bg-leaf-900/30 text-leaf-700 dark:text-leaf-300">פרק 2</span>
              <span className="text-slate-700 dark:text-slate-200 flex-1">
                7 שאלות פתוחות — תעני על 4.
              </span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="chip bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">העמקה</span>
              <span className="text-slate-700 dark:text-slate-200 flex-1">
                3 שאלות חובה (חיידקים/נגיפים, השוואתית, ביטוי גנים).
              </span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="chip bg-sun-100 dark:bg-sun-900/30 text-sun-700 dark:text-sun-300">זמן</span>
              <span className="text-slate-700 dark:text-slate-200 flex-1">60 דקות.</span>
            </li>
          </ul>
          <button className="btn btn-primary w-full mt-5 text-base" onClick={start}>
            🚀 התחילי דמה-בגרות
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card mb-4 sticky top-32 z-20 flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">⏱️ דמה-בגרות</h1>
        <div className="flex items-center gap-3">
          <span
            className={`font-mono text-2xl tabular-nums px-3 py-1 rounded-lg ${
              time < 60
                ? "bg-coral-100 dark:bg-coral-900/30 text-coral-700 dark:text-coral-300 animate-pulse"
                : "bg-bio-100 dark:bg-bio-900/30 text-bio-700 dark:text-bio-300"
            }`}
          >
            {fmt(time)}
          </span>
          {!submitted ? (
            <button className="btn btn-primary" onClick={() => setSubmitted(true)}>סיימי</button>
          ) : (
            <button className="btn btn-secondary" onClick={start}>דמה חדשה</button>
          )}
        </div>
      </div>

      <section className="card mb-4">
        <h2 className="text-lg font-bold mb-3">פרק ראשון — שאלות אמריקאיות</h2>
        {submitted && (
          <div className="mb-3 p-3 rounded-xl bg-leaf-50 border border-leaf-200">
            ציון בפרק זה: {score.correct} מתוך {score.total} (
            {Math.round((score.correct / score.total) * 100)}%) — {" "}
            {score.correct >= 15 ? "ניקוד מלא ✓" : `נדרשים 15 לניקוד מלא`}
          </div>
        )}
        <ol className="space-y-4">
          {data.mcq15.map((q, idx) => (
            <li key={q.id}>
              <div className="font-semibold mb-2">
                {idx + 1}. {q.q}
              </div>
              <div className="space-y-1">
                {q.options.map((opt, i) => {
                  const picked = answers[q.id] === i;
                  const showState = submitted;
                  let cls = "border-slate-300 hover:bg-slate-50";
                  if (showState && i === q.correctIndex)
                    cls = "border-leaf-500 bg-leaf-50";
                  else if (showState && picked && i !== q.correctIndex)
                    cls = "border-rose-500 bg-rose-50";
                  else if (picked) cls = "border-bio-500 bg-bio-50";
                  return (
                    <button
                      key={i}
                      className={`w-full text-right border rounded-lg p-2 transition-colors ${cls}`}
                      onClick={() => setAnswers({ ...answers, [q.id]: i })}
                      disabled={submitted}
                    >
                      {String.fromCharCode(1488 + i)}. {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && q.rationale && (
                <div className="text-xs text-slate-600 mt-1">
                  הסבר: {q.rationale}
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="card mb-4">
        <h2 className="text-lg font-bold mb-3">פרק שני — שאלות פתוחות (4 מתוך 7)</h2>
        <ol className="space-y-4">
          {data.open7.map((q: any, idx: number) => (
            <li key={q.id}>
              <div className="font-semibold mb-2">
                {idx + 1}. {q.question}
              </div>
              <textarea
                value={(answers[q.id] as string) || ""}
                onChange={(e) =>
                  setAnswers({ ...answers, [q.id]: e.target.value })
                }
                disabled={submitted}
                placeholder="תשובתך כאן..."
                className="w-full border border-slate-300 rounded-lg p-2 min-h-[120px]"
              />
              {submitted && (
                <div className="rounded-lg bg-leaf-50 border border-leaf-200 p-2 mt-2 text-sm">
                  <b>תשובת מקור:</b> {q.answer}
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="card mb-4">
        <h2 className="text-lg font-bold mb-3">פרק שלישי — העמקה (חובה — 3 שאלות)</h2>
        <ol className="space-y-4">
          {data.open3.map((q: any, idx: number) => (
            <li key={q.id}>
              <div className="font-semibold mb-2">
                {idx + 1}. {q.question}
              </div>
              <textarea
                value={(answers[q.id] as string) || ""}
                onChange={(e) =>
                  setAnswers({ ...answers, [q.id]: e.target.value })
                }
                disabled={submitted}
                placeholder="תשובתך כאן..."
                className="w-full border border-slate-300 rounded-lg p-2 min-h-[120px]"
              />
              {submitted && (
                <div className="rounded-lg bg-leaf-50 border border-leaf-200 p-2 mt-2 text-sm">
                  <b>תשובת מקור:</b> {q.answer}
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
