import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Reducers and Actions";
const B = "useReducer vs useState";
const C = "Dispatching and Action Payloads";
const D = "Immutable Updates in Reducers";
const E = "Lazy Initialisation and useReducer with Context";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "ui-engineer",
  topicSlug: "usereducer",
  idPrefix: "ui.reducer",
  questions: [
    q(A, "What does useReducer(reducer, initialState) return?", ["Just the state", "[state, dispatch]", "A promise", "A context"], 1, "State plus a dispatch function."),
    q(A, "What is a reducer's signature?", ["(action) => void", "(state, action) => newState", "(dispatch) => state", "() => state"], 1, "Pure function of state and action."),
    q(A, "What is an action, typically?", ["A function", "A plain object like { type: \"added\", payload }", "A component", "A promise"], 1, "Describes what happened."),
    q(A, "What does dispatch(action) do?", ["Mutates state directly", "Runs the reducer with the current state and action, then re-renders with the result", "Fetches data", "Logs"], 1, "Triggers an update."),
    q(A, "Must a reducer be pure?", ["No", "Yes — same inputs give the same output with no side effects", "Only in production", "Only for arrays"], 1, "No fetches or randomness."),
    q(A, "What does this render after one click?", ["0", "1", "2", "Error"], 1, "increment adds 1.", `function reducer(state, action) {
  if (action.type === "increment") return { count: state.count + 1 };
  return state;
}
const [state, dispatch] = useReducer(reducer, { count: 0 });
<button onClick={() => dispatch({ type: "increment" })}>{state.count}</button>`),
    q(A, "Where is the reducer function usually defined?", ["Inside JSX", "Outside the component (or in its own module)", "In useEffect", "In a ref"], 1, "Easier to test and keeps it stable."),
    q(A, "Which statement is used most often inside reducers to handle action types?", ["for loop", "switch on action.type", "try/catch", "while"], 1, "Common pattern."),
    q(A, "What happens if the reducer returns the exact same state object?", ["Error", "React can skip re-rendering", "State resets", "Infinite loop"], 1, "No change detected."),
    q(B, "When is useReducer usually a better fit than useState?", ["A single boolean", "Several related values that change together or complex update logic", "A text input only", "Never"], 1, "Centralised transitions."),
    q(B, "When is useState usually enough?", ["Complex state machines", "Simple independent values like a toggle", "Never", "Shopping carts"], 1, "Keep it simple."),
    q(B, "What's a testing benefit of reducers?", ["None", "You can unit test the reducer as a plain function without rendering", "Faster renders", "Fewer props"], 1, "Pure functions are easy to test."),
    q(B, "Is dispatch's identity stable across renders?", ["No", "Yes", "Only with useCallback", "Only in Strict Mode"], 1, "Safe in dependency arrays."),
    q(B, "Does useReducer replace Redux for every app?", ["Yes", "Not always — it's local state; Redux/Zustand add global stores, devtools and middleware", "No relation", "It is Redux"], 1, "Different scopes."),
    q(B, "Which describes 'impossible states' that reducers help avoid?", ["Nulls", "Combinations like loading and error both true at once", "Strings", "Arrays"], 1, "One status field instead of several booleans."),
    q(B, "Both useState and useReducer...", ["Mutate state", "Hold state and trigger re-renders when it changes", "Fetch data", "Return promises"], 1, "Same core job."),
    q(C, "What's a good action naming style?", ["setValueTo3", "Describe what happened, e.g. \"item_added\"", "Random ids", "Numbers"], 1, "Events, not setters."),
    q(C, "How does the reducer receive extra data?", ["Global variables", "Through action.payload (or other action fields)", "Props", "Refs"], 1, "Payload carries data."),
    q(C, "Two dispatches in one click — does the second see the first's result?", ["No", "Yes — React applies queued actions in order to the latest state", "Only with await", "Random"], 1, "No stale state between dispatches."),
    q(C, "What does this dispatch add?", ["Nothing", "A new item with id 3 to the cart", "Clears the cart", "Removes item 3"], 1, "The reducer appends the payload.", `dispatch({ type: "item_added", payload: { id: 3, name: "Pen" } });`),
    q(C, "Can you pass dispatch down to child components?", ["No", "Yes — it's stable and lets children trigger updates", "Only through context", "Only once"], 1, "Common pattern."),
    q(C, "What should a reducer do with an action it doesn't recognise?", ["Return undefined", "Return the current state or throw an error", "Reset state", "Fetch data"], 1, "Never return undefined."),
    q(C, "Where should data fetching happen with useReducer?", ["Inside the reducer", "In an effect or handler, dispatching actions like loaded/failed", "In render", "In the initial state"], 1, "Reducers stay pure."),
    q(C, "Which actions model a fetch lifecycle?", ["start only", "fetch_started, fetch_succeeded, fetch_failed", "get, set", "on, off"], 1, "Status transitions."),
    q(D, "Which reducer case correctly adds an item?", ["state.items.push(x); return state;", "return { ...state, items: [...state.items, x] };", "state = x;", "return state.items.push(x);"], 1, "New array and object."),
    q(D, "Which correctly removes the item with id 2?", ["delete state.items[2]", "return { ...state, items: state.items.filter(i => i.id !== 2) };", "state.items.splice(2)", "return state"], 1, "filter returns a new array."),
    q(D, "Which correctly updates one item's quantity?", ["state.items[0].qty = 5", "return { ...state, items: state.items.map(i => i.id === id ? { ...i, qty } : i) };", "return state", "items.sort()"], 1, "Replace just that item."),
    q(D, "Why can mutating state in a reducer fail to re-render?", ["It can't", "The state reference stays the same, so React sees no change", "Reducers can't mutate", "Strict mode blocks it"], 1, "Return new references."),
    q(D, "Which library is often used to write 'mutating' reducer code safely?", ["Lodash", "Immer", "Axios", "Moment"], 1, "Produces immutable updates."),
    q(D, "Updating state.form.email requires spreading which levels?", ["Only state", "state and state.form", "Nothing", "Only form"], 1, "Every changed level."),
    q(D, "What does returning { ...state } for every action cause?", ["Nothing", "A new object even when nothing changed, forcing re-renders", "Errors", "Faster renders"], 1, "Return state unchanged when nothing changes."),
    q(D, "Is it fine to sort state.items in place inside the reducer?", ["Yes", "No — copy first: [...state.items].sort()", "Only numbers", "Only strings"], 1, "sort mutates."),
    q(E, "What does the third argument in useReducer(reducer, arg, init) do?", ["Middleware", "Lazily computes the initial state by calling init(arg) once", "Logs actions", "Sets a timeout"], 1, "Lazy initialisation."),
    q(E, "Why use lazy initialisation?", ["Required", "Avoid recomputing an expensive initial state (e.g. parsing localStorage) every render", "Speed up dispatch", "Enable context"], 1, "Runs once."),
    q(E, "How can deep components dispatch actions without prop drilling?", ["Globals", "Provide dispatch through context", "Refs", "Events"], 1, "Context + useReducer."),
    q(E, "Why put state and dispatch in separate contexts?", ["Required", "Components that only dispatch don't re-render when state changes", "Smaller bundle", "Security"], 1, "dispatch is stable."),
    q(E, "What pattern does useReducer + context resemble?", ["MVC", "A lightweight Redux-style store", "GraphQL", "Observer only"], 1, "Global state without a library."),
    q(E, "What's a good way to reset reducer state when a userId prop changes?", ["Mutate state", "Render the component with key={userId}", "Global variable", "Reload the page"], 1, "Key remounts it."),
    q(E, "Can you initialise useReducer from props?", ["No", "Yes — via initialState or the init function", "Only strings", "Only in classes"], 1, "Initial value only."),
    q(E, "Which hook reads the dispatch from a DispatchContext?", ["useState", "useContext(DispatchContext)", "useRef", "useReducer"], 1, "Context consumer."),
    q(F, "Why does React call your reducer twice in Strict Mode development?", ["Bug", "To surface impure reducers with side effects", "Performance", "Production behaviour"], 1, "Keep reducers pure."),
    q(F, "A reducer has no default case and receives an unknown action. Result?", ["Nothing", "It returns undefined and wipes out state", "It throws always", "It ignores it"], 1, "Return state or throw."),
    q(F, "You log state right after dispatch in the same handler. What prints?", ["The new state", "The old state", "undefined", "A promise"], 1, "New state arrives next render."),
    q(F, "A reducer calls fetch(). What's wrong?", ["Nothing", "Side effects break purity and may run twice", "fetch isn't allowed in JS", "It's slow"], 1, "Fetch in effects."),
    q(F, "A reducer uses Math.random() to create ids. Problem?", ["None", "Impure — results differ between calls; generate ids in the handler and pass them in", "Syntax", "Slow"], 1, "Keep reducers deterministic."),
    q(F, "Why avoid a giant reducer handling unrelated state?", ["It's invalid", "It becomes hard to follow — split into separate reducers or hooks", "Speed", "Required"], 1, "Keep concerns separate."),
    q(F, "Dispatching inside render causes what?", ["Nothing", "An infinite render loop", "A warning only", "Faster renders"], 1, "Dispatch in handlers/effects."),
    q(F, "Is a reducer a good place to navigate to another page?", ["Yes", "No — that's a side effect; do it in a handler or effect", "Only on success", "Only in Next.js"], 1, "Reducers only compute state."),
    q(F, "Which is the bigger risk: mutating state or using too many action types?", ["Too many types", "Mutating state — it breaks change detection", "Neither", "Both equal"], 1, "Immutability matters most."),
    q(F, "Can useReducer and useState be used in the same component?", ["No", "Yes", "Only one reducer", "Only in classes"], 1, "Mix as needed."),
  ],
};
