import { NavLink, Outlet } from "react-router-dom";
import { totals } from "../lib/content";
import { useDarkMode } from "../hooks/useDarkMode";

const navItems = [
  { to: "/", label: "בית", icon: "🏠" },
  { to: "/topics", label: "סיכומים", icon: "📚" },
  { to: "/flashcards", label: "כרטיסיות", icon: "🃏" },
  { to: "/written", label: "תשובה פתוחה", icon: "✍️" },
  { to: "/mcq", label: "אמריקאיות", icon: "🎯" },
  { to: "/cloze", label: "השלמות", icon: "✏️" },
  { to: "/glossary", label: "מילון", icon: "📖" },
  { to: "/exam", label: "דמה-בגרות", icon: "⏱️" },
  { to: "/daily", label: "יומי", icon: "🔁" },
  { to: "/progress", label: "התקדמות", icon: "📊" },
];

export default function Layout() {
  const t = totals();
  const { dark, toggle } = useDarkMode();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bio-500 to-leaf-500 flex items-center justify-center text-xl shadow-md group-hover:shadow-lg transition-shadow">
              🧬
            </div>
            <div className="leading-tight">
              <div className="font-bold text-slate-900 dark:text-slate-100">
                ביולוגיה לבגרות
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                תשפ״ו · {t.items} פריטים · {t.topics} נושאים
              </div>
            </div>
          </NavLink>
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label={dark ? "מצב יום" : "מצב לילה"}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg
                         bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700
                         transition-colors"
            >
              {dark ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
        <nav className="border-t border-slate-200/60 dark:border-slate-700/50">
          <div className="max-w-7xl mx-auto px-2 overflow-x-auto">
            <ul className="flex gap-1 py-2 min-w-max">
              {navItems.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.to === "/"}
                    className={({ isActive }) =>
                      `px-3.5 py-2 rounded-xl text-sm whitespace-nowrap transition-all flex items-center gap-1.5
                       ${
                         isActive
                           ? "bg-gradient-to-l from-bio-600 to-bio-500 text-white shadow-md"
                           : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                       }`
                    }
                  >
                    <span>{n.icon}</span>
                    <span>{n.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full animate-fade-in">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200/60 dark:border-slate-700/50 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <p className="max-w-2xl mx-auto px-4 leading-relaxed">
          האתר מבוסס על המיקוד שאגת הארי תשפ״ו. נושאים שהוצאו במיקוד אינם מופיעים כאן.
          תוכן שגוי או הערה? — דווח/י לתיקון.
        </p>
      </footer>
    </div>
  );
}
