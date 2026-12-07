import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Stale State Problem";
const B = "The Functional Updater Pattern";
const C = "When to Use Functional Updates";
const D = "Lazy Initial State";

export const pool: TopicPool = {
  kind: "topic",
  subject: "react",
  topicSlug: "functional-state",
  idPrefix: "react.fstate",
  questions: [
    q(A, "What is 'stale state'?", ["Deleted state", "A handler or callback using a state value from an earlier render", "State in localStorage", "Unused state"], 1, "Closures capture a render's values."),
    q(A, "What is count after one click?", ["3", "1", "0", "2"], 1, "Each call sees count = 0 from this render.", `const [count, setCount] = useState(0);
const handle = () => {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
};`),
    q(A, "Why doesn't setCount(count + 1) update count immediately?", ["It's async network", "State updates are scheduled; count is a constant for the current render", "Bug", "It does"], 1, "New value arrives next render."),
    q(A, "What does this log when clicked with count = 4?", ["5", "4", "undefined", "0"], 1, "The log runs before the re-render.", `const handle = () => {
  setCount(count + 1);
  console.log(count);
};`),
    q(A, "A setInterval inside useEffect(..., []) calls setCount(count + 1). What happens?", ["Counts up forever", "count goes to 1 and stays — the interval keeps using count = 0", "Errors", "Counts by 2"], 1, "Stale closure."),
    q(A, "A setTimeout of 2s calls setCount(count + 1). You click 3 times quickly. Final count?", ["3", "1", "0", "2"], 1, "All three timeouts captured count = 0."),
    q(A, "Why do closures cause stale state?", ["Garbage collection", "Each render's functions remember the variables from that render", "Strict mode", "Context"], 1, "Renders are snapshots."),
    q(A, "Is stale state a bug in React?", ["Yes", "No — it's how JavaScript closures and render snapshots work", "Only in React 17", "Only in dev"], 1, "Use updaters or refs."),
    q(A, "Which hook can hold the latest value for use in a long-lived callback without re-rendering?", ["useState", "useRef", "useMemo", "useId"], 1, "ref.current always reads the latest."),
    q(A, "What does React batch in event handlers?", ["Nothing", "Multiple state updates into a single re-render", "Network calls", "Effects"], 1, "Automatic batching."),
    q(A, "In React 18, are updates inside setTimeout and promises batched too?", ["No", "Yes — automatic batching applies everywhere", "Only in classes", "Only in dev"], 1, "Before 18 only event handlers batched."),
    q(A, "An async handler awaits fetch, then calls setTotal(total + amount). Risk?", ["None", "total may be stale if it changed while awaiting", "fetch fails", "Infinite loop"], 1, "Use setTotal(t => t + amount)."),
    q(A, "Which change fixes stale state in a counter interval?", ["Add count to deps and recreate the interval every tick only", "setCount(c => c + 1)", "Use var", "Remove useEffect"], 1, "The updater is the simplest fix."),

    q(B, "What does setCount(c => c + 1) do?", ["Sets count to a function", "Passes an updater that receives the latest pending state and returns the next", "Errors", "Resets count"], 1, "Functional update."),
    q(B, "What is count after one click?", ["1", "3", "0", "2"], 1, "Each updater receives the result of the previous one.", `const handle = () => {
  setCount(c => c + 1);
  setCount(c => c + 1);
  setCount(c => c + 1);
};`),
    q(B, "What is count after this, starting at 0?", ["1", "6", "5", "0"], 1, "Replace with 5, then the updater adds 1.", `setCount(5);
setCount(c => c + 1);`),
    q(B, "What is count after this, starting at 0?", ["1", "5", "6", "0"], 1, "The plain value replaces whatever came before.", `setCount(c => c + 1);
setCount(5);`),
    q(B, "What's the conventional name for the updater argument?", ["Anything — often a short form like c, prev or the first letter", "Must be prevState", "Must be state", "Must be value"], 0, "Name is up to you."),
    q(B, "Should updater functions have side effects?", ["Yes", "No — keep them pure; React may call them twice in Strict Mode", "Only fetch", "Only logging"], 1, "Pure functions."),
    q(B, "How do you toggle a boolean safely?", ["setOpen(!open)", "setOpen(o => !o)", "open = !open", "setOpen(toggle)"], 1, "Avoids stale value in rapid toggles."),
    q(B, "How do you append to an array state with an updater?", ["items.push(x)", "setItems(prev => [...prev, x])", "setItems(push(x))", "setItems(prev.push(x))"], 1, "New array."),
    q(B, "How do you update one field of an object with an updater?", ["prev.name = n", "setUser(prev => ({ ...prev, name: n }))", "setUser({ name: n })", "setUser.name(n)"], 1, "Spread then override."),
    q(B, "When does React run updater functions?", ["Immediately on call", "During the next render, in order, against the latest state", "Never", "On unmount"], 1, "Queued updates."),
    q(B, "Does useReducer's dispatch avoid stale state similarly?", ["No", "Yes — the reducer always receives the latest state", "Only for numbers", "Only in classes"], 1, "Reducer gets current state."),
    q(B, "What's wrong with setItems(prev => { prev.push(x); return prev; })?", ["Nothing", "It mutates and returns the same array, so React may not re-render", "Syntax error", "It's slow"], 1, "Return a new array."),

    q(C, "When should you use a functional update?", ["Always", "When the next state depends on the previous state", "Never", "Only for strings"], 1, "Counters, toggles, appends."),
    q(C, "Is a functional update needed for setName(e.target.value)?", ["Yes", "No — the new value doesn't depend on the previous one", "Always", "Only in forms"], 1, "Plain values are fine."),
    q(C, "Is a functional update needed for setCount(count + 1) in a single click handler?", ["It works, but the updater is safer if more updates or async code are added", "Always required", "Never allowed", "Errors"], 0, "Safer habit."),
    q(C, "Why do functional updates help with useCallback dependency arrays?", ["They don't", "The callback no longer reads state, so it doesn't need state in its deps", "They add deps", "They memoise state"], 1, "Stable callbacks."),
    q(C, "Which callback can safely use an empty dependency array?", ["() => setCount(count + 1)", "() => setCount(c => c + 1)", "() => console.log(count)", "() => setCount(count)"], 1, "No state read."),
    q(C, "A WebSocket handler registered once updates a message list. Which form should it use?", ["setMessages([...messages, m])", "setMessages(prev => [...prev, m])", "messages.push(m)", "Either"], 1, "Long-lived handler."),
    q(C, "A 'like' button can be clicked many times quickly. Which update is correct?", ["setLikes(likes + 1)", "setLikes(l => l + 1)", "likes++", "setLikes(1)"], 1, "Every click counts."),
    q(C, "Is the updater form needed when resetting to a constant, e.g. setCount(0)?", ["Yes", "No", "Only in effects", "Only in classes"], 1, "Doesn't depend on previous state."),
    q(C, "Two different state variables depend on each other. What's often cleaner?", ["Many updaters", "useReducer, or a single state object", "Refs", "Context"], 1, "Keep related state together."),
    q(C, "Does the updater form fix stale props inside a closure?", ["Yes", "No — it only gives the latest state; props still need deps or refs", "Always", "Only for numbers"], 1, "State only."),
    q(C, "Inside an effect with [] deps, you need the latest count for logging. Best tool?", ["setCount updater", "A ref synced to count", "useMemo", "Context"], 1, "Reading, not updating."),
    q(C, "What does a functional update guarantee for queued updates?", ["Nothing", "Each sees the result of all earlier queued updates", "Random order", "Only the last runs"], 1, "Sequential application."),

    q(D, "What does useState(expensiveCompute()) do on every render?", ["Runs once", "Calls expensiveCompute every render, even though only the first result is used", "Never runs", "Caches"], 1, "Wasted work."),
    q(D, "What does useState(() => expensiveCompute()) do?", ["Runs every render", "Runs the initializer only on the first render", "Stores the function", "Errors"], 1, "Lazy initial state."),
    q(D, "What's a typical use of lazy initial state?", ["Fetching data", "Reading and parsing localStorage once", "Event handlers", "Rendering"], 1, "e.g. JSON.parse(localStorage...)."),
    q(D, "What's the difference between useState(fn) and useState(fn())?", ["None", "useState(fn) calls fn once lazily; useState(fn()) calls it every render", "fn() is lazy", "Both error"], 1, "Pass the function, don't call it."),
    q(D, "What happens with useState(myFunction) when you want to store a function as state?", ["Stores it", "React calls it as an initializer — wrap it: useState(() => myFunction)", "Errors", "Stores undefined"], 1, "Functions are treated as initializers."),
    q(D, "Does changing a prop later change state initialised from it with useState(prop)?", ["Yes", "No — the initial value is only used on the first render", "Only with lazy init", "Always"], 1, "Use a key to reset, or derive instead."),
    q(D, "How do you reset a component's state when an id prop changes?", ["useState(id)", "Render it with key={id} so it remounts", "Call setState in render", "Use a ref"], 1, "Key resets state."),
    q(D, "Is the lazy initializer called again after a re-render?", ["Yes", "No — only on mount (twice in Strict Mode dev)", "On every state change", "On unmount"], 1, "Mount only."),
    q(D, "Should a lazy initializer read from window during SSR?", ["Yes", "Be careful — window doesn't exist on the server", "Always", "It's required"], 1, "Guard or use an effect."),
    q(D, "Which is correct for initialising a 1,000-item array from a function?", ["useState(buildItems())", "useState(buildItems)", "useState([buildItems])", "useRef(buildItems())"], 1, "Pass the function reference (or an arrow)."),
    q(D, "Does useReducer support lazy initialisation too?", ["No", "Yes — a third init argument: useReducer(reducer, arg, init)", "Only in classes", "Only for arrays"], 1, "Same idea."),
    q(D, "What's the benefit of lazy initial state for performance?", ["None", "Avoids recomputing an expensive value on every render", "Fewer renders", "Smaller bundle"], 1, "Only the first result is kept anyway."),
    q(D, "Which line uses lazy initial state correctly?", ["useState(JSON.parse(localStorage.getItem(\"cart\")))", "useState(() => JSON.parse(localStorage.getItem(\"cart\") ?? \"[]\"))", "useState(localStorage)", "useRef(localStorage)"], 1, "Parse only on mount."),
  ],
};
