import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { items, topicById } from "../lib/content";

export default function Glossary() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim();
    if (!term) return items;
    return items.filter(
      (it) =>
        (it.term && it.term.includes(term)) ||
        it.question.includes(term) ||
        it.answer.includes(term) ||
        (it.keywords || []).some((k) => k.includes(term)),
    );
  }, [q]);

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">📖 מילון מושגים</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-4">
        חיפוש חופשי בכל המאגר — מושגים, שאלות, תשובות ומילות-מפתח.
      </p>
      <div className="card mb-4">
        <div className="relative">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="חיפוש מושג, מילת מפתח, או מקטע מתשובה..."
            className="input-field !text-lg !py-3.5 pl-12"
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
          {filtered.length} {filtered.length === 1 ? "תוצאה" : "תוצאות"}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.slice(0, 200).map((it) => {
          const topic = topicById[it.topicId];
          return (
            <div key={it.id} className="card !p-4 card-hover animate-fade-in">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="flex-1 min-w-0">
                  {topic && (
                    <Link
                      to={`/topics/${topic.id}`}
                      className="text-xs text-slate-500 dark:text-slate-400 hover:text-bio-600 dark:hover:text-bio-400 flex items-center gap-1"
                    >
                      <span>{topic.emoji}</span>
                      <span>{topic.name}</span>
                    </Link>
                  )}
                  <div className="font-semibold text-slate-900 dark:text-slate-100 mt-1">
                    {it.term || it.question}
                  </div>
                  <div className="text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                    {it.answer}
                  </div>
                  {it.keywords && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {it.keywords.map((k) => (
                        <button
                          key={k}
                          className="chip bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-bio-100 dark:hover:bg-bio-900/30 hover:text-bio-700 dark:hover:text-bio-300"
                          onClick={() => setQ(k)}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length > 200 && (
          <div className="text-center text-slate-500 dark:text-slate-400 py-2 text-sm">
            מציג 200 תוצאות ראשונות. דייקי את החיפוש כדי לראות עוד.
          </div>
        )}
        {filtered.length === 0 && (
          <div className="card text-center py-12">
            <div className="text-5xl mb-2">🔍</div>
            <p className="text-slate-600 dark:text-slate-400">לא נמצאו תוצאות. נסי מונח אחר.</p>
          </div>
        )}
      </div>
    </div>
  );
}
