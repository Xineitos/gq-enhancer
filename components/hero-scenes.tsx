"use client";

import { useState, type ReactNode } from "react";

/*
 * The screens on the landing page's hero stage (components/hero-stage.tsx). Each one is a small working
 * version of the real thing. The demo presses the same buttons a visitor would, found by data-demo.
 */

function Screen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-panel shadow-float">
      <div className="flex h-10 shrink-0 items-center gap-1.5 border-b border-line bg-subtle px-4">
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden className="h-2.5 w-2.5 rounded-full bg-line-input" />
        ))}
        <span className="ml-2 min-w-0 truncate text-[12px] text-ink-muted">{title}</span>
      </div>
      {children}
    </div>
  );
}

const PRIMARY =
  "inline-flex h-9 items-center justify-center rounded-full bg-primary px-4 text-[13px] font-semibold text-on-solid transition-colors hover:bg-primary-hover disabled:opacity-40 disabled:hover:bg-primary";
const SECONDARY =
  "inline-flex h-9 items-center justify-center rounded-full border border-line px-4 text-[13px] font-medium text-ink transition-colors hover:bg-tint disabled:opacity-40";

function Code({ lines, lit }: { lines: ReactNode[]; lit: number[] }) {
  return (
    <div className="shrink-0 overflow-x-auto rounded-control border border-line bg-subtle py-3 font-mono text-[11.5px] leading-[1.9] text-ink-muted sm:text-[12.5px]">
      <div className="sm:w-max sm:min-w-full">
        {lines.map((l, i) => {
          const on = lit.includes(i + 1);
          return (
            <div
              key={i}
              className={`flex px-3 transition-colors duration-300 ${on ? "bg-primary/10 text-ink" : ""}`}
              style={{ boxShadow: on ? "inset 3px 0 0 var(--color-primary)" : undefined }}
            >
              <span aria-hidden className="mr-3 shrink-0 select-none text-ink-soft">{i + 1}</span>
              {/* Long lines wrap on phones, so none of the code is cut off. */}
              <span className="min-w-0 whitespace-pre-wrap break-words sm:whitespace-pre">{l}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Learn ---------- */

const PARTS = [
  { name: "Calls it again", title: "A re-render is a function call", text: "React calls your component function again to find out what the screen should look like now.", lit: [1] },
  { name: "Not a reload", title: "It isn't a page reload", text: "The page stays where it is. The only thing that runs is your function.", lit: [] },
  { name: "Every line", title: "Every line of the body runs again", text: "Variables are recalculated, and event handlers are recreated as new functions.", lit: [2, 3] },
  { name: "Reconciliation", title: "React compares the two results", text: "The new JSX is checked against the last one, and only the differences reach the page.", lit: [4] },
  { name: "Nothing visible", title: "Sometimes nothing changes on screen", text: "If the JSX comes out the same as before, React leaves the page alone.", lit: [4] },
];
const COUNTER = [
  "function Counter({ count }) {",
  "  const total = count * 2;",
  "  const add = () => save(count);",
  "  return <button onClick={add}>{total}</button>;",
  "}",
];

export function LearnScene() {
  const [at, setAt] = useState(0);
  const part = PARTS[at];
  return (
    <Screen title="React · JSX & Rendering · concept 2 of 7">
      <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] sm:grid-cols-[176px_minmax(0,1fr)] sm:grid-rows-1">
        <div className="flex gap-1.5 border-b border-line p-3 sm:flex-col sm:gap-0.5 sm:border-b-0 sm:border-r">
          <p className="mb-1.5 hidden px-2 pt-1 text-[10px] font-semibold uppercase tracking-wide text-ink-soft sm:block">In this concept</p>
          {PARTS.map((p, i) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setAt(i)}
              aria-current={i === at ? "step" : undefined}
              className={`flex flex-1 items-center justify-center gap-2.5 rounded-control px-1 py-2 text-left text-[12.5px] transition-colors sm:flex-none sm:justify-start sm:px-2 ${
                i === at ? "bg-subtle font-semibold text-ink ring-1 ring-line" : "text-ink-muted hover:text-ink"
              }`}
            >
              <span
                className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                  i === at ? "bg-primary text-on-solid" : i < at ? "bg-ink/10 text-ink" : "border border-line text-ink-soft"
                }`}
              >
                {i < at ? "✓" : i + 1}
              </span>
              <span className="sr-only sm:not-sr-only">{p.name}</span>
            </button>
          ))}
        </div>
        <div className="flex min-w-0 flex-col p-4 sm:p-6">
          <div key={at} className="animate-panel-in">
            <h3 className="text-[17px] font-semibold leading-snug text-ink">{part.title}</h3>
            <p className="mt-2 min-h-[63px] text-[13.5px] leading-relaxed text-ink-muted sm:min-h-[44px]">{part.text}</p>
          </div>
          <div className="mt-4">
            <Code lines={COUNTER} lit={part.lit} />
          </div>
          <div className="mt-auto flex items-center justify-between gap-2 pt-4">
            <button type="button" className={SECONDARY} disabled={at === 0} onClick={() => setAt(at - 1)}>← Back</button>
            <span className="text-[12px] tabular-nums text-ink-soft">{at + 1} of {PARTS.length}</span>
            <button type="button" data-demo="next" className={PRIMARY} disabled={at === PARTS.length - 1} onClick={() => setAt(at + 1)}>Next →</button>
          </div>
        </div>
      </div>
    </Screen>
  );
}

/* ---------- Walk through ---------- */

const LOOP = [
  'console.log("A");',
  'setTimeout(() => console.log("B"), 0);',
  'Promise.resolve().then(() => console.log("C"));',
  'console.log("D");',
];
const WALK = [
  { line: 1, stack: ["log A", "script"], micro: [], tasks: [], out: "A", note: "The script runs from the top. A prints straight away." },
  { line: 2, stack: ["setTimeout", "script"], micro: [], tasks: ["log B"], out: "A", note: "Even with 0 ms, the callback has to wait in the task queue." },
  { line: 3, stack: ["then", "script"], micro: ["log C"], tasks: ["log B"], out: "A", note: "A promise callback waits too, but in the microtask queue." },
  { line: 4, stack: ["log D", "script"], micro: ["log C"], tasks: ["log B"], out: "A D", note: "The script carries on, so D prints before B or C." },
  { line: 3, stack: ["log C"], micro: [], tasks: ["log B"], out: "A D C", note: "The script is done. Microtasks always go first, so C prints." },
  { line: 2, stack: ["log B"], micro: [], tasks: [], out: "A D C B", note: "Only now does the timer get its turn. B prints last." },
];

function Tray({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="min-w-0 rounded-zone border border-line bg-subtle p-2 sm:p-2.5">
      <p className="truncate text-[10.5px] font-medium text-ink-soft">{label}</p>
      <div className="mt-1.5 flex min-h-[50px] flex-col justify-end gap-1">
        {items.map((t) => (
          <span key={t} className="animate-panel-in truncate rounded-xs border border-line bg-panel px-1.5 py-0.5 font-mono text-[11px] leading-[17px] text-ink">{t}</span>
        ))}
      </div>
    </div>
  );
}

export function WalkScene() {
  const [at, setAt] = useState(0);
  const s = WALK[at];
  return (
    <Screen title="JavaScript · Async & Promises · Walk me through it">
      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-6">
        <Code lines={LOOP} lit={[s.line]} />
        <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
          <Tray label="Call stack" items={s.stack} />
          <Tray label="Microtasks" items={s.micro} />
          <Tray label="Tasks" items={s.tasks} />
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-zone border border-line px-3 py-2">
          <span className="text-[11px] font-medium text-ink-soft">Output</span>
          <span className="font-mono text-[13px] font-semibold tracking-wide text-ink">{s.out}</span>
        </div>
        <p key={at} className="animate-panel-in mt-3 min-h-[42px] text-[13.5px] leading-relaxed text-ink">{s.note}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <button type="button" className={SECONDARY} disabled={at === 0} onClick={() => setAt(at - 1)}>← Previous</button>
          <span className="text-[12px] tabular-nums text-ink-soft">{at + 1} of {WALK.length}</span>
          <button type="button" data-demo="next" className={PRIMARY} disabled={at === WALK.length - 1} onClick={() => setAt(at + 1)}>Next →</button>
        </div>
      </div>
    </Screen>
  );
}

/* ---------- Challenge ---------- */

/** What the loop prints with each comparison in the blank; anything else isn't valid code. */
function runLoop(op: string): string[] {
  switch (op.trim()) {
    case "<":
    case "!=":
    case "!==":
      return ["Ana", "Ben"];
    case "<=":
      return ["Ana", "Ben", "undefined"];
    case ">":
    case ">=":
    case "==":
    case "===":
      return ["(nothing printed)"];
    default:
      return ["SyntaxError"];
  }
}

export function ChallengeScene() {
  const [op, setOp] = useState("<=");
  const [out, setOut] = useState<string[] | null>(null);
  const [hint, setHint] = useState(false);
  const passed = out?.join() === "Ana,Ben";
  return (
    <Screen title="JavaScript · Arrays · Challenge me">
      <form
        className="flex min-h-0 flex-1 flex-col p-4 sm:p-6"
        onSubmit={(e) => {
          e.preventDefault();
          setOut(runLoop(op));
        }}
      >
        <h3 className="text-[17px] font-semibold leading-snug text-ink">One name too many</h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">This loop should print two names. Fix the comparison, then run it.</p>
        <div className="mt-4">
          <Code
            lit={[2]}
            lines={[
              'const names = ["Ana", "Ben"];',
              <span key="loop">
                {"for (let i = 0; i "}
                <input
                  data-demo="fix"
                  aria-label="Comparison operator"
                  value={op}
                  maxLength={3}
                  spellCheck={false}
                  autoComplete="off"
                  autoCapitalize="off"
                  onChange={(e) => {
                    setOp(e.target.value);
                    setOut(null);
                  }}
                  className="h-6 w-11 rounded-xs border border-ink-muted bg-panel text-center font-mono text-[13px] font-semibold text-ink max-sm:text-[16px]"
                />
                {" names.length; i++) {"}
              </span>,
              "  console.log(names[i]);",
              "}",
            ]}
          />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
          {[
            ["Your output", out ?? []],
            ["Expected", ["Ana", "Ben"]],
          ].map(([label, lines]) => (
            <div key={label as string} className="min-h-[92px] rounded-zone border border-line bg-subtle p-2.5">
              <p className="text-[10.5px] font-medium text-ink-soft">{label as string}</p>
              <div className="mt-1 font-mono text-[12.5px] leading-[1.5] text-ink">
                {(lines as string[]).map((l, i) => (
                  <div key={i} className={label === "Your output" && l !== ["Ana", "Ben"][i] ? "text-danger" : ""}>{l}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2 pt-3">
          <p role="status" className={`mr-auto min-w-0 text-[13px] leading-snug ${passed ? "font-semibold text-success" : out ? "text-danger" : "text-ink-muted"}`}>
            {passed ? "✓ Passed. Your output matches." : out ? "Not yet. Compare the two outputs." : hint ? "The last index is length minus 1." : ""}
          </p>
          <button type="button" className={SECONDARY} onClick={() => { setHint(true); setOut(null); }}>Hint</button>
          <button type="submit" data-demo="run" className={PRIMARY}>Run</button>
        </div>
      </form>
    </Screen>
  );
}

/* ---------- Test ---------- */

const QUESTIONS = [
  { q: "What does typeof null return in JavaScript?", options: ["\"null\"", "\"object\"", "\"undefined\"", "\"number\""], answer: 1, topic: "JavaScript · Type System & Equality" },
  { q: "Which SQL clause filters groups after GROUP BY?", options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"], answer: 2, topic: "SQL · Aggregation & Grouping" },
  { q: "Which Java collection never keeps duplicates?", options: ["HashSet", "ArrayList", "LinkedList", "ArrayDeque"], answer: 0, topic: "Java · Collections and Streams" },
];

export function TestScene() {
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const done = at === QUESTIONS.length;
  const q = QUESTIONS[at];
  const right = QUESTIONS.filter((x, i) => picks[i] === x.answer).length;
  const pct = Math.round((right / QUESTIONS.length) * 100);
  const missed = QUESTIONS.filter((x, i) => picks[i] !== x.answer);
  return (
    <Screen title={done ? "Practice test · Results" : `Practice test · Question ${at + 1} of ${QUESTIONS.length}`}>
      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-6">
        {done ? (
          <div className="animate-panel-in flex flex-1 flex-col">
            <div className="flex items-center gap-5">
              <svg viewBox="0 0 100 100" className="h-24 w-24 shrink-0 sm:h-28 sm:w-28" role="img" aria-label={`Score ${pct}%`}>
                <circle cx="50" cy="50" r="43" fill="none" strokeWidth="8" className="stroke-line" />
                <circle cx="50" cy="50" r="43" fill="none" strokeWidth="8" strokeLinecap="round" pathLength={100} strokeDasharray={`${pct} 100`} transform="rotate(-90 50 50)" className={pct ? "stroke-primary" : "stroke-transparent"} />
                <text x="50" y="57" textAnchor="middle" className="fill-ink text-[21px] font-semibold">{pct}%</text>
              </svg>
              <div>
                <h3 className="text-[20px] font-semibold tracking-tight text-ink">{right} of {QUESTIONS.length} right</h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-ink-muted">{missed.length ? "Here's exactly what to go back to." : "Nothing to go back to. Nice work."}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2">
              {missed.map((m) => (
                <li key={m.q} className="rounded-zone border border-line bg-subtle px-3 py-2.5">
                  <p className="text-[13px] font-semibold text-ink">{m.topic}</p>
                  <p className="mt-0.5 text-[12.5px] text-ink-muted">Answer: {m.options[m.answer]}</p>
                </li>
              ))}
            </ul>
            <button type="button" className={`${SECONDARY} mt-auto self-end`} onClick={() => { setAt(0); setPicks([]); }}>Try again</button>
          </div>
        ) : (
          <div key={at} className="animate-panel-in flex flex-1 flex-col">
            <div className="h-1 overflow-hidden rounded-full bg-tint" aria-hidden>
              <div className="h-full rounded-full bg-primary" style={{ width: `${((at + 1) / QUESTIONS.length) * 100}%` }} />
            </div>
            <h3 className="mt-5 text-[17px] font-semibold leading-snug text-ink">{q.q}</h3>
            <div className="mt-4 grid gap-2">
              {q.options.map((o, i) => {
                const on = picks[at] === i;
                return (
                  <button
                    key={o}
                    type="button"
                    data-demo={`option-${i}`}
                    aria-pressed={on}
                    onClick={() => setPicks((p) => { const n = [...p]; n[at] = i; return n; })}
                    className={`flex h-11 items-center gap-3 rounded-control border px-3.5 text-left text-[13.5px] text-ink transition-colors ${on ? "border-primary bg-tint font-semibold" : "border-line hover:bg-subtle"}`}
                  >
                    <span aria-hidden className={`h-4 w-4 shrink-0 rounded-full border ${on ? "border-[5px] border-primary" : "border-ink-soft"}`} />
                    {o}
                  </button>
                );
              })}
            </div>
            <div className="mt-auto flex justify-end pt-3">
              <button type="button" data-demo="next" className={PRIMARY} disabled={picks[at] === undefined} onClick={() => setAt(at + 1)}>
                {at === QUESTIONS.length - 1 ? "See my score" : "Next →"}
              </button>
            </div>
          </div>
        )}
      </div>
    </Screen>
  );
}

/* ---------- The quiet screens in between ---------- */

const Bar = ({ w }: { w: string }) => <span className="block h-2.5 rounded-full bg-tint-active" style={{ width: w }} />;

const FILLERS: ReactNode[] = [
  <Screen key="topics" title="Java Engineer · 26 topics">
    <div className="divide-y divide-line px-6 py-3">
      {["Control Flow and Enums", "Object-Oriented Programming", "Generics", "Collections and Streams", "Multithreading", "Dependency Injection", "Spring MVC"].map((t, i) => (
        <p key={t} className="flex justify-between py-3 text-[13.5px] text-ink"><span>{t}</span><span className="text-ink-muted">{i < 3 ? "✓" : "○"}</span></p>
      ))}
    </div>
  </Screen>,
  <Screen key="review" title="Daily review">
    <div className="p-8">
      <p className="text-[40px] font-semibold tracking-tight text-ink">5 to review</p>
      <p className="mt-2 text-[15px] text-ink-muted">The ones you missed come back today.</p>
      <div className="mt-8 space-y-4"><Bar w="90%" /><Bar w="72%" /><Bar w="81%" /><Bar w="55%" /></div>
    </div>
  </Screen>,
  <Screen key="sql" title="SQL · Joins">
    <div className="p-6">
      <Code lit={[3]} lines={["SELECT c.name, o.total", "FROM customers c", "LEFT JOIN orders o ON o.customer_id = c.id", "WHERE o.total > 100;"]} />
      <div className="mt-6 space-y-4"><Bar w="84%" /><Bar w="93%" /><Bar w="61%" /></div>
    </div>
  </Screen>,
  <Screen key="scores" title="Topic tests">
    <div className="flex h-full items-end gap-4 p-8">
      {[42, 58, 51, 70, 66, 84, 92].map((h, i) => (
        <span key={i} className="flex-1 rounded-t-lg bg-tint-active" style={{ height: `${h}%` }} />
      ))}
    </div>
  </Screen>,
  <Screen key="python" title="Python · Functions & Generators">
    <div className="p-6">
      <Code lit={[2, 3]} lines={["def evens(limit):", "    for n in range(0, limit, 2):", "        yield n", "", "print(list(evens(10)))"]} />
      <div className="mt-6 space-y-4"><Bar w="70%" /><Bar w="88%" /></div>
    </div>
  </Screen>,
];

export const filler = (n: number) => FILLERS[n % FILLERS.length];
