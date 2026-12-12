import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Rules: How a Function Is Called";
const B = "call, apply and bind";
const C = "Arrow Functions Use Lexical this";
const D = "Classes and Event Handlers";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "this-keyword-and-context",
  idPrefix: "net.this",
  questions: [
    q(A, "What usually determines this in a regular function?", ["Where it's written", "How it's called", "The file", "The variable name"], 1, "Call-site binding."),
    q(A, "What is this in obj.greet()?", ["window", "obj", "undefined", "greet"], 1, "Method call binds to the object before the dot."),
    q(A, "In strict mode, what is this in a plain function call greet()?", ["window", "undefined", "greet", "{}"], 1, "No default binding to the global object."),
    q(A, "In sloppy (non-strict) browser scripts, this in a plain function call is?", ["undefined, as in strict mode", "The global object (window)", "null, since nothing called it", "The function object itself"], 1, "Default binding."),
    q(A, "What is this inside a constructor called with new?", ["The global window object", "The newly created object", "The constructor's prototype", "undefined, as in strict mode"], 1, "new binding."),
    q(A, "Which binding rule has the highest priority?", ["Default", "new", "Implicit (method)", "Explicit (call/apply)"], 1, "new beats bind/call for regular functions."),
    q(A, "What does this log?", ["Ana", "undefined", "Error", "window"], 0, "Called as a method of user.", `const user = { name: "Ana", greet() { return this.name; } };
console.log(user.greet());`),
    q(A, "What does this log in strict mode?", ["Ana", "undefined", "window", "greet"], 1, "Extracting the method loses the object.", `"use strict";
const user = { name: "Ana", greet() { return this?.name; } };
const fn = user.greet;
console.log(fn());`),
    q(A, "What is this at the top level of an ES module?", ["window", "undefined", "module", "exports"], 1, "Modules are strict."),
    q(A, "Nested object a.b.c() — this inside c is?", ["a", "a.b", "c", "window"], 1, "The object immediately before the dot."),
    q(B, "What does fn.call(obj, 1, 2) do?", ["Returns a new function with this bound to obj", "Calls fn now with this = obj and arguments 1, 2", "Binds this to obj permanently for later calls", "Throws unless fn was declared with bind"], 1, "Arguments listed."),
    q(B, "What does fn.apply(obj, [1, 2]) do?", ["Same as call but arguments as an array", "Binds this to obj permanently", "Returns a new function to call later", "Throws unless the array has one item"], 0, "Array of arguments."),
    q(B, "What does fn.bind(obj) return?", ["The result of calling fn right away", "A new function with this permanently set to obj", "undefined, since bind only sets a flag", "obj itself, with fn attached as a method"], 1, "Bound function."),
    q(B, "Can a bound function's this be changed with call?", ["Yes — call always overrides bind", "No — bind wins over call/apply", "Only once, then it's locked", "Only in strict mode"], 1, "Hard binding."),
    q(B, "What does fn.bind(obj, 1) also do?", ["Nothing beyond setting this to obj", "Pre-fills the first argument (partial application)", "Calls fn immediately with the argument 1", "Copies obj and binds the copy instead"], 1, "Partial arguments."),
    q(B, "Mnemonic for call vs apply?", ["There isn't one — they're the same", "Call: comma-separated; Apply: array", "Call is async; Apply is synchronous", "Apply binds permanently; Call doesn't"], 1, "C for comma, A for array."),
    q(B, "Does fn.call(null) set this to null in strict mode?", ["No", "Yes", "It sets window", "Throws"], 1, "Strict mode keeps the given value."),
    q(B, "What does Math.max.apply(null, [3, 9, 2]) return?", ["3", "9", "[9]", "Error"], 1, "Spread an array as arguments (older style)."),
    q(B, "Which modern syntax replaces most apply uses?", ["bind, with the array as one argument", "Spread: Math.max(...arr)", "call, with the array as one argument", "new, with the array spread in"], 1, "Spread arguments."),
    q(C, "How do arrow functions get this?", ["From how the arrow is called", "From the surrounding (lexical) scope", "Always from the window object", "Always undefined, in every mode"], 1, "No own this."),
    q(C, "Can call/apply/bind change an arrow function's this?", ["Yes", "No", "Only bind", "Only in strict mode"], 1, "Lexical this is fixed."),
    q(C, "What does this log?", ["Ana", "undefined", "Error", "window"], 1, "The arrow uses the outer (module/global) this, not user.", `const user = {
  name: "Ana",
  greet: () => this?.name,
};
console.log(user.greet());`),
    q(C, "Why are arrows handy inside setTimeout within a method?", ["They run faster than regular callbacks", "They keep the method's this", "They make the timer asynchronous", "They block until the timer fires"], 1, "No bind needed."),
    q(C, "What does this log?", ["Ana", "undefined", "Error", "window"], 0, "The arrow inherits this from greet, which was called on user.", `const user = {
  name: "Ana",
  greet() { return [1].map(() => this.name)[0]; },
};
console.log(user.greet());`),
    q(C, "Should object methods that use this be arrow functions?", ["Yes — arrows always bind to the object", "Usually not — arrows don't bind to the object", "Always, for every method on an object", "Only inside class bodies, never literals"], 1, "Use method shorthand."),
    q(C, "Can arrow functions be used as constructors?", ["Yes — arrows work like any function", "No — new throws a TypeError", "Only named arrow functions can", "Only inside class definitions"], 1, "No own this or prototype."),
    q(C, "Do arrow functions have their own arguments object?", ["Yes", "No", "Only in strict mode", "Only async"], 1, "Use rest parameters."),
    q(D, "Inside a class method called as obj.method(), this is?", ["The class", "The instance obj", "undefined", "window"], 1, "Method call."),
    q(D, "What happens when a class method is passed as a callback without binding?", ["It works, since methods are bound", "this is undefined (class bodies are strict)", "this becomes window inside the method", "It throws when the class is defined"], 1, "Detached method."),
    q(D, "How do you keep this bound for a class method used as a callback?", ["Nothing — class methods stay bound", "Bind it in the constructor or use an arrow class field", "Make the method static so this isn't needed", "Declare the method with var instead"], 1, "Common fixes."),
    q(D, "In a DOM listener added with addEventListener and a regular function, this is?", ["The window object", "The element the listener is on", "undefined, in strict mode", "The event object passed in"], 1, "Same as event.currentTarget."),
    q(D, "With an arrow function listener, this is?", ["The element the listener is on", "The surrounding scope's this", "The event object passed in", "null, since arrows have none"], 1, "Lexical."),
    q(D, "In React class components, why were handlers often bound in the constructor?", ["It's only a style preference", "So this is the component when React calls them", "Binding makes the handlers run faster", "JSX requires bound handlers to compile"], 1, "Or use class field arrows."),
    q(D, "What's the downside of arrow-function class fields for methods?", ["None — they're always better", "Each instance gets its own function copy", "They have no access to this at all", "They can only be private methods"], 1, "Memory trade-off."),
    q(D, "Inside a static class method, this refers to?", ["The instance", "The class itself", "undefined", "window"], 1, "Static context."),
    q(D, "this inside a callback passed to array.forEach (regular function, no thisArg) is?", ["The array being iterated over", "undefined in strict mode", "The current element", "The current index"], 1, "Pass thisArg or use an arrow."),
    q(D, "What does forEach's second argument do?", ["The index to start iterating from", "Sets this for the callback (thisArg)", "A condition that stops the loop", "Nothing — it's ignored"], 1, "Rarely used now."),
    q(E, "setTimeout(obj.method, 100) — what's this inside method?", ["obj, since the method belongs to it", "undefined/window — the method is detached", "The timer object returned by setTimeout", "null, since timers clear this"], 1, "Wrap it: () => obj.method()."),
    q(E, "Why does const { greet } = user; greet(); lose this?", ["A bug in how destructuring works", "It's extracted, then called without an object", "It's a syntax error to destructure methods", "It only loses this in strict mode"], 1, "Plain function call."),
    q(E, "A nested regular function inside a method uses this. What does it get?", ["The method's this, through the closure", "Its own this — undefined in strict mode", "The window object, in every mode", "The outer object, in every case"], 1, "Use an arrow or capture this."),
    q(E, "What was the old fix: const self = this;?", ["It's invalid in modern JavaScript", "Capturing this for inner functions to use", "A way of binding this permanently", "A class declaration pattern"], 1, "Pre-arrow technique."),
    q(E, "Does bind create a new function every time it's called?", ["No — it caches the bound function", "Yes — so binding in render adds functions", "Only the first time it's called", "Only for arrow functions"], 1, "Bind once."),
    q(E, "Which is the most predictable way to use this in callbacks?", ["Global variables holding the object", "Arrow functions or explicit binding", "Sloppy mode, where this is window", "with statements around the callback"], 1, "Be explicit."),
    q(E, "What does this log?", ["Ana", "undefined", "Ben", "Error"], 2, "call sets this to ben.", `function sayName() { return this.name; }
const ben = { name: "Ben" };
console.log(sayName.call(ben));`),
    q(E, "What does this log?", ["Ana", "Ben", "undefined", "Error"], 0, "bind fixes this to ana; call can't override it.", `function sayName() { return this.name; }
const ana = { name: "Ana" }, ben = { name: "Ben" };
const bound = sayName.bind(ana);
console.log(bound.call(ben));`),
    q(E, "How is this different from closures?", ["They're the same mechanism", "Closures are lexical; this depends on how a function is called", "this is lexical; closures depend on how a function is called", "Closures depend on the call site, just like this does"], 1, "Different rules."),
    q(E, "In C#, this always refers to the current instance. How does JavaScript differ?", ["It's the same as in C#", "In JS, this depends on the call site", "JavaScript has no this keyword at all", "Only inside classes, as in C#"], 1, "Call-site binding."),
    q(E, "Which tool fixes this permanently for a callback?", ["call", "bind", "apply", "new"], 1, "Returns a bound function."),
    q(E, "Using this inside an arrow function at the top level of a module gives?", ["window", "undefined", "module", "globalThis"], 1, "Module top-level this is undefined."),
    q(E, "What's globalThis?", ["The current object in any method", "A standard way to reach the global object", "A built-in class for global settings", "An alias of this in every function"], 1, "window in browsers, global in Node."),
  ],
};
