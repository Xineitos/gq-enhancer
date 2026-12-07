import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "What are Error Boundaries?";
const B = "getDerivedStateFromError vs componentDidCatch";
const C = "What Error Boundaries Don't Catch";

export const pool: TopicPool = {
  kind: "topic",
  subject: "react",
  topicSlug: "error-boundaries",
  idPrefix: "react.eb",
  questions: [
    q(A, "What is an error boundary?", ["A try/catch around fetch", "A component that catches errors in its child tree during rendering and shows a fallback", "A CSS rule", "A route"], 1, "Contains crashes."),
    q(A, "What happens without an error boundary when a component throws while rendering?", ["Only that part disappears", "React unmounts the whole app — a blank screen", "Nothing", "It retries"], 1, "Since React 16."),
    q(A, "How are error boundaries implemented in React?", ["With a hook", "As class components with special lifecycle methods", "With context", "With refs"], 1, "No hook equivalent."),
    q(A, "Which method makes a class component an error boundary?", ["componentDidMount", "static getDerivedStateFromError and/or componentDidCatch", "render only", "shouldComponentUpdate"], 1, "Either qualifies."),
    q(A, "Can one error boundary wrap many components?", ["No", "Yes — it catches errors from any descendant", "Only one child", "Only siblings"], 1, "Place them strategically."),
    q(A, "Which boundary handles an error when boundaries are nested?", ["The outermost", "The nearest boundary above the failing component", "All of them", "None"], 1, "Errors propagate upward."),
    q(A, "Can an error boundary catch its own render errors?", ["Yes", "No — only errors in its children", "Only in dev", "Only once"], 1, "A parent must catch them."),
    q(A, "What does react-error-boundary provide?", ["A router", "A ready-made ErrorBoundary component with fallback and reset", "A store", "A test tool"], 1, "Saves writing the class."),
    q(A, "Why wrap separate widgets in their own boundaries?", ["Styling", "So one failing widget doesn't break the rest of the page", "Performance", "Required"], 1, "Isolation."),
    q(A, "What does a good fallback UI include?", ["The stack trace", "A friendly message and a way to retry or navigate away", "Nothing", "The error object"], 1, "Help users recover."),
    q(A, "How can a boundary let users retry?", ["It can't", "Reset its hasError state so children render again", "Reload only", "Throw again"], 1, "resetErrorBoundary in the library."),
    q(A, "What does this render after a child throws?", ["The children", "<h2>Oops</h2>", "Nothing", "The error"], 1, "hasError becomes true.", `class Boundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() { return this.state.hasError ? <h2>Oops</h2> : this.props.children; }
}`),
    q(A, "Where is a common place for a top-level error boundary?", ["Inside every button", "Around the app root or each route", "Inside inputs", "In CSS"], 1, "A safety net."),
    q(A, "In Next.js App Router, which file acts as a route segment's error boundary?", ["page.tsx", "error.tsx", "layout.tsx", "loading.tsx"], 1, "Built on error boundaries."),
    q(A, "Do error boundaries prevent the error from being logged in development?", ["Yes", "No — React still reports it in the console", "Only in prod", "Always"], 1, "Dev overlay still shows it."),
    q(A, "What does 'containing a crash' mean for users?", ["Nothing", "The rest of the UI keeps working while one area shows a fallback", "The page reloads", "The app closes"], 1, "Graceful degradation."),

    q(B, "What does static getDerivedStateFromError(error) return?", ["JSX", "New state to render the fallback, e.g. { hasError: true }", "A promise", "Nothing"], 1, "Updates state."),
    q(B, "When does getDerivedStateFromError run?", ["After commit", "During the render phase, after a descendant throws", "On mount", "On unmount"], 1, "Render phase."),
    q(B, "Should getDerivedStateFromError have side effects like logging to a service?", ["Yes", "No — it must be pure; log in componentDidCatch", "Only console.log", "Only fetch"], 1, "Pure function."),
    q(B, "What does componentDidCatch(error, info) receive in info?", ["Props", "The componentStack showing where the error occurred", "State", "The DOM"], 1, "Useful for reports."),
    q(B, "When does componentDidCatch run?", ["Render phase", "Commit phase, after the error, allowing side effects", "Before render", "Never"], 1, "Log errors here."),
    q(B, "Which method is used to show the fallback UI?", ["componentDidCatch only", "getDerivedStateFromError", "render without state", "constructor"], 1, "State-driven fallback."),
    q(B, "Which method sends the error to Sentry?", ["getDerivedStateFromError", "componentDidCatch", "render", "constructor"], 1, "Side effects allowed."),
    q(B, "Is getDerivedStateFromError a static method?", ["No", "Yes — it has no access to this", "Only in TypeScript", "Only in dev"], 1, "Pure and static."),
    q(B, "Can you use both methods in one boundary?", ["No", "Yes — commonly: one for state, one for logging", "Only one allowed", "Only in React 19"], 1, "Typical pattern."),
    q(B, "What's a mnemonic for the two methods?", ["None", "getDerived... updates state (render); didCatch... does side effects (commit)", "Both log", "Both render"], 1, "Render vs commit."),
    q(B, "Why might you store the error itself in state?", ["Required", "To show different fallback messages per error type", "Speed", "Logging"], 1, "e.g. { error }."),
    q(B, "What does the library's onError prop correspond to?", ["getDerivedStateFromError", "componentDidCatch", "render", "constructor"], 1, "Logging hook."),
    q(B, "What does FallbackComponent in react-error-boundary receive?", ["Nothing", "The error and a resetErrorBoundary function", "Only props", "The DOM"], 1, "Build a retry button."),
    q(B, "Can a function component act as an error boundary on its own (without libraries)?", ["Yes", "No — only class components", "With useEffect", "With useState"], 1, "Libraries wrap a class."),
    q(B, "What does resetKeys in react-error-boundary do?", ["Deletes keys", "Automatically resets the boundary when those values change", "Logs", "Nothing"], 1, "e.g. reset on route change."),
    q(B, "Which phase must stay free of side effects?", ["Commit", "Render", "Both", "Neither"], 1, "Render may run multiple times."),

    q(C, "Does an error boundary catch errors in event handlers?", ["Yes", "No — use try/catch inside the handler", "Only onClick", "Only in prod"], 1, "Handlers run outside render."),
    q(C, "Does an error boundary catch errors in setTimeout callbacks?", ["Yes", "No", "Only short ones", "Only in dev"], 1, "Asynchronous code."),
    q(C, "Does an error boundary catch a rejected fetch promise in useEffect?", ["Yes", "No — catch it and set error state", "Only with await", "Always"], 1, "Async errors."),
    q(C, "Does an error boundary catch errors during server-side rendering?", ["Yes", "No", "Only Next.js", "Only in dev"], 1, "Client rendering only."),
    q(C, "Which errors DO boundaries catch?", ["All errors", "Errors in rendering, lifecycle methods and constructors of their children", "Network errors", "Syntax errors"], 1, "Render-related."),
    q(C, "Why doesn't clicking this button show the fallback?", ["Bug", "The error is thrown in an event handler, not during render", "No state", "Boundaries are broken"], 1, "Use try/catch.", `<Boundary>
  <button onClick={() => { throw new Error("fail"); }}>Go</button>
</Boundary>`),
    q(C, "How can you route an async error to the nearest boundary?", ["You can't", "Save it in state and throw it during render (or use showBoundary)", "console.error", "Reload"], 1, "Throw during render."),
    q(C, "What should an effect do with a failed fetch instead?", ["Ignore", "Set error state and render an error message", "Throw globally", "Reload"], 1, "Explicit error UI."),
    q(C, "Does a boundary catch an error thrown in its own componentDidCatch?", ["Yes", "No — a parent boundary would have to", "Always", "Only in dev"], 1, "Not self."),
    q(C, "Does a boundary catch errors in code that runs before React renders (e.g. module import)?", ["Yes", "No", "Only dynamic imports", "Only in tests"], 1, "Outside React's tree."),
    q(C, "Which global handler catches unhandled promise rejections in the browser?", ["window.onclick", "window.addEventListener('unhandledrejection', ...)", "error boundaries", "useEffect"], 1, "Global safety net."),
    q(C, "A lazy-loaded component fails to download. What catches the error?", ["Nothing", "An error boundary around the Suspense/lazy component", "Suspense alone", "useEffect"], 1, "Rendering throws the load error."),
    q(C, "Errors inside a form's onSubmit handler should be...", ["Left to boundaries", "Caught in the handler and shown in the UI", "Ignored", "Logged only"], 1, "Handlers need their own handling."),
    q(C, "Which statement is true?", ["Boundaries replace try/catch", "Boundaries and try/catch complement each other: render errors vs imperative code", "try/catch replaces boundaries", "Neither is needed"], 1, "Use both."),
    q(C, "Does an error boundary catch errors from a child's useEffect?", ["No", "Yes — errors thrown in effects of children are caught", "Only cleanup", "Only in dev"], 1, "Effects of descendants are covered (unlike async callbacks inside them)."),
    q(C, "An error thrown inside a .then() callback in useEffect — caught by a boundary?", ["Yes", "No — it's asynchronous", "Always", "Only with await"], 1, "Async code."),
    q(C, "What's the safest pattern for data loading errors?", ["Boundary only", "Track error state in the component (or let a data library throw to a boundary deliberately)", "Ignore", "Reload"], 1, "Explicit handling."),
    q(C, "Do boundaries catch errors from third-party scripts outside React?", ["Yes", "No", "Only analytics", "Only ads"], 1, "Not part of the tree."),
  ],
};
