import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "What is useCallback?";
const B = "Dependency Array";
const C = "useCallback Changes With Its Dependency";
const D = "useCallback Without React.memo Does Nothing for Re-renders";
const E = "useMemo: Memoizing Computed Values";

export const pool: TopicPool = {
  kind: "topic",
  subject: "react",
  topicSlug: "use-callback",
  idPrefix: "react.memo",
  questions: [
    q(A, "What does useCallback(fn, deps) return?", ["The result of fn", "The same function reference across renders until deps change", "A promise", "A ref"], 1, "It memoises the function itself."),
    q(A, "Why does a function defined in a component change every render?", ["React bug", "The component body runs again, creating a new function object", "Closures", "It doesn't"], 1, "New reference each time."),
    q(A, "useCallback(fn, deps) is equivalent to...", ["useMemo(fn, deps)", "useMemo(() => fn, deps)", "useRef(fn)", "useEffect(fn, deps)"], 1, "useMemo memoises a value; here the value is the function."),
    q(A, "Does useCallback make the function run faster?", ["Yes", "No — it only keeps its identity stable", "Twice as fast", "Only async functions"], 1, "It's about reference equality."),
    q(A, "What are the two main reasons to use useCallback?", ["Styling and routing", "Passing stable callbacks to memoised children, and stable effect dependencies", "Fetching and caching", "None"], 1, "Otherwise it's usually unnecessary."),
    q(A, "Does useCallback call the function?", ["Yes, once", "No — it returns it for you to call later", "Every render", "On mount"], 1, "Unlike useMemo, which calls its factory."),
    q(A, "Does fn === prevFn hold across renders for a plain inline function?", ["Yes", "No", "Only with const", "Only in strict mode"], 1, "Each render creates a new one."),
    q(A, "Is wrapping every function in useCallback recommended?", ["Yes", "No — it adds overhead and noise when nothing depends on identity", "Required by React", "Only in production"], 1, "Use it where it pays off."),

    q(B, "What does useCallback(fn, []) do?", ["Recreates fn every render", "Keeps the first fn forever", "Never creates fn", "Throws"], 1, "Empty deps: created once."),
    q(B, "What goes in useCallback's dependency array?", ["Nothing", "Every prop or state value the function reads", "Only state setters", "Only refs"], 1, "Otherwise the function sees stale values."),
    q(B, "Do you need to list a state setter like setCount as a dependency?", ["Yes", "No — setters are stable", "Only sometimes", "Only for objects"], 1, "React guarantees their identity."),
    q(B, "What happens if you leave out a value the callback reads?", ["Nothing", "The callback keeps using a stale value from an old render", "React adds it", "It throws"], 1, "The lint rule flags this."),
    q(B, "What does useCallback(fn) (no array) do?", ["Memoises forever", "Returns a new function every render — no memoisation", "Throws", "Memoises until unmount"], 1, "Always pass an array."),
    q(B, "How do you avoid adding count as a dependency in a counter callback?", ["You can't", "Use an updater: setCount(c => c + 1)", "Use a global", "Use a ref for state"], 1, "Then [] is correct."),
    q(B, "How does React compare dependencies?", ["Deeply", "With Object.is, value by value", "By JSON", "By type"], 1, "Objects compare by reference."),

    q(C, "What does this log after one click?", ["2", "0", "undefined", "1"], 1, "The callback was created once with count 0.", `const [count, setCount] = useState(0);
const log = useCallback(() => console.log(count), []);
// click: setCount(1), then call log()`),
    q(C, "With useCallback(() => save(form), [form]), when is a new function created?", ["Every render", "Whenever form changes", "Never", "Once"], 1, "Dependencies change, function changes."),
    q(C, "A callback depends on an object recreated every render. What happens to the callback?", ["Stable", "It's recreated every render too", "It throws", "It's cached forever"], 1, "Memoise the object or depend on primitives."),
    q(C, "Why might a useEffect that depends on a function run every render?", ["Effects always run", "The function is recreated each render — useCallback can stabilise it", "Strict mode", "Missing key"], 1, "Or move the function into the effect."),
    q(C, "What does this effect do if fetchUser isn't memoised?", ["Runs once", "Runs after every render because fetchUser changes", "Never runs", "Throws"], 1, "A new function every render.", `useEffect(() => {
  fetchUser();
}, [fetchUser]);`),
    q(C, "With useCallback(handler, [id]), what happens when id goes from 1 to 2?", ["Nothing", "A new handler is created that uses id 2", "The old handler sees 2", "It throws"], 1, "That's the point of dependencies."),
    q(C, "What's often simpler than memoising a function only used inside one effect?", ["Nothing", "Define the function inside the effect", "Use a global", "Use useState"], 1, "Then it needs no dependency itself."),

    q(D, "A parent passes a useCallback'd function to a child that isn't wrapped in React.memo. Does the child skip re-renders?", ["Yes", "No — the child re-renders whenever the parent does", "Only once", "Sometimes"], 1, "Children re-render by default."),
    q(D, "What's needed for useCallback to prevent a child's re-renders?", ["Nothing else", "The child wrapped in React.memo, and all its props stable", "A key", "A ref"], 1, "memo compares props."),
    q(D, "A memoised child receives onSave (memoised) and options={{ a: 1 }}. Does it skip re-renders?", ["Yes", "No — the inline options object is new each render", "Only onSave matters", "Always"], 1, "Every prop must be stable."),
    q(D, "Does React.memo skip renders caused by the child's own state change?", ["Yes", "No", "Only with useCallback", "Only on mount"], 1, "memo only looks at props."),
    q(D, "Why can useCallback without memo make things slightly slower?", ["It can't", "It adds work (storing, comparing deps) for no benefit", "It blocks rendering", "It causes loops"], 1, "Memoisation isn't free."),
    q(D, "A memoised list item receives onToggle={() => toggle(item.id)}. What's the issue?", ["None", "A new arrow per render defeats memo — pass toggle and id separately", "Arrows can't be props", "It throws"], 1, "Or memoise per item."),
    q(D, "What's the correct pair for skipping a child's re-render with a callback prop?", ["useState + useRef", "React.memo on the child + useCallback in the parent", "useMemo + useEffect", "useContext + memo"], 1, "Both are needed."),

    q(E, "What does useMemo(() => compute(a, b), [a, b]) return?", ["A function", "The cached result of compute, recomputed only when a or b change", "A promise", "A ref"], 1, "Memoises a value."),
    q(E, "When does useMemo help?", ["Always", "For expensive calculations or keeping object/array references stable", "For every variable", "For state"], 1, "Skip it for cheap work."),
    q(E, "Does useMemo run its function during render?", ["No, after paint", "Yes, during render when dependencies change", "Only on unmount", "Only on click"], 1, "Keep it pure."),
    q(E, "Should useMemo contain side effects like fetching?", ["Yes", "No — use useEffect for side effects", "Only for GET", "Only on mount"], 1, "useMemo must be pure."),
    q(E, "What does this keep stable?", ["Nothing", "The filtered array reference until items or query change", "items", "query"], 1, "A memoised child receiving visible won't re-render needlessly.", `const visible = useMemo(
  () => items.filter(i => i.name.includes(query)),
  [items, query]
);`),
    q(E, "Is useMemo a guarantee that the value is never recomputed?", ["Yes", "No — React may discard the cache, so treat it as an optimisation", "Only in production", "Only for numbers"], 1, "Code must still work without it."),
    q(E, "What's the difference between useMemo and useCallback?", ["None", "useMemo caches a computed value; useCallback caches a function", "useCallback caches values", "useMemo is for effects"], 1, "Both take dependencies."),
    q(E, "Which is a good candidate for useMemo?", ["const total = a + b", "Sorting and filtering 10,000 rows on every keystroke", "A string literal", "A state setter"], 1, "Expensive work is worth caching."),
    q(E, "What's wrong with useMemo(() => ({ theme }), []) when theme can change?", ["Nothing", "theme is missing from deps, so the object stays stale", "It throws", "It's too slow"], 1, "Include theme."),
    q(E, "Why memoise a context provider's value object?", ["Required", "A new object each render re-renders every consumer", "Faster JSON", "For keys"], 1, "useMemo(() => ({ user, login }), [user, login])."),
    q(E, "What does useMemo return on the first render?", ["undefined", "The result of running the function", "A promise", "null"], 1, "It computes immediately."),
    q(E, "Will React 19's compiler change how often you hand-write useMemo/useCallback?", ["No", "Yes — it can memoise automatically, reducing manual use", "It removes hooks", "It bans them"], 1, "The React Compiler auto-memoises."),
    q(E, "Which hook would you use to avoid recalculating a derived chart dataset from props?", ["useState", "useMemo", "useRef", "useEffect"], 1, "Derived values, memoised."),
    q(E, "What does useMemo(() => expensive(), []) recompute when props change?", ["Always", "Never — the empty array means compute once", "On every render", "When state changes"], 1, "Add the props it uses."),
    q(E, "Is useMemo needed for a primitive like const isAdult = age >= 18?", ["Yes", "No — cheap and compared by value", "Required for booleans", "Only in classes"], 1, "Don't over-memoise."),
    q(E, "What does useMemo compare to decide whether to recompute?", ["The result", "Each dependency with Object.is", "The function body", "Render count"], 1, "Same as useEffect."),
    q(A, "Which import gives you useCallback?", ["import { useCallback } from \"react\"", "import useCallback from \"react-dom\"", "import { memo } from \"react\"", "It's global"], 0, "A named export of react."),
    q(B, "useCallback(() => onSearch(query), [query]) — what triggers a new function?", ["Every render", "A change in query", "A change in onSearch only", "Never"], 1, "onSearch should be listed too if it can change."),
    q(C, "Why can a stale callback be worse than an extra re-render?", ["It can't", "It silently uses old data, causing wrong behaviour", "It crashes", "It's slower"], 1, "Correct dependencies first, optimise second."),
    q(D, "Which tool helps you see whether memoisation is actually saving renders?", ["console.time only", "The React DevTools Profiler", "Lighthouse", "ESLint"], 1, "Measure before and after."),
    q(D, "Children render as {children} inside a memoised Layout. Will new children JSX bypass memo?", ["No", "Yes — new JSX elements are new objects each render", "Only text", "Only on mount"], 1, "children is a prop too."),
  ],
};
