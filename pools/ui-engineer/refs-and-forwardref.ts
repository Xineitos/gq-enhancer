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
    q(A, "What does useRef(null) return?", ["A [value, setter] state pair", "A { current: null } kept across renders", "The DOM node it will attach to", "A promise resolving to the node"], 1, "Same object every render."),
    q(A, "When does React set inputRef.current to the DOM node?", ["Before the first render", "After it mounts, at commit", "Never — you set it yourself", "During the render phase"], 1, "Available in effects and handlers."),
    q(A, "What is ref.current after the element unmounts?", ["The node", "null", "undefined forever", "An error"], 1, "React clears it."),
    q(A, "Does updating ref.current cause a re-render?", ["Yes", "No", "Only for DOM refs", "Only in effects"], 1, "Refs are invisible to rendering."),
    q(A, "Which is a good use of a ref?", ["Displaying a live counter", "A timer id, or focusing an input", "Replacing component state", "Routing between pages"], 1, "Non-visual values and DOM access."),
    q(A, "How do you focus an input on mount?", ["Call inputRef.focus() during render", "Focus inputRef.current in an effect", "useState(focus) on the input", "autoFocus is the only way"], 1, "After commit."),
    q(A, "Why not read ref.current during rendering?", ["Reading it is slow", "It may be null; render goes impure", "It always throws an error", "It's fine to read anywhere"], 1, "Use it in effects/handlers."),
    q(A, "How can a ref remember the previous value of a prop?", ["Store it in useState", "Set ref.current in an effect", "Cache it with useMemo", "Share it through context"], 1, "usePrevious pattern."),
    q(A, "Which needs state rather than a ref?", ["A timer or interval id", "On-screen text that changes", "A reference to a DOM node", "A previous prop value"], 1, "Visible data needs state."),
    q(B, "What is a ref callback?", ["A promise that resolves to the node", "A function React calls with the node", "A hook that returns a fresh ref object", "An event React fires once on mount"], 1, "ref={node => ...}."),
    q(B, "When is a ref callback useful?", ["Never — objects cover it", "Measuring on mount, or refs for lists", "Fetching data for the element", "Styling the element directly"], 1, "Dynamic refs."),
    q(B, "What does React 19 allow a ref callback to return?", ["A value to store", "A cleanup function", "JSX to render", "A promise to await"], 1, "Run on detach."),
    q(B, "Why wrap a ref callback in useCallback?", ["React requires it", "So it isn't re-attached every render", "It speeds up the first mount", "It's a security requirement"], 1, "Stable function."),
    q(B, "How can you keep refs for many list items?", ["One useRef per item at top level in a loop", "A Map in a ref, filled by ref callbacks", "Context", "State only"], 1, "Hooks can't be called in loops."),
    q(B, "With ref={node => console.log(node)}, what's logged on unmount?", ["The node", "null", "Nothing", "undefined"], 1, "Called with null."),
    q(B, "Can a ref callback measure an element's size?", ["No — refs can't measure", "Yes — getBoundingClientRect()", "Only together with state", "Only in class components"], 1, "Measurement."),
    q(B, "What's the difference between a ref object and a ref callback?", ["None — they're fully interchangeable", "Objects get .current set; callbacks get called", "Callbacks are deprecated as of React 18", "Objects only work with class components"], 1, "Two forms."),
    q(C, "Before React 19, what happens with <TextInput ref={r} /> on a plain function component?", ["It works like any other prop", "r.current stays null; React warns", "An error page is shown", "r points to the props object"], 1, "ref wasn't a normal prop."),
    q(C, "What does forwardRef do?", ["Fetches the DOM node for the parent", "Passes a ref through to an inner element", "Creates a context that shares refs", "Memoises the component like React.memo"], 1, "Ref forwarding."),
    q(C, "What arguments does a forwardRef render function receive?", ["(props)", "(props, ref)", "(ref)", "(state, props)"], 1, "ref as second argument."),
    q(C, "Which correctly forwards a ref to an input?", ["forwardRef(props => <input {...props} />)", "forwardRef((props, ref) => <input ref={ref} {...props} />)", "forwardRef((ref, props) => <input ref={ref} {...props} />)", "forwardRef(props => <input ref={props.ref} />)"], 1, "Attach ref to the element."),
    q(C, "Why do design-system components use forwardRef?", ["React requires it for published libraries", "So users can focus or measure the DOM node", "It's needed for passing className props", "It's needed for server rendering and SEO"], 1, "Reusable components."),
    q(C, "Can forwardRef components be wrapped in React.memo?", ["No — they're incompatible", "Yes — memo(forwardRef(...))", "Only class components", "Only in React 19"], 1, "They compose."),
    q(C, "Why give the inner function a name in forwardRef(function TextInput(props, ref) {...})?", ["React requires a name", "Clearer DevTools names and errors", "It runs faster with a name", "It's a security measure"], 1, "Display name."),
    q(C, "What does r.current hold after forwarding to an <input>?", ["The component", "The input DOM element", "Props", "null always"], 1, "The DOM node."),
    q(D, "What does useImperativeHandle customise?", ["The component's state", "What the parent's ref gets", "The context value", "The component's styles"], 1, "Expose a small API."),
    q(D, "Which signature is correct?", ["useImperativeHandle(() => ({ focus }))", "useImperativeHandle(ref, () => ({ focus }), deps)", "useImperativeHandle(ref, { focus }, deps)", "useImperativeHandle(state, action)"], 1, "ref, factory, deps."),
    q(D, "Why expose methods instead of the raw DOM node?", ["React requires it", "Internals stay private", "It's faster", "Smaller bundle"], 1, "Encapsulation."),
    q(D, "A Modal exposes open() and close() via a ref. Which hook?", ["useState with a flag", "useImperativeHandle", "useMemo for methods", "useId for the dialog"], 1, "Imperative API."),
    q(D, "Is imperative code the default way to control React components?", ["Yes — it's the main pattern", "No — prefer props and state", "Always, for every component", "Only in class components"], 1, "Escape hatch."),
    q(D, "What happens if you forget the deps argument in useImperativeHandle?", ["It throws an error", "It's rebuilt on every render", "It never updates after mount", "Nothing changes at all"], 1, "Pass dependencies."),
    q(D, "Inside useImperativeHandle, how do you call the real input's focus?", ["this.focus() in the handle", "inputRef.current.focus()", "document.focus() on it", "ref.focus() on the outer ref"], 1, "Keep an inner ref."),
    q(D, "What does playerRef.current.play() call when VideoPlayer uses useImperativeHandle?", ["The DOM video's play directly", "The play you exposed in the handle", "Nothing — handles can't call methods", "It throws a TypeError"], 1, "Custom API."),
    q(E, "In React 19, how do function components receive ref?", ["Only via forwardRef", "As a regular prop", "Through context", "Not at all"], 1, "ref as a prop."),
    q(E, "Is forwardRef removed in React 19?", ["Yes — it's fully removed", "No — it works but is optional", "Only for class components", "It throws a deprecation error"], 1, "Backwards compatible."),
    q(E, "Which React 19 component is valid?", ["function Input({ ref, ...p }) { return <input ref={ref} {...p} /> }", "function Input(p, ref) { return <input ref={ref} {...p} /> }", "function Input({ ...p }) { return <input ref={p.forwardedRef} /> }", "const Input = useRef((p) => <input {...p} />)"], 0, "ref destructured from props."),
    q(E, "Why do you still need to understand forwardRef?", ["You don't — it's gone", "Existing code still uses it", "It's faster than props", "React 19 requires it"], 1, "Common in codebases."),
    q(E, "In React 19, what can ref callbacks return?", ["Nothing at all", "A cleanup function", "JSX to render", "A promise to await"], 1, "Cleanup on detach."),
    q(E, "Does React 19's change affect class components?", ["Yes — they change too", "No — they still get the instance", "Classes are removed", "Only PureComponent changes"], 1, "Function components only."),
    q(E, "What's the migration path from forwardRef in React 19?", ["Remove all refs from the components", "Read ref from props; drop the wrapper", "Pass every ref through a context", "Store refs in state instead of props"], 1, "Simpler components."),
    q(F, "You pass ref to a custom component (pre-19) without forwardRef. Result?", ["Works", "The ref stays null", "App crashes", "Ref points to props"], 1, "Forward it."),
    q(F, "A counter stored in ref.current doesn't update on screen. Why?", ["A bug in useRef", "Ref changes don't re-render", "Strict Mode blocks it", "A missing key prop"], 1, "Refs aren't reactive."),
    q(F, "inputRef.current.focus() is called during render. Problem?", ["None — it works on every render", "It's null on first render, and impure", "It's slow, so it should be memoised", "It's invalid JSX and fails to compile"], 1, "Do it in an effect."),
    q(F, "Why avoid using refs to change text content directly?", ["It's slower than state", "React may overwrite it", "It's invalid in React", "It's a security risk"], 1, "Use state."),
    q(F, "useRef called inside a loop to create one ref per item. Problem?", ["None — it's fine", "It breaks hook rules", "It's slow", "It leaks memory"], 1, "Use a Map with ref callbacks."),
    q(F, "Which is NOT a good reason to use a ref?", ["Focusing an input", "Storing data that the UI displays", "Integrating a chart library", "Measuring an element"], 1, "Displayed data needs state."),
    q(F, "A ref to a conditionally rendered element is null in an effect. Why?", ["A bug in React refs", "It isn't rendered then", "Refs are set async", "A missing key prop"], 1, "Check the condition."),
    q(F, "Can you use a ref inside useEffect's cleanup safely?", ["Never — it's always null", "Yes, but copy ref.current first", "Only for DOM refs", "Only in class components"], 1, "React warns about changing refs in cleanup."),
    q(F, "What's useImperativeHandle without forwardRef (pre-19)?", ["It works the same way", "Useless — no ref to attach to", "It's required for refs", "It's faster without it"], 1, "Needs a forwarded ref."),
    q(F, "Which hook pairs with forwardRef to expose custom methods?", ["useId", "useImperativeHandle", "useTransition", "useDebugValue"], 1, "Custom ref API."),
  ],
};
