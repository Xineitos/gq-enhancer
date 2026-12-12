import type { ReactNode } from "react";
import CodeCard from "@/components/code-card";
import CodePlayground from "@/components/code-playground";
import { detectLang } from "@/lib/code-lang";
import type { Lesson } from "@/lib/lessons/types";

// Lessons are stored as plain paragraphs. This renderer adds structure so they read easily:
//   - "Why should you know this?" use cases become a numbered list
//   - long text is broken into short paragraphs (2–3 sentences)
//   - inline numbered lists ("1. … 2. … 3. …") become real lists
//   - tips ("The fix: …", "Remember …", "Rule of thumb …") become callouts
//   - a term that opens a sentence before a colon ("'Remounted': …") is bolded
//   - code-like words (fetch(), res.ok, useState, web_url, <div>, @Autowired) are shown as code,
//     and so is anything written in backticks in the lesson text (`this`, `new`)
// Content is never changed — only how it's displayed.

/* ---------------------------------------------------------------- inline formatting ---------- */

// Code-like tokens inside prose. Order matters: the first alternative that matches wins.
const CODE_TOKEN = new RegExp(
  [
    String.raw`\`[^\`\n]{1,40}\``, // `this`, `new` — keywords marked by hand in the lesson text
    String.raw`(?<![\w/])(?:~|\.{1,2})?\/[\w.<>*-]+(?:\/[\w.<>*-]*)*(?<!\.)`, // /etc/datadog-agent/datadog.yaml, ~/x, ./bin (no trailing full stop)
    String.raw`\b[\w-]+(?:\/[\w.<>*-]+)+\.[A-Za-z]\w*\b`, // conf.d/openmetrics.d/conf.yaml, bin/jmeter.bat
    String.raw`<\/?[a-zA-Z][\w-]*(?:\s[^<>]{0,40})?\/?>`, // <div>, </p>, <input type="email">
    String.raw`@[A-Z]\w+`, // @Autowired
    String.raw`(?<![\w$])\.?[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*\([^()]{0,30}\)`, // fetch(), .next(), Promise.all([...])
    String.raw`\b[a-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+\b`, // res.ok, document.body
    String.raw`\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b`, // web_url, user_id
    String.raw`\b[a-z]+[A-Z][A-Za-z0-9]*\b`, // useState, onClick
  ].join("|"),
  "g"
);
const NOT_CODE = new Set(["e.g", "i.e", "etc", "vs"]);

function formatInline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(CODE_TOKEN)) {
    const token = m[0];
    const start = m.index!;
    if (NOT_CODE.has(token.replace(/\.$/, ""))) continue;
    if (start > last) out.push(text.slice(last, start));
    const shown = token.startsWith("`") ? token.slice(1, -1) : token;
    out.push(
      <code key={`${keyPrefix}-c${i++}`} className="font-mono text-[0.92em] text-primary bg-tint rounded-xs px-1 py-px">
        {shown}
      </code>
    );
    last = start + token.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/* ---------------------------------------------------------------- sentence handling ---------- */

/** Split prose into sentences without breaking on "e.g.", "i.e.", "vs." or decimals. */
function sentences(text: string): string[] {
  return text
    .split(/(?<!\b(?:e\.g|i\.e|vs|etc|approx))(?<=[.!?])\s+(?=["'(A-Z0-9])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

const CALLOUT = /^(The fix|Fix|Tip|Rule of thumb|Remember|Key point|Key takeaway|Important|Note|Watch out|Gotcha|Common mistake|Pro tip|In short|Bottom line)\b/i;
// "'Term': definition" or "Term Name: definition" at the start of a sentence (short term only).
const TERM = /^('[^']{1,40}'|"[^"]{1,40}"|[A-Z][\w/&()-]*(?: [\w/&()-]+){0,3}):\s+/;

function Sentence({ text, k }: { text: string; k: string }) {
  const term = !CALLOUT.test(text) ? text.match(TERM) : null;
  if (term) {
    return (
      <>
        <strong className="font-bold text-ink">{term[1]}:</strong> {formatInline(text.slice(term[0].length), k)}
      </>
    );
  }
  return <>{formatInline(text, k)}</>;
}

/** List item: a short name before a dash ("Test Planning — define scope…") is bolded. */
function ListItem({ text, k }: { text: string; k: string }) {
  // Q&A item: "Question? Answer…" — bold the question.
  const q = text.match(/^([^?]{8,160}\?)\s+(?=\S)/);
  if (q) {
    return (
      <>
        <strong className="font-bold text-ink">{formatInline(q[1], `${k}-q`)}</strong> {formatInline(text.slice(q[0].length), k)}
      </>
    );
  }
  const m = text.match(/^([^—–]{2,50}?)\s+[—–]\s+/);
  if (m && m[1].split(" ").length <= 5) {
    return (
      <>
        <strong className="font-bold text-ink">{m[1]}</strong> — {formatInline(text.slice(m[0].length), k)}
      </>
    );
  }
  return <Sentence text={text} k={k} />;
}

/* ---------------------------------------------------------------- blocks ---------------------- */

type Block =
  | { kind: "p"; sentences: string[] }
  | { kind: "callout"; sentences: string[] }
  | { kind: "ol"; intro: string; items: string[]; outro: string };

const PARAGRAPH_CHARS = 280;

/** Group sentences into short paragraphs and pull tips out into callouts. */
function toBlocks(text: string): Block[] {
  // Inline ordinal list: "intro. First: … Second: … Third: … closing sentence."
  const ordinal = /(?:^|\s)(First|Second|Third|Fourth|Fifth|Sixth):\s+/g;
  const marks = [...text.matchAll(ordinal)];
  if (marks.length >= 2 && marks[0][1] === "First" && marks[1][1] === "Second") {
    const intro = text.slice(0, marks[0].index).trim();
    const items = marks.map((m, i) => text.slice(m.index! + m[0].length, i + 1 < marks.length ? marks[i + 1].index : undefined).trim());
    // The last item is its first sentence; anything after it is closing prose.
    const lastSentences = sentences(items[items.length - 1]);
    items[items.length - 1] = lastSentences[0] ?? "";
    const outro = lastSentences.slice(1).join(" ");
    return [{ kind: "ol", intro, items, outro }];
  }

  // Inline numbered list: "intro 1. First … 2. Second … 3. Third …"
  const listStart = text.search(/(?:^|\s)1\.\s+(?=[A-Z])/);
  if (listStart !== -1 && /\s2\.\s+[A-Z]/.test(text.slice(listStart))) {
    const intro = text.slice(0, listStart).trim();
    const items = text
      .slice(listStart)
      .split(/(?:^|\s)\d{1,2}\.\s+(?=[A-Z])/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (items.length >= 2) {
      // Anything after the last item's first sentence that isn't part of the list stays as prose.
      return [{ kind: "ol", intro, items, outro: "" }];
    }
  }

  const blocks: Block[] = [];
  let current: string[] = [];
  const flush = () => {
    if (current.length) blocks.push({ kind: "p", sentences: current });
    current = [];
  };
  const all = sentences(text);
  for (let i = 0; i < all.length; i++) {
    const s = all[i];
    if (CALLOUT.test(s)) {
      flush();
      // A callout takes its sentence plus a short follow-up that explains it.
      const group = [s];
      if (all[i + 1] && all[i + 1].length < 160 && !CALLOUT.test(all[i + 1])) group.push(all[++i]);
      blocks.push({ kind: "callout", sentences: group });
      continue;
    }
    current.push(s);
    const len = current.join(" ").length;
    if (len >= PARAGRAPH_CHARS && current.length >= 2) flush();
  }
  flush();

  // Don't leave a lone short sentence as its own paragraph — tuck it onto the one before.
  for (let i = blocks.length - 1; i > 0; i--) {
    const b = blocks[i];
    const prev = blocks[i - 1];
    if (b.kind === "p" && prev.kind === "p" && b.sentences.length === 1 && b.sentences[0].length < 70) {
      prev.sentences.push(...b.sentences);
      blocks.splice(i, 1);
    }
  }
  return blocks;
}

function Prose({ text, k }: { text: string; k: string }) {
  const blocks = toBlocks(text);
  return (
    <div className="space-y-3">
      {blocks.map((b, i) => {
        const key = `${k}-${i}`;
        if (b.kind === "callout") {
          return (
            <div key={key} className="flex gap-3 bg-tint-active border-l-[3px] border-primary rounded-tag px-4 py-3">
              <p className="text-ink text-sm leading-relaxed">
                {b.sentences.map((s, j) => (
                  <span key={j}>
                    {j > 0 && " "}
                    <Sentence text={s} k={`${key}-${j}`} />
                  </span>
                ))}
              </p>
            </div>
          );
        }
        if (b.kind === "ol") {
          return (
            <div key={key} className="space-y-2.5">
              {b.intro && (
                <p className="text-ink text-sm leading-relaxed">
                  <Sentence text={b.intro} k={`${key}-intro`} />
                </p>
              )}
              <ol className="space-y-2">
                {b.items.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    <span
                      aria-hidden
                      className="shrink-0 w-6 h-6 mt-0.5 rounded-full bg-tint text-primary text-[11px] font-semibold flex items-center justify-center"
                    >
                      {j + 1}
                    </span>
                    <p className="text-ink text-sm leading-relaxed min-w-0">
                      <ListItem text={item} k={`${key}-${j}`} />
                    </p>
                  </li>
                ))}
              </ol>
              {b.outro && (
                <p className="text-ink text-sm leading-relaxed">
                  <Sentence text={b.outro} k={`${key}-outro`} />
                </p>
              )}
            </div>
          );
        }
        return (
          <p key={key} className="text-ink text-sm leading-relaxed">
            {b.sentences.map((s, j) => (
              <span key={j}>
                {j > 0 && " "}
                <Sentence text={s} k={`${key}-${j}`} />
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------- use cases ------------------- */

/**
 * "Why should you know this?" sections are written as one paragraph:
 *   intro. Use case 1: … Use case 2: … Use case 3: … closing line.
 * The closing line is whatever follows the first sentence of the last use case.
 */
function splitUseCases(content: string) {
  const parts = content.split(/\s*Use case \d+:\s*/i);
  if (parts.length < 2) return null;
  const intro = parts[0].trim();
  const cases = parts.slice(1).map((p) => p.trim());
  const last = cases[cases.length - 1];
  const end = last.search(/(?<!\b(?:e\.g|i\.e|vs|etc))\.\s+(?=[A-Z])/);
  let closing = "";
  if (end !== -1) {
    closing = last.slice(end + 1).trim();
    cases[cases.length - 1] = last.slice(0, end + 1).trim();
  }
  return { intro, cases, closing };
}

function SectionText({ content, k }: { content: string; k: string }) {
  const split = splitUseCases(content);
  if (!split) return <Prose text={content} k={k} />;

  return (
    <div className="space-y-4">
      {split.intro && <Prose text={split.intro} k={`${k}-intro`} />}
      <ol className="space-y-2.5">
        {split.cases.map((c, i) => (
          <li key={i} className="flex gap-3 bg-panel border border-line rounded-card px-4 py-3">
            <span
              aria-hidden
              className="shrink-0 w-6 h-6 mt-0.5 rounded-full bg-primary text-on-solid text-[11px] font-semibold flex items-center justify-center"
            >
              {i + 1}
            </span>
            <div className="min-w-0">
              <p className="eyebrow mb-0.5">Use case {i + 1}</p>
              <p className="text-ink text-sm leading-relaxed">{formatInline(c, `${k}-uc${i}`)}</p>
            </div>
          </li>
        ))}
      </ol>
      {split.closing && <p className="text-ink-muted text-sm leading-relaxed">{formatInline(split.closing, `${k}-close`)}</p>}
    </div>
  );
}

/* ---------------------------------------------------------------- lesson ---------------------- */

// Snippets in a language the browser can run get an editor with a Run button; the rest stay static.
function LessonCode({ code }: { code: string }) {
  const lang = detectLang(code);
  return lang ? <CodePlayground code={code} lang={lang} /> : <CodeCard code={code} wrap={false} />;
}

export default function LessonRenderer({ lesson }: { lesson: Lesson }) {
  return (
    <div className="space-y-10">
      {lesson.sections.map((section, i) => (
        <div key={i}>
          <h2 className="text-lg font-semibold text-ink mb-3">{section.heading}</h2>
          <div className="mb-4">
            <SectionText content={section.content} k={`s${i}`} />
          </div>
          {section.code && <LessonCode code={section.code} />}
        </div>
      ))}
    </div>
  );
}

/** The lesson as separate steps (heading + rendered body) for the one-section-at-a-time view. */
export function lessonSteps(lesson: Lesson): { heading: string; body: ReactNode }[] {
  return lesson.sections.map((section, i) => ({
    heading: section.heading,
    // Explanation, then the code underneath, both full width.
    body: (
      <div className="text-[15px] space-y-6">
        <SectionText content={section.content} k={`s${i}`} />
        {section.code && (
          <div className="min-w-0">
            <LessonCode code={section.code} />
          </div>
        )}
      </div>
    ),
  }));
}
