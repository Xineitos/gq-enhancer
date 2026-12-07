import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "What 'Re-render' Actually Means";
const B = "What Triggers a Re-render?";
const C = "Renders Are Snapshots";
const D = "Tracing Render Output";
const E = "Re-renders Don't Necessarily Change the DOM";
const F = "React.memo: Preventing Unnecessary Child Re-renders";

export const pool: TopicPool = {
  kind: "topic",
  subject: "react",
  topicSlug: "rendering-tracing",
  idPrefix: "react.render",
  questions: [
    q(A, "What does it mean when a component 're-renders'?", ["The page reloads", "React calls the component function again to get new JSX", "The DOM is rebuilt from scratch", "The browser repaints everything"], 1, "Rendering is calling your function."),
    q(A, "What does JSX compile to?", ["HTML strings", "Function calls that create React elements (plain objects)", "DOM nodes", "CSS"], 1, "e.g. jsx(\"div\", props)."),
    q(A, "What is a React element?", ["A DOM node", "A lightweight object describing what should appear on screen", "A component class", "A string"], 1, "React compares elements to update the DOM."),
    q(A, "Which two phases does a React update have?", ["Load and run", "Render (calculate) and commit (apply to the DOM)", "Mount and destroy", "Fetch and paint"], 1, "Effects run after commit."),
    q(A, "Should a component's render be pure?", ["No", "Yes — same props and state should give the same JSX, with no side effects", "Only for class components", "Only in production"], 1, "Side effects belong in effects or handlers."),
    q(A, "What must a component return?", ["Only a string", "JSX, a string, a number, null or an array/fragment", "Only a div", "Nothing"], 1, "null renders nothing."),
    q(A, "Why must JSX return a single root element (or fragment)?", ["Style", "A function can return only one value", "For CSS", "React limits nesting"], 1, "Use <>...</> to group."),
    q(A, "How do you write a JavaScript expression inside JSX?", ["{{ expr }}", "{expr}", "${expr}", "(expr)"], 1, "Curly braces."),

    q(B, "Which of these triggers a component to re-render?", ["Changing a local variable", "Its state changing via a setter", "Calling console.log", "Changing a ref"], 1, "State, parent re-renders and context changes."),
    q(B, "When a parent re-renders, what happens to its children by default?", ["Nothing", "They re-render too", "They unmount", "Only the first child re-renders"], 1, "Even if their props didn't change."),
    q(B, "Does changing ref.current cause a re-render?", ["Yes", "No", "Only for DOM refs", "Only once"], 1, "Refs are invisible to rendering."),
    q(B, "Does mutating a variable declared with let inside the component cause a re-render?", ["Yes", "No — and it resets on the next render anyway", "Only if exported", "Only in effects"], 1, "Use state."),
    q(B, "What else re-renders a component that calls useContext(ThemeContext)?", ["Nothing", "The context value changing", "Any CSS change", "Window resize"], 1, "Consumers re-render on value changes."),
    q(B, "What is the first render called?", ["Update", "Mount (initial render)", "Hydrate always", "Commit"], 1, "Later renders are updates."),
    q(B, "Does a parent re-render when only its child's state changes?", ["Yes", "No — state updates re-render the owning component and below", "Always", "Only if memoised"], 1, "Updates flow down, not up."),

    q(C, "What does this log right after a click?", ["1", "0", "undefined", "2"], 1, "The handler belongs to the render where count was 0.", `const [count, setCount] = useState(0);
function handleClick() {
  setCount(count + 1);
  console.log(count);
}`),
    q(C, "What does 'renders are snapshots' mean?", ["Screenshots are taken", "Props and state are fixed for a given render; handlers see those values", "Renders are cached forever", "Renders happen once"], 1, "New values arrive with the next render."),
    q(C, "What does the alert show if you click, then quickly change count before 3 seconds pass?", ["The latest count", "The count from when you clicked", "0 always", "undefined"], 1, "The timeout closed over that render's value.", `function handleClick() {
  setTimeout(() => alert(count), 3000);
}`),
    q(C, "How do you base an update on the latest state instead of a snapshot?", ["Read the DOM", "Pass an updater function: setCount(c => c + 1)", "Use a global", "Call render again"], 1, "React supplies the latest pending value."),
    q(C, "What is count after one click?", ["2", "1", "0", "3"], 1, "Both calls use the snapshot count 0.", `function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
}`),
    q(C, "Does React batch several setState calls in one event handler into one re-render?", ["No", "Yes", "Only in class components", "Only in effects"], 1, "React 18 batches everywhere."),
    q(C, "What does setCount(5); setCount(c => c + 1); give?", ["5", "6", "1", "0"], 1, "Replace with 5, then the updater adds 1."),

    q(D, "How many times does \"render\" log after one click?", ["0", "1", "2", "3"], 1, "One click, one state change, one re-render (batched).", `function App() {
  const [n, setN] = useState(0);
  console.log("render");
  return <button onClick={() => { setN(n + 1); setN(n + 2); }}>{n}</button>;
}`),
    q(D, "What does the button show after one click?", ["1", "2", "3", "0"], 1, "The last call wins: n + 2 with n = 0.", `const [n, setN] = useState(0);
<button onClick={() => { setN(n + 1); setN(n + 2); }}>{n}</button>`),
    q(D, "Which order do parent and child function bodies run in during a render?", ["Child then parent", "Parent then child", "Random", "Parallel"], 1, "The parent's JSX creates the child elements."),
    q(D, "What does {items.length && <List />} render when items is empty?", ["Nothing", "0", "<List />", "false"], 1, "0 is a renderable number; use items.length > 0."),
    q(D, "What does {false} render in JSX?", ["\"false\"", "Nothing", "0", "An error"], 1, "true, false, null and undefined render nothing."),
    q(D, "What renders?", ["Loading...", "Ready", "Both", "Nothing"], 1, "isLoading is false, so the second branch renders.", `const isLoading = false;
return <p>{isLoading ? "Loading..." : "Ready"}</p>;`),
    q(D, "In React 18 Strict Mode (development), why might a log in the component body print twice?", ["A bug", "React renders twice to help find impure components", "Production behaviour", "Two roots"], 1, "Development only."),
    q(D, "What renders for a list without keys?", ["Nothing", "The list, with a key warning in the console", "An error page", "Only the first item"], 1, "Keys help React match items between renders."),

    q(E, "If a component re-renders but its JSX output is identical, what happens to the DOM?", ["It's rebuilt", "Nothing changes in the DOM", "It flickers", "It's cleared"], 1, "React only applies differences."),
    q(E, "What is reconciliation?", ["Merging git branches", "Comparing the new element tree with the previous one to find changes", "Fetching data", "Garbage collection"], 1, "Then React commits only what changed."),
    q(E, "Is a re-render the same as a DOM update?", ["Yes", "No — renders are cheap calculations; DOM updates happen only for differences", "Always", "Only on mount"], 1, "Re-renders aren't automatically a problem."),
    q(E, "What happens to an <input>'s typed text when its parent re-renders with the same JSX?", ["It's cleared", "It's kept — the DOM node is reused", "It's duplicated", "It's selected"], 1, "Same type, same position, same node."),
    q(E, "What makes React destroy and recreate a DOM subtree?", ["Any re-render", "A different element type or key at that position", "A prop change", "A state change"], 1, "e.g. switching <div> to <section>."),
    q(E, "Why is the virtual DOM comparison useful?", ["It replaces the browser", "It lets React batch and minimise real DOM operations", "It speeds up JavaScript", "It caches CSS"], 1, "DOM operations are the expensive part."),
    q(E, "Changing a component's key from 1 to 2 does what?", ["Nothing", "Unmounts the old instance and mounts a new one with fresh state", "Re-renders only", "Throws"], 1, "Keys define identity."),

    q(F, "What does React.memo(Component) do?", ["Caches API calls", "Skips re-rendering when props are shallowly equal to last time", "Memoises state", "Prevents all renders"], 1, "Only helps if props are stable."),
    q(F, "A memoised child receives onClick={() => save()} from the parent. Does memo help?", ["Yes", "No — a new function is created every render, so props differ", "Only once", "Always"], 1, "Wrap it in useCallback."),
    q(F, "A memoised child receives style={{ color: \"red\" }}. Does it skip re-renders?", ["Yes", "No — the inline object is new each render", "Only with keys", "Only in production"], 1, "Hoist or memoise the object."),
    q(F, "Does React.memo stop a component re-rendering when its own state changes?", ["Yes", "No — memo only compares props", "Only for numbers", "Only with context"], 1, "State and context changes still re-render it."),
    q(F, "How does React.memo compare props by default?", ["Deeply", "Shallowly, with Object.is per prop", "By JSON", "By key only"], 1, "A custom compare function is optional."),
    q(F, "When is React.memo worth using?", ["Everywhere", "For components that re-render often with the same props and are expensive", "Never", "Only for the root"], 1, "Measure first."),
    q(F, "A memoised child uses a context whose value changes. Does it re-render?", ["No", "Yes", "Only with props", "Only once"], 1, "Context bypasses memo."),
    q(F, "Parent passes count={5} every render to a memoised Child. Does Child re-render when the parent re-renders?", ["Yes", "No — 5 equals 5", "Always", "Only on mount"], 1, "Primitive props compare by value."),
    q(A, "What does a component's name need to start with to be used in JSX?", ["A lowercase letter", "A capital letter", "use", "An underscore"], 1, "Lowercase names are treated as HTML tags."),
    q(B, "Does passing new props to a child re-render it?", ["No", "Yes — when its parent re-renders with them", "Only on mount", "Only for strings"], 1, "Props arrive with the parent's render."),
    q(D, "What renders for {[\"a\", \"b\"].map(x => <li key={x}>{x}</li>)}?", ["Nothing", "Two list items: a and b", "The string a,b", "An error"], 1, "Arrays of elements render in order."),
    q(E, "Does a re-render reset a component's state?", ["Yes", "No — state persists while the component stays mounted in the same position", "Only for objects", "Only in strict mode"], 1, "Unmounting resets it."),
    q(F, "What does React.memo's optional second argument do?", ["Sets a key", "Provides a custom props comparison function", "Sets a timeout", "Nothing"], 1, "Return true to skip the render."),
  ],
};
