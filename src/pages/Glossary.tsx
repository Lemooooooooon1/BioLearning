import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { items, topicById } from "../lib/content";

export default function Glossary() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim();
    if (!term) return items;
    const lower = term;
    return items.filter(
      (it) =>
        (it.term && it.term.includes(lower)) ||
        it.question.includes(lower) ||
        it.answer.includes(lower) ||
        (it.keywords || []).some((k) => k.includes(lower)),
    );
  }, [q]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">📖 מילון מושגים וחיפוש</h1>
      <div className="card mb-4">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="חיפוש מושג, מילת מפתח, או מקטע מתשובה..."
          className="w-full text-lg px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-bio-400 outline-none"
        />
        <div className="text-xs text-slate-500 mt-2">
          {filtered.length} תוצאות
        </div>
      </div>

      <div className="space-y-2">
        {filtered.slice(0, 200).map((it) => {
          const topic = topicById[it.topicId];
          return (
            <div key={it.id} className="card !p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="text-xs text-slate-400">
                    {topic && (
                      <Link
                        to={`/topics/${topic.id}`}
                        className="hover:text-bio-600"
                      >
                        {topic.emoji} {topic.name}
                      </Link>
                    )}
                  </div>
                  <div className="font-semibold text-slate-800 mt-1">
                    {it.term || it.question}
                  </div>
                  <div className="text-slate-700 mt-1 leading-relaxed">
                    {it.answer}
                  </div>
                  {it.keywords && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {it.keywords.map((k) => (
                        <span
                          key={k}
                          className="chip bg-slate-100 text-slate-700 cursor-pointer"
                          onClick={() => setQ(k)}
                        >
                          {k}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length > 200 && (
          <div className="text-center text-slate-500 py-2 text-sm">
            מציג 200 תוצאות ראשונות בלבד. דייקי את החיפוש לראות עוד.
          </div>
        )}
      </div>
    </div>
  );
}
