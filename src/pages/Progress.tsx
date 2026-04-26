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
      total, seen, known, wrong,
      pct: total ? Math.round((known / total) * 100) : 0,
    };
  });

  const totalKnown = stats.reduce((a, s) => a + s.known, 0);
  const totalAll = stats.reduce((a, s) => a + s.total, 0);
  const totalSeen = stats.reduce((a, s) => a + s.seen, 0);
  const overallPct = totalAll ? Math.round((totalKnown / totalAll) * 100) : 0;

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">📊 התקדמות אישית</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-4">
        מעקב אחר השליטה שלך בכל נושא. נשמר אוטומטית במחשב/טלפון שלך.
      </p>

      {/* Overall card with circular progress */}
      <div className="card mb-4 bg-gradient-to-l from-bio-50 via-leaf-50 to-bio-50 dark:from-bio-900/20 dark:via-leaf-900/20 dark:to-bio-900/20 border-bio-200/60 dark:border-bio-700/50">
        <div className="flex items-center gap-6 flex-wrap">
          <CircularProgress value={overallPct} />
          <div className="flex-1 min-w-[200px]">
            <div className="text-sm text-slate-500 dark:text-slate-400">שליטה כוללת</div>
            <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              {totalKnown} <span className="text-slate-400 dark:text-slate-500 font-normal">/ {totalAll}</span>
            </div>
            <div className="flex gap-3 mt-3 text-sm">
              <span className="chip bg-leaf-100 dark:bg-leaf-900/30 text-leaf-700 dark:text-leaf-300">
                ✓ ידועים: {totalKnown}
              </span>
              <span className="chip bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                👁 נראו: {totalSeen}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.topic.id} className="card !p-4 card-hover">
            <div className="flex items-start gap-3">
              <span className="text-3xl">{s.topic.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm truncate">
                  {s.topic.name}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-l from-bio-500 to-leaf-500 h-full transition-all"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200 w-10 text-end">
                    {s.pct}%
                  </span>
                </div>
                <div className="flex gap-2 text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                  <span>{s.known}/{s.total}</span>
                  {s.wrong > 0 && (
                    <span className="text-coral-700 dark:text-coral-400">⚠ {s.wrong} חולשות</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <button
          className="btn btn-ghost text-sm"
          onClick={() => {
            if (confirm("לאפס את כל ההתקדמות?")) reset();
          }}
        >
          🗑️ איפוס התקדמות
        </button>
      </div>
    </div>
  );
}

function CircularProgress({ value }: { value: number }) {
  const r = 50;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div className="relative w-32 h-32">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth="10"
                className="text-slate-200 dark:text-slate-700" />
        <circle
          cx="60" cy="60" r={r} fill="none" strokeWidth="10" strokeLinecap="round"
          stroke="url(#grad)"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">{value}%</div>
        <div className="text-xs text-slate-500 dark:text-slate-400">שליטה</div>
      </div>
    </div>
  );
}
