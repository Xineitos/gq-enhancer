import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "useState";
const B = "Updating Objects and Arrays Immutably";
const C = "useEffect and the Dependency Array";
const D = "Cleanup and Data Fetching";
const E = "useRef and the Rules of Hooks";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "full-stack-engineer",
  topicSlug: "state-and-core-hooks",
  idPrefix: "fs.hooks",
  questions: [
    q(A, "What does useState(0) return?", ["Just 0", "An array: [currentValue, setterFunction]", "An object", "A ref"], 1, "Usually destructured: const [count, setCount]."),
    q(A, "What happens when you call setCount(5)?", ["count changes immediately in the current render", "React schedules a re-render where count is 5", "Nothing", "The page reloads"], 1, "State updates trigger re-renders."),
    q(A, "What does this log after a click?", ["1", "0", "undefined", "2"], 1, "The handler sees the count from the render it belongs to.", `const [count, setCount] = useState(0);
const onClick = () => {
  setCount(count + 1);
  console.log(count);
};`),
    q(A, "What is count after one click?", ["3", "1", "0", "2"], 1, "All three calls use the same stale count (0).", `const onClick = () => {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
};`),
    q(A, "What is count after one click?", ["1", "3", "0", "2"], 1, "Updater functions receive the latest pending value.", `const onClick = () => {
  setCount(c => c + 1);
  setCount(c => c + 1);
  setCount(c => c + 1);
};`),
    q(A, "When should you pass a function to the setter (setX(prev => ...))?", ["Never", "When the new value depends on the previous value", "Only for strings", "Only in effects"], 1, "Avoids stale values."),
    q(A, "What is useState(() => expensiveInit()) for?", ["Running expensiveInit every render", "Running the initializer only on the first render", "Making state async", "Nothing"], 1, "Lazy initial state."),
    q(A, "Does setting state to the same value (Object.is equal) re-render the children?", ["Always", "React bails out and usually skips the re-render", "It throws", "It reloads"], 1, "Same value means no change."),
    q(A, "Is state local to each component instance?", ["No, shared globally", "Yes — each rendered instance has its own state", "Only for class components", "Only with keys"], 1, "Two <Counter /> elements count independently."),
    q(A, "Where should state that two sibling components both need live?", ["In each sibling", "In their closest common parent (lifting state up)", "In a global variable", "In the DOM"], 1, "Pass it down as props."),

    q(B, "Why doesn't user.name = \"Ana\"; setUser(user); re-render reliably?", ["Names can't change", "It's the same object reference, so React sees no change", "setUser is async", "It throws"], 1, "Create a new object."),
    q(B, "Which correctly updates one field of an object in state?", ["user.age = 31", "setUser({ ...user, age: 31 })", "setUser(user.age = 31)", "setUser.age(31)"], 1, "Spread then override."),
    q(B, "Which correctly adds an item to an array in state?", ["items.push(x); setItems(items)", "setItems([...items, x])", "setItems(items.push(x))", "items[items.length] = x"], 1, "A new array."),
    q(B, "Which correctly removes the item with id 3?", ["items.splice(...)", "setItems(items.filter(i => i.id !== 3))", "delete items[3]", "setItems(items.pop())"], 1, "filter returns a new array."),
    q(B, "Which correctly toggles done on item 2?", ["items[2].done = !items[2].done", "setItems(items.map(i => i.id === 2 ? { ...i, done: !i.done } : i))", "setItems(items.sort())", "setItems(items)"], 1, "map with a replaced object."),
    q(B, "Updating user.address.city immutably requires...", ["Only spreading user", "Spreading user and address: { ...user, address: { ...user.address, city } }", "Mutating address", "JSON.parse"], 1, "Copy every level you change."),
    q(B, "Why does React need immutable updates?", ["Speed of JS", "It compares references to detect changes", "To save memory", "It doesn't"], 1, "New reference = changed."),
    q(B, "Which array method mutates and should be avoided directly on state?", ["map", "sort", "filter", "concat"], 1, "Copy first: [...items].sort()."),

    q(C, "When does useEffect(fn) with no dependency array run?", ["Once", "After every render", "Never", "Only on unmount"], 1, "Usually not what you want."),
    q(C, "When does useEffect(fn, []) run?", ["Every render", "Once after the first render (mount)", "Never", "Before render"], 1, "Plus cleanup on unmount."),
    q(C, "When does useEffect(fn, [userId]) run?", ["Every render", "After mount and whenever userId changes", "Only on unmount", "Only once"], 1, "Dependencies control re-running."),
    q(C, "Does useEffect run before or after the browser paints?", ["Before render", "After render is committed (typically after paint)", "During render", "Only on the server"], 1, "useLayoutEffect runs before paint."),
    q(C, "What happens if an effect uses a prop but leaves it out of the dependency array?", ["Nothing", "The effect can use a stale value of that prop", "It throws", "React adds it"], 1, "The lint rule warns about this."),
    q(C, "What's wrong here?", ["Nothing", "Infinite loop — the effect sets state on every render, which re-renders", "count isn't defined", "It runs once"], 1, "Add dependencies or move the logic.", `useEffect(() => {
  setCount(count + 1);
});`),
    q(C, "Is useEffect the right place to compute a value derived from props or state?", ["Yes", "No — compute it during render (or useMemo)", "Only for strings", "Only in class components"], 1, "Effects are for syncing with external systems."),
    q(C, "Does React compare dependency array objects deeply?", ["Yes", "No — it uses Object.is, so a new object each render counts as changed", "Only arrays", "Only in strict mode"], 1, "Memoise objects or depend on primitives."),

    q(D, "What does the function returned from an effect do?", ["Nothing", "Cleans up before the effect re-runs and on unmount", "Runs first", "Returns data"], 1, "Remove listeners, clear timers."),
    q(D, "What does this cleanup prevent?", ["Nothing", "Intervals piling up after re-runs or unmount", "Rendering", "State updates"], 1, "Always clear timers.", `useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);`),
    q(D, "Why can't the effect callback itself be async?", ["Syntax error", "It would return a Promise, but React expects nothing or a cleanup function", "Async is slow", "It can"], 1, "Define an async function inside and call it."),
    q(D, "What problem does an ignore flag or AbortController in a fetch effect solve?", ["Slow requests", "A stale response for an old userId overwriting newer data (race condition)", "CORS", "Caching"], 1, "Cancel or ignore outdated requests."),
    q(D, "In React 18 Strict Mode during development, why does an effect run twice on mount?", ["A bug", "React mounts, unmounts and remounts to check your cleanup works", "Production behaviour", "Double rendering is permanent"], 1, "Only in development."),
    q(D, "Where should you add a window resize listener in a component?", ["In the render body", "In useEffect, with removal in the cleanup", "In useState", "In a ref"], 1, "Side effects go in effects."),
    q(D, "Which three states does a typical fetch component track?", ["id, name, age", "data, loading, error", "props, refs, keys", "start, stop, pause"], 1, "Show the right UI for each."),
    q(D, "Why should cleanup remove an event listener with the same function reference?", ["Style", "removeEventListener only removes that exact function", "Listeners auto-remove", "It doesn't matter"], 1, "Keep the handler in a variable."),

    q(E, "What does useRef(null) return?", ["A state value", "A mutable object { current: null } that persists across renders", "A DOM node", "A function"], 1, "Same object every render."),
    q(E, "Does changing ref.current trigger a re-render?", ["Yes", "No", "Only for DOM refs", "Only in effects"], 1, "Use state for values that affect the UI."),
    q(E, "How do you focus an input with a ref?", ["input.focus()", "<input ref={inputRef} /> then inputRef.current.focus()", "useState(focus)", "document.focus(ref)"], 1, "The DOM node is in ref.current after mount."),
    q(E, "What's a good use of useRef besides DOM access?", ["Rendering text", "Storing a timer id or previous value without causing renders", "Replacing all state", "Routing"], 1, "Instance-like storage."),
    q(E, "What is a rule of hooks?", ["Call hooks in loops", "Call hooks only at the top level, not inside conditions or loops", "Only call hooks in class components", "Call hooks after return"], 1, "React relies on call order."),
    q(E, "Where can hooks be called?", ["Any function", "Function components and custom hooks", "Class components", "Event handlers"], 1, "Not in regular helper functions."),
    q(E, "Why is if (loggedIn) { useState() } a bug?", ["It's fine", "Hook order would change between renders", "useState needs a value", "It's slow"], 1, "Always call hooks unconditionally."),
    q(E, "When is ref.current set for a DOM ref?", ["Before the first render", "After React attaches the node (after commit)", "Never", "During render"], 1, "Read it in effects or handlers."),

    q(F, "A list shows old data after setItems(items) where items was pushed to. Why?", ["Keys", "The array was mutated, so its reference didn't change", "useEffect", "CSS"], 1, "Always create a new array."),
    q(F, "Why does a setInterval callback inside useEffect(..., []) keep seeing count as 0?", ["Interval bug", "It closed over count from the first render — use setCount(c => c + 1)", "count is a ref", "Strict mode"], 1, "Stale closure."),
    q(F, "You fetch in useEffect without a dependency array and update state. What happens?", ["Fetches once", "Fetches after every render — an endless loop", "Never fetches", "Throws"], 1, "Add [] or the right dependencies."),
    q(F, "You console.log(state) right after setState(newValue). What prints?", ["newValue", "The old value", "undefined", "A Promise"], 1, "The new value appears in the next render."),
    q(F, "Why store a 'derived' fullName in state alongside firstName and lastName?", ["Good practice", "You shouldn't — compute it during render to avoid out-of-sync state", "Required by React", "For speed"], 1, "Avoid redundant state."),
    q(F, "An effect depends on an options object created in the component body. What happens?", ["Runs once", "It re-runs every render because the object is new each time", "It never runs", "It throws"], 1, "Move it inside the effect or memoise it."),
    q(E, "What does useRef keep between renders that a normal let variable does not?", ["Nothing", "Its value — a let inside the component resets every render", "Styling", "Props"], 1, "The component function runs again on every render."),
    q(C, "Which hook should you use for a side effect like updating document.title when count changes?", ["useState", "useEffect with [count]", "useRef", "useMemo"], 1, "Sync with an external system after render."),
  ],
};
