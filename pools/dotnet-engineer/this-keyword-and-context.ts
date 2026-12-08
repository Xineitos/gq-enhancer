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
    q(A, "In sloppy (non-strict) browser scripts, this in a plain function call is?", ["undefined", "The global object (window)", "null", "The function"], 1, "Default binding."),
    q(A, "What is this inside a constructor called with new?", ["window", "The newly created object", "The prototype", "undefined"], 1, "new binding."),
    q(A, "Which binding rule has the highest priority?", ["Default", "new", "Implicit (method)", "Explicit (call/apply)"], 1, "new beats bind/call for regular functions."),
    q(A, "What does this log?", ["Ana", "undefined", "Error", "window"], 0, "Called as a method of user.", `const user = { name: "Ana", greet() { return this.name; } };
console.log(user.greet());`),
    q(A, "What does this log in strict mode?", ["Ana", "undefined", "window", "greet"], 1, "Extracting the method loses the object.", `"use strict";
const user = { name: "Ana", greet() { return this?.name; } };
const fn = user.greet;
console.log(fn());`),
    q(A, "What is this at the top level of an ES module?", ["window", "undefined", "module", "exports"], 1, "Modules are strict."),
    q(A, "Nested object a.b.c() — this inside c is?", ["a", "a.b", "c", "window"], 1, "The object immediately before the dot."),
    q(B, "What does fn.call(obj, 1, 2) do?", ["Returns a new function", "Calls fn now with this = obj and arguments 1, 2", "Binds permanently", "Throws"], 1, "Arguments listed."),
    q(B, "What does fn.apply(obj, [1, 2]) do?", ["Same as call but arguments as an array", "Binds permanently", "Returns a function", "Throws"], 0, "Array of arguments."),
    q(B, "What does fn.bind(obj) return?", ["The result", "A new function with this permanently set to obj", "undefined", "obj"], 1, "Bound function."),
    q(B, "Can a bound function's this be changed with call?", ["Yes", "No — bind wins over call/apply", "Only once", "Only in strict mode"], 1, "Hard binding."),
    q(B, "What does fn.bind(obj, 1) also do?", ["Nothing more", "Pre-fills the first argument (partial application)", "Calls fn", "Copies obj"], 1, "Partial arguments."),
    q(B, "Mnemonic for call vs apply?", ["None", "Call = Comma-separated args, Apply = Array of args", "Call is async", "Apply binds"], 1, "C for comma, A for array."),
    q(B, "Does fn.call(null) set this to null in strict mode?", ["No", "Yes", "It sets window", "Throws"], 1, "Strict mode keeps the given value."),
    q(B, "What does Math.max.apply(null, [3, 9, 2]) return?", ["3", "9", "[9]", "Error"], 1, "Spread an array as arguments (older style)."),
    q(B, "Which modern syntax replaces most apply uses?", ["bind", "Spread: Math.max(...arr)", "call", "new"], 1, "Spread arguments."),
    q(C, "How do arrow functions get this?", ["From the call site", "From the surrounding (lexical) scope", "Always window", "Always undefined"], 1, "No own this."),
    q(C, "Can call/apply/bind change an arrow function's this?", ["Yes", "No", "Only bind", "Only in strict mode"], 1, "Lexical this is fixed."),
    q(C, "What does this log?", ["Ana", "undefined", "Error", "window"], 1, "The arrow uses the outer (module/global) this, not user.", `const user = {
  name: "Ana",
  greet: () => this?.name,
};
console.log(user.greet());`),
    q(C, "Why are arrows handy inside setTimeout within a method?", ["Faster", "They keep the method's this", "They're async", "They block"], 1, "No bind needed."),
    q(C, "What does this log?", ["Ana", "undefined", "Error", "window"], 0, "The arrow inherits this from greet, which was called on user.", `const user = {
  name: "Ana",
  greet() { return [1].map(() => this.name)[0]; },
};
console.log(user.greet());`),
    q(C, "Should object methods that use this be arrow functions?", ["Yes", "Usually not — arrows don't bind to the object", "Always", "Only in classes"], 1, "Use method shorthand."),
    q(C, "Can arrow functions be used as constructors?", ["Yes", "No — new throws a TypeError", "Only named ones", "Only in classes"], 1, "No own this or prototype."),
    q(C, "Do arrow functions have their own arguments object?", ["Yes", "No", "Only in strict mode", "Only async"], 1, "Use rest parameters."),
    q(D, "Inside a class method called as obj.method(), this is?", ["The class", "The instance obj", "undefined", "window"], 1, "Method call."),
    q(D, "What happens when a class method is passed as a callback without binding?", ["Works", "this is undefined inside it (class bodies are strict)", "this is window", "Throws on definition"], 1, "Detached method."),
    q(D, "How do you keep this bound for a class method used as a callback?", ["Nothing", "Bind it in the constructor or define it as an arrow-function class field", "Use static", "Use var"], 1, "Common fixes."),
    q(D, "In a DOM listener added with addEventListener and a regular function, this is?", ["window", "The element the listener is attached to", "undefined", "The event"], 1, "Same as event.currentTarget."),
    q(D, "With an arrow function listener, this is?", ["The element", "The surrounding scope's this", "The event", "null"], 1, "Lexical."),
    q(D, "In React class components, why were handlers often bound in the constructor?", ["Style", "So this refers to the component when React calls them", "Speed", "Required by JSX"], 1, "Or use class field arrows."),
    q(D, "What's the downside of arrow-function class fields for methods?", ["None", "Each instance gets its own function copy", "No this", "Private only"], 1, "Memory trade-off."),
    q(D, "Inside a static class method, this refers to?", ["The instance", "The class itself", "undefined", "window"], 1, "Static context."),
    q(D, "this inside a callback passed to array.forEach (regular function, no thisArg) is?", ["The array", "undefined in strict mode", "The element", "The index"], 1, "Pass thisArg or use an arrow."),
    q(D, "What does forEach's second argument do?", ["Index", "Sets this for the callback (thisArg)", "Stops the loop", "Nothing"], 1, "Rarely used now."),
    q(E, "setTimeout(obj.method, 100) — what's this inside method?", ["obj", "undefined/window — the method is detached", "The timer", "null"], 1, "Wrap it: () => obj.method()."),
    q(E, "Why does const { greet } = user; greet(); lose this?", ["Bug", "Destructuring extracts the function; it's then called without an object", "Syntax", "Strict mode only"], 1, "Plain function call."),
    q(E, "A nested regular function inside a method uses this. What does it get?", ["The method's this", "Its own this — undefined in strict mode", "window always", "The outer object always"], 1, "Use an arrow or capture this."),
    q(E, "What was the old fix: const self = this;?", ["Invalid", "Capturing this in a variable for inner functions to use", "Binding", "A class"], 1, "Pre-arrow technique."),
    q(E, "Does bind create a new function every time it's called?", ["No", "Yes — binding in render creates new functions each render", "Only once", "Only for arrows"], 1, "Bind once."),
    q(E, "Which is the most predictable way to use this in callbacks?", ["Global variables", "Arrow functions or explicit binding", "Sloppy mode", "with statements"], 1, "Be explicit."),
    q(E, "What does this log?", ["Ana", "undefined", "Ben", "Error"], 2, "call sets this to ben.", `function sayName() { return this.name; }
const ben = { name: "Ben" };
console.log(sayName.call(ben));`),
    q(E, "What does this log?", ["Ana", "Ben", "undefined", "Error"], 0, "bind fixes this to ana; call can't override it.", `function sayName() { return this.name; }
const ana = { name: "Ana" }, ben = { name: "Ben" };
const bound = sayName.bind(ana);
console.log(bound.call(ben));`),
    q(E, "How is this different from closures?", ["Same", "Closures use lexical scope; this (in regular functions) depends on how the function is called", "this is lexical", "Closures depend on the call"], 1, "Different rules."),
    q(E, "In C#, this always refers to the current instance. How does JavaScript differ?", ["Same", "In JavaScript, this for regular functions depends on the call site and can change", "JavaScript has no this", "Only in classes"], 1, "Call-site binding."),
    q(E, "Which tool fixes this permanently for a callback?", ["call", "bind", "apply", "new"], 1, "Returns a bound function."),
    q(E, "Using this inside an arrow function at the top level of a module gives?", ["window", "undefined", "module", "globalThis"], 1, "Module top-level this is undefined."),
    q(E, "What's globalThis?", ["The current object", "A standard way to reach the global object in any environment", "A class", "An alias of this"], 1, "window in browsers, global in Node."),
  ],
};
