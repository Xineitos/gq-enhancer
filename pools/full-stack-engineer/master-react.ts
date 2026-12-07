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
    RE("What is a component in React?", ["A CSS class", "A function that returns JSX describing UI", "An HTML file", "A database table"], 1, "Components compose into a tree."),
    RE("Which attribute name sets a CSS class in JSX?", ["class", "className", "cssClass", "styleClass"], 1, "class is a reserved word in JS."),
    RE("How do you pass inline styles in JSX?", ["style=\"color: red\"", "style={{ color: \"red\" }}", "css={color: red}", "styles=\"red\""], 1, "An object with camelCase properties."),
    RE("What renders for {null}?", ["\"null\"", "Nothing", "0", "An error"], 1, "null renders nothing."),
    RE("What renders for {0 && <Badge />}?", ["Nothing", "0", "<Badge />", "false"], 1, "0 is rendered as text."),
    RE("Why do list items need a key?", ["For CSS", "So React can match items between renders", "For accessibility", "It's optional decoration"], 1, "Use a stable unique id."),
    RE("Why is the array index a risky key for reorderable lists?", ["It's slow", "Items can get the wrong state when order changes", "It's not allowed", "It causes errors"], 1, "Keys should identify the item."),
    RE("How many times does the function body of App run after one click that calls setA(1) and setB(2)?", ["0", "1", "2", "3"], 1, "Batched into one re-render."),
    RE("When a component re-renders, do all its children re-render by default?", ["No", "Yes", "Only the first", "Only memoised ones"], 1, "Unless memoised with stable props."),
    RE("What is a fragment (<>...</>) for?", ["Styling", "Grouping elements without adding an extra DOM node", "Lazy loading", "Error handling"], 1, "React.Fragment."),
    RE("What does this render?", ["Hello, Guest", "Hello, Ana", "Hello, ", "Error"], 1, "The name prop is passed.", `function Greet({ name = "Guest" }) { return <p>Hello, {name}</p>; }
<Greet name="Ana" />`),
    RE("Can a child component change its props?", ["Yes", "No — props are read-only", "Only strings", "Only in effects"], 1, "Ask the parent via a callback."),
    RE("What triggers a re-render?", ["Changing a local variable", "A state update, a parent re-render or a context change", "Reading a prop", "console.log"], 1, "Those three."),
    RE("Does a re-render always change the DOM?", ["Yes", "No — only differences are committed", "Only on mount", "Only for lists"], 1, "Reconciliation."),
    RE("What does React.memo(Child) skip?", ["All renders", "Re-renders when props are shallowly equal", "State updates", "Context updates"], 1, "Props-only comparison."),
    RE("What does this render after clicking once?", ["0", "1", "2", "3"], 1, "Three calls with the same snapshot n = 0 set n to 1.", `const [n, setN] = useState(0);
<button onClick={() => { setN(n + 1); setN(n + 1); setN(n + 1); }}>{n}</button>`),
    RE("What is the 'commit' phase?", ["Saving to git", "React applying changes to the DOM", "Calling components", "Fetching data"], 1, "After render calculates changes."),
    RE("Why must components be pure during render?", ["For CSS", "React may render them multiple times or skip renders", "For SEO", "It's optional"], 1, "Side effects go in effects or handlers."),
    RE("What does changing a component's key do?", ["Re-renders it", "Remounts it with fresh state", "Nothing", "Deletes it permanently"], 1, "New identity."),
    RE("How do you render a list of names?", ["names.forEach(n => <li>{n}</li>)", "names.map(n => <li key={n}>{n}</li>)", "for (n of names) <li/>", "<li repeat={names} />"], 1, "map returns an array of elements."),
    RE("What does {\"5\" + 1} render?", ["6", "51", "Nothing", "Error"], 1, "Normal JavaScript string concatenation."),

    SH("What is the initial value of count in const [count, setCount] = useState(10);?", ["0", "10", "undefined", "null"], 1, "The argument is the initial state."),
    SH("What is the safest way to increment based on the previous value?", ["setCount(count + 1)", "setCount(c => c + 1)", "count++", "setCount(++count)"], 1, "Updater function."),
    SH("Which correctly updates an object in state?", ["state.x = 1", "setState({ ...state, x: 1 })", "setState(state)", "state = { x: 1 }"], 1, "New object."),
    SH("Which correctly removes the last array item in state?", ["items.pop()", "setItems(items.slice(0, -1))", "delete items[items.length - 1]", "items.length--"], 1, "slice returns a copy."),
    SH("When does useEffect(fn, [a]) re-run?", ["Every render", "When a changes", "Never", "Only on unmount"], 1, "Dependency-driven."),
    SH("When does an effect's cleanup run?", ["Never", "Before the effect re-runs and when the component unmounts", "Before the first render", "Only on errors"], 1, "Keeps resources tidy."),
    SH("What does useEffect(() => { document.title = name; }, [name]) do?", ["Nothing", "Updates the page title whenever name changes", "Sets name", "Runs once"], 1, "Syncing with an external system."),
    SH("What's the infinite loop here?", ["None", "The effect sets state with no dependency array, causing render → effect → render", "fetch is slow", "useState is wrong"], 1, "Add a dependency array.", `useEffect(() => {
  setData(compute());
});`),
    SH("How do you run async code in an effect?", ["useEffect(async () => ...)", "Define an async function inside the effect and call it", "Use await at the top of the component", "You can't"], 1, "The effect must not return a promise."),
    SH("What does useRef give you?", ["State that re-renders", "A mutable box (ref.current) that persists across renders without re-rendering", "A context", "A memoised value"], 1, "Also used for DOM nodes."),
    SH("Where must hooks be called?", ["Inside loops", "At the top level of components or custom hooks", "Inside conditions", "In regular functions"], 1, "Rules of hooks."),
    SH("What does useState(() => readStorage()) do?", ["Calls readStorage every render", "Calls readStorage only for the initial value", "Never calls it", "Stores the function"], 1, "Lazy initialiser."),
    SH("A parent and child both need the same value that changes. Where should the state live?", ["In the child", "In the parent, passed down as a prop", "In both", "In a ref"], 1, "Lift state up."),
    SH("Why is fullName = first + \" \" + last better computed in render than stored in state?", ["It isn't", "It avoids redundant state that can get out of sync", "It's faster to type", "React requires it"], 1, "Derive, don't duplicate."),
    SH("In development Strict Mode, why do effects mount, unmount and mount again?", ["A bug", "To surface missing cleanup", "Production behaviour", "Hot reload"], 1, "Development only."),
    SH("What does this effect need to avoid a memory leak?", ["Nothing", "A cleanup that removes the listener", "A key", "A dependency on window"], 1, "Return () => window.removeEventListener(...).", `useEffect(() => {
  window.addEventListener("scroll", onScroll);
}, []);`),
    SH("How do you avoid setting state from a stale fetch after the userId changes?", ["Ignore it", "Use an ignore flag or AbortController in the cleanup", "Fetch twice", "Use a global"], 1, "Prevents race conditions."),
    SH("Does updating ref.current update the UI?", ["Yes", "No", "Only for numbers", "Only in effects"], 1, "Use state for visible values."),
    SH("What does useEffect without a dependency array do?", ["Runs once", "Runs after every render", "Never runs", "Runs before render"], 1, "Rarely what you want."),
    SH("Why might an effect run more often than expected when it depends on an object prop?", ["It doesn't", "A new object each render counts as changed", "Effects ignore objects", "Strict mode"], 1, "Depend on primitives or memoise."),
    SH("What does setItems(prev => [...prev, item]) guarantee?", ["Nothing", "It appends to the latest state even when several updates are queued", "It sorts", "It's synchronous"], 1, "Updater form."),

    EV("What's wrong with <button onClick={save()}>?", ["Nothing", "save runs during render instead of on click", "Syntax error", "It's slow"], 1, "Pass save, or () => save()."),
    EV("What does e.preventDefault() in onSubmit stop?", ["The handler", "The page reload from the browser's form submission", "Bubbling", "Typing"], 1, "Handle submission in JS."),
    EV("What does e.stopPropagation() stop?", ["The default action", "The event bubbling to parent handlers", "The handler running", "Rendering"], 1, "Different from preventDefault."),
    EV("A click on a nested button triggers its handler and its parent div's handler. Why?", ["A bug", "Event bubbling", "Double rendering", "Strict mode"], 1, "Events bubble up."),
    EV("How do you read the typed value in onChange?", ["e.value", "e.target.value", "e.key", "this.value"], 1, "target is the input."),
    EV("What makes an input controlled?", ["A ref", "value bound to state plus an onChange handler", "defaultValue", "name"], 1, "React owns the value."),
    EV("What's the initial-value prop for an uncontrolled input?", ["value", "defaultValue", "initial", "placeholder"], 1, "The DOM owns the value afterwards."),
    EV("How does a child notify its parent of a selection?", ["Changes parent state directly", "Calls a callback prop such as onSelect(item)", "Uses a global", "It can't"], 1, "Events go up through callbacks."),
    EV("What does onClick={() => remove(item.id)} achieve?", ["Removes immediately", "Calls remove with the item's id when clicked", "Nothing", "Syntax error"], 1, "An arrow to pass arguments."),
    EV("Which property tells you which key was pressed in onKeyDown?", ["e.code only", "e.key", "e.which only", "e.target"], 1, "e.g. \"Enter\"."),
    EV("A form has <input value={email} /> with no onChange. What happens when typing?", ["Updates normally", "Nothing changes — it's read-only, with a warning", "It crashes", "It's uncontrolled"], 1, "Add onChange."),
    EV("What's the difference between e.target and e.currentTarget?", ["None", "target is where the event started; currentTarget is where the handler is attached", "Reversed", "Both are the window"], 1, "They differ during bubbling."),
    EV("What does onSubmit on a <form> also handle?", ["Only button clicks", "Pressing Enter in a field", "Only mouse events", "Nothing"], 1, "Better than onClick on the button."),
    EV("How do you handle many inputs with one handler?", ["You can't", "Give each a name and update state[e.target.name]", "Use refs only", "Use one input"], 1, "Computed property names."),
    EV("What does a checkbox's e.target.checked contain?", ["\"on\"", "A boolean", "The label", "undefined"], 1, "Use checked, not value."),
    EV("Why name handler props onX and functions handleX?", ["Required", "Convention that clarifies props vs implementations", "Faster", "For TypeScript"], 1, "<Form onSubmit={handleSubmit} />."),
    EV("How do you stop a link from navigating in React?", ["return false", "e.preventDefault() in its onClick", "href=\"\"", "stopPropagation"], 1, "Returning false doesn't work in React."),
    EV("What does this show after typing \"hi\"?", ["hi", "2", "Nothing", "Error"], 1, "It renders the length of the text.", `const [text, setText] = useState("");
<>
  <input value={text} onChange={e => setText(e.target.value)} />
  <span>{text.length}</span>
</>`),

    PF("What does useCallback keep stable?", ["A value", "A function's identity between renders", "State", "A DOM node"], 1, "Until dependencies change."),
    PF("What does useMemo keep stable?", ["A function only", "A computed value between renders", "State", "Props"], 1, "Recomputes when deps change."),
    PF("Does useCallback alone stop a child from re-rendering?", ["Yes", "No — the child also needs React.memo", "Only for strings", "Always"], 1, "Both are required."),
    PF("What does React.memo compare?", ["State", "Props, shallowly", "Context", "Refs"], 1, "Object.is per prop."),
    PF("When is useMemo worth it?", ["For every variable", "For expensive calculations or stable references passed to memoised children", "For state", "Never"], 1, "Don't over-memoise."),
    PF("What happens if a memoised callback omits a dependency it reads?", ["Nothing", "It uses a stale value", "React fixes it", "It throws"], 1, "Include every value used."),
    PF("Which needs memoising to keep a memoised child from re-rendering: items={list.filter(...)}?", ["Nothing", "The filtered array, with useMemo", "The child", "The key"], 1, "filter creates a new array each render."),
    PF("Which tool shows which components re-rendered and why?", ["ESLint", "React DevTools Profiler", "npm audit", "Lighthouse only"], 1, "Measure before optimising."),
    PF("What does lazy loading a route component with React.lazy improve?", ["State", "Initial bundle size and load time", "SEO only", "Events"], 1, "Code splitting with Suspense."),
    PF("What does a stable key on list items help with?", ["Styling", "Avoiding unnecessary remounts when the list changes", "Sorting", "Security"], 1, "React reuses matching items."),
    PF("Why can rendering 10,000 rows be slow, and what helps?", ["It can't", "Too many DOM nodes — virtualise the list (render only visible rows)", "Use more state", "Use context"], 1, "e.g. react-window."),
    PF("What does useCallback(fn, []) do if fn reads props?", ["Always fresh", "Keeps the first render's props forever", "Throws", "Re-creates each render"], 1, "Add those props as deps."),
    PF("What's the cost of memoising everything?", ["None", "Extra memory and comparison work, with more complex code", "Bugs always", "Slower network"], 1, "Optimise where it matters."),
    PF("Which hook defers a non-urgent update, like filtering a big list while typing?", ["useRef", "useDeferredValue (or useTransition)", "useLayoutEffect", "useId"], 1, "Keeps typing responsive."),
    PF("A memoised child gets onClick={handleClick} where handleClick is a plain function in the parent. Does it re-render when the parent does?", ["No", "Yes — handleClick is new every render", "Only once", "Only on click"], 1, "useCallback fixes it."),
    PF("What does this memo comparison do?", ["Always re-renders", "Re-renders only when item.id changes", "Never renders", "Throws"], 1, "Return true to skip.", `export default React.memo(Row, (prev, next) => prev.item.id === next.item.id);`),
    PF("What does useMemo(() => new Date(), []) give on later renders?", ["A fresh date", "The same Date object created on mount", "undefined", "It throws"], 1, "Computed once."),
    PF("Is a re-render that produces the same output always a performance problem?", ["Yes", "No — renders are usually cheap; optimise only measured slowness", "Always", "Only on mobile"], 1, "Profile first."),
    PF("What does code splitting reduce?", ["Re-renders", "The JavaScript downloaded up front", "State", "CSS only"], 1, "Load code when needed."),
    PF("What does useTransition return?", ["A value", "[isPending, startTransition]", "A ref", "A promise"], 1, "Mark updates as non-urgent."),
    PF("Which is the better fix for a child re-rendering because of style={{ margin: 8 }}?", ["Remove the child", "Move the object to a constant outside the component", "Use a key", "Use context"], 1, "A constant is created once."),

    CX("What problem does context solve?", ["Slow renders", "Prop drilling through components that don't need the data", "Routing", "Fetching"], 1, "Share data deeply."),
    CX("What does useContext(AuthContext) return?", ["The Provider", "The value from the nearest AuthContext Provider above", "The default always", "A setter"], 1, "Or the default if there's no Provider."),
    CX("When is the createContext default value used?", ["Always", "When there's no matching Provider above", "When the value is null", "Never"], 1, "A fallback."),
    CX("What re-renders when a Provider's value changes?", ["Nothing", "All components consuming that context", "Only the Provider", "The whole app always"], 1, "Even memoised ones."),
    CX("Why memoise a Provider's object value?", ["Required", "A new object each render re-renders all consumers", "Security", "SEO"], 1, "useMemo it."),
    CX("Which nested Provider value wins?", ["The outermost", "The nearest", "Merged", "The default"], 1, "Inner overrides outer."),
    CX("How do consumers update shared context state?", ["Mutate the value", "Call a setter function provided in the context value", "Re-create the context", "Use refs"], 1, "State lives in the Provider."),
    CX("Is context a good fit for state that changes every keystroke and is used by one component?", ["Yes", "No — keep it local", "Required", "Only for forms"], 1, "Context re-renders all consumers."),
    CX("What does a useRef attached to <input ref={ref} /> hold after mount?", ["null", "The input DOM element", "Its value", "A copy"], 1, "ref.current is the node."),
    CX("Which is a common use of refs?", ["Rendering lists", "Focusing an input or measuring an element", "Global state", "Routing"], 1, "Imperative DOM access."),
    CX("How do you pass a ref through a custom component in React 18?", ["Just ref", "forwardRef", "useContext", "props.dom"], 1, "React 19 accepts ref as a normal prop."),
    CX("What does splitting a context into state and dispatch contexts achieve?", ["Nothing", "Components that only dispatch don't re-render on state changes", "Smaller bundle", "Security"], 1, "dispatch is stable."),
    CX("What does a custom useAuth() hook typically do?", ["Logs in", "Reads AuthContext and throws if used outside the Provider", "Creates a Provider", "Fetches users"], 1, "Clear errors, simple API."),
    CX("Does React.memo prevent a re-render caused by a context change?", ["Yes", "No", "Only with useCallback", "Only in production"], 1, "Context changes bypass memo."),
    CX("Where is createContext usually called?", ["Inside a component", "At module level", "In an effect", "In JSX"], 1, "Created once."),
    CX("What does this render?", ["en", "fr", "undefined", "Nothing"], 1, "The Provider's value overrides the default.", `const Lang = createContext("en");
<Lang.Provider value="fr"><Label /></Lang.Provider> // Label shows useContext(Lang)`),
    CX("Can a component read two different contexts?", ["No", "Yes, with two useContext calls", "Only one per file", "Only with classes"], 1, "Each is independent."),
    CX("Does changing a ref's value notify context consumers?", ["Yes", "No", "Only DOM refs", "Only in effects"], 1, "Refs never trigger renders."),
    CX("What is prop drilling's main cost?", ["Speed", "Intermediate components must accept and pass props they don't use", "Memory", "Security"], 1, "Harder to maintain."),
    CX("What's an alternative to context for avoiding drilling?", ["Global variables", "Passing components as children (composition)", "localStorage", "Refs"], 1, "Often simpler."),
    CX("What does useImperativeHandle let a component do?", ["Read context", "Customise what a parent sees through its ref", "Fetch data", "Memoise values"], 1, "Expose methods like focus()."),

    EB("What does an error boundary catch?", ["All errors", "Errors thrown while rendering its children", "Network errors", "Event handler errors"], 1, "Render-phase errors."),
    EB("Which errors does an error boundary NOT catch?", ["Render errors", "Event handler and async errors", "Lifecycle errors", "Constructor errors"], 1, "Use try/catch there."),
    EB("How is an error boundary implemented in plain React?", ["A hook", "A class with getDerivedStateFromError and/or componentDidCatch", "Context", "A ref"], 1, "No hook API."),
    EB("What does getDerivedStateFromError return?", ["JSX", "New state, e.g. { hasError: true }", "A promise", "Nothing"], 1, "Then render shows a fallback."),
    EB("Where should errors be logged?", ["getDerivedStateFromError", "componentDidCatch", "render", "constructor"], 1, "Side effects are allowed there."),
    EB("Why wrap separate widgets in their own boundaries?", ["Styling", "One failure doesn't break the whole page", "Performance", "Required"], 1, "Contain failures."),
    EB("What does a custom hook share between components?", ["State", "Stateful logic — each caller gets its own state", "DOM nodes", "Props"], 1, "Not shared state."),
    EB("Why must custom hook names start with use?", ["Style", "So hook rules can be checked by tooling", "React won't run it otherwise", "Speed"], 1, "Lint rules rely on it."),
    EB("What does a useFetch(url) hook typically return?", ["JSX", "{ data, loading, error }", "A promise", "A ref"], 1, "The component renders each state."),
    EB("A custom hook adds an event listener. What must it also do?", ["Nothing", "Remove it in the effect's cleanup", "Throw", "Use context"], 1, "Avoid leaks."),
    EB("Can a custom hook be called inside a condition?", ["Yes", "No — rules of hooks apply", "Only once", "Only in effects"], 1, "Top level only."),
    EB("How can an async error be shown by an error boundary?", ["It can't", "Store it in state and throw during render", "console.error", "Reload"], 1, "Rendering then throws."),
    EB("What does useLocalStorage(key, initial) typically return?", ["A string", "[value, setValue] synced with localStorage", "A promise", "A ref"], 1, "Mirrors useState."),
    EB("What should a fallback UI include?", ["A stack trace", "A friendly message and a way to retry", "Nothing", "The raw error"], 1, "Help users recover."),
    EB("Two components call useToggle(). Toggling one affects the other?", ["Yes", "No", "Only siblings", "Only with keys"], 1, "Independent state."),
    EB("A useInterval hook forgets clearInterval. What happens on unmount?", ["Stops", "The interval keeps running", "It throws", "It restarts"], 1, "Leak."),
    EB("What does this hook return?", ["A number", "A boolean that updates when the browser goes on or offline", "A promise", "Nothing"], 1, "Online status with listeners and cleanup.", `function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  return online;
}`),
    EB("Does an error boundary catch an error thrown by itself?", ["Yes", "No — only from its children", "Only in render", "Only in dev"], 1, "A parent boundary must catch it."),
  ],
};
