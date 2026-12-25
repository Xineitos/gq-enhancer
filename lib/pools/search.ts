// Search across the whole question bank (admin). Runs in Postgres through PostgREST, so only the
// matching page of questions is downloaded, never the ~34k-row bank. Matches (case-insensitive,
// anywhere in the text) the question, its four options, its explanation, and the topic or course
// names, which live in code, so they are turned into subject / topic filters here.
import { cache } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { courseName } from "@/lib/display-name";
import { allTopics, getTopicBySlug } from "@/lib/topics/data";
import { learningPaths } from "@/lib/paths/data";
import { SUBJECTS } from "@/lib/subjects";
import { pathTopicGroups, pathTopicTitle } from "@/lib/pools/path-topics";

export const SEARCH_PAGE_SIZE = 50;
export const SEARCH_MIN_LENGTH = 2;

export interface SearchHit {
  id: string;
  kind: "topic" | "master";
  status: "draft" | "active" | "retired";
  question: string;
  course: string;
  topic: string;
  /** Where the words were found when it isn't the question text, with a short excerpt. */
  matchedIn?: { label: string; excerpt: string };
}

export interface SearchResult {
  hits: SearchHit[];
  total: number;
  error: string | null;
}

type Row = {
  id: string;
  kind: "topic" | "master";
  subject: string;
  topic_slug: string;
  path_id: string | null;
  status: "draft" | "active" | "retired";
  question: string;
  options: string[] | null;
  explanation: string | null;
};

/** A value for a PostgREST or() filter: double-quoted, so commas and brackets are safe. */
function quoted(s: string) {
  return `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

function humanize(slug: string) {
  return slug.replace(/[-_]/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}

function excerpt(text: string, needle: string, room = 60) {
  const i = text.toLowerCase().indexOf(needle);
  if (i < 0) return text.length > room * 2 ? `${text.slice(0, room * 2)}…` : text;
  const start = Math.max(0, i - room);
  const end = Math.min(text.length, i + needle.length + room);
  return `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`;
}

/** Courses (subjects and paths) and topics whose display names contain the search words. */
function nameFilters(needle: string): string[] {
  const courses = Object.keys(SUBJECTS).filter((id) => courseName(id).toLowerCase().includes(needle));
  const pairs = new Set<string>();
  for (const t of allTopics) if (t.title.toLowerCase().includes(needle)) pairs.add(`${t.subject}|${t.slug}`);
  // A path can give a shared topic its own name.
  for (const p of learningPaths)
    for (const g of pathTopicGroups(p))
      for (const t of g.topics) if (t.title.toLowerCase().includes(needle)) pairs.add(`${t.subject}|${t.slug}`);

  const out: string[] = [];
  if (courses.length) {
    const list = courses.map(quoted).join(",");
    out.push(`subject.in.(${list})`, `path_id.in.(${list})`);
  }
  // Keep the request URL a sensible size; very short words match a course instead anyway.
  for (const k of [...pairs].slice(0, 150)) {
    const [s, t] = k.split("|");
    out.push(`and(subject.eq.${quoted(s)},topic_slug.eq.${quoted(t)})`);
  }
  return out;
}

export const searchQuestionBank = cache(async (raw: string, page: number): Promise<SearchResult> => {
  const q = raw.trim().replace(/\s+/g, " ");
  if (q.length < SEARCH_MIN_LENGTH) return { hits: [], total: 0, error: null };
  const needle = q.toLowerCase();
  const like = quoted(`*${q}*`);
  const textCols = ["question", "explanation", "options->>0", "options->>1", "options->>2", "options->>3"];
  const filters = [...textCols.map((c) => `${c}.ilike.${like}`), ...nameFilters(needle)];

  const from = (page - 1) * SEARCH_PAGE_SIZE;
  const { data, error, count } = await createAdminClient()
    .from("pool_questions")
    .select("id, kind, subject, topic_slug, path_id, status, question, options, explanation", { count: "exact" })
    .or(filters.join(","))
    .order("kind", { ascending: false }) // topic questions first, then master
    .order("id")
    .range(from, from + SEARCH_PAGE_SIZE - 1);
  if (error) return { hits: [], total: 0, error: error.message };

  const hits = ((data ?? []) as Row[]).map((r): SearchHit => {
    const topic =
      (r.path_id ? pathTopicTitle(r.path_id, r.subject, r.topic_slug) : undefined) ??
      getTopicBySlug(r.subject as never, r.topic_slug)?.title ??
      humanize(r.topic_slug);
    const course = r.kind === "master" && r.path_id ? `${courseName(r.path_id)} · Master test` : courseName(r.subject);
    let matchedIn: SearchHit["matchedIn"];
    if (!r.question.toLowerCase().includes(needle)) {
      const opt = (r.options ?? []).findIndex((o) => String(o).toLowerCase().includes(needle));
      if (opt >= 0) matchedIn = { label: `Option ${"ABCD"[opt] ?? opt + 1}`, excerpt: excerpt(String(r.options![opt]), needle) };
      else if (r.explanation?.toLowerCase().includes(needle)) matchedIn = { label: "Explanation", excerpt: excerpt(r.explanation, needle) };
    }
    return { id: r.id, kind: r.kind, status: r.status, question: r.question, course, topic, matchedIn };
  });
  return { hits, total: count ?? hits.length, error: null };
});
