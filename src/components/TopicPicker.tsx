import { groups, itemsByTopic, topics } from "../lib/content";

interface Props {
  selected: Set<string>;
  onChange: (next: Set<string>) => void;
}

export default function TopicPicker({ selected, onChange }: Props) {
  const toggle = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onChange(next);
  };

  const selectAll = () => onChange(new Set(topics.map((t) => t.id)));
  const clearAll = () => onChange(new Set());

  return (
    <div className="card mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">בחירת נושאים</h3>
        <div className="flex gap-2">
          <button className="btn btn-secondary text-sm py-1 px-2" onClick={selectAll}>
            בחר הכל
          </button>
          <button className="btn btn-secondary text-sm py-1 px-2" onClick={clearAll}>
            נקה
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {groups.map((g) => (
          <div key={g}>
            <div className="text-sm font-semibold text-slate-600 mb-1">{g}</div>
            <div className="flex flex-wrap gap-2">
              {topics
                .filter((t) => t.group === g)
                .map((t) => {
                  const count = itemsByTopic[t.id]?.length || 0;
                  const active = selected.has(t.id);
                  return (
                    <button
                      key={t.id}
                      onClick={() => toggle(t.id)}
                      className={`chip border transition-colors ${
                        active
                          ? "bg-bio-100 border-bio-400 text-bio-800"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span>{t.emoji}</span>
                      <span>{t.name}</span>
                      <span className="text-slate-500">({count})</span>
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
