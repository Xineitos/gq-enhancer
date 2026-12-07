import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "var vs let vs const";
const B = "Hoisting";
const C = "Closures";
const D = "Block Scope and the Loop Bug";
const E = "Arrow Functions";
const F = "Truthy and Falsy Values";
const G = "Optional Chaining (?.) and Nullish Coalescing (??)";
const H = "Short-Circuit Evaluation";

export const pool: TopicPool = {
  kind: "topic",
  subject: "javascript",
  topicSlug: "syntax-compilation",
  idPrefix: "js.syntax",
  questions: [
    q(A, "What scope does var have?", ["Block scope", "Function scope", "Module scope only", "No scope"], 1, "var ignores blocks like if and for."),
    q(A, "What does this log?", ["ReferenceError", "2", "1", "undefined"], 1, "var x inside the if is the same function-scoped variable.", `var x = 1;
if (true) { var x = 2; }
console.log(x);`),
    q(A, "What does this log?", ["2", "1", "ReferenceError", "undefined"], 1, "let inside the block is a separate variable.", `let y = 1;
if (true) { let y = 2; }
console.log(y);`),
    q(A, "Can you redeclare a let variable in the same scope?", ["Yes", "No — SyntaxError", "Only with var", "Only in functions"], 1, "var allows redeclaration; let and const don't."),
    q(A, "Which should be your default declaration?", ["var", "const, switching to let only when reassignment is needed", "let always", "None"], 1, "Signals intent clearly."),
    q(A, "Does a top-level var in a browser script create a property on window?", ["No", "Yes", "Only in modules", "Only for functions"], 1, "let and const don't."),

    q(B, "What does this log?", ["ReferenceError", "undefined", "5", "null"], 1, "The var declaration is hoisted, but not its value.", `console.log(a);
var a = 5;`),
    q(B, "What does this do?", ["Logs undefined", "Throws a ReferenceError", "Logs 5", "Logs null"], 1, "let is in the temporal dead zone until its declaration.", `console.log(b);
let b = 5;`),
    q(B, "Can you call a function declaration before it appears in the code?", ["No", "Yes — function declarations are fully hoisted", "Only arrow functions", "Only in strict mode"], 1, "The whole function is hoisted."),
    q(B, "What does this do?", ["Logs hi", "TypeError: greet is not a function", "ReferenceError always", "Nothing"], 1, "var greet is hoisted as undefined; calling undefined throws.", `greet();
var greet = function () { console.log("hi"); };`),
    q(B, "What is the temporal dead zone?", ["A deleted variable", "The time between entering a scope and a let/const declaration, when access throws", "A slow loop", "Garbage collection"], 1, "It catches use-before-declare bugs."),
    q(B, "Are class declarations hoisted like function declarations?", ["Yes, usable before", "No — they're in the temporal dead zone like let", "Only static classes", "Only in modules"], 1, "Using a class before its declaration throws."),

    q(C, "What is a closure?", ["A closed loop", "A function that remembers variables from the scope where it was created", "A private class", "A finished promise"], 1, "Even after the outer function returns."),
    q(C, "What does this log?", ["1 1", "1 2", "0 0", "undefined"], 1, "Each call updates the same captured count.", `function counter() {
  let count = 0;
  return () => ++count;
}
const next = counter();
console.log(next(), next());`),
    q(C, "Two counters made by counter() — do they share count?", ["Yes", "No — each call to counter creates a new scope", "Only the first", "Only if const"], 1, "Separate closures, separate state."),
    q(C, "What's a practical use of closures?", ["Sorting", "Private state, e.g. a module that exposes only some functions", "CSS", "Faster loops"], 1, "Data hiding without classes."),
    q(C, "What does makeMultiplier(3)(4) return?", ["7", "12", "3", "A function"], 1, "The inner function remembers factor.", `const makeMultiplier = (factor) => (n) => n * factor;`),
    q(C, "Does a closure capture a variable's value or the variable itself?", ["The value at creation time", "The variable — it sees later changes", "Neither", "Only constants"], 1, "Closures hold live references."),
    q(C, "What does this log?", ["1", "2", "undefined", "Error"], 1, "The closure reads x when it runs, after x was changed.", `let x = 1;
const show = () => console.log(x);
x = 2;
show();`),

    q(D, "What does this log?", ["0 1 2", "3 3 3", "undefined", "0 0 0"], 1, "One shared var i; the timeouts run after the loop ends.", `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i));
}`),
    q(D, "How do you fix the var loop bug most simply?", ["Use a while loop", "Declare the counter with let", "Use setInterval", "Remove setTimeout"], 1, "let creates a new binding per iteration."),
    q(D, "What does this log?", ["3 3 3", "0 1 2", "undefined", "1 2 3"], 1, "let gives each iteration its own i.", `for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i));
}`),
    q(D, "Before let existed, how was the loop bug fixed?", ["It wasn't", "Wrap the body in an IIFE that takes i as a parameter", "Use eval", "Use global variables"], 1, "Each call created a new scope."),
    q(D, "Is a variable declared with let inside an if block available after the block?", ["Yes", "No", "Only if true", "Only in loops"], 1, "Block scoped."),
    q(D, "What does this log?", ["1", "ReferenceError", "undefined", "null"], 1, "msg only exists inside the block.", `{
  const msg = "hi";
}
console.log(msg);`),

    q(E, "What does const add = (a, b) => a + b; return for add(2, 3)?", ["undefined", "5", "23", "A function"], 1, "Concise body returns its expression."),
    q(E, "How is this determined inside an arrow function?", ["By how it's called", "From the enclosing scope (lexical this)", "Always window", "Always undefined"], 1, "Arrows don't bind this."),
    q(E, "What does this log?", ["Ana", "undefined", "Error", "obj"], 1, "The arrow uses the outer this, not obj.", `const obj = {
  name: "Ana",
  greet: () => console.log(this?.name),
};
obj.greet();`),
    q(E, "Why are arrows convenient inside setTimeout within a method?", ["They're faster", "They keep the method's this", "They block", "They return promises"], 1, "No need for .bind(this)."),
    q(E, "What does () => { value: 1 } return?", ["{ value: 1 }", "undefined — the braces are a function body", "1", "An error"], 1, "Wrap the object in parentheses."),
    q(E, "Can arrow functions be used as constructors with new?", ["Yes", "No", "Only named ones", "Only in classes"], 1, "TypeError: not a constructor."),

    q(F, "Which of these is truthy?", ["0", "\"\"", "\"0\"", "null"], 2, "Non-empty strings are truthy."),
    q(F, "Is {} truthy?", ["No", "Yes", "Only if it has keys", "It throws"], 1, "All objects are truthy."),
    q(F, "What does !!NaN evaluate to?", ["true", "false", "NaN", "It throws"], 1, "NaN is falsy."),
    q(F, "How many falsy values are there (excluding document.all)?", ["3", "8: false, 0, -0, 0n, \"\", null, undefined, NaN", "5", "Infinite"], 1, "Everything else is truthy."),
    q(F, "What does if ([]) { console.log(\"yes\") } do?", ["Nothing", "Logs yes", "Throws", "Logs no"], 1, "Empty arrays are truthy."),
    q(F, "What does Boolean(\" \") (a single space) return?", ["false", "true", "undefined", "It throws"], 1, "A space is a non-empty string."),

    q(G, "What does user?.profile?.email return if profile is null?", ["null", "undefined", "It throws", "\"\""], 1, "?. returns undefined when it hits null/undefined."),
    q(G, "What does null ?? \"default\" return?", ["null", "\"default\"", "undefined", "It throws"], 1, "?? replaces null or undefined."),
    q(G, "What does \"\" ?? \"default\" return?", ["\"default\"", "\"\"", "undefined", "null"], 1, "\"\" is not null or undefined."),
    q(G, "What does false ?? true return?", ["true", "false", "undefined", "null"], 1, "?? only checks null/undefined."),
    q(G, "What does arr?.[0] do when arr is undefined?", ["Throws", "Returns undefined", "Returns null", "Returns []"], 1, "Optional element access."),
    q(G, "Can you write a ?? b || c without parentheses?", ["Yes", "No — mixing ?? with || or && needs parentheses", "Only in Node", "Only with numbers"], 1, "SyntaxError otherwise."),

    q(H, "What does \"a\" && \"b\" return?", ["true", "\"b\"", "\"a\"", "false"], 1, "&& returns the last value if all are truthy."),
    q(H, "What does null || \"fallback\" return?", ["null", "\"fallback\"", "true", "undefined"], 1, "|| returns the first truthy value."),
    q(H, "What does 0 && expensive() do?", ["Calls expensive", "Returns 0 without calling expensive", "Throws", "Returns false"], 1, "Short-circuit stops at the first falsy operand."),
    q(H, "What does \"x\" || expensive() do?", ["Calls expensive", "Returns \"x\" without calling expensive", "Returns true", "Throws"], 1, "|| stops at the first truthy operand."),
    q(H, "What does count || 10 give when count is 0?", ["0", "10", "undefined", "null"], 1, "Use ?? to keep 0."),
    q(H, "What does a ||= b do?", ["Always assigns b", "Assigns b only if a is falsy", "Compares", "Throws"], 1, "Logical assignment."),
    q(C, "Why can closures cause memory to stay in use?", ["They can't", "Captured variables stay alive as long as the closure is reachable", "They copy the heap", "They block garbage collection entirely"], 1, "Release references you no longer need."),
  ],
};
