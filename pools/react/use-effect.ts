import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "When Effects Run";
const B = "Dependency Array";
const C = "Cleanup Functions";
const D = "Stable Prop Runs the Effect Once";
const E = "The Missing Dependency Trap";
const F = "useRef: DOM Access and Mutable Values";
const G = "Why Your Effect Runs Twice in Development";

export const pool: TopicPool = {
  kind: "topic",
  subject: "react",
  topicSlug: "use-effect",
  idPrefix: "react.effect",
  questions: [
    q(A, "When does a useEffect callback run?", ["During render", "After React commits the render to the DOM", "Before render", "Only on unmount"], 1, "Side effects after paint (usually)."),
    q(A, "What does this log on mount?", ["effect, render", "render, effect", "effect only", "render only"], 1, "The body runs during render; the effect afterwards.", `function App() {
  console.log("render");
  useEffect(() => console.log("effect"));
  return null;
}`),
    q(A, "What is useEffect for?", ["Computing derived values", "Synchronising with external systems: subscriptions, timers, DOM APIs, network", "Rendering JSX", "Styling"], 1, "Escape hatch from rendering."),
    q(A, "Parent and child both have effects. Which runs first on mount?", ["Parent's", "Child's — effects run bottom-up", "Random", "Both at once"], 1, "Children commit first."),
    q(A, "When does useLayoutEffect run compared with useEffect?", ["After", "Before the browser paints, synchronously after DOM changes", "During render", "Never"], 1, "For measuring layout."),
    q(A, "Can an effect update state?", ["No", "Yes — but it causes another render, so guard against loops", "Only once", "Only refs"], 1, "Use dependencies carefully."),
    q(A, "Should you fetch data in the component body?", ["Yes", "No — fetching is a side effect; use an effect or a data library", "Only with await", "Only on the server"], 1, "Render must be pure."),

    q(B, "useEffect(fn) with no array runs...", ["Once", "After every render", "Never", "On unmount"], 1, "Rarely intended."),
    q(B, "useEffect(fn, []) runs...", ["Every render", "Once after mount (cleanup on unmount)", "Never", "Before render"], 1, "Mount-only."),
    q(B, "useEffect(fn, [query]) runs...", ["Every render", "After mount and whenever query changes", "Only on unmount", "Once"], 1, "Dependency-driven."),
    q(B, "How does React compare dependencies?", ["Deep equality", "Object.is for each item", "JSON.stringify", "By type"], 1, "New objects count as changed."),
    q(B, "An effect depends on options = { page: 1 } created in the body. What happens?", ["Runs once", "Runs after every render — options is a new object each time", "Never runs", "Errors"], 1, "Depend on primitives or memoise."),
    q(B, "Do you need setCount in the dependency array?", ["Yes", "No — state setters are stable", "Only in strict mode", "Only for objects"], 1, "React guarantees identity."),
    q(B, "Which lint rule warns about missing dependencies?", ["no-unused-vars", "react-hooks/exhaustive-deps", "eqeqeq", "prefer-const"], 1, "Keep it on."),

    q(C, "What does returning a function from an effect do?", ["Nothing", "Registers a cleanup run before the next effect and on unmount", "Returns data", "Cancels render"], 1, "Tidy up."),
    q(C, "What does this cleanup do?", ["Nothing", "Removes the listener so it doesn't leak or duplicate", "Adds a listener", "Throws"], 1, "Pair add with remove.", `useEffect(() => {
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}, []);`),
    q(C, "When the dependency changes from 1 to 2, what's the order?", ["New effect, then cleanup", "Cleanup for 1, then effect for 2", "Only the effect", "Only cleanup"], 1, "Old cleaned up first."),
    q(C, "What should cleanup do for a setInterval?", ["Nothing", "clearInterval(id)", "Restart it", "setTimeout"], 1, "Otherwise intervals pile up."),
    q(C, "What's a common cleanup for a fetch effect?", ["None", "Abort the request (AbortController) or set an ignore flag", "Reload", "Clear storage"], 1, "Prevents stale responses."),
    q(C, "Why can't the effect function itself be async?", ["Syntax", "It would return a Promise instead of a cleanup function", "Async is slow", "It can"], 1, "Define an async function inside."),
    q(C, "Which pattern correctly fetches in an effect?", ["useEffect(async () => {...})", "useEffect(() => { async function load() {...} load(); }, [id])", "fetch in render", "useMemo(fetch)"], 1, "Inner async function."),

    q(D, "A prop that never changes is the only dependency. How often does the effect run?", ["Every render", "Once after mount", "Never", "Twice per render"], 1, "Deps unchanged → no re-run."),
    q(D, "A parent passes userId={5} every render. Does the child's [userId] effect re-run?", ["Yes", "No — 5 equals 5", "Always", "Only in dev"], 1, "Primitives compare by value."),
    q(D, "A parent passes config={{ theme: 'dark' }} inline. Does the child's [config] effect re-run each render?", ["No", "Yes — a new object every render", "Only on mount", "Never"], 1, "Inline objects are new."),
    q(D, "How can the parent keep that config stable?", ["Use var", "Define it outside the component or wrap it in useMemo", "Use a key", "Use state setter"], 1, "Stable reference."),
    q(D, "A parent passes onSave={() => save()} inline. Effect with [onSave] runs...", ["Once", "Every parent render", "Never", "Only on click"], 1, "New function each time."),
    q(D, "Which keeps a callback prop stable?", ["useState", "useCallback in the parent", "useRef in child only", "A key"], 1, "Memoise the function."),

    q(E, "What is the missing dependency trap?", ["Too many deps", "An effect uses a value not listed in deps and keeps seeing its old value", "Deps on refs", "No effect"], 1, "Stale closure."),
    q(E, "What's wrong here?", ["Nothing", "query is used but missing from deps, so new queries aren't fetched", "fetch is wrong", "Infinite loop"], 1, "Add query to deps.", `useEffect(() => {
  fetch("/api/search?q=" + query).then(r => r.json()).then(setResults);
}, []);`),
    q(E, "Why is silencing exhaustive-deps with a comment risky?", ["It isn't", "It hides stale-value bugs", "It's slow", "It breaks builds"], 1, "Fix the root cause."),
    q(E, "An interval effect with [] deps reads count. How do you fix it without restarting the interval?", ["Add count to deps", "Use setCount(c => c + 1)", "Use var", "Use useMemo"], 1, "Updater removes the dependency."),
    q(E, "Adding a function defined in the body to deps makes the effect run every render. Fix?", ["Remove it from deps", "Move the function inside the effect or memoise it with useCallback", "Use var", "Ignore lint"], 1, "Stabilise the function."),
    q(E, "An effect needs the latest prop value but shouldn't re-run when it changes. Option?", ["Ignore lint", "Store it in a ref updated each render (or useEffectEvent when available)", "Use state", "Use key"], 1, "Read latest without re-running."),
    q(E, "Does omitting a dependency ever make the effect 'run once' safely?", ["Always", "Only if the value truly never changes; otherwise it causes stale bugs", "Never matters", "Only with refs"], 1, "Be honest with deps."),

    q(F, "What does useRef return?", ["A state tuple", "A mutable { current } object that persists across renders", "A DOM node always", "A memo"], 1, "Same object every render."),
    q(F, "Does changing ref.current re-render the component?", ["Yes", "No", "Only DOM refs", "Only in effects"], 1, "Refs are invisible to rendering."),
    q(F, "How do you focus an input after mount?", ["inputRef.focus() during render", "useEffect(() => inputRef.current.focus(), []) with <input ref={inputRef} />", "useState(focus)", "document.focus()"], 1, "The node exists after commit."),
    q(F, "When is ref.current null for a DOM ref?", ["Never", "During the first render, before React attaches the node", "After mount", "Always"], 1, "Read refs in effects or handlers."),
    q(F, "What's a non-DOM use for useRef?", ["Rendering text", "Storing a timer id or the previous value", "Replacing state for UI", "Routing"], 1, "Mutable storage."),
    q(F, "How do you track the previous value of a prop?", ["useState", "A ref updated in an effect after each render", "useMemo", "Context"], 1, "usePrevious pattern."),
    q(F, "Why shouldn't you read or write ref.current during rendering (except initialisation)?", ["It's slow", "It makes rendering impure and unpredictable", "It errors", "It's fine always"], 1, "Use it in effects/handlers."),

    q(G, "Why does an effect run twice on mount in development?", ["Bug", "React Strict Mode mounts, unmounts and remounts to reveal missing cleanup", "Two roots", "Hot reload only"], 1, "Development only."),
    q(G, "Does the double-run happen in production builds?", ["Yes", "No", "Only on mobile", "Only in Safari"], 1, "Strict Mode checks are dev-only."),
    q(G, "Your effect connects to a chat server twice in dev. Proper fix?", ["Remove Strict Mode", "Add a cleanup that disconnects", "Use a global flag", "Ignore it"], 1, "Correct cleanup makes double-run harmless."),
    q(G, "In dev, what sequence does Strict Mode run for an effect?", ["effect", "effect → cleanup → effect", "cleanup → effect", "effect → effect"], 1, "Simulates remount."),
    q(G, "A fetch runs twice in dev. Is that a problem?", ["Always", "Usually fine if you ignore/abort the first response in cleanup", "Never", "It doubles data"], 1, "Handle it with cleanup."),
    q(G, "Why is using a 'didRun' ref to skip the second run discouraged?", ["It's slow", "It hides real cleanup bugs that will appear in production (e.g. remounts)", "It errors", "It's required"], 1, "Fix cleanup instead."),
    q(G, "Which wrapper enables these dev checks?", ["<Suspense>", "<React.StrictMode>", "<Fragment>", "<Profiler>"], 1, "Usually in the app root."),
    q(G, "Does Strict Mode also double-invoke component bodies in dev?", ["No", "Yes — to detect impure renders", "Only effects", "Only classes"], 1, "Render twice, keep one result."),
    q(G, "What else can cause an effect to re-run besides Strict Mode?", ["Nothing", "Changing dependencies or the component remounting (e.g. key change)", "CSS changes", "Console logs"], 1, "Check deps and keys."),
  ],
};
