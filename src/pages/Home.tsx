import { Link } from "react-router-dom";
import { groups, itemsByTopic, topics, totals } from "../lib/content";

const sections = [
  { to: "/topics", title: "סיכומי נושאים", desc: "כל הנושאים, מסודרים לפי פרק. סקירה מהירה ולימוד מעמיק.", emoji: "📚", color: "bg-bio-50 border-bio-200" },
  { to: "/flashcards", title: "כרטיסיות זיכרון", desc: "שאלה / מושג, חשבי וגלי תשובה. מנגנון 'יודע / חוזר עליו'.", emoji: "🃏", color: "bg-amber-50 border-amber-200" },
  { to: "/written", title: "תשובה פתוחה", desc: "כתבי תשובה מלאה, השווי לתשובה הרשמית.", emoji: "✍️", color: "bg-leaf-50 border-leaf-200" },
  { to: "/mcq", title: "שאלות אמריקאיות", desc: "ארבע אפשרויות, פידבק מיידי והסבר.", emoji: "🎯", color: "bg-rose-50 border-rose-200" },
  { to: "/cloze", title: "השלם את החסר", desc: "הזיני מונח חסר במשפט.", emoji: "✏️", color: "bg-purple-50 border-purple-200" },
  { to: "/glossary", title: "מילון מושגים", desc: "חיפוש חופשי בכל המונחים.", emoji: "📖", color: "bg-sky-50 border-sky-200" },
  { to: "/exam", title: "דמה-בגרות מתוזמן", desc: "מבנה הבחינה הרשמית עם טיימר.", emoji: "⏱️", color: "bg-orange-50 border-orange-200" },
  { to: "/daily", title: "תרגול יומי", desc: "10 פריטים אקראיים מנושאים שלא נסקרו.", emoji: "🔁", color: "bg-emerald-50 border-emerald-200" },
  { to: "/progress", title: "התקדמות", desc: "אחוזי שליטה לפי נושא ואחוזי הצלחה.", emoji: "📊", color: "bg-indigo-50 border-indigo-200" },
];

export default function Home() {
  const t = totals();
  return (
    <div className="space-y-6">
      <section className="card bg-gradient-to-l from-bio-600 to-bio-500 text-white border-bio-700">
        <h1 className="text-3xl font-bold mb-2">ברוכים הבאים — ביולוגיה לבגרות 🧬</h1>
        <p className="text-bio-50 leading-relaxed">
          אתר תרגול ולימוד הבנוי על המיקוד תשפ"ו (שאגת הארי). כל החומר נלקח
          מהסיכומים שלך, וכל הנושאים שהוצאו מהמיקוד — לא מופיעים כאן. כל פריטי
          הלימוד נשענים על מקור מאוחד אחד, כך שתשובה אחת זהה בכל הסקציות.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <span className="bg-white/20 rounded-lg px-3 py-1.5">📚 {t.topics} נושאים</span>
          <span className="bg-white/20 rounded-lg px-3 py-1.5">📝 {t.items} פריטי לימוד</span>
          <span className="bg-white/20 rounded-lg px-3 py-1.5">🎯 {t.mcq} שאלות אמריקאיות</span>
          <span className="bg-white/20 rounded-lg px-3 py-1.5">✏️ {t.cloze} השלמות</span>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-3">איך ללמוד</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sections.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className={`block rounded-2xl border p-4 hover:shadow-md transition-shadow ${s.color}`}
            >
              <div className="text-3xl mb-2">{s.emoji}</div>
              <h3 className="font-bold text-slate-800">{s.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-3">סקירת נושאים</h2>
        {groups.map((g) => (
          <div key={g} className="card mb-3">
            <h3 className="font-semibold mb-3">{g}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
              {topics
                .filter((t) => t.group === g)
                .map((t) => (
                  <Link
                    key={t.id}
                    to={`/topics/${t.id}`}
                    className="border border-slate-200 rounded-xl p-3 hover:bg-slate-50 transition-colors"
                  >
                    <div className="text-2xl">{t.emoji}</div>
                    <div className="text-sm font-semibold mt-1">{t.name}</div>
                    <div className="text-xs text-slate-500">
                      {itemsByTopic[t.id]?.length || 0} פריטים
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
