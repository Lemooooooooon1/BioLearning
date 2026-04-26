import { Link } from "react-router-dom";
import { groups, itemsByTopic, topics, totals } from "../lib/content";

const sections = [
  { to: "/topics", title: "סיכומי נושאים", desc: "כל הנושאים, מסודרים לפי פרק", emoji: "📚", gradient: "from-bio-500 to-bio-700" },
  { to: "/flashcards", title: "כרטיסיות זיכרון", desc: "שאלה / תשובה, סימון 'ידעתי'", emoji: "🃏", gradient: "from-sun-500 to-sun-600" },
  { to: "/written", title: "תשובה פתוחה", desc: "כתיבה מלאה והשוואה למקור", emoji: "✍️", gradient: "from-leaf-500 to-leaf-700" },
  { to: "/mcq", title: "שאלות אמריקאיות", desc: "ארבע אפשרויות + הסבר", emoji: "🎯", gradient: "from-coral-500 to-coral-600" },
  { to: "/cloze", title: "השלם את החסר", desc: "מילות-מפתח חסרות בטקסט", emoji: "✏️", gradient: "from-purple-500 to-purple-700" },
  { to: "/glossary", title: "מילון מושגים", desc: "חיפוש חופשי", emoji: "📖", gradient: "from-sky-500 to-cyan-600" },
  { to: "/exam", title: "דמה-בגרות מתוזמן", desc: "מבנה רשמי + טיימר", emoji: "⏱️", gradient: "from-orange-500 to-red-500" },
  { to: "/daily", title: "תרגול יומי", desc: "10 פריטים אקראיים", emoji: "🔁", gradient: "from-emerald-500 to-teal-600" },
  { to: "/progress", title: "התקדמות אישית", desc: "אחוזי שליטה לפי נושא", emoji: "📊", gradient: "from-indigo-500 to-violet-600" },
];

export default function Home() {
  const t = totals();
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl p-8 md:p-12 bg-gradient-to-l from-bio-700 via-bio-600 to-leaf-600 text-white shadow-xl">
        <div className="absolute inset-0 opacity-30 mix-blend-overlay"
             style={{ backgroundImage: "radial-gradient(at 20% 30%, white 1px, transparent 1px), radial-gradient(at 80% 70%, white 1px, transparent 1px)", backgroundSize: "60px 60px, 80px 80px" }} />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-sm font-semibold mb-4">
            <span>📚 מיקוד שאגת הארי תשפ״ו</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            ברוכה הבאה — 5 יח״ל ביולוגיה
          </h1>
          <p className="text-white/90 leading-relaxed text-lg max-w-3xl">
            כל החומר שלך, בכלים אינטראקטיביים. כל פריטי הלימוד יושבים על מקור אחד מאוחד —
            תשובה אחת זהה בכל הסקציות, ללא סתירות.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <StatPill value={t.items} label="פריטי לימוד" />
            <StatPill value={t.topics} label="נושאים" />
            <StatPill value={t.mcq} label="שאלות אמריקאיות" />
            <StatPill value={t.cloze} label="השלמות" />
          </div>
        </div>
      </section>

      {/* Study sections grid */}
      <section>
        <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-slate-100">
          איך תרצי ללמוד היום?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((s, i) => (
            <Link
              key={s.to}
              to={s.to}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/60 dark:border-slate-700/50
                         bg-white/80 dark:bg-slate-900/70 backdrop-blur p-5 shadow-soft hover:shadow-glow
                         transition-all duration-300 hover:-translate-y-0.5 animate-slide-up"
              style={{ animationDelay: `${i * 40}ms`, animationFillMode: "backwards" }}
            >
              <div className={`absolute -top-8 -left-8 w-24 h-24 rounded-full bg-gradient-to-br ${s.gradient} opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all`} />
              <div className="relative">
                <div className={`inline-flex w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} text-white items-center justify-center text-2xl shadow-md mb-3`}>
                  {s.emoji}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100">{s.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{s.desc}</p>
                <div className="text-bio-600 dark:text-bio-400 text-sm font-semibold mt-3 flex items-center gap-1 group-hover:gap-2 transition-all">
                  התחילי <span>←</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Topics overview */}
      <section>
        <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-slate-100">סקירת נושאים</h2>
        <div className="space-y-4">
          {groups.map((g) => (
            <div key={g} className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">{g}</h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {topics.filter((t) => t.group === g).length} פרקים
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {topics
                  .filter((t) => t.group === g)
                  .map((t) => (
                    <Link
                      key={t.id}
                      to={`/topics/${t.id}`}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50
                                 hover:bg-bio-50 dark:hover:bg-bio-900/30
                                 border border-transparent hover:border-bio-200 dark:hover:border-bio-700
                                 transition-all duration-200 group"
                    >
                      <div className="text-2xl group-hover:scale-110 transition-transform">{t.emoji}</div>
                      <div className="text-sm font-semibold mt-1 text-slate-800 dark:text-slate-200">{t.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {itemsByTopic[t.id]?.length || 0} פריטים
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatPill({ value, label }: { value: number; label: string }) {
  return (
    <div className="bg-white/15 backdrop-blur rounded-xl px-4 py-2 border border-white/20">
      <div className="text-2xl font-bold leading-tight">{value}</div>
      <div className="text-xs text-white/80">{label}</div>
    </div>
  );
}
