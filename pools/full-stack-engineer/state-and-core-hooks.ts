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
    q(A, "What does useState(0) return?", ["Just the number 0, as the state value", "An array: [value, setter]", "An object with value and set keys", "A ref whose current is 0"], 1, "Usually destructured: const [count, setCount]."),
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
    q(A, "When should you pass a function to the setter (setX(prev => ...))?", ["Never — it's legacy syntax", "When it depends on the old value", "Only when storing strings", "Only inside useEffect"], 1, "Avoids stale values."),
    q(A, "What is useState(() => expensiveInit()) for?", ["Running expensiveInit on each render", "Running it on the first render only", "Making the state update async", "Nothing — the arrow is ignored"], 1, "Lazy initial state."),
    q(A, "Does setting state to the same value (Object.is equal) re-render the children?", ["Always — every set re-renders", "React bails out and skips it", "It throws a warning", "It reloads the component"], 1, "Same value means no change."),
    q(A, "Is state local to each component instance?", ["No — state is shared globally", "Yes — each instance has its own", "Only in class components", "Only when keys are given"], 1, "Two <Counter /> elements count independently."),
    q(A, "Where should state that two sibling components both need live?", ["A copy in each sibling", "Their closest common parent", "A global variable", "Data attributes in the DOM"], 1, "Pass it down as props."),

    q(B, "Why doesn't user.name = \"Ana\"; setUser(user); re-render reliably?", ["Names are read-only once set", "Same object, so React sees no change", "setUser is async and gets dropped", "It throws in Strict Mode"], 1, "Create a new object."),
    q(B, "Which correctly updates one field of an object in state?", ["user.age = 31", "setUser({ ...user, age: 31 })", "setUser(user.age = 31)", "setUser.age(31)"], 1, "Spread then override."),
    q(B, "Which correctly adds an item to an array in state?", ["items.push(x); setItems(items)", "setItems([...items, x])", "setItems(items.push(x))", "items[items.length] = x"], 1, "A new array."),
    q(B, "Which correctly removes the item with id 3?", ["items.splice(2, 1), then setItems(items)", "setItems(items.filter(i => i.id !== 3))", "delete items[3], then setItems([...items])", "setItems(items.filter(i => i.id === 3))"], 1, "filter returns a new array."),
    q(B, "Which correctly toggles done on item 2?", ["items[2].done = !items[2].done; setItems([...items])", "setItems(items.map(i => i.id === 2 ? { ...i, done: !i.done } : i))", "setItems(items.map(i => i.id === 2 ? (i.done = !i.done, i) : i))", "setItems({ ...items, 2: { done: true } })"], 1, "map with a replaced object."),
    q(B, "Updating user.address.city immutably requires...", ["Only spreading the user: { ...user, city }", "{ ...user, address: { ...user.address, city } }", "Mutating address, then { ...user } once", "JSON.parse(JSON.stringify(user)) then mutate"], 1, "Copy every level you change."),
    q(B, "Why does React need immutable updates?", ["It makes JS run faster", "It compares references", "It saves memory", "It doesn't need them"], 1, "New reference = changed."),
    q(B, "Which array method mutates and should be avoided directly on state?", ["map", "sort", "filter", "concat"], 1, "Copy first: [...items].sort()."),

    q(C, "When does useEffect(fn) with no dependency array run?", ["Once", "After every render", "Never", "Only on unmount"], 1, "Usually not what you want."),
    q(C, "When does useEffect(fn, []) run?", ["After every render", "Once, after mount", "Never — [] disables it", "Before the first render"], 1, "Plus cleanup on unmount."),
    q(C, "When does useEffect(fn, [userId]) run?", ["After every render, no matter what", "On mount and when userId changes", "Only when the component unmounts", "Only the first time userId is set"], 1, "Dependencies control re-running."),
    q(C, "Does useEffect run before or after the browser paints?", ["Before render starts, as setup", "After commit, usually post-paint", "During the render, after hooks", "Only on the server during SSR"], 1, "useLayoutEffect runs before paint."),
    q(C, "What happens if an effect uses a prop but leaves it out of the dependency array?", ["Nothing — React tracks it", "It can read a stale prop value", "It throws an error", "React adds it for you"], 1, "The lint rule warns about this."),
    q(C, "What's wrong here?", ["Nothing is wrong — it's a counter", "An infinite loop of setState renders", "count isn't defined on first render", "It runs only once, then stops"], 1, "Add dependencies or move the logic.", `useEffect(() => {
  setCount(count + 1);
});`),
    q(C, "Is useEffect the right place to compute a value derived from props or state?", ["Yes — effects are for derived data", "No — compute it in render or useMemo", "Only for string values", "Only in class components"], 1, "Effects are for syncing with external systems."),
    q(C, "Does React compare dependency array objects deeply?", ["Yes — it deep-compares every object", "No — Object.is, so new objects count as changed", "Only for arrays, which it compares item by item", "Only in Strict Mode, for safety checks"], 1, "Memoise objects or depend on primitives."),

    q(D, "What does the function returned from an effect do?", ["Nothing — the return value is ignored", "Cleans up before re-runs and unmount", "Runs before the effect on each render", "Returns data for the next render"], 1, "Remove listeners, clear timers."),
    q(D, "What does this cleanup prevent?", ["Nothing at all", "Intervals piling up", "Extra renders", "State updates"], 1, "Always clear timers.", `useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);`),
    q(D, "Why can't the effect callback itself be async?", ["It's a syntax error inside hooks", "It'd return a Promise, not cleanup", "Async effects always run slower", "It can — async effects are allowed"], 1, "Define an async function inside and call it."),
    q(D, "What problem does an ignore flag or AbortController in a fetch effect solve?", ["Slow network requests timing out", "An old response overwriting newer data", "CORS errors on cross-origin requests", "Caching of stale responses by the browser"], 1, "Cancel or ignore outdated requests."),
    q(D, "In React 18 Strict Mode during development, why does an effect run twice on mount?", ["A bug in React 18", "It remounts to test your cleanup", "It's production behaviour too", "Double rendering is permanent"], 1, "Only in development."),
    q(D, "Where should you add a window resize listener in a component?", ["In the render body", "In useEffect, removed in cleanup", "In a useState initialiser", "In a ref callback only"], 1, "Side effects go in effects."),
    q(D, "Which three states does a typical fetch component track?", ["id, name, age", "data, loading, error", "props, refs, keys", "start, stop, pause"], 1, "Show the right UI for each."),
    q(D, "Why should cleanup remove an event listener with the same function reference?", ["It's only for style", "Removal needs the same function", "Listeners remove themselves", "It doesn't matter at all"], 1, "Keep the handler in a variable."),

    q(E, "What does useRef(null) return?", ["A [value, setter] state pair", "A persistent { current: null }", "The DOM node it'll attach to", "A function that sets the ref"], 1, "Same object every render."),
    q(E, "Does changing ref.current trigger a re-render?", ["Yes", "No", "Only for DOM refs", "Only in effects"], 1, "Use state for values that affect the UI."),
    q(E, "How do you focus an input with a ref?", ["Call input.focus() on the element directly", "Attach inputRef, then call .current.focus()", "Call useState(focus) when the input mounts", "Call document.focus(inputRef) after render"], 1, "The DOM node is in ref.current after mount."),
    q(E, "What's a good use of useRef besides DOM access?", ["Rendering text that changes", "A timer id or previous value", "Replacing all state", "Routing between pages"], 1, "Instance-like storage."),
    q(E, "What is a rule of hooks?", ["Call hooks inside loops", "Top level only, never conditional", "Only in class components", "After the return statement"], 1, "React relies on call order."),
    q(E, "Where can hooks be called?", ["Any function at all", "Components and custom hooks", "Class components", "Event handlers"], 1, "Not in regular helper functions."),
    q(E, "Why is if (loggedIn) { useState() } a bug?", ["It's fine to do", "Hook order would change", "useState needs a value", "It's slow"], 1, "Always call hooks unconditionally."),
    q(E, "When is ref.current set for a DOM ref?", ["Before the first render", "After the node is attached", "Never automatically", "During the render"], 1, "Read it in effects or handlers."),

    q(F, "A list shows old data after setItems(items) where items was pushed to. Why?", ["Missing keys on the list items", "Mutated, so the reference didn't change", "A stale dependency in the useEffect", "A CSS caching problem in the browser"], 1, "Always create a new array."),
    q(F, "Why does a setInterval callback inside useEffect(..., []) keep seeing count as 0?", ["A known bug in setInterval timing", "It closed over count from render one", "count is secretly stored in a ref", "Strict Mode freezes state in intervals"], 1, "Stale closure."),
    q(F, "You fetch in useEffect without a dependency array and update state. What happens?", ["It fetches just once, on mount", "It refetches after every render", "It never fetches, as deps are missing", "It throws a missing-deps error"], 1, "Add [] or the right dependencies."),
    q(F, "You console.log(state) right after setState(newValue). What prints?", ["newValue", "The old value", "undefined", "A Promise"], 1, "The new value appears in the next render."),
    q(F, "Why store a 'derived' fullName in state alongside firstName and lastName?", ["It's good practice for consistency", "You shouldn't — compute it in render", "React requires derived values in state", "It's faster to read from state"], 1, "Avoid redundant state."),
    q(F, "An effect depends on an options object created in the component body. What happens?", ["It runs once on mount", "It re-runs every render", "It never runs", "It throws an error"], 1, "Move it inside the effect or memoise it."),
    q(E, "What does useRef keep between renders that a normal let variable does not?", ["Nothing — they behave the same", "Its value across renders", "Its styles between renders", "Its props from the parent"], 1, "The component function runs again on every render."),
    q(C, "Which hook should you use for a side effect like updating document.title when count changes?", ["useState with title", "useEffect with [count]", "useRef with title", "useMemo with [count]"], 1, "Sync with an external system after render."),
  ],
};
