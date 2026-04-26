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

  const toggleGroup = (g: string) => {
    const ids = topics.filter((t) => t.group === g).map((t) => t.id);
    const allSelected = ids.every((id) => selected.has(id));
    const next = new Set(selected);
    if (allSelected) ids.forEach((id) => next.delete(id));
    else ids.forEach((id) => next.add(id));
    onChange(next);
  };

  const selectAll = () => onChange(new Set(topics.map((t) => t.id)));
  const clearAll = () => onChange(new Set());

  return (
    <div className="card mb-4">
      <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
        <h3 className="font-semibold text-slate-900 dark:text-slate-100">
          🎚️ בחירת נושאים <span className="text-sm font-normal text-slate-500 dark:text-slate-400">({selected.size}/{topics.length})</span>
        </h3>
        <div className="flex gap-2">
          <button className="btn btn-secondary text-xs py-1 px-2" onClick={selectAll}>
            הכל
          </button>
          <button className="btn btn-ghost text-xs py-1 px-2" onClick={clearAll}>
            נקה
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {groups.map((g) => {
          const groupTopics = topics.filter((t) => t.group === g);
          const allSelected = groupTopics.every((t) => selected.has(t.id));
          return (
            <div key={g}>
              <button
                onClick={() => toggleGroup(g)}
                className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-1.5 hover:text-bio-600 dark:hover:text-bio-400 transition-colors"
              >
                {allSelected ? "▣" : "▢"} {g}
              </button>
              <div className="flex flex-wrap gap-2">
                {groupTopics.map((t) => {
                  const count = itemsByTopic[t.id]?.length || 0;
                  const active = selected.has(t.id);
                  return (
                    <button
                      key={t.id}
                      onClick={() => toggle(t.id)}
                      className={`chip border transition-all duration-150 ${
                        active
                          ? "bg-gradient-to-l from-bio-600 to-bio-500 text-white border-bio-600 shadow-sm"
                          : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-bio-400"
                      }`}
                    >
                      <span>{t.emoji}</span>
                      <span>{t.name}</span>
                      <span className={active ? "text-white/80" : "text-slate-500"}>({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
