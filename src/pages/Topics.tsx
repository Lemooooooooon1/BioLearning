import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { groups, itemsByTopic, topicById, topics } from "../lib/content";
import type { StudyItem } from "../types";

export function TopicsList() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold mb-2 text-slate-900 dark:text-slate-100">📚 סיכומי נושאים</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-6">
        כל החומר במיקוד תשפ"ו, מאורגן בצורה היררכית. לחיצה על נושא — פתיחת כל הפריטים.
      </p>
      <div className="space-y-4">
        {groups.map((g) => (
          <div key={g} className="card">
            <h2 className="font-bold text-lg mb-3 text-slate-900 dark:text-slate-100">{g}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {topics
                .filter((t) => t.group === g)
                .map((t) => (
                  <Link
                    key={t.id}
                    to={`/topics/${t.id}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50
                               hover:bg-bio-50 dark:hover:bg-bio-900/30 border border-transparent
                               hover:border-bio-200 dark:hover:border-bio-700 transition-all group"
                  >
                    <span className="text-2xl">{t.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {t.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {t.description}
                      </div>
                    </div>
                    <div className="text-bio-600 dark:text-bio-400 text-sm font-semibold whitespace-nowrap">
                      {itemsByTopic[t.id]?.length || 0} →
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ItemCard({ item, idx }: { item: StudyItem; idx: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`card !p-4 transition-all ${open ? "shadow-glow" : "card-hover"}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-right flex items-start justify-between gap-3"
      >
        <div className="flex-1">
          <div className="text-xs text-slate-400 dark:text-slate-500 mb-1 flex items-center gap-2">
            <span>#{idx + 1}</span>
            {item.term && <span>· {item.term}</span>}
            {item.mikud_status === "partial" && (
              <span className="chip bg-sun-100 text-sun-800 dark:bg-sun-900/30 dark:text-sun-300">
                חלקי
              </span>
            )}
          </div>
          <div className="font-semibold text-slate-800 dark:text-slate-100">
            {item.question}
          </div>
        </div>
        <span className={`text-bio-600 dark:text-bio-400 text-2xl leading-none transition-transform ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      {open && (
        <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 leading-relaxed animate-fade-in">
          {item.answer}
          {item.keywords && item.keywords.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {item.keywords.map((k) => (
                <span key={k} className="chip bg-bio-50 text-bio-700 dark:bg-bio-900/30 dark:text-bio-300 border border-bio-200 dark:border-bio-700">
                  {k}
                </span>
              ))}
            </div>
          )}
          {item.mikud_note && (
            <div className="mt-3 text-xs text-sun-700 dark:text-sun-300 bg-sun-50 dark:bg-sun-900/20 border border-sun-200 dark:border-sun-700 rounded-lg p-2">
              ℹ️ הערת מיקוד: {item.mikud_note}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function TopicView() {
  const { topicId = "" } = useParams();
  const topic = topicById[topicId];
  const items = itemsByTopic[topicId] || [];
  if (!topic)
    return (
      <div className="card">
        <p>נושא לא נמצא.</p>
        <Link to="/topics" className="btn btn-primary mt-3">חזרה</Link>
      </div>
    );
  return (
    <div className="animate-fade-in">
      <Link to="/topics" className="text-bio-600 dark:text-bio-400 text-sm hover:underline">
        ← כל הנושאים
      </Link>
      <div className="card mt-2 mb-4 bg-gradient-to-l from-bio-50 to-leaf-50 dark:from-bio-900/30 dark:to-leaf-900/30 border-bio-200/60 dark:border-bio-700/50">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-md flex items-center justify-center text-4xl">
            {topic.emoji}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              {topic.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              {topic.description}
            </p>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {items.length} פריטי לימוד · {topic.group}
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {items.map((it, i) => (
          <ItemCard key={it.id} item={it} idx={i} />
        ))}
      </div>
    </div>
  );
}
