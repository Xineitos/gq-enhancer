import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "useRef Recap: DOM Nodes and Mutable Values";
const B = "Ref Callbacks";
const C = "forwardRef: Passing Refs to Child Components";
const D = "useImperativeHandle";
const E = "React 19: ref as a Prop";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "ui-engineer",
  topicSlug: "refs-and-forwardref",
  idPrefix: "ui.refs",
  questions: [
    q(A, "What does useRef(null) return?", ["A state pair", "An object { current: null } that persists across renders", "A DOM node", "A promise"], 1, "Same object every render."),
    q(A, "When does React set inputRef.current to the DOM node?", ["Before render", "After the element mounts (commit)", "Never", "During render"], 1, "Available in effects and handlers."),
    q(A, "What is ref.current after the element unmounts?", ["The node", "null", "undefined forever", "An error"], 1, "React clears it."),
    q(A, "Does updating ref.current cause a re-render?", ["Yes", "No", "Only for DOM refs", "Only in effects"], 1, "Refs are invisible to rendering."),
    q(A, "Which is a good use of a ref?", ["Displaying a counter", "Storing a timer id or focusing an input", "Replacing all state", "Routing"], 1, "Non-visual values and DOM access."),
    q(A, "How do you focus an input on mount?", ["inputRef.focus() in render", "useEffect(() => inputRef.current.focus(), [])", "useState(focus)", "autoFocus only"], 1, "After commit."),
    q(A, "Why not read ref.current during rendering?", ["It's slow", "It may be null and makes rendering impure", "It throws always", "It's fine"], 1, "Use it in effects/handlers."),
    q(A, "How can a ref remember the previous value of a prop?", ["useState", "Update ref.current in an effect after each render", "useMemo", "Context"], 1, "usePrevious pattern."),
    q(A, "Which needs state rather than a ref?", ["A timer id", "Text shown on screen that changes", "A DOM node", "A previous value"], 1, "Visible data needs state."),
    q(B, "What is a ref callback?", ["A promise", "A function passed to ref that React calls with the node (and null on unmount)", "A hook", "An event"], 1, "ref={node => ...}."),
    q(B, "When is a ref callback useful?", ["Never", "Measuring an element as soon as it mounts or managing refs for list items", "Fetching data", "Styling"], 1, "Dynamic refs."),
    q(B, "What does React 19 allow a ref callback to return?", ["A value", "A cleanup function", "JSX", "A promise"], 1, "Run on detach."),
    q(B, "Why wrap a ref callback in useCallback?", ["Required", "So React doesn't detach and reattach it on every render", "Speed up mount", "Security"], 1, "Stable function."),
    q(B, "How can you keep refs for many list items?", ["One useRef per item at top level in a loop", "A Map in a ref, filled by ref callbacks", "Context", "State only"], 1, "Hooks can't be called in loops."),
    q(B, "With ref={node => console.log(node)}, what's logged on unmount?", ["The node", "null", "Nothing", "undefined"], 1, "Called with null."),
    q(B, "Can a ref callback measure an element's size?", ["No", "Yes — e.g. node.getBoundingClientRect()", "Only with state", "Only classes"], 1, "Measurement."),
    q(B, "What's the difference between a ref object and a ref callback?", ["None", "Object: React sets .current. Callback: React calls your function", "Callbacks are deprecated", "Objects are for classes"], 1, "Two forms."),
    q(C, "Before React 19, what happens with <TextInput ref={r} /> on a plain function component?", ["Works", "r.current stays null and React warns", "Error page", "r points to props"], 1, "ref wasn't a normal prop."),
    q(C, "What does forwardRef do?", ["Fetches", "Lets a component receive a ref and pass it to an inner element", "Creates context", "Memoises"], 1, "Ref forwarding."),
    q(C, "What arguments does a forwardRef render function receive?", ["(props)", "(props, ref)", "(ref)", "(state, props)"], 1, "ref as second argument."),
    q(C, "Which correctly forwards a ref to an input?", ["forwardRef(props => <input />)", "forwardRef((props, ref) => <input ref={ref} {...props} />)", "useRef(<input />)", "<input forwardRef />"], 1, "Attach ref to the element."),
    q(C, "Why do design-system components use forwardRef?", ["Required", "So consumers can focus, measure or animate the underlying DOM element", "Styling", "SEO"], 1, "Reusable components."),
    q(C, "Can forwardRef components be wrapped in React.memo?", ["No", "Yes — memo(forwardRef(...))", "Only classes", "Only in React 19"], 1, "They compose."),
    q(C, "Why give the inner function a name in forwardRef(function TextInput(props, ref) {...})?", ["Required", "Better names in DevTools and error messages", "Speed", "Security"], 1, "Display name."),
    q(C, "What does r.current hold after forwarding to an <input>?", ["The component", "The input DOM element", "Props", "null always"], 1, "The DOM node."),
    q(D, "What does useImperativeHandle customise?", ["State", "What the parent receives through the ref", "Context", "Styles"], 1, "Expose a small API."),
    q(D, "Which signature is correct?", ["useImperativeHandle(() => {})", "useImperativeHandle(ref, () => ({ focus }), deps)", "useImperativeHandle(ref)", "useImperativeHandle(state, action)"], 1, "ref, factory, deps."),
    q(D, "Why expose methods instead of the raw DOM node?", ["Required", "Keeps internals private and the API intentional", "Faster", "Smaller bundle"], 1, "Encapsulation."),
    q(D, "A Modal exposes open() and close() via a ref. Which hook?", ["useState", "useImperativeHandle", "useMemo", "useId"], 1, "Imperative API."),
    q(D, "Is imperative code the default way to control React components?", ["Yes", "No — prefer props and state; use imperative handles sparingly", "Always", "Only classes"], 1, "Escape hatch."),
    q(D, "What happens if you forget the deps argument in useImperativeHandle?", ["Error", "The handle is recreated on every render", "Never updates", "Nothing"], 1, "Pass dependencies."),
    q(D, "Inside useImperativeHandle, how do you call the real input's focus?", ["this.focus()", "An inner ref: inputRef.current.focus()", "document.focus()", "ref.focus()"], 1, "Keep an inner ref."),
    q(D, "What does playerRef.current.play() call when VideoPlayer uses useImperativeHandle?", ["The DOM video directly", "The play method you exposed in the handle", "Nothing", "An error"], 1, "Custom API."),
    q(E, "In React 19, how do function components receive ref?", ["Only via forwardRef", "As a regular prop", "Through context", "Not at all"], 1, "ref as a prop."),
    q(E, "Is forwardRef removed in React 19?", ["Yes", "No — it still works, but new code can skip it", "Only for classes", "It throws"], 1, "Backwards compatible."),
    q(E, "Which React 19 component is valid?", ["function Input({ ref, ...p }) { return <input ref={ref} {...p} /> }", "function Input(p, ref) {}", "class Input extends ref {}", "Input = useRef()"], 0, "ref destructured from props."),
    q(E, "Why do you still need to understand forwardRef?", ["You don't", "Most existing code and libraries use it", "It's faster", "React 19 requires it"], 1, "Common in codebases."),
    q(E, "In React 19, what can ref callbacks return?", ["Nothing", "A cleanup function", "JSX", "A promise"], 1, "Cleanup on detach."),
    q(E, "Does React 19's change affect class components?", ["Yes", "No — class refs still point to the instance", "Classes are removed", "Only PureComponent"], 1, "Function components only."),
    q(E, "What's the migration path from forwardRef in React 19?", ["Delete refs", "Read ref from props and drop the forwardRef wrapper", "Use context", "Use state"], 1, "Simpler components."),
    q(F, "You pass ref to a custom component (pre-19) without forwardRef. Result?", ["Works", "The ref stays null", "App crashes", "Ref points to props"], 1, "Forward it."),
    q(F, "A counter stored in ref.current doesn't update on screen. Why?", ["Bug", "Changing a ref doesn't trigger a re-render — use state", "Strict mode", "Keys"], 1, "Refs aren't reactive."),
    q(F, "inputRef.current.focus() is called during render. Problem?", ["None", "current is null on the first render and render must be pure", "It's slow", "It's invalid JSX"], 1, "Do it in an effect."),
    q(F, "Why avoid using refs to change text content directly?", ["Speed", "It fights React's rendering — React may overwrite it", "It's invalid", "Security"], 1, "Use state."),
    q(F, "useRef called inside a loop to create one ref per item. Problem?", ["None", "Breaks the rules of hooks", "Slow", "Memory leak"], 1, "Use a Map with ref callbacks."),
    q(F, "Which is NOT a good reason to use a ref?", ["Focusing an input", "Storing data that the UI displays", "Integrating a chart library", "Measuring an element"], 1, "Displayed data needs state."),
    q(F, "A ref to a conditionally rendered element is null in an effect. Why?", ["Bug", "The element isn't rendered in that render", "Refs are async", "Keys"], 1, "Check the condition."),
    q(F, "Can you use a ref inside useEffect's cleanup safely?", ["Never", "Yes, but copy ref.current to a local variable first if it may change", "Only for DOM", "Only in classes"], 1, "React warns about changing refs in cleanup."),
    q(F, "What's useImperativeHandle without forwardRef (pre-19)?", ["Works", "Useless — there's no ref to attach the handle to", "Required", "Faster"], 1, "Needs a forwarded ref."),
    q(F, "Which hook pairs with forwardRef to expose custom methods?", ["useId", "useImperativeHandle", "useTransition", "useDebugValue"], 1, "Custom ref API."),
  ],
};
