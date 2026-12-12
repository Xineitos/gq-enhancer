import type { MasterPool, MasterSeedQuestion, SeedQuestion } from "../types";

const m = (topic: string, section: string, subject?: string) =>
  (question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): MasterSeedQuestion =>
    ({ topic, section, question, options, correct, explanation, ...(subject ? { subject } : {}), ...(code ? { code } : {}) });

const RE = m("rendering-tracing", "JSX & Rendering", "react");
const SH = m("state-and-core-hooks", "State & Core Hooks");
const EV = m("event-handling", "Event Handling", "react");
const PF = m("use-callback", "Performance Optimization", "react");
const CX = m("context-providers", "Context & Refs", "react");
const EB = m("error-boundaries-and-custom-hooks", "Error Boundaries & Custom Hooks");

export const pool: MasterPool = {
  kind: "master",
  pathId: "full-stack-engineer",
  domain: "react",
  idPrefix: "fs.m.react",
  questions: [
    RE("What is a component in React?", ["A CSS class bundled with markup", "A function returning JSX for UI", "An HTML file loaded by React", "A table of data React renders"], 1, "Components compose into a tree."),
    RE("Which attribute name sets a CSS class in JSX?", ["class", "className", "cssClass", "styleClass"], 1, "class is a reserved word in JS."),
    RE("How do you pass inline styles in JSX?", ["style=\"color: red\"", "style={{ color: \"red\" }}", "css={color: red}", "styles=\"red\""], 1, "An object with camelCase properties."),
    RE("What renders for {null}?", ["\"null\"", "Nothing", "0", "An error"], 1, "null renders nothing."),
    RE("What renders for {0 && <Badge />}?", ["Nothing", "0", "<Badge />", "false"], 1, "0 is rendered as text."),
    RE("Why do list items need a key?", ["So CSS can target each item", "So React can match items", "So screen readers count them", "Only as optional decoration"], 1, "Use a stable unique id."),
    RE("Why is the array index a risky key for reorderable lists?", ["It's slow to compare indexes", "State can stick to the wrong item", "React doesn't allow index keys", "It throws a key warning error"], 1, "Keys should identify the item."),
    RE("How many times does the function body of App run after one click that calls setA(1) and setB(2)?", ["0", "1", "2", "3"], 1, "Batched into one re-render."),
    RE("When a component re-renders, do all its children re-render by default?", ["No", "Yes", "Only the first", "Only memoised ones"], 1, "Unless memoised with stable props."),
    RE("What is a fragment (<>...</>) for?", ["Styling a group of elements", "Grouping with no extra DOM node", "Lazy loading a set of children", "Catching errors in its children"], 1, "React.Fragment."),
    RE("What does this render?", ["Hello, Guest", "Hello, Ana", "Hello, ", "Error"], 1, "The name prop is passed.", `function Greet({ name = "Guest" }) { return <p>Hello, {name}</p>; }
<Greet name="Ana" />`),
    RE("Can a child component change its props?", ["Yes — props are mutable", "No — props are read-only", "Only string props", "Only inside effects"], 1, "Ask the parent via a callback."),
    RE("What triggers a re-render?", ["Changing a local let variable in the body", "State, a parent render, or context", "Reading a prop's value during render", "Calling console.log inside the component"], 1, "Those three."),
    RE("Does a re-render always change the DOM?", ["Yes — every time", "No — only diffs commit", "Only on mount", "Only for lists"], 1, "Reconciliation."),
    RE("What does React.memo(Child) skip?", ["Every render of the child", "Renders with equal props", "Its own state updates", "Context-driven updates"], 1, "Props-only comparison."),
    RE("What does this render after clicking once?", ["0", "1", "2", "3"], 1, "Three calls with the same snapshot n = 0 set n to 1.", `const [n, setN] = useState(0);
<button onClick={() => { setN(n + 1); setN(n + 1); setN(n + 1); }}>{n}</button>`),
    RE("What is the 'commit' phase?", ["Saving work to git", "Applying changes to the DOM", "Calling component functions", "Fetching component data"], 1, "After render calculates changes."),
    RE("Why must components be pure during render?", ["So CSS applies correctly", "React may re-run or skip renders", "So pages rank for SEO", "It's optional in practice"], 1, "Side effects go in effects or handlers."),
    RE("What does changing a component's key do?", ["Re-renders it", "Remounts it with fresh state", "Nothing", "Deletes it permanently"], 1, "New identity."),
    RE("How do you render a list of names?", ["names.forEach(n => <li>{n}</li>)", "names.map(n => <li key={n}>{n}</li>)", "for (n of names) <li/>", "<li repeat={names} />"], 1, "map returns an array of elements."),
    RE("What does {\"5\" + 1} render?", ["6", "51", "Nothing", "Error"], 1, "Normal JavaScript string concatenation."),

    SH("What is the initial value of count in const [count, setCount] = useState(10);?", ["0", "10", "undefined", "null"], 1, "The argument is the initial state."),
    SH("What is the safest way to increment based on the previous value?", ["setCount(count + 1)", "setCount(c => c + 1)", "count++", "setCount(++count)"], 1, "Updater function."),
    SH("Which correctly updates an object in state?", ["state.x = 1, then re-render", "setState({ ...state, x: 1 })", "setState(state) after editing", "state = { ...state, x: 1 }"], 1, "New object."),
    SH("Which correctly removes the last array item in state?", ["items.pop()", "setItems(items.slice(0, -1))", "delete items[items.length - 1]", "items.length--"], 1, "slice returns a copy."),
    SH("When does useEffect(fn, [a]) re-run?", ["Every render", "When a changes", "Never", "Only on unmount"], 1, "Dependency-driven."),
    SH("When does an effect's cleanup run?", ["Never — React handles it", "Before re-runs and on unmount", "Before the first render", "Only after an error"], 1, "Keeps resources tidy."),
    SH("What does useEffect(() => { document.title = name; }, [name]) do?", ["Nothing — effects can't touch the document", "Updates the title as name changes", "Sets name from the current page title", "Runs once on mount, then never again"], 1, "Syncing with an external system."),
    SH("What's the infinite loop here?", ["None — it's a normal fetch-on-mount effect", "No deps: render → effect → render forever", "fetch is too slow to be called inside effects", "useState is called with the wrong initial value"], 1, "Add a dependency array.", `useEffect(() => {
  setData(compute());
});`),
    SH("How do you run async code in an effect?", ["useEffect(async () => ...) directly", "Define an async function inside, then call it", "await at the top of the component body", "You can't run async code in effects"], 1, "The effect must not return a promise."),
    SH("What does useRef give you?", ["State that triggers re-renders", "A mutable ref.current kept across renders", "A context value for the subtree", "A memoised value from the last render"], 1, "Also used for DOM nodes."),
    SH("Where must hooks be called?", ["Inside loops, per item", "At the top level only", "Inside if conditions", "In any regular function"], 1, "Rules of hooks."),
    SH("What does useState(() => readStorage()) do?", ["Calls readStorage every render", "Calls it only for the first value", "Never calls readStorage at all", "Stores the function as state"], 1, "Lazy initialiser."),
    SH("A parent and child both need the same value that changes. Where should the state live?", ["In the child, synced up", "In the parent, passed down", "A copy in both", "In a shared ref"], 1, "Lift state up."),
    SH("Why is fullName = first + \" \" + last better computed in render than stored in state?", ["It isn't — state is better", "No redundant state to go out of sync", "It's faster to type out", "React requires derived values"], 1, "Derive, don't duplicate."),
    SH("In development Strict Mode, why do effects mount, unmount and mount again?", ["A bug", "To surface missing cleanup", "Production behaviour", "Hot reload"], 1, "Development only."),
    SH("What does this effect need to avoid a memory leak?", ["Nothing more — it's fine", "A cleanup removing the listener", "A key on the component", "window in the deps array"], 1, "Return () => window.removeEventListener(...).", `useEffect(() => {
  window.addEventListener("scroll", onScroll);
}, []);`),
    SH("How do you avoid setting state from a stale fetch after the userId changes?", ["Ignore it — it's harmless", "An ignore flag or AbortController", "Fetch twice and keep the last", "Store the userId in a global"], 1, "Prevents race conditions."),
    SH("Does updating ref.current update the UI?", ["Yes", "No", "Only for numbers", "Only in effects"], 1, "Use state for visible values."),
    SH("What does useEffect without a dependency array do?", ["Runs once", "Runs after every render", "Never runs", "Runs before render"], 1, "Rarely what you want."),
    SH("Why might an effect run more often than expected when it depends on an object prop?", ["It doesn't — objects are stable", "A new object each render looks changed", "Effects ignore object dependencies", "Strict Mode re-runs object effects"], 1, "Depend on primitives or memoise."),
    SH("What does setItems(prev => [...prev, item]) guarantee?", ["Nothing — it's the same as setItems", "It appends to the latest queued state", "It keeps the items sorted", "It makes the update synchronous"], 1, "Updater form."),

    EV("What's wrong with <button onClick={save()}>?", ["Nothing — it's the usual way", "save runs at render, not on click", "It's a syntax error", "It's slow to bind"], 1, "Pass save, or () => save()."),
    EV("What does e.preventDefault() in onSubmit stop?", ["The handler running", "The page reload on submit", "The event bubbling", "Typing in inputs"], 1, "Handle submission in JS."),
    EV("What does e.stopPropagation() stop?", ["The default action", "Bubbling to parents", "The handler running", "Rendering"], 1, "Different from preventDefault."),
    EV("A click on a nested button triggers its handler and its parent div's handler. Why?", ["A bug", "Event bubbling", "Double rendering", "Strict mode"], 1, "Events bubble up."),
    EV("How do you read the typed value in onChange?", ["e.value", "e.target.value", "e.key", "this.value"], 1, "target is the input."),
    EV("What makes an input controlled?", ["A ref on it", "value + onChange", "defaultValue", "A name"], 1, "React owns the value."),
    EV("What's the initial-value prop for an uncontrolled input?", ["value", "defaultValue", "initial", "placeholder"], 1, "The DOM owns the value afterwards."),
    EV("How does a child notify its parent of a selection?", ["It changes parent state directly", "It calls a callback prop like onSelect", "It writes to a shared global", "It can't — data only flows down"], 1, "Events go up through callbacks."),
    EV("What does onClick={() => remove(item.id)} achieve?", ["Removes it right away on render", "Calls remove(id) when clicked", "Nothing — the arrow is unused", "It's a syntax error"], 1, "An arrow to pass arguments."),
    EV("Which property tells you which key was pressed in onKeyDown?", ["e.code only", "e.key", "e.which only", "e.target"], 1, "e.g. \"Enter\"."),
    EV("A form has <input value={email} /> with no onChange. What happens when typing?", ["It updates as normal", "Nothing — it's read-only", "The app crashes", "It goes uncontrolled"], 1, "Add onChange."),
    EV("What's the difference between e.target and e.currentTarget?", ["None — they're the same", "target started it; currentTarget handles it", "currentTarget started it; target handles it", "Both always point at window"], 1, "They differ during bubbling."),
    EV("What does onSubmit on a <form> also handle?", ["Only button clicks", "Pressing Enter in a field", "Only mouse events", "Nothing"], 1, "Better than onClick on the button."),
    EV("How do you handle many inputs with one handler?", ["You can't — one handler each", "Name each; update state[e.target.name]", "Use refs on every input instead", "Merge them into a single input"], 1, "Computed property names."),
    EV("What does a checkbox's e.target.checked contain?", ["\"on\"", "A boolean", "The label", "undefined"], 1, "Use checked, not value."),
    EV("Why name handler props onX and functions handleX?", ["React requires that naming to wire events", "It separates props from implementations", "It makes the handlers run faster in React", "TypeScript needs it to infer event types"], 1, "<Form onSubmit={handleSubmit} />."),
    EV("How do you stop a link from navigating in React?", ["return false from the handler", "e.preventDefault() in onClick", "Set href=\"\" on the link", "Call e.stopPropagation()"], 1, "Returning false doesn't work in React."),
    EV("What does this show after typing \"hi\"?", ["hi", "2", "Nothing", "Error"], 1, "It renders the length of the text.", `const [text, setText] = useState("");
<>
  <input value={text} onChange={e => setText(e.target.value)} />
  <span>{text.length}</span>
</>`),

    PF("What does useCallback keep stable?", ["A computed value", "A function's identity", "A state value", "A DOM node"], 1, "Until dependencies change."),
    PF("What does useMemo keep stable?", ["A function only", "A computed value", "A state value", "The props"], 1, "Recomputes when deps change."),
    PF("Does useCallback alone stop a child from re-rendering?", ["Yes — it's enough", "No — it also needs React.memo", "Only for string props", "Always, with any child"], 1, "Both are required."),
    PF("What does React.memo compare?", ["The state", "Props, shallowly", "The context", "The refs"], 1, "Object.is per prop."),
    PF("When is useMemo worth it?", ["For every variable declared in render", "Costly work or stable memo props", "For storing values instead of state", "Never — memoising is always slower"], 1, "Don't over-memoise."),
    PF("What happens if a memoised callback omits a dependency it reads?", ["Nothing", "It uses a stale value", "React fixes it", "It throws"], 1, "Include every value used."),
    PF("Which needs memoising to keep a memoised child from re-rendering: items={list.filter(...)}?", ["Nothing — arrays compare by value", "The filtered array, via useMemo", "The child, wrapped in useCallback", "The key prop on the memoised child"], 1, "filter creates a new array each render."),
    PF("Which tool shows which components re-rendered and why?", ["ESLint", "React DevTools Profiler", "npm audit", "Lighthouse only"], 1, "Measure before optimising."),
    PF("What does lazy loading a route component with React.lazy improve?", ["State management", "Initial bundle size and load", "SEO, and nothing else", "Event handling speed"], 1, "Code splitting with Suspense."),
    PF("What does a stable key on list items help with?", ["Consistent styling", "Avoiding needless remounts", "Sorting the items", "Security of the data"], 1, "React reuses matching items."),
    PF("Why can rendering 10,000 rows be slow, and what helps?", ["It can't be slow — React is fast", "Too many nodes — virtualise the list", "Add more state to each row", "Wrap the list in a context"], 1, "e.g. react-window."),
    PF("What does useCallback(fn, []) do if fn reads props?", ["It always reads fresh props", "It keeps the first render's props", "It throws a stale-props error", "It's re-created every render"], 1, "Add those props as deps."),
    PF("What's the cost of memoising everything?", ["None — memoisation is completely free", "Memory, comparisons and complexity", "It always introduces subtle bugs", "Slower network calls for the page"], 1, "Optimise where it matters."),
    PF("Which hook defers a non-urgent update, like filtering a big list while typing?", ["useRef for the query", "useDeferredValue/useTransition", "useLayoutEffect for typing", "useId for each list item"], 1, "Keeps typing responsive."),
    PF("A memoised child gets onClick={handleClick} where handleClick is a plain function in the parent. Does it re-render when the parent does?", ["No — React.memo stops the re-render", "Yes — handleClick is new each render", "Only the first time the parent renders", "Only when the button is actually clicked"], 1, "useCallback fixes it."),
    PF("What does this memo comparison do?", ["Always re-renders the item", "Re-renders only on id change", "Never renders after mount", "Throws on the first update"], 1, "Return true to skip.", `export default React.memo(Row, (prev, next) => prev.item.id === next.item.id);`),
    PF("What does useMemo(() => new Date(), []) give on later renders?", ["A fresh date each render", "The same Date from mount", "undefined", "It throws an error"], 1, "Computed once."),
    PF("Is a re-render that produces the same output always a performance problem?", ["Yes — always eliminate them", "No — optimise measured slowness", "Always, on every single render", "Only on low-end mobile devices"], 1, "Profile first."),
    PF("What does code splitting reduce?", ["How often components re-render", "Up-front JavaScript", "The size of component state", "Only the CSS that's loaded"], 1, "Load code when needed."),
    PF("What does useTransition return?", ["A deferred value", "[isPending, startTransition]", "A ref to the transition", "A promise that resolves"], 1, "Mark updates as non-urgent."),
    PF("Which is the better fix for a child re-rendering because of style={{ margin: 8 }}?", ["Remove the child entirely", "Hoist the object to a constant", "Give the child a key", "Pass the style via context"], 1, "A constant is created once."),

    CX("What problem does context solve?", ["Slow renders", "Prop drilling", "Routing", "Fetching"], 1, "Share data deeply."),
    CX("What does useContext(AuthContext) return?", ["The Provider", "The nearest Provider's value", "Always the default value", "A setter function"], 1, "Or the default if there's no Provider."),
    CX("When is the createContext default value used?", ["Always, on every read", "With no Provider above", "When the value is null", "Never at all"], 1, "A fallback."),
    CX("What re-renders when a Provider's value changes?", ["Nothing", "Every consumer of it", "Only the Provider", "The whole app"], 1, "Even memoised ones."),
    CX("Why memoise a Provider's object value?", ["React requires memoised values", "New objects re-render consumers", "It keeps the value more secure", "It helps the page's SEO"], 1, "useMemo it."),
    CX("Which nested Provider value wins?", ["The outermost", "The nearest", "Merged", "The default"], 1, "Inner overrides outer."),
    CX("How do consumers update shared context state?", ["Mutate the value", "Call a setter from the value", "Recreate the context", "Write to a ref"], 1, "State lives in the Provider."),
    CX("Is context a good fit for state that changes every keystroke and is used by one component?", ["Yes", "No — keep it local", "Required", "Only for forms"], 1, "Context re-renders all consumers."),
    CX("What does a useRef attached to <input ref={ref} /> hold after mount?", ["null, until clicked", "The input element", "The input's value", "A copy of the node"], 1, "ref.current is the node."),
    CX("Which is a common use of refs?", ["Rendering lists", "Focusing or measuring", "Global state", "Routing"], 1, "Imperative DOM access."),
    CX("How do you pass a ref through a custom component in React 18?", ["Just ref", "forwardRef", "useContext", "props.dom"], 1, "React 19 accepts ref as a normal prop."),
    CX("What does splitting a context into state and dispatch contexts achieve?", ["Nothing — it's purely organisational", "Dispatch-only users skip state renders", "A smaller bundle, as contexts are split", "Better security for the dispatch function"], 1, "dispatch is stable."),
    CX("What does a custom useAuth() hook typically do?", ["Logs the user in on first render", "Reads AuthContext; throws outside it", "Creates and renders an AuthProvider", "Fetches the current user's profile"], 1, "Clear errors, simple API."),
    CX("Does React.memo prevent a re-render caused by a context change?", ["Yes", "No", "Only with useCallback", "Only in production"], 1, "Context changes bypass memo."),
    CX("Where is createContext usually called?", ["Inside a component", "At module level", "In an effect", "In JSX"], 1, "Created once."),
    CX("What does this render?", ["en", "fr", "undefined", "Nothing"], 1, "The Provider's value overrides the default.", `const Lang = createContext("en");
<Lang.Provider value="fr"><Label /></Lang.Provider> // Label shows useContext(Lang)`),
    CX("Can a component read two different contexts?", ["No — one per component", "Yes, two useContext calls", "Only one per file", "Only in classes"], 1, "Each is independent."),
    CX("Does changing a ref's value notify context consumers?", ["Yes", "No", "Only DOM refs", "Only in effects"], 1, "Refs never trigger renders."),
    CX("What is prop drilling's main cost?", ["Slower renders across the tree", "Middle components pass unused props", "Higher memory use for each prop", "Security risks from exposed props"], 1, "Harder to maintain."),
    CX("What's an alternative to context for avoiding drilling?", ["Global variables", "Composition via children", "localStorage", "Refs"], 1, "Often simpler."),
    CX("What does useImperativeHandle let a component do?", ["Read a context value without useContext", "Shape what the parent's ref sees", "Fetch data before the first mount", "Memoise its values between renders"], 1, "Expose methods like focus()."),

    EB("What does an error boundary catch?", ["All errors", "Child render errors", "Network errors", "Handler errors"], 1, "Render-phase errors."),
    EB("Which errors does an error boundary NOT catch?", ["Render errors", "Handler and async errors", "Lifecycle errors", "Constructor errors"], 1, "Use try/catch there."),
    EB("How is an error boundary implemented in plain React?", ["As a hook, useErrorBoundary", "A class with getDerivedStateFromError", "As a context Provider at the root", "As a ref attached to the children"], 1, "No hook API."),
    EB("What does getDerivedStateFromError return?", ["JSX for the fallback", "New state, e.g. hasError", "A promise", "Nothing"], 1, "Then render shows a fallback."),
    EB("Where should errors be logged?", ["getDerivedStateFromError", "componentDidCatch", "render", "constructor"], 1, "Side effects are allowed there."),
    EB("Why wrap separate widgets in their own boundaries?", ["For consistent styling", "Failures stay contained", "For better performance", "React requires one each"], 1, "Contain failures."),
    EB("What does a custom hook share between components?", ["The same state", "Logic, not state", "DOM nodes", "Props"], 1, "Not shared state."),
    EB("Why must custom hook names start with use?", ["Style only", "So tooling checks hook rules", "React won't run it otherwise", "It makes it faster"], 1, "Lint rules rely on it."),
    EB("What does a useFetch(url) hook typically return?", ["JSX for each state", "{ data, loading, error }", "A promise for the data", "A ref holding the data"], 1, "The component renders each state."),
    EB("A custom hook adds an event listener. What must it also do?", ["Nothing more", "Remove it in cleanup", "Throw on unmount", "Use context"], 1, "Avoid leaks."),
    EB("Can a custom hook be called inside a condition?", ["Yes, any time", "No — hook rules apply", "Only once", "Only in effects"], 1, "Top level only."),
    EB("How can an async error be shown by an error boundary?", ["It can't at all", "Save it in state, throw in render", "Log it with console.error", "Reload the page"], 1, "Rendering then throws."),
    EB("What does useLocalStorage(key, initial) typically return?", ["A string read from storage", "[value, setValue], synced", "A promise for the value", "A ref to the storage key"], 1, "Mirrors useState."),
    EB("What should a fallback UI include?", ["The full stack trace", "A friendly message and retry", "Nothing — an empty box", "The raw error object"], 1, "Help users recover."),
    EB("Two components call useToggle(). Toggling one affects the other?", ["Yes", "No", "Only siblings", "Only with keys"], 1, "Independent state."),
    EB("A useInterval hook forgets clearInterval. What happens on unmount?", ["It stops by itself", "It keeps running", "It throws", "It restarts"], 1, "Leak."),
    EB("What does this hook return?", ["A number of seconds", "A boolean tracking online status", "A promise for the status", "Nothing at all"], 1, "Online status with listeners and cleanup.", `function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  return online;
}`),
    EB("Does an error boundary catch an error thrown by itself?", ["Yes — any error", "No — only its children's", "Only during render", "Only in development"], 1, "A parent boundary must catch it."),
  ],
};
