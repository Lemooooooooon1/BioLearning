import { itemsByTopic, topics } from "../lib/content";
import { useProgress } from "../hooks/useProgress";

export default function Progress() {
  const { map, reset } = useProgress();

  const stats = topics.map((t) => {
    const its = itemsByTopic[t.id] || [];
    const seen = its.filter((i) => map[i.id]).length;
    const known = its.filter((i) => map[i.id]?.status === "known").length;
    const wrong = its.filter((i) => map[i.id]?.status === "wrong").length;
    const total = its.length;
    return {
      topic: t,
      total,
      seen,
      known,
      wrong,
      pct: total ? Math.round((known / total) * 100) : 0,
    };
  });

  const totalKnown = stats.reduce((a, s) => a + s.known, 0);
  const totalAll = stats.reduce((a, s) => a + s.total, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">📊 התקדמות</h1>
      <div className="card mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold">שליטה כוללת</span>
          <span className="text-bio-700 font-bold">
            {totalAll ? Math.round((totalKnown / totalAll) * 100) : 0}% (
            {totalKnown}/{totalAll})
          </span>
        </div>
        <div className="bg-slate-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-leaf-500 h-full transition-all"
            style={{
              width: `${
                totalAll ? Math.round((totalKnown / totalAll) * 100) : 0
              }%`,
            }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {stats.map((s) => (
          <div key={s.topic.id} className="card !p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold">
                {s.topic.emoji} {s.topic.name}
              </span>
              <span className="text-sm">
                <span className="text-leaf-700 font-bold">{s.known}</span>
                <span className="text-slate-400"> / </span>
                <span className="text-slate-600">{s.total}</span>
              </span>
            </div>
            <div className="bg-slate-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-bio-500 h-full"
                style={{ width: `${s.pct}%` }}
              />
            </div>
            <div className="flex gap-3 text-xs text-slate-500 mt-1">
              <span>נראו: {s.seen}</span>
              <span className="text-leaf-700">ידועים: {s.known}</span>
              {s.wrong > 0 && (
                <span className="text-rose-700">חולשות: {s.wrong}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="card mt-4 text-center">
        <button
          className="btn btn-secondary"
          onClick={() => {
            if (confirm("לאפס את כל ההתקדמות?")) reset();
          }}
        >
          איפוס התקדמות
        </button>
      </div>
    </div>
  );
}
