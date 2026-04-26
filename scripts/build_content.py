"""
Generate src/data/content.json — the SINGLE source of truth for the website.
Every study section reads from this file.

Topics & items are manually curated from the provided summary PDFs and the
מיקוד שאגת הארי תשפ"ו. Excluded items per the מיקוד are NOT included here.

Run: python3 scripts/build_content.py
Output: src/data/content.json
"""

import json
import os
from datetime import datetime, timezone
from typing import Any

OUT = os.path.join(os.path.dirname(__file__), "..", "src", "data", "content.json")

# ---------------------------------------------------------------------------
# Topics (18 chapters, all included per מיקוד תשפ"ו)
# ---------------------------------------------------------------------------
TOPICS: list[dict[str, Any]] = [
    # Core: Human body & homeostasis
    {"id": "homeostasis_intro", "name": "מבט-על: גוף האדם והומאוסטזיס",
     "section": "core", "group": "גוף האדם", "emoji": "🧬",
     "description": "רעיון ההומאוסטזיס, רמות ארגון, חילוף חומרים ויחס שטח-נפח."},
    {"id": "respiration_system", "name": "מערכת הנשימה",
     "section": "core", "group": "גוף האדם", "emoji": "🫁",
     "description": "מבנה ופעילות, חילוף גזים וויסות קצב הנשימה."},
    {"id": "transport_system", "name": "מערכת ההובלה",
     "section": "core", "group": "גוף האדם", "emoji": "🩸",
     "description": "רקמת הדם, כלי הדם, מחזור הדם, הובלת חמצן ו-CO₂, ויסות הלב וטמפרטורה."},
    {"id": "excretion_system", "name": "מערכת ההפרשה",
     "section": "core", "group": "גוף האדם", "emoji": "💧",
     "description": "הכליה, נפרון, ספיגה חוזרת ו-ADH."},
    {"id": "defense_system", "name": "מערכות ההגנה",
     "section": "core", "group": "גוף האדם", "emoji": "🛡️",
     "description": "תגובה לא-ייחודית, חיסון ייחודי, נוגדנים, זיכרון חיסוני וקבוצות דם."},
    {"id": "nervous_system", "name": "מערכת העצבים",
     "section": "core", "group": "גוף האדם", "emoji": "🧠",
     "description": "תאי חישה, תא העצב, סינפסה, מערכת מרכזית ופעולות רצוניות."},
    {"id": "hormonal_system", "name": "המערכת ההורמונלית",
     "section": "core", "group": "גוף האדם", "emoji": "⚗️",
     "description": "הורמונים, איברי מטרה, ויסות סוכר בדם וסוכרת."},
    # Core: The cell
    {"id": "cell_structure", "name": "התא — מבנה והרכב כימי",
     "section": "core", "group": "התא", "emoji": "🔬",
     "description": "מאפייני חיים, אברונים, פרוקריוט/אאוקריוט, הרכב כימי וחומרי תשמורת."},
    {"id": "cell_membrane", "name": "קרום התא",
     "section": "core", "group": "התא", "emoji": "🧫",
     "description": "מבנה הקרום, מעבר חומרים — דיפוזיה, אוסמוזה והעברה פעילה."},
    {"id": "enzymes", "name": "אנזימים",
     "section": "core", "group": "התא", "emoji": "⚡",
     "description": "זרזים ביולוגיים, אתר פעיל, השפעת תנאים וייחודיות."},
    {"id": "photosynthesis_respiration", "name": "פוטוסינתזה ונשימה תאית",
     "section": "core", "group": "התא", "emoji": "🌱",
     "description": "המרת אנרגיה, גליקוליזה, נשימה אווירנית ותסיסה."},
    {"id": "dna_replication", "name": "מבנה ה-DNA ושכפולו",
     "section": "core", "group": "התא", "emoji": "🧬",
     "description": "מבנה הסליל הכפול, בסיסים, מודל סמי-שמרני ושכפול."},
    {"id": "dna_to_protein", "name": "מ-DNA לחלבון",
     "section": "core", "group": "התא", "emoji": "🧩",
     "description": "תעתוק, תרגום, סוגי RNA, צופן גנטי, התמיינות ותאי גזע."},
    {"id": "mitosis", "name": "מחזור התא, מיטוזה ומיוזה",
     "section": "core", "group": "התא", "emoji": "🔁",
     "description": "מחזור התא, שכפול, מיטוזה (תאי גוף) ומיוזה (תאי מין)."},
    {"id": "mendelian", "name": "תורשה מנדלית",
     "section": "core", "group": "התא", "emoji": "🟢",
     "description": "אללים, גנוטיפ ופנוטיפ, יחסי הורשה והכלאות."},
    # Core: Ecology
    {"id": "ecology_environment", "name": "מאפייני הסביבה ויחסי גומלין",
     "section": "core", "group": "אקולוגיה", "emoji": "🌍",
     "description": "גורמים אביוטיים וביוטיים, יחסי גומלין וכושר נשיאה."},
    {"id": "ecology_energy", "name": "מעבר חומרים ואנרגיה",
     "section": "core", "group": "אקולוגיה", "emoji": "🌾",
     "description": "שרשרת מזון, פירמידה אקולוגית ומחזורי חומרים."},
    {"id": "evolution", "name": "תהליכים אבולוציוניים והתאמה",
     "section": "core", "group": "אקולוגיה", "emoji": "🦋",
     "description": "ברירה טבעית, שונות, התאמות ובתי גידול."},
    # Deep: Gene expression & genetic engineering
    {"id": "gene_expression", "name": "בקרה על ביטוי גנים והנדסה גנטית",
     "section": "deep", "group": "העמקה", "emoji": "🧪",
     "description": "אופרון לקטוז, שחבור חלופי, התמיינות והנדסה גנטית."},
    # Deep: Comparative physiology
    {"id": "comparative_physiology", "name": "פיזיולוגיה השוואתית",
     "section": "deep", "group": "העמקה", "emoji": "🐟",
     "description": "מערכות הובלה ונשימה בחרקים, דגים ויונקים; אבולוציה של הלב."},
    # Deep: Bacteria & viruses
    {"id": "bacteria_viruses", "name": "חיידקים ונגיפים בגוף האדם",
     "section": "deep", "group": "העמקה", "emoji": "🦠",
     "description": "מיקרוביום, חיידקים גורמי מחלות, עמידות לאנטיביוטיקה ונגיפים."},
]

ITEMS: list[dict[str, Any]] = []


def add(
    topic_id: str,
    term: str,
    question: str,
    answer: str,
    *,
    keywords: list[str] | None = None,
    hints: list[str] | None = None,
    mcq: dict[str, Any] | None = None,
    cloze: dict[str, Any] | None = None,
    subtopic: str | None = None,
    difficulty: str = "medium",
    source: str | None = None,
    mikud_status: str = "included",
    mikud_note: str | None = None,
) -> None:
    item = {
        "id": f"{topic_id}_{len([i for i in ITEMS if i['topicId'] == topic_id]) + 1:03d}",
        "topicId": topic_id,
        "term": term,
        "question": question,
        "answer": answer,
        "difficulty": difficulty,
        "mikud_status": mikud_status,
    }
    if subtopic:
        item["subtopic"] = subtopic
    if keywords:
        item["keywords"] = keywords
    if hints:
        item["hints"] = hints
    if mcq:
        item["mcq"] = mcq
    if cloze:
        item["cloze"] = cloze
    if source:
        item["source"] = source
    if mikud_note:
        item["mikud_note"] = mikud_note
    ITEMS.append(item)


def mc(opts: list[str], correct: int, rationale: str = "") -> dict[str, Any]:
    return {"options": opts, "correctIndex": correct, "rationale": rationale}


def _generate_cloze_for_item(item: dict[str, Any]) -> None:
    """Auto-generate a cloze (fill-in-blank) version from the answer if not set."""
    if "cloze" in item:
        return
    keywords = item.get("keywords", [])
    if not keywords:
        return
    text = item["answer"]
    blanks: list[str] = []
    for kw in keywords[:3]:
        if kw in text and kw not in blanks:
            text = text.replace(kw, "_____", 1)
            blanks.append(kw)
    if blanks:
        item["cloze"] = {"text": text, "blanks": blanks}


def write_output() -> None:
    for it in ITEMS:
        _generate_cloze_for_item(it)

    bundle = {
        "version": "1.0.0",
        "generated": datetime.now(timezone.utc).isoformat(),
        "mikud_year": "תשפ\"ו (2025-2026) — שאגת הארי",
        "topics": TOPICS,
        "items": ITEMS,
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(bundle, f, ensure_ascii=False, indent=2)
    print(f"Wrote {len(ITEMS)} items across {len(TOPICS)} topics to {OUT}")


def _import_topic_files() -> None:
    """Import all item files in scripts/items/ to register their items."""
    items_dir = os.path.join(os.path.dirname(__file__), "items")
    for name in sorted(os.listdir(items_dir)):
        if not name.endswith(".py") or name.startswith("__"):
            continue
        path = os.path.join(items_dir, name)
        with open(path, encoding="utf-8") as f:
            code = f.read()
        # Strip the `from build_content import ...` line and inject the names directly
        injected_globals = {
            "add": add,
            "mc": mc,
            "__name__": name[:-3],
            "__file__": path,
        }
        # remove any from-build_content imports so we don't trigger a second module
        cleaned = "\n".join(
            line for line in code.splitlines()
            if not line.strip().startswith("from build_content")
        )
        exec(compile(cleaned, path, "exec"), injected_globals)


if __name__ == "__main__":
    _import_topic_files()
    write_output()
