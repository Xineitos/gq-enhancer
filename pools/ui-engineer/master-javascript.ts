import type { MasterPool, MasterSeedQuestion, SeedQuestion } from "../types";

const m = (topic: string, section: string) =>
  (question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): MasterSeedQuestion =>
    ({ topic, section, question, options, correct, explanation, subject: "javascript", ...(code ? { code } : {}) });

const SY = m("syntax-compilation", "Syntax & Compilation");
const EF = m("execution-flow", "Execution Flow");
const AP = m("async-promises", "Async & Promises");
const DS = m("destructuring", "Destructuring");
const CL = m("classes", "Classes");
const MO = m("modules", "Modules");

export const pool: MasterPool = {
  kind: "master",
  pathId: "ui-engineer",
  domain: "javascript",
  idPrefix: "ui.m.js",
  questions: [
    SY("What scope does let have?", ["Function", "Block", "Global", "Module only"], 1, "Limited to { }."),
    SY("What scope does var have?", ["Block", "Function", "None", "Module"], 1, "Ignores blocks."),
    SY("What does this log?", ["undefined", "ReferenceError", "5", "null"], 0, "var is hoisted without its value.", `console.log(a);
var a = 5;`),
    SY("What does this do?", ["Logs undefined", "Throws ReferenceError", "Logs 5", "Logs null"], 1, "Temporal dead zone.", `console.log(b);
let b = 5;`),
    SY("Can a function declaration be called before its line?", ["No", "Yes — it's fully hoisted", "Only arrows", "Only in strict mode"], 1, "Whole function hoisted."),
    SY("What is a closure?", ["A closed file", "A function that remembers variables from where it was created", "A class", "A promise"], 1, "Captured scope."),
    SY("What does this log?", ["1 1", "1 2", "0 0", "2 2"], 1, "Same captured counter.", `const make = () => { let n = 0; return () => ++n; };
const inc = make();
console.log(inc(), inc());`),
    SY("What does this log?", ["0 1 2", "3 3 3", "undefined x3", "1 2 3"], 1, "One shared var i.", `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));`),
    SY("How do you fix the var loop bug?", ["Use while", "Declare the counter with let", "Use setInterval", "Remove setTimeout"], 1, "New binding per iteration."),
    SY("How is this set in an arrow function?", ["By the call site", "From the surrounding scope", "Always window", "Always undefined"], 1, "Lexical this."),
    SY("What does () => { x: 1 } return?", ["{ x: 1 }", "undefined", "1", "Error"], 1, "Braces are a body; wrap in ()."),
    SY("Which value is falsy?", ["\"0\"", "[]", "0", "{}"], 2, "Number zero."),
    SY("What does null ?? \"x\" return?", ["null", "\"x\"", "undefined", "Error"], 1, "Nullish fallback."),
    SY("What does 0 ?? 5 return?", ["5", "0", "null", "undefined"], 1, "0 isn't nullish."),
    SY("What does 0 || 5 return?", ["0", "5", "true", "null"], 1, "0 is falsy."),
    SY("What does user?.address?.city return when address is undefined?", ["Error", "undefined", "null", "\"\""], 1, "Optional chaining."),
    SY("What does \"a\" && \"b\" return?", ["true", "\"b\"", "\"a\"", "false"], 1, "Last truthy value."),
    SY("Can you mix ?? with || without parentheses?", ["Yes", "No — SyntaxError", "Only numbers", "Only in Node"], 1, "Add parentheses."),
    SY("What does let x = 0; x ||= 3; give?", ["0", "3", "undefined", "Error"], 1, "Assigns when falsy."),
    SY("Can const objects be mutated?", ["No", "Yes — only the binding is constant", "Only arrays", "Only in strict mode"], 1, "Use Object.freeze."),
    SY("Does a closure see later changes to the captured variable?", ["No", "Yes — it holds the variable, not a copy", "Only for const", "Only in loops"], 1, "Live reference."),

    EF("Is JavaScript's main thread single-threaded?", ["No", "Yes — one call stack", "Only in browsers", "Only in Node"], 1, "One thing at a time."),
    EF("What causes 'Maximum call stack size exceeded'?", ["Too many variables", "Unbounded recursion", "Too many promises", "Big arrays"], 1, "Stack overflow."),
    EF("What does the event loop do?", ["Speeds up loops", "Moves queued callbacks onto the stack when it's empty", "Renders CSS", "Garbage collection"], 1, "Coordinates async work."),
    EF("Which queue do promise callbacks use?", ["Task queue", "Microtask queue", "Render queue", "Timer queue"], 1, "Microtasks."),
    EF("Which queue do setTimeout callbacks use?", ["Microtask", "Task (macrotask) queue", "Render", "None"], 1, "Macrotasks."),
    EF("When are microtasks processed?", ["Once a minute", "After the current task, fully drained before the next task", "Before every call", "Never"], 1, "All of them."),
    EF("What does this log?", ["A B C D", "A D C B", "A C D B", "D C B A"], 1, "Sync, microtask, task.", `console.log("A");
setTimeout(() => console.log("B"));
Promise.resolve().then(() => console.log("C"));
console.log("D");`),
    EF("What does this log?", ["1 2 3", "1 3 2", "2 1 3", "3 2 1"], 1, "Executor is sync; then is a microtask.", `new Promise(r => { console.log(1); r(); }).then(() => console.log(2));
console.log(3);`),
    EF("What does this log?", ["x y z", "x z y", "z x y", "y x z"], 1, "Code after await resumes later.", `async function f() { console.log("x"); await null; console.log("y"); }
f(); console.log("z");`),
    EF("Does setTimeout(fn, 0) run fn immediately?", ["Yes", "No — after the stack and microtasks clear", "Only in Node", "Only once"], 1, "Queued task."),
    EF("Can a long synchronous loop freeze the UI?", ["No", "Yes — nothing else runs until it finishes", "Only on mobile", "Only in Firefox"], 1, "Run to completion."),
    EF("What does queueMicrotask(fn) do?", ["Runs fn now", "Queues fn as a microtask", "Queues a timer", "Nothing"], 1, "Microtask API."),
    EF("Can microtasks starve rendering?", ["No", "Yes — endlessly queued microtasks block tasks and paints", "Only timers", "Only Node"], 1, "Avoid infinite chains."),
    EF("Two setTimeout(fn, 0) calls — which runs first?", ["Random", "The first scheduled", "The second", "Together"], 1, "FIFO."),
    EF("What does this log?", ["t p", "p t", "p", "t"], 1, "Microtask before task.", `setTimeout(() => console.log("t"));
Promise.resolve().then(() => console.log("p"));`),
    EF("When does a click handler queued during a long script run?", ["Immediately", "After the script finishes", "Never", "In parallel"], 1, "Queued task."),
    EF("What runs the code after await?", ["A new thread", "A microtask once the promise settles", "A timer", "The render loop"], 1, "Promise-based."),
    EF("How can heavy computation avoid blocking the UI?", ["More loops", "A Web Worker or chunking the work", "var", "alert"], 1, "Another thread."),
    EF("What does this log?", ["start end then", "start then end", "then start end", "end start then"], 0, "Sync first.", `console.log("start");
Promise.resolve().then(() => console.log("then"));
console.log("end");`),
    EF("What's the tracing rule for output order?", ["Guess", "Sync code → all microtasks → next macrotask → repeat", "Timers first", "Bottom-up"], 1, "Event loop order."),
    EF("What does a stack trace show?", ["Memory", "The chain of calls that led to an error", "Network", "CSS"], 1, "Read from the top."),

    AP("What are a promise's three states?", ["start, run, stop", "pending, fulfilled, rejected", "open, closed, error", "wait, done, fail"], 1, "Settled is final."),
    AP("Can a fulfilled promise later reject?", ["Yes", "No", "With catch", "After a timeout"], 1, "Final."),
    AP("What does .then return?", ["undefined", "A new promise", "The same promise", "The value"], 1, "Enables chaining."),
    AP("What does a then callback that forgets to return pass on?", ["The previous value", "undefined", "An error", "A promise"], 1, "Common chain bug."),
    AP("What does .catch handle?", ["Syntax errors", "Rejections earlier in the chain", "Values", "Timeouts only"], 1, "Error handling."),
    AP("When does .finally run?", ["Success only", "Either way, once settled", "Failure only", "Never"], 1, "Cleanup."),
    AP("What does Promise.all do if one promise rejects?", ["Waits for the rest", "Rejects immediately", "Ignores it", "Returns undefined"], 1, "All or nothing."),
    AP("Which combinator never rejects?", ["all", "allSettled", "race", "any"], 1, "Reports each outcome."),
    AP("What does Promise.race resolve with?", ["All values", "The first to settle", "The last", "Fulfilled only"], 1, "First settled."),
    AP("What does Promise.any resolve with?", ["First to settle", "First to fulfil", "All", "Last"], 1, "Rejects only if all reject."),
    AP("What does an async function always return?", ["Its value", "A promise", "undefined", "A generator"], 1, "Wrapped."),
    AP("How do you catch errors from await?", ["You can't", "try/catch around it", "finally", "setTimeout"], 1, "Rejections throw."),
    AP("What's wrong with await a(); await b(); for independent calls?", ["Nothing", "They run one after another", "b runs first", "They error"], 1, "Use Promise.all."),
    AP("Does fetch reject on HTTP 500?", ["Yes", "No — check response.ok", "Only 404", "Only 500"], 1, "Network failures reject."),
    AP("What does response.json() return?", ["The object", "A promise of the parsed body", "A string", "The status"], 1, "Await it."),
    AP("How can you cancel a fetch?", ["Can't", "AbortController signal and abort()", "Return false", "Throw in then"], 1, "AbortError."),
    AP("What does this log?", ["1", "4", "2", "undefined"], 1, "(1 + 1) * 2.", `Promise.resolve(1).then(x => x + 1).then(x => x * 2).then(console.log);`),
    AP("What does await 5 give?", ["A promise", "5", "undefined", "Error"], 1, "Non-promises pass through."),
    AP("Is then on an already-resolved promise synchronous?", ["Yes", "No — always a microtask", "Numbers only", "Node only"], 1, "Consistent async."),
    AP("Can top-level await be used in ES modules?", ["No", "Yes", "Node 10 only", "Classes only"], 1, "Modules only."),
    AP("What happens to an unhandled rejection?", ["Nothing", "It's reported as an unhandled rejection", "Retried", "Resolved"], 1, "Always handle."),

    DS("What does const [a, b] = [1, 2] give b?", ["1", "2", "undefined", "[1, 2]"], 1, "Positional."),
    DS("What does const [, x] = [\"a\", \"b\"] give x?", ["\"a\"", "\"b\"", "undefined", "Error"], 1, "Skip with a comma."),
    DS("What does const [first, ...rest] = [1, 2, 3] give rest?", ["3", "[2, 3]", "[1, 2]", "2"], 1, "Rest element."),
    DS("What does const [x = 9] = [] give x?", ["undefined", "9", "null", "Error"], 1, "Default for undefined."),
    DS("What does const [x = 9] = [null] give x?", ["9", "null", "undefined", "Error"], 1, "Defaults skip null."),
    DS("How do you swap a and b?", ["a = b", "[a, b] = [b, a]", "swap(a, b)", "{a, b} = {b, a}"], 1, "Destructuring swap."),
    DS("What does const { name } = { name: \"Ana\" } give?", ["undefined", "\"Ana\"", "Error", "{ name }"], 1, "By property name."),
    DS("What does const { name: n } = user create?", ["name", "n holding user.name", "Both", "Error"], 1, "Rename."),
    DS("What does const { role = \"viewer\" } = {} give role?", ["undefined", "\"viewer\"", "null", "Error"], 1, "Default."),
    DS("What does const { id, ...rest } = { id: 1, a: 2 } give rest?", ["{ id: 1 }", "{ a: 2 }", "[2]", "Error"], 1, "Rest properties."),
    DS("What does const { a: { b } } = { a: { b: 7 } } give b?", ["{ b: 7 }", "7", "undefined", "Error"], 1, "Nested."),
    DS("What does const { a } = null do?", ["a is undefined", "Throws a TypeError", "a is null", "Nothing"], 1, "Can't destructure null."),
    DS("How do you safely destructure a maybe-null response?", ["Ignore", "const { data } = res ?? {}", "res!", "var"], 1, "Fallback object."),
    DS("What does function f({ name }) {} throw when called as f()?", ["Nothing", "TypeError — can't destructure undefined", "ReferenceError", "SyntaxError"], 1, "No argument."),
    DS("How do you make f() safe?", ["var", "function f({ name } = {})", "function f(name)", "rest"], 1, "Default the parameter."),
    DS("Why destructure React props in the parameter list?", ["Required", "Clear about what's used, shorter code", "Faster", "Security"], 1, "Readability."),
    DS("What does arr.map(({ id }) => id) return?", ["Objects", "An array of ids", "Error", "Keys"], 1, "Callback destructuring."),
    DS("What does Object.entries(o).map(([k]) => k) return?", ["Values", "Keys", "Pairs", "Error"], 1, "Destructure entries."),
    DS("What does const [a, b] = \"hi\" give b?", ["\"hi\"", "\"i\"", "undefined", "Error"], 1, "Strings are iterable."),
    DS("How do you destructure into existing variables?", ["{ a } = obj;", "({ a } = obj);", "let { a } again", "Not possible"], 1, "Parentheses needed."),
    DS("Does object destructuring depend on property order?", ["Yes", "No", "Numbers only", "With rest"], 1, "By name."),

    CL("What are JavaScript classes built on?", ["A new object model", "Prototypes", "Java classes", "Closures"], 1, "Syntax over prototypes."),
    CL("What happens if a class is called without new?", ["Works", "TypeError", "Returns undefined", "Creates a global"], 1, "Classes require new."),
    CL("Where do class methods live?", ["On each instance", "On the prototype", "On window", "In closures"], 1, "Shared."),
    CL("What does #secret declare?", ["A comment", "A private field", "A static field", "A CSS variable"], 1, "Truly private."),
    CL("What does a static method belong to?", ["Each instance", "The class", "The prototype", "window"], 1, "ClassName.method()."),
    CL("What must a subclass constructor call before using this?", ["init()", "super()", "Parent()", "Nothing"], 1, "Otherwise ReferenceError."),
    CL("How does a subclass call the parent's speak()?", ["parent.speak()", "super.speak()", "Animal.speak()", "this.super()"], 1, "super refers to the parent."),
    CL("Can a class extend two classes?", ["Yes", "No — single inheritance", "Up to two", "With interfaces"], 1, "Use composition."),
    CL("What does get fullName() define?", ["A method called with ()", "A property that runs a function when read", "A static", "A private field"], 1, "Accessor."),
    CL("Why does a setter store into _age instead of this.age?", ["Style", "Assigning this.age would call the setter again forever", "Required", "Speed"], 1, "Avoid recursion."),
    CL("Passing obj.method as a callback loses what?", ["Arguments", "this", "The name", "Nothing"], 1, "Detached method."),
    CL("Which fix keeps this bound?", ["setTimeout(o.m)", "setTimeout(() => o.m())", "setTimeout(m)", "setTimeout(this.m)"], 1, "Arrow wrapper or bind."),
    CL("What does typeof class A {} return?", ["\"class\"", "\"function\"", "\"object\"", "\"undefined\""], 1, "Classes are functions."),
    CL("Are class declarations hoisted for use before declaration?", ["Yes", "No — temporal dead zone", "Strict only", "Expressions only"], 1, "Like let."),
    CL("Can you extend built-ins like Error?", ["No", "Yes", "Array only", "Node only"], 1, "Custom errors."),
    CL("What's a downside of arrow-function class fields?", ["None", "Each instance gets its own function copy", "No this", "They're private"], 1, "Memory trade-off."),
    CL("Do class bodies run in strict mode?", ["No", "Yes", "With 'use strict'", "Static only"], 1, "Always."),
    CL("new Dog() instanceof Animal (Dog extends Animal)?", ["false", "true", "Error", "undefined"], 1, "Prototype chain."),

    MO("How do you import a named export add?", ["import add from", "import { add } from", "require(add)", "import * add"], 1, "Braces for named."),
    MO("How many default exports can a module have?", ["Many", "One", "Two", "None"], 1, "At most one."),
    MO("How do you import a default export?", ["import { App }", "import App from (any name)", "import default App", "require.default"], 1, "No braces."),
    MO("What does import * as utils give?", ["The default", "A namespace object of named exports", "An array", "Error"], 1, "utils.fn()."),
    MO("How do you rename an import?", ["import add as sum", "import { add as sum } from", "import { sum = add }", "rename()"], 1, "as."),
    MO("Can you reassign an imported binding?", ["Yes", "No — imports are read-only", "Defaults only", "In Node only"], 1, "Live but read-only."),
    MO("How many times does a module's top-level code run when imported by many files?", ["Per import", "Once", "Never", "Twice"], 1, "Cached."),
    MO("Are ES modules strict by default?", ["No", "Yes", "With 'use strict'", "Browsers only"], 1, "Always."),
    MO("What is this at the top level of a module?", ["window", "undefined", "module", "exports"], 1, "Not global."),
    MO("Can static import appear inside an if?", ["Yes", "No — use import() for conditional loading", "Node only", "With await"], 1, "Static vs dynamic."),
    MO("What does import('./x.js') return?", ["The module", "A promise of the module namespace", "A string", "undefined"], 1, "Dynamic import."),
    MO("Why use dynamic import?", ["Required", "Load code on demand (code splitting)", "Faster static imports", "Security"], 1, "Smaller initial bundle."),
    MO("What does export * from './a.js' skip?", ["Named exports", "The default export", "Nothing", "Everything"], 1, "Re-export defaults explicitly."),
    MO("What is a barrel file?", ["Test file", "An index that re-exports many modules", "Config", "CSS"], 1, "One import path."),
    MO("A downside of big barrel files?", ["None", "Slower builds/tests and possible circular imports", "Invalid", "Break TS"], 1, "Use carefully."),
    MO("What is tree-shaking?", ["Deleting files", "Removing unused exports from bundles", "Sorting imports", "Minifying CSS"], 1, "Works best with ESM."),
    MO("What does a circular import risk?", ["Nothing", "Using a binding before it's initialised", "Infinite downloads", "Syntax errors"], 1, "Restructure."),
    MO("How do you load an ES module in HTML?", ["<script src>", "<script type=\"module\">", "<module>", "<link rel=module>"], 1, "Deferred by default."),
  ],
};
