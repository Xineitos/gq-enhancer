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
    q(A, "What is an action, typically?", ["A function that updates state", "An object like { type, payload }", "A component that renders state", "A promise that resolves later"], 1, "Describes what happened."),
    q(A, "What does dispatch(action) do?", ["Mutates the state object directly", "Runs the reducer, then re-renders", "Fetches the data for the action", "Logs the action to the console"], 1, "Triggers an update."),
    q(A, "Must a reducer be pure?", ["No — it can fetch freely", "Yes — no side effects", "Only in production", "Only for array state"], 1, "No fetches or randomness."),
    q(A, "What does this render after one click?", ["0", "1", "2", "Error"], 1, "increment adds 1.", `function reducer(state, action) {
  if (action.type === "increment") return { count: state.count + 1 };
  return state;
}
const [state, dispatch] = useReducer(reducer, { count: 0 });
<button onClick={() => dispatch({ type: "increment" })}>{state.count}</button>`),
    q(A, "Where is the reducer function usually defined?", ["Inside the JSX return", "Outside the component", "Inside a useEffect", "Inside a ref's current"], 1, "Easier to test and keeps it stable."),
    q(A, "Which statement is used most often inside reducers to handle action types?", ["A for loop", "switch (action.type)", "try/catch", "A while loop"], 1, "Common pattern."),
    q(A, "What happens if the reducer returns the exact same state object?", ["It throws an error", "React can skip the re-render", "State resets to its initial value", "It causes an infinite loop"], 1, "No change detected."),
    q(B, "When is useReducer usually a better fit than useState?", ["A single boolean flag", "Related values or complex updates", "A single text input", "Never — useState is better"], 1, "Centralised transitions."),
    q(B, "When is useState usually enough?", ["Complex state machines", "Simple values, like a toggle", "Never — always use reducers", "Shopping cart logic"], 1, "Keep it simple."),
    q(B, "What's a testing benefit of reducers?", ["None — reducers need rendering", "Test it as a plain function", "Renders become faster", "Fewer props are needed"], 1, "Pure functions are easy to test."),
    q(B, "Is dispatch's identity stable across renders?", ["No", "Yes", "Only with useCallback", "Only in Strict Mode"], 1, "Safe in dependency arrays."),
    q(B, "Does useReducer replace Redux for every app?", ["Yes — it replaces Redux entirely", "Not always — it's local, not global", "No — they're unrelated tools", "It is Redux under the hood"], 1, "Different scopes."),
    q(B, "Which describes 'impossible states' that reducers help avoid?", ["Values that are null", "Loading and error both true", "Values stored as strings", "State stored in arrays"], 1, "One status field instead of several booleans."),
    q(B, "Both useState and useReducer...", ["Mutate state in place", "Hold state and re-render", "Fetch data on mount", "Return promises"], 1, "Same core job."),
    q(C, "What's a good action naming style?", ["setValueTo3, by value", "What happened: \"item_added\"", "Random unique ids", "Plain numbers like 1, 2"], 1, "Events, not setters."),
    q(C, "How does the reducer receive extra data?", ["Through global variables", "Through action.payload", "Through the component's props", "Through a ref passed in"], 1, "Payload carries data."),
    q(C, "Two dispatches in one click — does the second see the first's result?", ["No — both see the old state", "Yes — they apply in order", "Only if the first is awaited", "It's random which runs first"], 1, "No stale state between dispatches."),
    q(C, "What does this dispatch add?", ["Nothing at all", "Item id 3 added to the cart", "The cart gets cleared", "Item 3 is removed"], 1, "The reducer appends the payload.", `dispatch({ type: "item_added", payload: { id: 3, name: "Pen" } });`),
    q(C, "Can you pass dispatch down to child components?", ["No — it must stay local", "Yes — it's stable to pass", "Only through context", "Only to one child"], 1, "Common pattern."),
    q(C, "What should a reducer do with an action it doesn't recognise?", ["Return undefined", "Return state, or throw", "Reset to initial state", "Fetch fresh data"], 1, "Never return undefined."),
    q(C, "Where should data fetching happen with useReducer?", ["Inside the reducer itself", "In effects or handlers, then dispatch", "During render, before returning", "In the initial state argument"], 1, "Reducers stay pure."),
    q(C, "Which actions model a fetch lifecycle?", ["A single start action", "started, succeeded, failed", "get and set actions", "on and off toggles"], 1, "Status transitions."),
    q(D, "Which reducer case correctly adds an item?", ["state.items.push(x); return state;", "return { ...state, items: [...state.items, x] };", "return { ...state, items: state.items.concat };", "return state.items.push(x);"], 1, "New array and object."),
    q(D, "Which correctly removes the item with id 2?", ["delete state.items[2]; return state;", "return { ...state, items: state.items.filter(i => i.id !== 2) };", "state.items.splice(2, 1); return { ...state };", "return { ...state, items: state.items.filter(i => i.id === 2) };"], 1, "filter returns a new array."),
    q(D, "Which correctly updates one item's quantity?", ["state.items[0].qty = 5; return { ...state };", "return { ...state, items: state.items.map(i => i.id === id ? { ...i, qty } : i) };", "return { ...state, items: state.items.map(i => (i.qty = qty, i)) };", "return { ...state, qty };"], 1, "Replace just that item."),
    q(D, "Why can mutating state in a reducer fail to re-render?", ["It can't — React deep-compares", "Same reference, so no change seen", "Reducers can't mutate state", "Strict Mode blocks the update"], 1, "Return new references."),
    q(D, "Which library is often used to write 'mutating' reducer code safely?", ["Lodash", "Immer", "Axios", "Moment"], 1, "Produces immutable updates."),
    q(D, "Updating state.form.email requires spreading which levels?", ["Only the top-level state", "Both state and state.form", "Nothing — just assign it", "Only the form object"], 1, "Every changed level."),
    q(D, "What does returning { ...state } for every action cause?", ["Nothing — it's the right way", "New objects force re-renders", "It throws an error", "It makes renders faster"], 1, "Return state unchanged when nothing changes."),
    q(D, "Is it fine to sort state.items in place inside the reducer?", ["Yes — it's the same array", "No — copy first, then sort", "Only for number arrays", "Only for string arrays"], 1, "sort mutates."),
    q(E, "What does the third argument in useReducer(reducer, arg, init) do?", ["Adds middleware to dispatch", "Lazily builds initial state once", "Logs every dispatched action", "Sets a timeout on actions"], 1, "Lazy initialisation."),
    q(E, "Why use lazy initialisation?", ["It's required by React", "Skips costly setup on re-renders", "It speeds up each dispatch", "It enables context support"], 1, "Runs once."),
    q(E, "How can deep components dispatch actions without prop drilling?", ["Global variables", "Provide dispatch via context", "Refs passed through props", "Custom DOM events"], 1, "Context + useReducer."),
    q(E, "Why put state and dispatch in separate contexts?", ["React requires it", "Dispatch-only parts skip re-renders", "It makes the bundle smaller", "It's more secure that way"], 1, "dispatch is stable."),
    q(E, "What pattern does useReducer + context resemble?", ["The MVC pattern", "A lightweight Redux store", "GraphQL resolvers", "Only an observer"], 1, "Global state without a library."),
    q(E, "What's a good way to reset reducer state when a userId prop changes?", ["Mutate state in an effect", "Render it with key={userId}", "Store it in a global variable", "Reload the whole page"], 1, "Key remounts it."),
    q(E, "Can you initialise useReducer from props?", ["No — only constants", "Yes — initialState or init", "Only string props", "Only in class components"], 1, "Initial value only."),
    q(E, "Which hook reads the dispatch from a DispatchContext?", ["useState(DispatchContext)", "useContext(DispatchContext)", "useRef(DispatchContext)", "useReducer(DispatchContext)"], 1, "Context consumer."),
    q(F, "Why does React call your reducer twice in Strict Mode development?", ["It's a dev-mode bug", "To expose impure reducers", "For performance", "Production does it too"], 1, "Keep reducers pure."),
    q(F, "A reducer has no default case and receives an unknown action. Result?", ["Nothing — the old state stays", "It returns undefined, wiping state", "It always throws a TypeError", "React ignores the action safely"], 1, "Return state or throw."),
    q(F, "You log state right after dispatch in the same handler. What prints?", ["The new state", "The old state", "undefined", "A promise"], 1, "New state arrives next render."),
    q(F, "A reducer calls fetch(). What's wrong?", ["Nothing — fetch is fine there", "Side effects break purity", "fetch isn't allowed in JS", "It's just slow"], 1, "Fetch in effects."),
    q(F, "A reducer uses Math.random() to create ids. Problem?", ["None — ids just need to be unique", "Impure — make ids in the handler", "It's a syntax error", "It's slow to generate"], 1, "Keep reducers deterministic."),
    q(F, "Why avoid a giant reducer handling unrelated state?", ["It's invalid in React", "It gets hard to follow — split it", "It's slower to dispatch", "React requires one reducer"], 1, "Keep concerns separate."),
    q(F, "Dispatching inside render causes what?", ["Nothing happens", "An infinite render loop", "Only a warning", "Faster renders"], 1, "Dispatch in handlers/effects."),
    q(F, "Is a reducer a good place to navigate to another page?", ["Yes — it's the best place", "No — do it in a handler", "Only after success", "Only in Next.js"], 1, "Reducers only compute state."),
    q(F, "Which is the bigger risk: mutating state or using too many action types?", ["Too many action types", "Mutating — it breaks detection", "Neither is a real risk", "Both are equally risky"], 1, "Immutability matters most."),
    q(F, "Can useReducer and useState be used in the same component?", ["No", "Yes", "Only one reducer", "Only in classes"], 1, "Mix as needed."),
  ],
};
