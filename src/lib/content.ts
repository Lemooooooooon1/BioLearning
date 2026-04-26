import bundle from "../data/content.json";
import type { ContentBundle, StudyItem, Topic } from "../types";

export const content = bundle as unknown as ContentBundle;

export const topics: Topic[] = content.topics;
export const items: StudyItem[] = content.items;

export const itemsByTopic: Record<string, StudyItem[]> = items.reduce(
  (acc, item) => {
    (acc[item.topicId] ||= []).push(item);
    return acc;
  },
  {} as Record<string, StudyItem[]>,
);

export const topicById: Record<string, Topic> = topics.reduce(
  (acc, t) => {
    acc[t.id] = t;
    return acc;
  },
  {} as Record<string, Topic>,
);

export const groups = Array.from(new Set(topics.map((t) => t.group)));

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

export function totals() {
  return {
    topics: topics.length,
    items: items.length,
    mcq: items.filter((i) => i.mcq).length,
    cloze: items.filter((i) => i.cloze).length,
  };
}
