export type MikudStatus = "included" | "partial";

export type Difficulty = "easy" | "medium" | "hard";

export interface MCQ {
  options: string[];
  correctIndex: number;
  rationale?: string;
}

export interface StudyItem {
  id: string;
  topicId: string;
  subtopic?: string;
  term: string;
  question: string;
  answer: string;
  hints?: string[];
  keywords?: string[];
  mcq?: MCQ;
  cloze?: { text: string; blanks: string[] };
  difficulty?: Difficulty;
  source?: string;
  mikud_status: MikudStatus;
  mikud_note?: string;
}

export interface Topic {
  id: string;
  name: string;
  section: "core" | "deep";
  group: string;
  emoji?: string;
  description?: string;
}

export interface ContentBundle {
  version: string;
  generated: string;
  mikud_year: string;
  topics: Topic[];
  items: StudyItem[];
}
