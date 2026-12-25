import type { ReactNode } from "react";
import CodeCard from "@/components/code-card";
import CodePlayground from "@/components/code-playground";
import { detectLang } from "@/lib/code-lang";
import type { Lesson } from "@/lib/lessons/types";
import type { ConceptExtra } from "@/lib/lessons/extras";
import { termAliases, termRegex } from "@/lib/lessons/term-match";
import ContextTerm from "@/components/context-term";
import LessonCodeBlock from "@/components/lesson-code";
import ConceptParts from "@/components/concept-parts";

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

/* ---------------------------------------------------------------- context terms ------------- */

// The section's "Need more context?" terms. The first place each one appears in the text is
// underlined and opens its explanation in a pop-over (components/context-term.tsx). `used` fills
// up as the section renders top to bottom, so each term is linked once.
type ContextItem = NonNullable<ConceptExtra["context"]>[number];
interface Terms {
  list: { item: ContextItem; index: number; re: RegExp; aliases: Set<string> }[];
  used: Set<number>;
}

function sectionTerms(items: ConceptExtra["context"]): Terms | undefined {
  const list = (items ?? []).flatMap((item, index) => {
    const re = termRegex(item.term);
    return re ? [{ item, index, re, aliases: new Set(termAliases(item.term).map((a) => a.toLowerCase())) }] : [];
  });
  return list.length ? { list, used: new Set() } : undefined;
}

/** Plain text with the first unlinked occurrence of each term wrapped in a pop-over link. */
function linkTerms(text: string, keyPrefix: string, terms?: Terms): ReactNode[] {
  if (!terms || !text) return [text];
  const out: ReactNode[] = [];
  let rest = text;
  let n = 0;
  for (;;) {
    let best: { at: number; len: number; t: Terms["list"][number] } | null = null;
    for (const t of terms.list) {
      if (terms.used.has(t.index)) continue;
      const m = t.re.exec(rest);
      // Earliest match wins; on a tie the longer one ("event loop" over "event").
      if (m && (!best || m.index < best.at || (m.index === best.at && m[0].length > best.len))) best = { at: m.index, len: m[0].length, t };
    }
    if (!best) break;
    terms.used.add(best.t.index);
    if (best.at > 0) out.push(rest.slice(0, best.at));
    out.push(
      <ContextTerm key={`${keyPrefix}-k${n++}`} item={best.t.item} index={best.t.index}>
        {rest.slice(best.at, best.at + best.len)}
      </ContextTerm>
    );
    rest = rest.slice(best.at + best.len);
  }
  if (rest) out.push(rest);
  return out;
}

/** A code chip whose text is exactly an unlinked term (ignoring case and a trailing "()"). */
function takeCodeTerm(code: string, terms: Terms) {
  const c = code.toLowerCase();
  const t = terms.list.find((x) => !terms.used.has(x.index) && (x.aliases.has(c) || x.aliases.has(c.replace(/\(\)$/, ""))));
  if (t) terms.used.add(t.index);
  return t;
}

function formatInline(text: string, keyPrefix: string, terms?: Terms): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(CODE_TOKEN)) {
    const token = m[0];
    const start = m.index!;
    if (NOT_CODE.has(token.replace(/\.$/, ""))) continue;
    if (start > last) out.push(...linkTerms(text.slice(last, start), `${keyPrefix}-t${i}`, terms));
    const shown = token.startsWith("`") ? token.slice(1, -1) : token;
    const chip = (
      <code key={`${keyPrefix}-c${i}`} className="font-mono text-[0.92em] text-ink rounded-xs px-1 py-px border border-line whitespace-normal [overflow-wrap:anywhere]">
        {shown}
      </code>
    );
    // A code word that is itself a context term (`DIVIDE`, `useEffect`) opens its explanation too.
    const t = terms && takeCodeTerm(shown, terms);
    out.push(
      t ? (
        <ContextTerm key={`${keyPrefix}-c${i}`} item={t.item} index={t.index}>
          {chip}
        </ContextTerm>
      ) : (
        chip
      )
    );
    i++;
    last = start + token.length;
  }
  if (last < text.length) out.push(...linkTerms(text.slice(last), `${keyPrefix}-t${i}`, terms));
  return glue(out, keyPrefix);
}

// Punctuation that belongs to the word next to it: closing marks after, opening marks before.
const TRAILING = /^[)\]}.,;:!?…'"’”]+/;
const LEADING = /[([{'"‘“]+$/;

/**
 * Keep punctuation on the same line as the highlighted term or code chip it touches, so a line
 * never starts with a lone ")" or "." (or ends with a lone "(").
 */
function glue(nodes: ReactNode[], keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (typeof node === "string") {
      out.push(node);
      continue;
    }
    // Opening marks at the end of the text before it.
    let before = "";
    const prev = out[out.length - 1];
    if (typeof prev === "string") {
      const m = prev.match(LEADING);
      if (m) {
        before = m[0];
        out[out.length - 1] = prev.slice(0, -before.length);
      }
    }
    // Closing marks at the start of the text after it.
    let after = "";
    const next = nodes[i + 1];
    if (typeof next === "string") {
      const m = next.match(TRAILING);
      if (m) {
        after = m[0];
        nodes[i + 1] = next.slice(after.length);
      }
    }
    out.push(
      before || after ? (
        <span key={`${keyPrefix}-g${i}`} className="whitespace-nowrap">
          {before}
          {node}
          {after}
        </span>
      ) : (
        node
      )
    );
  }
  return out.filter((n) => n !== "");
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

function Sentence({ text, k, terms }: { text: string; k: string; terms?: Terms }) {
  const term = !CALLOUT.test(text) ? text.match(TERM) : null;
  if (term) {
    return (
      <>
        <strong className="font-bold text-ink">{term[1]}:</strong> {formatInline(text.slice(term[0].length), k, terms)}
      </>
    );
  }
  return <>{formatInline(text, k, terms)}</>;
}

/** List item: a short name before a dash ("Test Planning — define scope…") is bolded. */
function ListItem({ text, k, terms }: { text: string; k: string; terms?: Terms }) {
  // Q&A item: "Question? Answer…" — bold the question.
  const q = text.match(/^([^?]{8,160}\?)\s+(?=\S)/);
  if (q) {
    return (
      <>
        <strong className="font-bold text-ink">{formatInline(q[1], `${k}-q`, terms)}</strong> {formatInline(text.slice(q[0].length), k, terms)}
      </>
    );
  }
  const m = text.match(/^([^—–]{2,50}?)\s+[—–]\s+/);
  if (m && m[1].split(" ").length <= 5) {
    return (
      <>
        <strong className="font-bold text-ink">{m[1]}</strong> — {formatInline(text.slice(m[0].length), k, terms)}
      </>
    );
  }
  return <Sentence text={text} k={k} terms={terms} />;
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

function Prose({ text, k, terms }: { text: string; k: string; terms?: Terms }) {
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
                    <Sentence text={s} k={`${key}-${j}`} terms={terms} />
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
                  <Sentence text={b.intro} k={`${key}-intro`} terms={terms} />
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
                      <ListItem text={item} k={`${key}-${j}`} terms={terms} />
                    </p>
                  </li>
                ))}
              </ol>
              {b.outro && (
                <p className="text-ink text-sm leading-relaxed">
                  <Sentence text={b.outro} k={`${key}-outro`} terms={terms} />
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
                <Sentence text={s} k={`${key}-${j}`} terms={terms} />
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

function SectionText({ content, k, terms }: { content: string; k: string; terms?: Terms }) {
  const split = splitUseCases(content);
  if (!split) return <Prose text={content} k={k} terms={terms} />;

  return (
    <div className="space-y-4">
      {split.intro && <Prose text={split.intro} k={`${k}-intro`} terms={terms} />}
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
              <p className="text-ink text-sm leading-relaxed">{formatInline(c, `${k}-uc${i}`, terms)}</p>
            </div>
          </li>
        ))}
      </ol>
      {split.closing && <p className="text-ink-muted text-sm leading-relaxed">{formatInline(split.closing, `${k}-close`, terms)}</p>}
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
          <h2 className="text-lg font-semibold text-ink mb-3 break-words">{section.heading}</h2>
          <div className="mb-4">
            <SectionText content={section.content} k={`s${i}`} />
          </div>
          {section.code && <LessonCode code={section.code} />}
        </div>
      ))}
    </div>
  );
}

/** Part text: lesson inline formatting plus **bold**. Context terms are linked once across all parts. */
function partInline(text: string, k: string, terms?: Terms): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/).flatMap((bit, j): ReactNode[] =>
    bit.startsWith("**") && bit.endsWith("**") && bit.length > 4
      ? [<strong key={`${k}-b${j}`} className="font-semibold text-ink">{formatInline(bit.slice(2, -2), `${k}-b${j}`, terms)}</strong>]
      : formatInline(bit, `${k}-p${j}`, terms)
  );
}

/** The code card used after the parts (recap) and on ordinary concepts. */
function conceptCode(code: string, extra?: ConceptExtra) {
  return extra?.walkthrough?.steps.length ? <LessonCodeBlock code={code} steps={extra.walkthrough.steps} /> : <LessonCode code={code} />;
}

/** The lesson as separate steps (heading + rendered body) for the one-section-at-a-time view. */
export function lessonSteps(lesson: Lesson, extras?: ConceptExtra[]): { heading: string; body: ReactNode; code?: string }[] {
  return lesson.sections.map((section, i) => {
    const parts = extras?.[i]?.parts;
    if (parts?.length) {
      const terms = sectionTerms(extras?.[i]?.context);
      return {
        heading: section.heading,
        code: section.code,
        body: (
          <ConceptParts
            concept={i}
            code={section.code}
            parts={parts.map((p, j) => ({
              ...p,
              text: <>{partInline(p.text, `s${i}-p${j}`, terms)}</>,
              why: p.why ? <>{partInline(p.why, `s${i}-w${j}`, terms)}</> : undefined,
            }))}
            codeCard={section.code ? conceptCode(section.code, extras?.[i]) : undefined}
          />
        ),
      };
    }
    return {
    heading: section.heading,
    code: section.code,
    // Explanation, then the code underneath, both full width. Context terms are underlined in the text.
    body: (
      <div className="text-[15px] space-y-6">
        <SectionText content={section.content} k={`s${i}`} terms={sectionTerms(extras?.[i]?.context)} />
        {section.code && (
          <div className="min-w-0">
            {/* "Walk me through it" sits in the code card's header and swaps in the walkthrough there. */}
            {conceptCode(section.code, extras?.[i])}
          </div>
        )}
      </div>
    ),
    };
  });
}
