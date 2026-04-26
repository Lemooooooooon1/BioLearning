import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { groups, itemsByTopic, topicById, topics } from "../lib/content";
import type { StudyItem } from "../types";

export function TopicsList() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">📚 סיכומי נושאים</h1>
      {groups.map((g) => (
        <div key={g} className="card mb-3">
          <h2 className="font-bold text-lg mb-2">{g}</h2>
          <ul className="divide-y divide-slate-100">
            {topics
              .filter((t) => t.group === g)
              .map((t) => (
                <li key={t.id}>
                  <Link
                    to={`/topics/${t.id}`}
                    className="flex items-center justify-between py-2 hover:bg-slate-50 rounded-lg px-2"
                  >
                    <span>
                      <span className="text-xl ml-2">{t.emoji}</span>
                      <span className="font-semibold">{t.name}</span>
                      <span className="text-sm text-slate-500 mr-2">
                        {t.description}
                      </span>
                    </span>
                    <span className="text-xs text-slate-400">
                      {itemsByTopic[t.id]?.length || 0} פריטים →
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ItemCard({ item, idx }: { item: StudyItem; idx: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card !p-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-right flex items-start justify-between gap-3"
      >
        <div className="flex-1">
          <div className="text-xs text-slate-400 mb-1">
            #{idx + 1} {item.term && `· ${item.term}`}
            {item.mikud_status === "partial" && (
              <span className="chip bg-amber-100 text-amber-800 mr-2">חלקי</span>
            )}
          </div>
          <div className="font-semibold text-slate-800">{item.question}</div>
        </div>
        <span className="text-bio-600 text-2xl leading-none">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div className="mt-3 pt-3 border-t border-slate-100 text-slate-700 leading-relaxed">
          {item.answer}
          {item.keywords && item.keywords.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {item.keywords.map((k) => (
                <span key={k} className="chip bg-slate-100 text-slate-600">
                  {k}
                </span>
              ))}
            </div>
          )}
          {item.mikud_note && (
            <div className="mt-2 text-xs text-amber-700 bg-amber-50 rounded-lg p-2">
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
        <Link to="/topics" className="btn btn-primary mt-3">
          חזרה
        </Link>
      </div>
    );
  return (
    <div>
      <Link to="/topics" className="text-bio-600 text-sm">← כל הנושאים</Link>
      <h1 className="text-2xl font-bold mt-2 mb-1">
        {topic.emoji} {topic.name}
      </h1>
      <p className="text-slate-600 mb-4">{topic.description}</p>
      <div className="space-y-2">
        {items.map((it, i) => (
          <ItemCard key={it.id} item={it} idx={i} />
        ))}
      </div>
    </div>
  );
}
