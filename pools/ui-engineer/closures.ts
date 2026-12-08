import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Lexical Scope";
const B = "What a Closure Captures";
const C = "Data Privacy and Function Factories";
const D = "Partial Application, Currying and Memoisation";
const E = "Closures in Loops and Async Code";
const F = "Stale Closures in React and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "ui-engineer",
  topicSlug: "closures",
  idPrefix: "ui.closure",
  questions: [
    q(A, "What decides which variables a function can access?", ["Where it's called", "Where it's written in the code (lexical scope)", "The global object", "The call stack"], 1, "Lexical scoping."),
    q(A, "Can an inner function read variables from its outer function?", ["No", "Yes", "Only globals", "Only with this"], 1, "Scope looks outward."),
    q(A, "Can outer code read a variable declared inside an inner function?", ["Yes", "No", "Only with var", "After return"], 1, "Scope doesn't look inward."),
    q(A, "What does this log?", ["undefined", "Hi Ana", "Error", "Hi"], 1, "inner sees both outer scopes.", `const greeting = "Hi";
function outer() {
  const name = "Ana";
  return function inner() { return greeting + " " + name; };
}
console.log(outer()());`),
    q(A, "What is the scope chain?", ["A list of loops", "The nested scopes searched from inner to outer to find a variable", "The prototype chain", "The call stack"], 1, "Variable lookup."),
    q(A, "Two functions declared in the same scope — what do they share?", ["Nothing", "Access to the same outer variables", "Their parameters", "Their return values"], 1, "Same enclosing scope."),
    q(A, "Does calling a function from a different place change what it can see?", ["Yes", "No — lexical scope is fixed when written", "Only arrows", "Only in strict mode"], 1, "Unlike this."),
    q(A, "What does a block { } create for let and const?", ["Nothing", "A new block scope", "A closure", "A global"], 1, "Block scoping."),
    q(B, "What is a closure?", ["A finished function", "A function plus the variables of the scope where it was created", "A private class", "A module"], 1, "Captured environment."),
    q(B, "What does this log?", ["1 1", "1 2", "0 1", "2 2"], 1, "The closure keeps updating the same count.", `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const next = makeCounter();
console.log(next(), next());`),
    q(B, "Do two counters from makeCounter() share count?", ["Yes", "No — each call creates a new scope", "Only the first", "Only with const"], 1, "Independent closures."),
    q(B, "Does a closure capture a variable's value or the variable?", ["The value at creation", "The variable — it sees later changes", "Neither", "A copy"], 1, "Live binding."),
    q(B, "What does this log?", ["1", "2", "undefined", "Error"], 1, "show reads x when it runs.", `let x = 1;
const show = () => console.log(x);
x = 2;
show();`),
    q(B, "What keeps a captured variable alive after the outer function returns?", ["The stack", "The closure referencing it", "The global object", "Nothing — it's gone"], 1, "Garbage collected only when unreachable."),
    q(B, "Do arrow functions form closures too?", ["No", "Yes", "Only named", "Only async"], 1, "Every function does."),
    q(B, "Is every JavaScript function technically a closure?", ["No", "Yes — every function captures its lexical environment", "Only nested ones", "Only arrows"], 1, "Though we usually mean nested ones."),
    q(C, "How do closures create private state?", ["They encrypt", "Only the returned functions can reach the captured variables", "They use #", "They freeze objects"], 1, "Module pattern."),
    q(C, "What does this allow?", ["Direct balance edits", "Changing balance only through deposit", "Nothing", "Errors"], 1, "balance is private.", `function createAccount(initial) {
  let balance = initial;
  return { deposit: a => (balance += a), getBalance: () => balance };
}`),
    q(C, "Can outside code read balance directly from createAccount's result?", ["Yes", "No — only via getBalance()", "With dot notation", "With brackets"], 1, "Encapsulated."),
    q(C, "What is a function factory?", ["A class", "A function that returns configured functions", "A loop", "A module"], 1, "e.g. makeMultiplier."),
    q(C, "What does makeMultiplier(3)(5) return for factor => n => n * factor?", ["8", "15", "3", "5"], 1, "factor is remembered."),
    q(C, "What is the module pattern?", ["ES modules only", "Using a closure (often an IIFE) to expose a public API while hiding state", "A class", "A bundler"], 1, "Classic privacy pattern."),
    q(C, "What does an IIFE do?", ["Imports", "Runs a function immediately, creating a private scope", "Declares a class", "Exports"], 1, "(function () { ... })();"),
    q(C, "Are closures an alternative to classes for encapsulation?", ["No", "Yes — they can hide state without # fields", "Only in Node", "Only arrows"], 1, "Different style."),
    q(D, "What is partial application?", ["Calling with no args", "Fixing some arguments now and supplying the rest later", "Recursion", "Async"], 1, "Uses closures."),
    q(D, "What is currying?", ["Sorting", "Turning f(a, b, c) into f(a)(b)(c)", "Memoising", "Binding this"], 1, "One argument at a time."),
    q(D, "What does add(5)(3) return for a => b => a + b?", ["53", "8", "5", "A function"], 1, "Curried addition."),
    q(D, "What does const add5 = add(5); create?", ["8", "A function that adds 5 to its argument", "5", "Error"], 1, "Partially applied."),
    q(D, "How does memoisation use a closure?", ["It doesn't", "The cache lives in a closure so repeated calls can reuse results", "It uses globals", "It uses this"], 1, "Private cache."),
    q(D, "What does fn.bind(null, 1) produce?", ["The result", "A new function with the first argument fixed to 1", "Error", "undefined"], 1, "Partial application via bind."),
    q(D, "What's a once(fn) helper?", ["Runs fn forever", "Returns a function that runs fn only the first time, using a closed-over flag", "A timer", "A loop"], 1, "Closure state."),
    q(D, "Why are curried functions handy with array methods?", ["They aren't", "You can pass a pre-configured function, e.g. items.map(multiplyBy(2))", "Faster", "Required"], 1, "Reusable callbacks."),
    q(E, "What does this log?", ["0 1 2", "3 3 3", "undefined", "0 0 0"], 1, "One shared var i; callbacks run after the loop.", `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));`),
    q(E, "What does this log?", ["3 3 3", "0 1 2", "undefined", "1 2 3"], 1, "let gives each iteration its own binding.", `for (let i = 0; i < 3; i++) setTimeout(() => console.log(i));`),
    q(E, "How was the var loop bug fixed before let?", ["It wasn't", "An IIFE taking i as a parameter", "eval", "Globals"], 1, "New scope per iteration."),
    q(E, "What does a debounce function remember between calls?", ["Nothing", "Its pending timer id, via a closure", "The DOM", "The event loop"], 1, "Closure state."),
    q(E, "An event listener reads a variable that changes later. What does it see when it fires?", ["The original value", "The current value at the time it runs", "undefined", "An error"], 1, "Live binding."),
    q(E, "Why can closures keep memory in use?", ["They can't", "Captured variables stay alive while the function is reachable", "They copy the heap", "They block GC entirely"], 1, "Remove unused listeners."),
    q(E, "What does a throttle helper store in its closure?", ["The DOM", "When it last ran (or a timer)", "Nothing", "Props"], 1, "Rate limiting state."),
    q(E, "Promise callbacks created in a loop with var read which value?", ["Each iteration's value", "The shared variable's final value", "undefined", "Random"], 1, "Same as setTimeout."),
    q(F, "What is a stale closure in React?", ["A deleted component", "A callback still using props or state from an older render", "A memory leak only", "A broken import"], 1, "Render snapshots."),
    q(F, "What does setCount(count + 1) inside setInterval in useEffect(..., []) do?", ["Counts up", "Gets stuck at 1 — it keeps reading the first render's count", "Throws", "Counts down"], 1, "Use the updater form."),
    q(F, "Which fixes the stuck interval?", ["Add var", "setCount(c => c + 1)", "Remove the effect", "Use a global"], 1, "Functional update."),
    q(F, "Besides functional updates, how else can you avoid stale values?", ["Ignore lint", "Correct dependency arrays or a ref holding the latest value", "Globals", "Context only"], 1, "Common fixes."),
    q(F, "Why does each React render create new handler functions?", ["Bug", "The component function runs again, creating new closures over that render's values", "Strict mode", "Hooks"], 1, "Snapshots."),
    q(F, "A useCallback with [] reads a prop. What value does it use?", ["Latest", "The value from the first render", "undefined", "Random"], 1, "Add the prop to deps."),
    q(F, "What does this log after clicking twice quickly (count starts at 0)?", ["0 then 1", "0 then 0", "1 then 2", "Error"], 1, "Nothing updates count, so every timeout closes over count = 0 from the render it was created in.", `function Counter() {
  const [count, setCount] = useState(0);
  const handle = () => setTimeout(() => console.log(count), 1000);
  return <button onClick={handle}>Log</button>;
}`),
    q(F, "Is a closure the same as a callback?", ["Yes", "No — a callback is a function passed to another; it may also be a closure", "Always different", "Callbacks can't close over variables"], 1, "Related but different ideas."),
    q(F, "What's a common closure-related memory leak?", ["Using let", "A long-lived listener capturing a large object that's never removed", "Arrow functions", "Template literals"], 1, "Clean up listeners."),
    q(F, "Which statement is true?", ["Closures copy values", "Closures hold references to variables, so later changes are visible", "Closures only work in classes", "Closures prevent garbage collection forever"], 1, "Live references."),
  ],
};
