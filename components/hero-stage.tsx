"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ComponentType, type CSSProperties, type KeyboardEvent } from "react";
import { ChallengeScene, filler, LearnScene, TestScene, WalkScene } from "@/components/hero-scenes";

/** What the demo's cursor can do. Targets are data-demo names inside the current screen. */
interface Hand {
  wait: (ms: number) => Promise<void>;
  press: (target: string) => Promise<void>;
  type: (target: string, text: string) => Promise<void>;
}

interface Scene {
  id: string;
  label: string;
  Screen: ComponentType;
  /** Place on the wall, in columns and rows. */
  col: number;
  row: number;
  demo: (hand: Hand) => Promise<void>;
}

const SCENES: Scene[] = [
  {
    id: "learn", label: "Learn", Screen: LearnScene, col: 0, row: 0,
    demo: async ({ press, wait }) => {
      for (let i = 0; i < 4; i++) { await press("next"); await wait(1700); }
    },
  },
  {
    id: "walk", label: "Walk through", Screen: WalkScene, col: 1, row: -1,
    demo: async ({ press, wait }) => {
      for (let i = 0; i < 5; i++) { await press("next"); await wait(1800); }
    },
  },
  {
    id: "challenge", label: "Challenge", Screen: ChallengeScene, col: 2, row: 0,
    demo: async ({ press, type, wait }) => {
      await press("run"); await wait(1700);
      await type("fix", "<"); await wait(700);
      await press("run"); await wait(1800);
    },
  },
  {
    id: "test", label: "Test", Screen: TestScene, col: 1, row: 1,
    demo: async ({ press, wait }) => {
      for (const option of [1, 0, 0]) { await press(`option-${option}`); await wait(350); await press("next"); await wait(700); }
      await wait(2200);
    },
  },
];

/** Columns sit at different heights, so the wall looks laid by hand. Column → shift in rows. */
const shift = (col: number) => [0.12, -0.3, 0, 0.22, -0.14][(col + 2) % 5] ?? 0;

/** Quiet screens in every place next to a real one. */
const FILL = (() => {
  const taken = new Set(SCENES.map((s) => `${s.col},${s.row}`));
  const out: { col: number; row: number }[] = [];
  for (const s of SCENES)
    for (const dc of [-1, 0, 1])
      for (const dr of [-1, 0, 1]) {
        const key = `${s.col + dc},${s.row + dr}`;
        if (taken.has(key)) continue;
        taken.add(key);
        out.push({ col: s.col + dc, row: s.row + dr });
      }
  return out;
})();

const at = (col: number, row: number): CSSProperties => ({
  left: `calc(${col} * (var(--cw) + var(--gap)) - var(--cw) / 2)`,
  top: `calc(${row + shift(col)} * (var(--ch) + var(--gap)) - var(--ch) / 2)`,
});

/** The size a screen is drawn at before it's scaled to fit. On phones it takes the stage's own width instead. */
const SCREEN = { w: 640, h: 460, phoneH: 456, narrowH: 488 };
/** Kept free under the screen for the line of help text. */
const HINT = 30;

/** Scales the wall so a whole screen, buttons included, always fits the stage. */
function fit(stage: HTMLElement) {
  const w = stage.clientWidth;
  const h = stage.clientHeight - HINT - 20;
  if (window.matchMedia("(min-width: 640px)").matches) {
    // Leave a strip at the sides for the neighbouring screens to show through.
    const s = Math.max(0.7, Math.min(1.25, h / SCREEN.h, (w - Math.max(24, w * 0.1)) / SCREEN.w));
    stage.style.setProperty("--s", String(s));
    stage.style.setProperty("--cw", `${SCREEN.w}px`);
    stage.style.setProperty("--ch", `${SCREEN.h}px`);
  } else {
    // Text takes more lines on a narrow phone, so the screen is taller there.
    const tall = w < 340 ? SCREEN.narrowH : SCREEN.phoneH;
    const s = Math.max(0.8, Math.min(1, h / tall));
    stage.style.setProperty("--s", String(s));
    stage.style.setProperty("--cw", `${(w - 24) / s}px`);
    stage.style.setProperty("--ch", `${Math.max(tall, h)}px`);
  }
}

const MOTION = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (cb: () => void) => {
  const m = window.matchMedia(MOTION);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/** Is the stage really on screen? The landing page pins sections, so the next one can be covering it. */
function inView(stage: HTMLElement) {
  if (document.hidden) return false;
  const r = stage.getBoundingClientRect();
  const panel = stage.closest("[data-panel]");
  const next = panel?.nextElementSibling?.nextElementSibling;
  const bottom = Math.min(window.innerHeight, next ? next.getBoundingClientRect().top : Infinity);
  return r.bottom > 0 && bottom - r.top > r.height * 0.35;
}

/**
 * The landing page's hero: a wall of Code Prep screens. Picking a tab glides across to that screen, and a
 * small cursor shows how it's used. Clicking into a screen stops the demo and hands it to the visitor.
 */
export default function HeroStage() {
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(MOTION).matches, () => false);
  const [current, setCurrent] = useState(0);
  const [run, setRun] = useState(0); // goes up on every start, so a screen begins afresh
  const [choice, setChoice] = useState<boolean | null>(null); // null = play unless reduced motion
  const [cursor, setCursor] = useState({ x: 0, y: 0, shown: false, down: false });
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const playing = choice ?? !reduced;
  const scene = SCENES[current];

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const size = new ResizeObserver(() => fit(el));
    fit(el);
    size.observe(el);
    return () => size.disconnect();
  }, []);

  const show = (i: number) => {
    setCurrent(i);
    setRun((r) => r + 1);
  };
  const takeOver = () => {
    if (playing) setChoice(false);
  };

  useEffect(() => {
    const root = stage.current;
    const card = cards.current[current];
    if (!playing || !root || !card) return;
    let stopped = false;
    let timer = 0;

    // Time only passes while the stage can be seen. After a stop, the promise is simply never settled.
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        let left = ms;
        const tick = () => {
          if (stopped) return;
          if (left <= 0) return resolve();
          const slice = Math.min(left, 120);
          timer = window.setTimeout(() => {
            if (inView(root)) left -= slice;
            tick();
          }, slice);
        };
        tick();
      });
    const goTo = async (target: string) => {
      const el = card.querySelector<HTMLElement>(`[data-demo="${target}"]`);
      if (!el) return null;
      const a = card.getBoundingClientRect();
      const b = el.getBoundingClientRect();
      const s = a.width / card.offsetWidth; // the cursor lives inside the scaled wall
      setCursor({ x: (b.left - a.left + b.width * 0.55) / s, y: (b.top - a.top + b.height * 0.55) / s, shown: true, down: false });
      await wait(750);
      setCursor((c) => ({ ...c, down: true }));
      await wait(130);
      setCursor((c) => ({ ...c, down: false }));
      return el;
    };
    const hand: Hand = {
      wait,
      press: async (target) => {
        (await goTo(target))?.click();
      },
      type: async (target, text) => {
        const el = await goTo(target);
        if (!(el instanceof HTMLInputElement)) return;
        // Set the value the way typing does, so React sees the change.
        const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
        for (let n = 0; n <= text.length; n++) {
          set?.call(el, text.slice(0, n));
          el.dispatchEvent(new Event("input", { bubbles: true }));
          await wait(320);
        }
      },
    };

    (async () => {
      setCursor({ x: card.clientWidth * 0.62, y: card.clientHeight * 0.55, shown: false, down: false });
      await wait(1500); // the glide across, and a moment to look
      await SCENES[current].demo(hand);
      await wait(900);
      setCurrent((current + 1) % SCENES.length);
      setRun((r) => r + 1);
    })();

    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [current, run, playing]);

  const onTabKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = (current + step + SCENES.length) % SCENES.length;
    show(i);
    tabs.current[i]?.focus();
  };

  return (
    <div className="@container overflow-hidden rounded-card border border-line bg-ground">
      <div className="flex items-center gap-1 border-b border-line bg-panel p-1">
        <div role="tablist" aria-label="See how Code Prep works" onKeyDown={onTabKey} className="flex min-w-0 flex-1">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`hero-tab-${s.id}`}
              aria-selected={i === current}
              aria-controls="hero-stage"
              tabIndex={i === current ? 0 : -1}
              onClick={() => show(i)}
              className={`flex h-11 flex-auto items-center justify-center gap-2 whitespace-nowrap rounded-control px-1 text-[12px] font-medium transition-colors sm:flex-1 sm:text-[14px] ${i === current ? "bg-tint-active text-ink" : "text-ink-muted hover:text-ink"}`}
            >
              <span aria-hidden className={`hidden h-1.5 w-1.5 rounded-full transition-colors sm:block ${i === current ? "bg-primary" : "bg-line-input"}`} />
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label={playing ? "Pause demo" : "Play demo"}
          onClick={() => {
            setChoice(!playing);
            if (!playing) setRun((r) => r + 1);
          }}
          className="flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-control bg-tint text-[13px] font-medium text-ink transition-colors hover:bg-tint-active xl:w-auto xl:px-4"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d={playing ? "M4 3h3v10H4zM9 3h3v10H9z" : "M5 3l8 5-8 5z"} />
          </svg>
          <span className="hidden xl:inline">{playing ? "Pause demo" : "Play demo"}</span>
        </button>
      </div>

      {/* Height. Phones: the room between the top bar and the dock. Tablets: the room under the text. Large screens: the whole screen. */}
      <div
        ref={stage}
        id="hero-stage"
        role="tabpanel"
        aria-labelledby={`hero-tab-${scene.id}`}
        className="relative h-[clamp(400px,100svh-232px,520px)] overflow-hidden [--ch:448px] [--cw:calc(100cqw-24px)] [--gap:28px] [--s:1] sm:h-[clamp(400px,100svh-540px,600px)] sm:[--ch:460px] sm:[--cw:640px] lg:h-[clamp(380px,100svh-184px,720px)]"
      >
        <div className="absolute left-1/2 top-[calc(50%-15px)] h-0 w-0" style={{ transform: "scale(var(--s))" }}>
        <div
          className="absolute h-0 w-0 transition-transform duration-[1000ms] ease-[cubic-bezier(0.65,0,0.2,1)] motion-reduce:transition-none"
          style={{
            transform: `translate(calc(${-scene.col} * (var(--cw) + var(--gap))), calc(${-(scene.row + shift(scene.col))} * (var(--ch) + var(--gap))))`,
          }}
        >
          {FILL.map(({ col, row }, i) => (
            <div key={`${col},${row}`} aria-hidden inert className="absolute h-[var(--ch)] w-[var(--cw)] opacity-30" style={at(col, row)}>
              {filler(i)}
            </div>
          ))}
          {SCENES.map((s, i) => {
            const on = i === current;
            return (
              <div
                key={s.id}
                ref={(el) => { cards.current[i] = el; }}
                inert={!on}
                onPointerDownCapture={takeOver}
                onFocusCapture={takeOver}
                className={`absolute h-[var(--ch)] w-[var(--cw)] transition-opacity duration-700 motion-reduce:transition-none ${on ? "z-10 opacity-100" : "opacity-30"}`}
                style={at(s.col, s.row)}
              >
                {on && <div aria-hidden className="absolute -inset-6 rounded-[48px] bg-ink/10 blur-2xl dark:hidden" />}
                <div className="relative h-full">
                  <s.Screen key={on ? run : "idle"} />
                </div>
                {on && playing && (
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute left-0 top-0 z-20 transition-[transform,opacity] duration-700 ease-in-out ${cursor.shown ? "opacity-100" : "opacity-0"}`}
                    style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
                  >
                    <span className={`absolute -left-3.5 -top-3.5 h-7 w-7 rounded-full bg-ink/25 transition duration-150 ${cursor.down ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
                    <svg width="20" height="22" viewBox="0 0 20 22" className={`relative drop-shadow-md transition-transform duration-100 ${cursor.down ? "scale-90" : ""}`}>
                      <path d="M2 1.500 17.500 12l-7 1.300L6.800 19.500z" strokeWidth="1.600" strokeLinejoin="round" className="fill-ink stroke-panel" />
                    </svg>
                  </span>
                )}
              </div>
            );
          })}
        </div>
        </div>

        {/* Let the wall melt into the frame at the sides. */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[5%] bg-gradient-to-r from-ground to-transparent sm:block" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[5%] bg-gradient-to-l from-ground to-transparent sm:block" />

        <p className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[34px] items-center justify-center bg-ground/90 text-[12.5px] text-ink-muted">
          {playing ? "Click in to try it yourself" : "Your turn. Try it out."}
        </p>
      </div>
    </div>
  );
}
