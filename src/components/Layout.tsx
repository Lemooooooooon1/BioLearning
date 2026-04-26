import { NavLink, Outlet } from "react-router-dom";
import { totals } from "../lib/content";

const navItems = [
  { to: "/", label: "בית", icon: "🏠" },
  { to: "/topics", label: "סיכומי נושאים", icon: "📚" },
  { to: "/flashcards", label: "כרטיסיות", icon: "🃏" },
  { to: "/written", label: "תשובה פתוחה", icon: "✍️" },
  { to: "/mcq", label: "אמריקאיות", icon: "🎯" },
  { to: "/cloze", label: "השלמות", icon: "✏️" },
  { to: "/glossary", label: "מילון מושגים", icon: "📖" },
  { to: "/exam", label: "דמה-בגרות", icon: "⏱️" },
  { to: "/daily", label: "תרגול יומי", icon: "🔁" },
  { to: "/progress", label: "התקדמות", icon: "📊" },
];

export default function Layout() {
  const t = totals();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-bio-700 text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <NavLink to="/" className="flex items-center gap-2 font-bold">
            <span className="text-2xl">🧬</span>
            <span className="text-lg">ביולוגיה לבגרות — תשפ״ו</span>
          </NavLink>
          <span className="hidden md:block text-sm text-bio-100">
            {t.items} פריטי לימוד · {t.topics} נושאים · מבוסס מיקוד שאגת הארי
          </span>
        </div>
        <nav className="bg-bio-800">
          <div className="max-w-7xl mx-auto px-2 overflow-x-auto">
            <ul className="flex gap-1 py-2 min-w-max">
              {navItems.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.to === "/"}
                    className={({ isActive }) =>
                      `px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
                        isActive
                          ? "bg-white text-bio-800 font-semibold"
                          : "text-white hover:bg-bio-700"
                      }`
                    }
                  >
                    <span className="ml-1">{n.icon}</span>
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        <Outlet />
      </main>

      <footer className="bg-slate-100 border-t border-slate-200 py-4 text-center text-xs text-slate-600">
        <p>
          האתר מבוסס על המיקוד שאגת הארי תשפ״ו. נושאים שהוצאו במיקוד אינם מופיעים כאן.
          שגיאה? תשובה לא מדויקת? — דווח/י לתיקון.
        </p>
      </footer>
    </div>
  );
}
