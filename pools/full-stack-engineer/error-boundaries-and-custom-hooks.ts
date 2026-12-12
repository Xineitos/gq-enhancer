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
    q(A, "What does an error boundary do?", ["Prevents any error from being thrown", "Catches child render errors, shows a fallback", "Logs failed network requests to a service", "Validates the props passed to children"], 1, "Instead of unmounting the whole app."),
    q(A, "Without any error boundary, what happens when a component throws during render?", ["Only the broken component disappears", "The whole tree unmounts — blank screen", "Nothing — React ignores the error", "The page reloads automatically"], 1, "That's why boundaries exist."),
    q(A, "How are error boundaries written in React itself?", ["As a built-in hook", "As class components", "As a context Provider", "As a forwarded ref"], 1, "There's no hook equivalent yet."),
    q(A, "Which lifecycle method updates state to show the fallback?", ["componentDidMount", "getDerivedStateFromError", "render, returning null", "shouldComponentUpdate"], 1, "Return the new state, e.g. { hasError: true }."),
    q(A, "Which method is used to log the error and component stack?", ["getDerivedStateFromError", "componentDidCatch", "componentWillUnmount", "constructor"], 1, "Send it to an error service."),
    q(A, "Is getDerivedStateFromError allowed to have side effects?", ["Yes — it's the place to log", "No — it runs in render; log in didCatch", "Only fetch calls to a logger", "Only additional setState calls"], 1, "Keep it pure."),
    q(A, "What does this boundary render after a child throws?", ["The children, unchanged", "<p>Something went wrong.</p>", "Nothing — an empty node", "The raw error message"], 1, "hasError is set to true.", `class Boundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    return this.state.hasError ? <p>Something went wrong.</p> : this.props.children;
  }
}`),
    q(A, "Can an error boundary catch an error thrown by itself?", ["Yes — any error at all", "No — only its children's", "Only during its render", "Only in production builds"], 1, "A parent boundary would catch it."),
    q(A, "What does the react-error-boundary package offer?", ["A Redux-style store for tracking app errors", "A ready-made boundary with fallback and reset", "A router that sends errors to an error route", "A test runner for simulating boundary errors"], 1, "Saves writing the class yourself."),
    q(A, "How can a fallback let users try again?", ["It can't — reloading is the only way", "Reset its error state, e.g. resetErrorBoundary", "Reload the browser tab and nothing else", "Throw the same error again"], 1, "The children re-render."),

    q(B, "Why wrap each dashboard widget in its own boundary?", ["For consistent styling of each widget", "One failure won't sink the rest", "It makes the dashboard render faster", "React requires one per component"], 1, "Contain failures."),
    q(B, "What's the downside of only one boundary at the very top?", ["None — one is enough", "Any error replaces the whole app", "It doesn't catch anything", "It makes rendering slower"], 1, "Too coarse."),
    q(B, "What's the downside of a boundary around every tiny component?", ["None", "Noise and odd partial UIs", "Errors aren't caught", "Breaks hooks"], 1, "Find a sensible granularity."),
    q(B, "Where is a good place for a route-level boundary?", ["Around every single button", "Around each route, so nav works", "Inside every form input", "Nowhere — only at the root"], 1, "The rest of the shell keeps working."),
    q(B, "Which boundary catches an error from a deeply nested child?", ["The top-level boundary", "The closest one above it", "Every boundary in turn", "None of them"], 1, "Errors propagate up to the nearest boundary."),
    q(B, "Should fallback UIs show raw stack traces to users?", ["Yes — users deserve full transparency", "No — friendly message; log details", "Only when the error is inside a table", "Only on mobile, where space is limited"], 1, "Keep internals out of the UI."),
    q(B, "In Next.js App Router, what does an error.tsx file provide?", ["A custom 404 page for missing routes", "A boundary for that route segment", "A loading spinner shown while it fetches", "An API route that reports the error"], 1, "Built on React error boundaries."),
    q(B, "What does resetKeys in react-error-boundary do?", ["Deletes the listed keys from state", "Auto-resets when those values change", "Logs errors tagged with those keys", "Nothing — it's only used for typing"], 1, "e.g. reset when the route changes."),

    q(C, "Does an error boundary catch errors thrown in an onClick handler?", ["Yes — all child errors", "No — use try/catch there", "Only in production", "Only in class handlers"], 1, "Handlers don't run during rendering."),
    q(C, "Does an error boundary catch a rejected promise from fetch in useEffect?", ["Yes — any rejection", "No — it's outside render", "Only when awaited", "Always, in React 19"], 1, "Catch it and set error state."),
    q(C, "Does an error boundary catch errors during server-side rendering?", ["Yes", "No", "Only in Next.js", "Only in dev"], 1, "Client-side rendering only."),
    q(C, "Does an error boundary catch errors in setTimeout callbacks?", ["Yes", "No", "Only short timeouts", "Only in strict mode"], 1, "They run outside React's render."),
    q(C, "How can you send an async error to the nearest boundary?", ["You can't — it's impossible", "Put it in state and throw in render (or showBoundary)", "Log it with console.error so React picks it up", "Reload the page so the boundary sees it"], 1, "Rendering then throws."),
    q(C, "Which errors DO error boundaries catch?", ["Every error thrown anywhere in the app", "Child render, lifecycle and constructor errors", "Only network errors from failed fetch calls", "Only syntax errors in the loaded code"], 1, "The render phase."),
    q(C, "Why doesn't this boundary show a fallback when the button is clicked?", ["The syntax is wrong", "It's thrown in a handler, not render", "Boundaries don't work for buttons", "The boundary has no state"], 1, "Use try/catch in the handler.", `<Boundary>
  <button onClick={() => { throw new Error("boom"); }}>Pay</button>
</Boundary>`),
    q(C, "What should a fetch effect do with errors instead?", ["Ignore them so the UI stays clean", "Catch them, set an error state", "Re-throw them to the global handler", "Reload the page to retry the fetch"], 1, "data, loading, error."),

    q(D, "What is a custom hook?", ["A class with lifecycle methods", "A use* function sharing hook logic", "A hook built into React itself", "A component returning no JSX"], 1, "e.g. useFetch, useLocalStorage."),
    q(D, "Why must a custom hook's name start with use?", ["Only a style convention", "So lint checks the hook rules", "It makes the hook faster", "It lets the hook render"], 1, "It signals hook rules apply."),
    q(D, "Two components call useCounter(). Do they share the same count?", ["Yes — the hook holds one shared count", "No — each call is separate", "Only when they're siblings", "Only when given the same key"], 1, "Hooks share logic, not state."),
    q(D, "What can a custom hook return?", ["Only JSX elements", "Any value at all", "Only state values", "Nothing at all"], 1, "Commonly [value, setter] or an object."),
    q(D, "What does this hook do?", ["Fetches window data", "Tracks the window width", "Resizes the window", "Nothing at all"], 1, "Effect plus cleanup inside a reusable hook.", `function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
}`),
    q(D, "When should you extract a custom hook?", ["Always — move all logic into hooks", "When logic repeats across components", "For every single useState call", "Never — inline logic is clearer"], 1, "Keep components focused on UI."),
    q(D, "Can a custom hook call other custom hooks?", ["No", "Yes", "Only built-ins", "Only once"], 1, "Hooks compose."),
    q(D, "Can a custom hook return JSX?", ["Never — it's not allowed", "It can, but usually returns data", "Only React fragments", "Only inside classes"], 1, "Hooks are for logic."),
    q(D, "Do the rules of hooks apply inside custom hooks?", ["No — they're exempt", "Yes — top level only", "Only for useState", "Only in production"], 1, "Same rules."),
    q(D, "What's a typical return shape for useFetch(url)?", ["A Promise for the data", "{ data, loading, error }", "A component to render", "A ref holding the data"], 1, "The caller renders each state."),

    q(E, "What does a useLocalStorage(key, initial) hook typically do?", ["Sends data to a server", "Syncs state with localStorage", "Clears storage on load", "Encrypts stored data"], 1, "Read once, write on change."),
    q(E, "Why might useLocalStorage break under server-side rendering?", ["It doesn't break at all", "No localStorage on the server", "The keys are wrong there", "JSON parsing is slow there"], 1, "Access it in an effect or guard typeof window."),
    q(E, "A useFetch hook omits url from its effect dependencies. What's the bug?", ["None — it works fine", "A new url won't refetch", "It fetches twice each time", "It throws an error"], 1, "Include url."),
    q(E, "What's wrong with naming a hook-calling helper getUser()?", ["Nothing — names are free", "Lint won't treat it as a hook", "It won't run at all", "It renders twice"], 1, "Name it useUser."),
    q(E, "A custom hook is called inside an if block. What happens?", ["It's fine to do", "It breaks the call order", "It's silently ignored", "It runs twice"], 1, "Call it unconditionally."),
    q(E, "What does useDebounce(value, 300) usually return?", ["The value right away", "The value after 300 ms of quiet", "A timer id to clear", "A Promise for the value"], 1, "Great for search inputs."),
    q(E, "A useInterval hook doesn't clear its interval. What happens?", ["Nothing happens", "They keep running and stack up", "It stops itself on unmount", "It throws an error"], 1, "Return a cleanup."),
    q(E, "Can an error boundary be written as a custom hook in plain React?", ["Yes, with useState", "No — it needs class methods", "Only with useEffect", "Only in React 19"], 1, "Libraries wrap the class for you."),
    q(E, "What does useToggle(false) typically return?", ["A boolean only", "[value, toggle]", "A ref object", "JSX to render"], 1, "A tiny reusable state helper."),
    q(E, "Why return functions from custom hooks wrapped in useCallback?", ["React requires it", "Stable references for consumers", "It always renders faster", "There's no reason to"], 1, "Helps memoised children and dependencies."),
    q(A, "What does componentDidCatch(error, info) receive in info?", ["The component's props", "The component stack trace", "The component's state", "The failing DOM node"], 1, "Useful for error reports."),
    q(B, "What should a good fallback UI include?", ["The full stack trace for debugging", "A friendly message plus Try again", "Nothing — an empty box is fine", "The raw error object as JSON"], 1, "Help the user carry on."),
    q(C, "Does an error boundary catch an error thrown inside a promise .then() callback?", ["Yes — it catches any child error", "No — it's async, outside render", "Only when a .catch() is attached", "Always, from React 18 onwards"], 1, "Handle it and set error state."),
    q(D, "What makes useFetch reusable across components?", ["It shares global variables", "Inputs as params; returns its state", "It renders its own loading spinner", "It's written as a class component"], 1, "Parameters make hooks flexible."),
  ],
};
