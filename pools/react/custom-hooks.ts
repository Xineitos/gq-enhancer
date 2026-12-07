import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "What are Custom Hooks?";
const B = "Each Component Gets Its Own Independent State";
const C = "Why the use Prefix Is Required";
const D = "Rules of Hooks";
const E = "useWindowSize — a GQ Pattern";

export const pool: TopicPool = {
  kind: "topic",
  subject: "react",
  topicSlug: "custom-hooks",
  idPrefix: "react.chooks",
  questions: [
    q(A, "What is a custom hook?", ["A built-in hook", "A function whose name starts with use and that calls other hooks to reuse stateful logic", "A component", "A class method"], 1, "Logic reuse."),
    q(A, "What problem do custom hooks solve?", ["Styling", "Duplicated stateful logic across components", "Routing", "Bundling"], 1, "Extract and share."),
    q(A, "Can a custom hook use useState and useEffect?", ["No", "Yes", "Only useState", "Only useEffect"], 1, "Any hooks."),
    q(A, "What does a custom hook usually return?", ["JSX", "Values and/or functions the component needs", "Nothing", "A class"], 1, "e.g. [value, setValue] or an object."),
    q(A, "What's a good name for a hook that tracks online status?", ["getOnline", "useOnlineStatus", "OnlineStatus", "online"], 1, "use + purpose."),
    q(A, "What does this hook return?", ["A number", "A boolean and a toggle function", "JSX", "Nothing"], 1, "A tiny reusable state helper.", `function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = () => setOn(o => !o);
  return [on, toggle];
}`),
    q(A, "Can custom hooks accept parameters?", ["No", "Yes — like any function", "Only one", "Only strings"], 1, "e.g. useFetch(url)."),
    q(A, "Can a custom hook call another custom hook?", ["No", "Yes", "Only once", "Only built-ins"], 1, "Hooks compose."),
    q(A, "Where do custom hooks typically live?", ["In CSS", "In their own files, e.g. hooks/useFetch.ts", "In index.html", "In the store"], 1, "Reusable modules."),
    q(A, "When is extracting a custom hook not worth it?", ["Never", "For trivial logic used once — it adds indirection", "Always", "For effects"], 1, "Extract when it helps."),

    q(B, "Two components call useCounter(). Do they share one count?", ["Yes", "No — each call has its own independent state", "Only siblings", "Only with keys"], 1, "Hooks share logic, not state."),
    q(B, "How would two components share the same state?", ["Call the same hook", "Lift state to a common parent or use context/a store", "Use a ref", "Use a key"], 1, "Custom hooks alone don't share."),
    q(B, "The same component calls useCounter() twice. How many counters exist?", ["One", "Two independent counters", "Zero", "Error"], 1, "Each call is separate."),
    q(B, "What does this render after clicking A's button once?", ["A: 1, B: 1", "A: 1, B: 0", "A: 0, B: 0", "Error"], 1, "Independent instances.", `function Counter({ label }) {
  const [n, inc] = useCounter();
  return <button onClick={inc}>{label}: {n}</button>;
}
<><Counter label="A" /><Counter label="B" /></>`),
    q(B, "A custom hook keeps a module-level variable outside the function. Is that shared?", ["No", "Yes — module variables are shared by every caller", "Only in dev", "Only in tests"], 1, "Careful with module state."),
    q(B, "Does a custom hook re-run on every render of the component using it?", ["No", "Yes — it's called during each render like the component", "Only once", "Only on mount"], 1, "It's part of render."),
    q(B, "Does state inside a custom hook persist between renders?", ["No", "Yes — React keeps it per component and call order", "Only with refs", "Only in classes"], 1, "Same as useState in a component."),
    q(B, "If a component using a custom hook unmounts, what happens to the hook's state?", ["It's kept", "It's discarded", "It's shared", "It's saved"], 1, "State lives with the component."),

    q(C, "Why must custom hook names start with use?", ["Style only", "So React's lint rules know the rules of hooks apply and can check calls", "Required at runtime", "For speed"], 1, "Tooling relies on the prefix."),
    q(C, "What happens if a hook-calling helper is named getData?", ["It won't run", "It runs, but linters won't check hook rules for it or its callers", "Error", "Faster"], 1, "Rule violations slip through."),
    q(C, "Should a function that calls no hooks be prefixed with use?", ["Yes", "No — use signals it calls hooks", "Always", "Only utilities"], 1, "Keep the signal meaningful."),
    q(C, "Is useFoo valid while usefoo is not treated as a hook by the linter?", ["Both hooks", "The convention is use followed by a capital letter", "Neither", "Only usefoo"], 1, "useOnlineStatus, not useonline."),
    q(C, "What tells a reader that a function may have state and effects?", ["Its length", "The use prefix", "Its file name", "Its return type"], 1, "Communicates intent."),
    q(C, "Can you call a custom hook from a regular JavaScript helper function?", ["Yes", "No — only from components or other hooks", "Only async helpers", "Only in tests"], 1, "Rules of hooks."),

    q(D, "Where can hooks be called?", ["Anywhere", "At the top level of function components and custom hooks", "In loops", "In class components"], 1, "Rule 1 and 2."),
    q(D, "Why can't hooks be called inside conditions?", ["Style", "React matches hook state by call order; conditions change the order", "Speed", "Syntax"], 1, "Order must be stable."),
    q(D, "What's wrong here?", ["Nothing", "useState is called conditionally", "useState is misspelled", "It's slow"], 1, "Move conditions inside the hook logic.", `function Profile({ user }) {
  if (!user) return null;
  const [tab, setTab] = useState("posts");
  // ...
}`),
    q(D, "How do you fix an early return before a hook?", ["Wrap the hook in try", "Call all hooks before any early return", "Use a class", "Remove the hook"], 1, "Hooks first, then conditions."),
    q(D, "Can hooks be called inside a for loop?", ["Yes", "No", "Only fixed-length loops", "Only in dev"], 1, "Call count must be consistent."),
    q(D, "Can hooks be called inside event handlers?", ["Yes", "No — only during rendering at top level", "Only onClick", "Only async"], 1, "Handlers run later."),
    q(D, "Can useEffect be placed inside an if block to run conditionally?", ["Yes", "No — put the condition inside the effect", "Only with []", "Only in dev"], 1, "useEffect(() => { if (x) ... })."),
    q(D, "What error does React show when hook order changes between renders?", ["None", "Rendered more/fewer hooks than during the previous render", "Syntax error", "404"], 1, "Order violation."),

    q(E, "What does a useWindowSize hook do?", ["Resizes the window", "Tracks the window's width and height and updates on resize", "Fetches data", "Sets CSS"], 1, "Classic custom hook."),
    q(E, "What does this hook need to avoid leaks?", ["Nothing", "Removing the resize listener in the effect cleanup", "A key", "useMemo"], 1, "Cleanup on unmount.", `function useWindowSize() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
  }, []);
  return size;
}`),
    q(E, "What dependency array should useWindowSize's effect use?", ["None", "[] — subscribe once on mount", "[size]", "[window]"], 1, "The handler reads window directly."),
    q(E, "What does useWindowSize return?", ["JSX", "An object (or values) with the current width and height", "A function only", "Nothing"], 1, "Components render based on it."),
    q(E, "Why might useWindowSize break during server-side rendering?", ["It doesn't", "window doesn't exist on the server — guard the initial value", "Resize events", "CSS"], 1, "typeof window check."),
    q(E, "Two components use useWindowSize. How many resize listeners are added?", ["One", "Two — one per component instance", "Zero", "Unlimited"], 1, "Each call subscribes."),
    q(E, "How could you reduce re-renders while resizing?", ["You can't", "Debounce or throttle the resize handler", "Remove state", "Use refs only"], 1, "Resize fires rapidly."),
    q(E, "Why might matchMedia be preferable to raw widths for breakpoints?", ["It isn't", "It only fires when a breakpoint changes, not on every pixel", "It's required", "It's sync"], 1, "Fewer updates."),
    q(E, "What does a component do with useWindowSize's result?", ["Mutate it", "Render differently based on width, e.g. show a mobile menu", "Store it in localStorage", "Ignore it"], 1, "Responsive logic in JS."),
    q(E, "Should CSS media queries be preferred over useWindowSize for pure styling?", ["No", "Yes — CSS handles styling without JavaScript re-renders", "Never", "Only on mobile"], 1, "Use JS only when logic needs it."),
    q(E, "What's a good test for useWindowSize?", ["Visual only", "Render it, fire a resize event and assert the returned size updates", "Snapshot only", "None"], 1, "Testing Library renderHook."),
    q(E, "What's the minimal set of hooks useWindowSize needs?", ["useRef only", "useState and useEffect", "useMemo and useCallback", "useContext"], 1, "State plus subscription."),
    q(A, "What's a typical return shape for useFetch(url)?", ["A promise", "{ data, loading, error }", "JSX", "A ref"], 1, "The component renders each state."),
    q(A, "Should a custom hook's returned functions be memoised with useCallback?", ["Never", "Often, so consumers get stable references for deps and memoised children", "Always required", "Only in classes"], 1, "Helps performance and effects."),
    q(B, "Why can a custom hook be called in many components without conflicts?", ["Global locks", "Each component instance gets its own copy of the hook's state", "It's a singleton", "It uses refs"], 1, "Per-instance state."),
    q(C, "Which name follows the custom hook convention?", ["fetchUserHook", "useUser", "UserHook", "hookUser"], 1, "Prefix with use."),
    q(D, "Can hooks be called in a function passed to useMemo?", ["Yes", "No — only at the top level of components or custom hooks", "Only useState", "Only in dev"], 1, "Callbacks don't count as top level."),
    q(E, "What does useDebounce(value, 300) typically return?", ["The value immediately", "The value, updated only after it stops changing for 300 ms", "A timer id", "A promise"], 1, "Another common custom hook."),
  ],
};
