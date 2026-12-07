import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Synthetic Events";
const B = "What e.preventDefault() Actually Stops";
const C = "Event Bubbling and stopPropagation";
const D = "State Updates from Events";
const E = "Passing Handlers as Props";
const F = "Controlled vs Uncontrolled Inputs";

export const pool: TopicPool = {
  kind: "topic",
  subject: "react",
  topicSlug: "event-handling",
  idPrefix: "react.events",
  questions: [
    q(A, "How are event props named in React?", ["onclick", "onClick (camelCase)", "on-click", "click"], 1, "camelCase, with a function value."),
    q(A, "What does onClick={handleClick()} do?", ["Calls handleClick on click", "Calls handleClick during render and passes its return value", "Nothing", "Throws"], 1, "Pass the function: onClick={handleClick}."),
    q(A, "What is a SyntheticEvent?", ["A fake click", "React's cross-browser wrapper around the native event", "A custom event", "A DOM node"], 1, "Same interface across browsers."),
    q(A, "How do you reach the underlying browser event?", ["e.raw", "e.nativeEvent", "e.dom", "window.event"], 1, "Rarely needed."),
    q(A, "How do you pass an argument to a handler?", ["onClick={remove(id)}", "onClick={() => remove(id)}", "onClick=remove(id)", "onClick={remove, id}"], 1, "Wrap it in an arrow."),
    q(A, "What does e.target refer to?", ["The component", "The element that triggered the event", "The parent", "The document"], 1, "e.currentTarget is the element with the handler."),
    q(A, "What does e.currentTarget refer to?", ["The innermost element clicked", "The element the handler is attached to", "The window", "The root"], 1, "Differs from target when bubbling."),
    q(A, "Where does React attach most event listeners in React 17+?", ["Each element", "The root container", "The document body only", "The window"], 1, "Event delegation."),

    q(B, "What does e.preventDefault() in a form's onSubmit stop?", ["The handler", "The browser's default full-page form submission", "Bubbling", "Validation"], 1, "Handle the submit in JavaScript instead."),
    q(B, "What does e.preventDefault() on a link's click stop?", ["The click event", "The browser navigating to href", "Bubbling", "Styling"], 1, "Useful for client-side routing."),
    q(B, "Does preventDefault stop the event bubbling to parents?", ["Yes", "No — that's stopPropagation", "Only in forms", "Only for links"], 1, "They do different things."),
    q(B, "Can you return false from a handler to prevent the default in React?", ["Yes", "No — call e.preventDefault() explicitly", "Only in forms", "Only in classes"], 1, "Unlike old inline HTML handlers."),
    q(B, "Without preventDefault in onSubmit, what happens when the form submits?", ["Nothing", "The page reloads, losing React state", "Only validation runs", "An error"], 1, "Default HTML behaviour."),
    q(B, "What does preventDefault on a checkbox's click do?", ["Nothing", "Stops the checkbox from toggling", "Removes it", "Submits the form"], 1, "Rarely what you want."),
    q(B, "Which event should you handle for submitting a form with Enter or a button?", ["onClick on the button only", "onSubmit on the form", "onKeyDown only", "onChange"], 1, "Covers both."),

    q(C, "What is event bubbling?", ["Events fire twice", "An event on a child also triggers handlers on its ancestors", "Events go downward", "Events are cancelled"], 1, "From target up to the root."),
    q(C, "What does this log when the button is clicked?", ["button", "button, div", "div, button", "div"], 1, "The click bubbles from the button to the div.", `<div onClick={() => console.log("div")}>
  <button onClick={() => console.log("button")}>Go</button>
</div>`),
    q(C, "What does e.stopPropagation() in the button handler change?", ["Nothing", "The div's handler no longer runs", "The button handler doesn't run", "Default actions stop"], 1, "Bubbling stops at the button."),
    q(C, "A modal closes when you click its backdrop. Clicking inside the modal also closes it. Fix?", ["Remove the backdrop", "Call e.stopPropagation() in the modal content's click handler", "preventDefault on the backdrop", "Use onSubmit"], 1, "Or check e.target === e.currentTarget."),
    q(C, "What is onClickCapture?", ["A duplicate", "A handler that runs during the capture phase, before bubbling", "A double click", "Deprecated"], 1, "Capture goes root to target."),
    q(C, "Which events don't bubble in React?", ["onClick", "onScroll (in React 17+)", "onChange", "onKeyDown"], 1, "Most events bubble."),
    q(C, "Is calling stopPropagation everywhere a good idea?", ["Yes", "No — it can break analytics or outside-click handlers", "Required", "No effect"], 1, "Use it deliberately."),

    q(D, "What is a typical counter click handler?", ["count++", "() => setCount(c => c + 1)", "count = count + 1", "setCount++"], 1, "Updater function is safest."),
    q(D, "Inside a handler, you call setName(\"Ana\") then read name. What is it?", ["\"Ana\"", "The previous value", "undefined", "null"], 1, "New state appears next render."),
    q(D, "How many re-renders does one click with three state setters cause in React 18?", ["3", "1", "0", "2"], 1, "Updates are batched."),
    q(D, "Which reads a text input's value in onChange?", ["e.value", "e.target.value", "e.input", "this.value"], 1, "target is the input."),
    q(D, "Which reads a checkbox's state?", ["e.target.value", "e.target.checked", "e.checked", "e.value === \"on\""], 1, "checked is a boolean."),
    q(D, "How do you update one field of a form state object in a shared handler?", ["form[name] = value", "setForm(f => ({ ...f, [e.target.name]: e.target.value }))", "setForm(e.target)", "setForm.name(value)"], 1, "Computed property name."),
    q(D, "Why might reading e.target in a setTimeout inside a handler have been a problem in React 16?", ["Never was", "Event pooling reused the event object (removed in 17)", "Timeouts were blocked", "Memory leak"], 1, "Modern React doesn't pool."),

    q(E, "How does a child tell its parent something happened?", ["By changing the parent's state directly", "By calling a function the parent passed as a prop", "Through refs only", "It can't"], 1, "Data down, events up."),
    q(E, "What is the naming convention for handler props?", ["handleX for props", "onX for props, handleX for the functions", "clickX", "No convention"], 1, "<Child onSave={handleSave} />."),
    q(E, "What does this do?", ["Nothing", "Calls the parent's onDelete with the item's id when clicked", "Deletes the button", "Throws"], 1, "The child passes data back up.", `function Item({ item, onDelete }) {
  return <button onClick={() => onDelete(item.id)}>Delete</button>;
}`),
    q(E, "Why might passing onClick={() => ...} to a memoised child cause extra renders?", ["It doesn't", "A new function is created every render", "Arrows are slow", "Children can't take functions"], 1, "Use useCallback if it matters."),
    q(E, "Can a custom component like <Button onClick={...}> receive events without forwarding them?", ["Yes, automatically", "No — it must attach the prop to a DOM element", "Only with refs", "Only buttons"], 1, "onClick is just a prop on custom components."),
    q(E, "What's wrong with <Child onSave={handleSave()} />?", ["Nothing", "handleSave runs during render and passes its return value", "Syntax error", "It's slow"], 1, "Pass the function itself."),
    q(E, "How should a child receive data back from a form?", ["Global variable", "The parent passes onSubmit(data) and the child calls it", "Context only", "localStorage"], 1, "Keep the parent in control."),

    q(F, "What is a controlled input?", ["One with a ref", "One whose value comes from React state and updates through onChange", "One with no value", "A disabled input"], 1, "React is the source of truth."),
    q(F, "What happens with <input value={name} /> and no onChange?", ["Works normally", "It's read-only — typing does nothing, and React warns", "It's uncontrolled", "It throws"], 1, "Add onChange or use defaultValue."),
    q(F, "What is an uncontrolled input?", ["An invalid input", "One where the DOM holds the value, read via a ref when needed", "One without a name", "A hidden input"], 1, "Use defaultValue for the initial value."),
    q(F, "Which prop sets an uncontrolled input's initial value?", ["value", "defaultValue", "initialValue", "startValue"], 1, "defaultChecked for checkboxes."),
    q(F, "Why choose a controlled input?", ["Less code", "Instant validation, formatting and conditional UI from state", "Better performance always", "Required by HTML"], 1, "Full control of the value."),
    q(F, "What warning appears when an input switches from value={undefined} to a string?", ["None", "A component is changing an uncontrolled input to be controlled", "Missing key", "Invalid DOM"], 1, "Initialise with \"\" instead of undefined."),
    q(F, "How do you make a controlled <select>?", ["selected on an option", "value on the select plus onChange", "defaultSelected", "A ref only"], 1, "Same pattern as inputs."),
    q(F, "When is an uncontrolled file input required?", ["Never", "Always — <input type=\"file\"> can't be set from state", "Only for images", "Only in forms"], 1, "Read files through a ref or the change event."),
    q(F, "What does this input display as the user types \"abc\"?", ["abc", "ABC", "Nothing", "aBC"], 1, "The handler stores the uppercased value.", `const [code, setCode] = useState("");
<input value={code} onChange={e => setCode(e.target.value.toUpperCase())} />`),
    q(A, "Which handler fires on every keystroke in a text input?", ["onBlur", "onChange", "onSubmit", "onFocus"], 1, "In React, onChange fires on each input, unlike native change."),
    q(B, "Where should e.preventDefault() be called in onSubmit?", ["At the end", "Usually first, before other logic that might throw", "Never", "Only on errors"], 1, "So a later error doesn't trigger a reload."),
    q(C, "Which way does the capture phase travel?", ["Target to root", "Root down to the target", "Sideways", "It doesn't exist"], 1, "Bubbling then goes back up."),
    q(D, "Which event fires when an input loses focus?", ["onFocus", "onBlur", "onLeave", "onExit"], 1, "Good for validating a field after editing."),
    q(F, "How do you clear a controlled input after submit?", ["input.value = ''", "Set its state back to ''", "Reload", "Use a key only"], 1, "State drives the value."),
  ],
};
