import { getCollection, type CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'notes'>;
export type Topic = CollectionEntry<'topics'>;

export interface Graph {
  notes: Note[]; // sorted by level, then order
  byId: Map<string, Note>;
  topics: Topic[];
  leadsTo: Map<string, Note[]>;
  usedBy: Map<string, Topic[]>;
  prev: (id: string) => Note | undefined;
  next: (id: string) => Note | undefined;
  inLevel: (n: number) => Note[];
}

let cached: Graph | undefined;

export async function getGraph(): Promise<Graph> {
  if (cached && import.meta.env.PROD) return cached;
  const notes = (await getCollection('notes')).sort(
    (a, b) => a.data.level - b.data.level || a.data.order - b.data.order,
  );
  const topics = (await getCollection('topics', (t) => !(import.meta.env.PROD && t.data.draft))).sort((a, b) =>
    a.data.title.localeCompare(b.data.title),
  );
  const byId = new Map(notes.map((n) => [n.id, n]));

  // Catch typos early: every reference must point at a real note.
  const problems: string[] = [];
  for (const n of notes)
    for (const ref of n.data.buildsOn)
      if (!byId.has(ref)) problems.push(`notes/${n.id}.md builds on "${ref}", but there is no notes/${ref}.md`);
  for (const t of topics)
    for (const ref of t.data.drawsOn)
      if (!byId.has(ref)) problems.push(`topics/${t.id}.md draws on "${ref}", but there is no notes/${ref}.md`);
  if (problems.length) throw new Error('Broken links between notes:\n  ' + problems.join('\n  '));

  const leadsTo = new Map<string, Note[]>(notes.map((n) => [n.id, []]));
  for (const n of notes) for (const ref of n.data.buildsOn) leadsTo.get(ref)!.push(n);
  const usedBy = new Map<string, Topic[]>(notes.map((n) => [n.id, []]));
  for (const t of topics) for (const ref of t.data.drawsOn) usedBy.get(ref)!.push(t);

  const index = new Map(notes.map((n, i) => [n.id, i]));
  cached = {
    notes,
    byId,
    topics,
    leadsTo,
    usedBy,
    prev: (id) => notes[(index.get(id) ?? 0) - 1],
    next: (id) => notes[(index.get(id) ?? notes.length) + 1],
    inLevel: (lv) => notes.filter((n) => n.data.level === lv),
  };
  return cached;
}

export const noteUrl = (id: string) => `/notes/${id}/`;
export const topicUrl = (id: string) => `/topics/${id}/`;
export const isWritten = (n: Note) => n.data.status === 'written';
export const pad = (n: number) => String(n).padStart(2, '0');
