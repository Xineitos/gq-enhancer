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
    q(A, "What decides which variables a function can access?", ["Where it's called from at runtime", "Where it's written (lexical scope)", "Properties on the global object", "What's on the call stack"], 1, "Lexical scoping."),
    q(A, "Can an inner function read variables from its outer function?", ["No", "Yes", "Only globals", "Only with this"], 1, "Scope looks outward."),
    q(A, "Can outer code read a variable declared inside an inner function?", ["Yes", "No", "Only with var", "After return"], 1, "Scope doesn't look inward."),
    q(A, "What does this log?", ["undefined", "Hi Ana", "Error", "Hi"], 1, "inner sees both outer scopes.", `const greeting = "Hi";
function outer() {
  const name = "Ana";
  return function inner() { return greeting + " " + name; };
}
console.log(outer()());`),
    q(A, "What is the scope chain?", ["A list of nested loops", "Scopes searched inner to outer", "The object prototype chain", "The function call stack"], 1, "Variable lookup."),
    q(A, "Two functions declared in the same scope — what do they share?", ["Nothing — each is isolated", "The same outer variables", "Their parameter values", "Their return values"], 1, "Same enclosing scope."),
    q(A, "Does calling a function from a different place change what it can see?", ["Yes — scope follows the caller", "No — it's fixed where written", "Only for arrow functions", "Only in strict mode"], 1, "Unlike this."),
    q(A, "What does a block { } create for let and const?", ["Nothing", "A new block scope", "A closure", "A global"], 1, "Block scoping."),
    q(B, "What is a closure?", ["A function that has already returned", "A function plus its birth scope's variables", "A class whose fields are all kept private", "A module that has no exports of its own"], 1, "Captured environment."),
    q(B, "What does this log?", ["1 1", "1 2", "0 1", "2 2"], 1, "The closure keeps updating the same count.", `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const next = makeCounter();
console.log(next(), next());`),
    q(B, "Do two counters from makeCounter() share count?", ["Yes — count is shared globally", "No — each call gets a new scope", "Only the first counter has one", "Only if count is const"], 1, "Independent closures."),
    q(B, "Does a closure capture a variable's value or the variable?", ["Its value at creation time", "The variable — it sees changes", "Neither, it captures nothing", "A deep copy of the variable"], 1, "Live binding."),
    q(B, "What does this log?", ["1", "2", "undefined", "Error"], 1, "show reads x when it runs.", `let x = 1;
const show = () => console.log(x);
x = 2;
show();`),
    q(B, "What keeps a captured variable alive after the outer function returns?", ["The stack", "The closure referencing it", "The global object", "Nothing — it's gone"], 1, "Garbage collected only when unreachable."),
    q(B, "Do arrow functions form closures too?", ["No", "Yes", "Only named", "Only async"], 1, "Every function does."),
    q(B, "Is every JavaScript function technically a closure?", ["No — only nested ones are", "Yes — each captures its scope", "Only nested functions are", "Only arrow functions are"], 1, "Though we usually mean nested ones."),
    q(C, "How do closures create private state?", ["They encrypt the variables", "Only returned functions reach them", "They use # private fields", "They freeze the objects"], 1, "Module pattern."),
    q(C, "What does this allow?", ["Editing balance directly", "Changing balance via deposit", "Nothing — it's read-only", "It throws an error"], 1, "balance is private.", `function createAccount(initial) {
  let balance = initial;
  return { deposit: a => (balance += a), getBalance: () => balance };
}`),
    q(C, "Can outside code read balance directly from createAccount's result?", ["Yes — it's a property", "No — only via getBalance()", "Yes, with dot notation", "Yes, with bracket notation"], 1, "Encapsulated."),
    q(C, "What is a function factory?", ["A class with a configurable constructor", "A function returning set-up functions", "A loop that builds an array of functions", "A module that exports several functions"], 1, "e.g. makeMultiplier."),
    q(C, "What does makeMultiplier(3)(5) return for factor => n => n * factor?", ["8", "15", "3", "5"], 1, "factor is remembered."),
    q(C, "What is the module pattern?", ["ES import/export syntax only", "A closure (IIFE) exposing a public API", "A class with static members", "A bundler feature like webpack"], 1, "Classic privacy pattern."),
    q(C, "What does an IIFE do?", ["Imports a module on first use", "Runs at once, making a private scope", "Declares a class without a name", "Exports a value to other files"], 1, "(function () { ... })();"),
    q(C, "Are closures an alternative to classes for encapsulation?", ["No — only classes can", "Yes — without # fields", "Only in Node.js", "Only with arrows"], 1, "Different style."),
    q(D, "What is partial application?", ["Calling it with no arguments", "Fixing some args, rest later", "A function calling itself", "Running it asynchronously"], 1, "Uses closures."),
    q(D, "What is currying?", ["Sorting the arguments", "f(a, b, c) into f(a)(b)(c)", "Caching function results", "Binding this to a function"], 1, "One argument at a time."),
    q(D, "What does add(5)(3) return for a => b => a + b?", ["53", "8", "5", "A function"], 1, "Curried addition."),
    q(D, "What does const add5 = add(5); create?", ["The number 8, once it's called", "A function that adds 5", "The number 5, stored in add5", "A TypeError, as add needs two"], 1, "Partially applied."),
    q(D, "How does memoisation use a closure?", ["It doesn't use one", "The cache lives in a closure", "It stores results in globals", "It stores results on this"], 1, "Private cache."),
    q(D, "What does fn.bind(null, 1) produce?", ["The result of fn(1)", "A new fn with 1 fixed first", "A TypeError on null", "undefined, as this is null"], 1, "Partial application via bind."),
    q(D, "What's a once(fn) helper?", ["Runs fn forever on a loop", "Runs fn only the first time", "A timer that runs fn once", "Loops fn until it succeeds"], 1, "Closure state."),
    q(D, "Why are curried functions handy with array methods?", ["They aren't any more handy there", "Pass a preset fn: map(multiplyBy(2))", "They run faster inside map and filter", "Array methods require curried callbacks"], 1, "Reusable callbacks."),
    q(E, "What does this log?", ["0 1 2", "3 3 3", "undefined", "0 0 0"], 1, "One shared var i; callbacks run after the loop.", `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));`),
    q(E, "What does this log?", ["3 3 3", "0 1 2", "undefined", "1 2 3"], 1, "let gives each iteration its own binding.", `for (let i = 0; i < 3; i++) setTimeout(() => console.log(i));`),
    q(E, "How was the var loop bug fixed before let?", ["It couldn't be fixed", "An IIFE taking i as a param", "By using eval in the loop", "By using global variables"], 1, "New scope per iteration."),
    q(E, "What does a debounce function remember between calls?", ["Nothing between calls", "Its pending timer id", "The DOM node it's on", "The event loop state"], 1, "Closure state."),
    q(E, "An event listener reads a variable that changes later. What does it see when it fires?", ["The value when it was added", "The value when it runs", "undefined until it's set", "It throws an error"], 1, "Live binding."),
    q(E, "Why can closures keep memory in use?", ["They can't hold memory", "Captured vars stay alive", "They copy the whole heap", "They block GC entirely"], 1, "Remove unused listeners."),
    q(E, "What does a throttle helper store in its closure?", ["A DOM reference", "When it last ran", "Nothing at all", "The component's props"], 1, "Rate limiting state."),
    q(E, "Promise callbacks created in a loop with var read which value?", ["Each iteration's own value", "The final shared value", "undefined every time", "A random iteration value"], 1, "Same as setTimeout."),
    q(F, "What is a stale closure in React?", ["A component that was deleted", "A callback using old props/state", "A memory leak and nothing else", "An import that fails to load"], 1, "Render snapshots."),
    q(F, "What does setCount(count + 1) inside setInterval in useEffect(..., []) do?", ["It counts up by one every second", "Stuck at 1 — it reads the first count", "It throws a stale-closure error", "It counts down from the first value"], 1, "Use the updater form."),
    q(F, "Which fixes the stuck interval?", ["Add var", "setCount(c => c + 1)", "Remove the effect", "Use a global"], 1, "Functional update."),
    q(F, "Besides functional updates, how else can you avoid stale values?", ["Disable the exhaustive-deps lint rule", "Correct deps, or a ref to the latest", "Store the value in a global variable", "Read it through context instead"], 1, "Common fixes."),
    q(F, "Why does each React render create new handler functions?", ["It's a known bug in how React renders", "It runs again, closing over new values", "Strict Mode recreates them on purpose", "Hooks force every function to be new"], 1, "Snapshots."),
    q(F, "A useCallback with [] reads a prop. What value does it use?", ["The latest prop value", "The first render's value", "undefined, always", "A random render's value"], 1, "Add the prop to deps."),
    q(F, "What does this log after clicking twice quickly (count starts at 0)?", ["0 then 1", "0 then 0", "1 then 2", "Error"], 1, "Nothing updates count, so every timeout closes over count = 0 from the render it was created in.", `function Counter() {
  const [count, setCount] = useState(0);
  const handle = () => setTimeout(() => console.log(count), 1000);
  return <button onClick={handle}>Log</button>;
}`),
    q(F, "Is a closure the same as a callback?", ["Yes — they're the same thing", "No — callbacks may be closures", "Always different things", "Callbacks can't close over vars"], 1, "Related but different ideas."),
    q(F, "What's a common closure-related memory leak?", ["Declaring loop variables with let", "A long-lived listener holding big data", "Using arrow functions as handlers", "Building strings with template literals"], 1, "Clean up listeners."),
    q(F, "Which statement is true?", ["Closures copy values when created", "They hold variables, so see changes", "Closures only work inside classes", "Closures stop garbage collection"], 1, "Live references."),
  ],
};
