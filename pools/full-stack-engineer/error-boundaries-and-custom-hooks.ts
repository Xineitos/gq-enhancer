import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "What an Error Boundary Is";
const B = "Placing Error Boundaries";
const C = "What Error Boundaries Don't Catch";
const D = "Custom Hooks";
const E = "Another Example and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "full-stack-engineer",
  topicSlug: "error-boundaries-and-custom-hooks",
  idPrefix: "fs.ebch",
  questions: [
    q(A, "What does an error boundary do?", ["Prevents all errors", "Catches rendering errors in its child tree and shows a fallback UI", "Logs network errors", "Validates props"], 1, "Instead of unmounting the whole app."),
    q(A, "Without any error boundary, what happens when a component throws during render?", ["Only that component disappears", "React unmounts the whole tree — a blank screen", "Nothing", "The page reloads"], 1, "That's why boundaries exist."),
    q(A, "How are error boundaries written in React itself?", ["As a hook", "As class components", "As context", "As refs"], 1, "There's no hook equivalent yet."),
    q(A, "Which lifecycle method updates state to show the fallback?", ["componentDidMount", "static getDerivedStateFromError", "render", "shouldComponentUpdate"], 1, "Return the new state, e.g. { hasError: true }."),
    q(A, "Which method is used to log the error and component stack?", ["getDerivedStateFromError", "componentDidCatch", "componentWillUnmount", "constructor"], 1, "Send it to an error service."),
    q(A, "Is getDerivedStateFromError allowed to have side effects?", ["Yes", "No — it runs during render; log in componentDidCatch", "Only fetch", "Only setState"], 1, "Keep it pure."),
    q(A, "What does this boundary render after a child throws?", ["The children", "<p>Something went wrong.</p>", "Nothing", "The error message"], 1, "hasError is set to true.", `class Boundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    return this.state.hasError ? <p>Something went wrong.</p> : this.props.children;
  }
}`),
    q(A, "Can an error boundary catch an error thrown by itself?", ["Yes", "No — only errors in its children", "Only in render", "Only in production"], 1, "A parent boundary would catch it."),
    q(A, "What does the react-error-boundary package offer?", ["A Redux store", "A ready-made ErrorBoundary component with fallback and reset support", "A router", "A test runner"], 1, "Saves writing the class yourself."),
    q(A, "How can a fallback let users try again?", ["It can't", "Reset the boundary's error state (e.g. a resetErrorBoundary callback)", "Reload the browser only", "Throw again"], 1, "The children re-render."),

    q(B, "Why wrap each dashboard widget in its own boundary?", ["Styling", "So one widget failing doesn't take down the others", "Performance", "It's required"], 1, "Contain failures."),
    q(B, "What's the downside of only one boundary at the very top?", ["None", "Any error replaces the entire app with the fallback", "It doesn't work", "It's slower"], 1, "Too coarse."),
    q(B, "What's the downside of a boundary around every tiny component?", ["None", "Noise and odd partial UIs", "Errors aren't caught", "Breaks hooks"], 1, "Find a sensible granularity."),
    q(B, "Where is a good place for a route-level boundary?", ["Around each button", "Around each page/route so navigation still works", "Inside each input", "Nowhere"], 1, "The rest of the shell keeps working."),
    q(B, "Which boundary catches an error from a deeply nested child?", ["The top boundary", "The closest boundary above it", "All of them", "None"], 1, "Errors propagate up to the nearest boundary."),
    q(B, "Should fallback UIs show raw stack traces to users?", ["Yes", "No — show a friendly message; log details elsewhere", "Only in tables", "Only on mobile"], 1, "Keep internals out of the UI."),
    q(B, "In Next.js App Router, what does an error.tsx file provide?", ["A 404 page", "An error boundary for that route segment", "A loading state", "An API route"], 1, "Built on React error boundaries."),
    q(B, "What does resetKeys in react-error-boundary do?", ["Deletes keys", "Resets the boundary automatically when those values change", "Logs errors", "Nothing"], 1, "e.g. reset when the route changes."),

    q(C, "Does an error boundary catch errors thrown in an onClick handler?", ["Yes", "No — handle them with try/catch", "Only in production", "Only class handlers"], 1, "Handlers don't run during rendering."),
    q(C, "Does an error boundary catch a rejected promise from fetch in useEffect?", ["Yes", "No — async errors happen outside rendering", "Only with await", "Always"], 1, "Catch it and set error state."),
    q(C, "Does an error boundary catch errors during server-side rendering?", ["Yes", "No", "Only in Next.js", "Only in dev"], 1, "Client-side rendering only."),
    q(C, "Does an error boundary catch errors in setTimeout callbacks?", ["Yes", "No", "Only short timeouts", "Only in strict mode"], 1, "They run outside React's render."),
    q(C, "How can you send an async error to the nearest boundary?", ["You can't", "Store it in state and throw it during render (or use showBoundary)", "console.error", "Reload"], 1, "Rendering then throws."),
    q(C, "Which errors DO error boundaries catch?", ["All errors", "Errors during rendering, lifecycle methods and constructors of children", "Only network errors", "Only syntax errors"], 1, "The render phase."),
    q(C, "Why doesn't this boundary show a fallback when the button is clicked?", ["Wrong syntax", "The error is thrown in an event handler, not during render", "Boundaries don't work", "No state"], 1, "Use try/catch in the handler.", `<Boundary>
  <button onClick={() => { throw new Error("boom"); }}>Pay</button>
</Boundary>`),
    q(C, "What should a fetch effect do with errors instead?", ["Ignore them", "Catch them and set an error state to render a message", "Throw globally", "Reload"], 1, "data, loading, error."),

    q(D, "What is a custom hook?", ["A class", "A function starting with use that calls other hooks to share logic", "A built-in React hook", "A component"], 1, "e.g. useFetch, useLocalStorage."),
    q(D, "Why must a custom hook's name start with use?", ["Style only", "So React's lint rules can check the rules of hooks", "It's faster", "It renders"], 1, "It signals hook rules apply."),
    q(D, "Two components call useCounter(). Do they share the same count?", ["Yes", "No — each call has its own independent state", "Only siblings", "Only with keys"], 1, "Hooks share logic, not state."),
    q(D, "What can a custom hook return?", ["Only JSX", "Anything — values, functions, arrays or objects", "Only state", "Nothing"], 1, "Commonly [value, setter] or an object."),
    q(D, "What does this hook do?", ["Fetches data", "Tracks the window's width and updates on resize", "Resizes the window", "Nothing"], 1, "Effect plus cleanup inside a reusable hook.", `function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
}`),
    q(D, "When should you extract a custom hook?", ["Always", "When stateful logic is duplicated across components", "For every useState", "Never"], 1, "Keep components focused on UI."),
    q(D, "Can a custom hook call other custom hooks?", ["No", "Yes", "Only built-ins", "Only once"], 1, "Hooks compose."),
    q(D, "Can a custom hook return JSX?", ["Never", "It can, but usually it returns data and a component renders it", "Only fragments", "Only in classes"], 1, "Hooks are for logic."),
    q(D, "Do the rules of hooks apply inside custom hooks?", ["No", "Yes — top level only, no conditions or loops", "Only for useState", "Only in production"], 1, "Same rules."),
    q(D, "What's a typical return shape for useFetch(url)?", ["A Promise", "{ data, loading, error }", "A component", "A ref"], 1, "The caller renders each state."),

    q(E, "What does a useLocalStorage(key, initial) hook typically do?", ["Sends data to a server", "Keeps state in sync with localStorage", "Clears storage", "Encrypts data"], 1, "Read once, write on change."),
    q(E, "Why might useLocalStorage break under server-side rendering?", ["It doesn't", "localStorage doesn't exist on the server", "Keys are wrong", "JSON is slow"], 1, "Access it in an effect or guard typeof window."),
    q(E, "A useFetch hook omits url from its effect dependencies. What's the bug?", ["None", "Changing url won't refetch", "It fetches twice", "It throws"], 1, "Include url."),
    q(E, "What's wrong with naming a hook-calling helper getUser()?", ["Nothing", "Linters won't treat it as a hook, so rule violations go unnoticed", "It won't run", "It renders twice"], 1, "Name it useUser."),
    q(E, "A custom hook is called inside an if block. What happens?", ["Fine", "It breaks the rules of hooks — order may change between renders", "It's ignored", "It runs twice"], 1, "Call it unconditionally."),
    q(E, "What does useDebounce(value, 300) usually return?", ["The value immediately", "The value, updated only after it stops changing for 300 ms", "A timer id", "A Promise"], 1, "Great for search inputs."),
    q(E, "A useInterval hook doesn't clear its interval. What happens?", ["Nothing", "Intervals keep running after unmount and stack up", "It stops itself", "It throws"], 1, "Return a cleanup."),
    q(E, "Can an error boundary be written as a custom hook in plain React?", ["Yes", "No — boundaries require class lifecycle methods", "Only with useEffect", "Only in React 19"], 1, "Libraries wrap the class for you."),
    q(E, "What does useToggle(false) typically return?", ["A boolean only", "[value, toggleFunction]", "A ref", "JSX"], 1, "A tiny reusable state helper."),
    q(E, "Why return functions from custom hooks wrapped in useCallback?", ["Required", "So consumers get stable references and don't re-run effects needlessly", "Faster rendering always", "No reason"], 1, "Helps memoised children and dependencies."),
    q(A, "What does componentDidCatch(error, info) receive in info?", ["The props", "The component stack showing where the error happened", "The state", "The DOM"], 1, "Useful for error reports."),
    q(B, "What should a good fallback UI include?", ["A stack trace", "A friendly message and a way to recover, such as Try again", "Nothing", "The raw error object"], 1, "Help the user carry on."),
    q(C, "Does an error boundary catch an error thrown inside a promise .then() callback?", ["Yes", "No — it runs asynchronously, outside rendering", "Only with catch", "Always"], 1, "Handle it and set error state."),
    q(D, "What makes useFetch reusable across components?", ["Global variables", "It takes inputs like url as parameters and returns its state", "It renders a spinner", "It uses classes"], 1, "Parameters make hooks flexible."),
  ],
};
