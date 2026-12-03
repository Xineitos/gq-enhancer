import type { MasterTestSet } from "./types";

export const javascriptMasterTest: MasterTestSet = {
  subject: "javascript",
  variants: [
    // ── Variant 1 ──────────────────────────────────────────────────────────
    [
      // async-promises (3)
      {
        question: "What is the output?",
        code: `Promise.resolve(1)
  .then(x => { throw new Error('oops'); })
  .then(x => console.log('then', x))
  .catch(e => console.log('catch', e.message))
  .then(() => console.log('after'));`,
        options: ["then 1 → after", "catch oops → after", "catch oops", "Unhandled rejection"],
        correct: 1,
        explanation: "The first .then() throws, so the second .then() is skipped and .catch() handles it, logging 'catch oops'. The .then() after .catch() always runs since .catch() resolved normally, logging 'after'.",
        reviewSlug: "async-promises",
      },
      {
        question: "What does Promise.allSettled return for this call?",
        code: `Promise.allSettled([
  Promise.resolve(42),
  Promise.reject('fail'),
]).then(results => console.log(results));`,
        options: [
          "[42, 'fail']",
          "[{status:'fulfilled',value:42}, {status:'rejected',reason:'fail'}]",
          "Rejects with 'fail'",
          "[{status:'resolved',value:42}, {status:'rejected',reason:'fail'}]",
        ],
        correct: 1,
        explanation: "Promise.allSettled never rejects — it always resolves with an array of descriptor objects. Fulfilled promises get {status:'fulfilled', value}, rejected ones get {status:'rejected', reason}.",
        reviewSlug: "async-promises",
      },
      {
        question: "What is printed?",
        code: `async function a() {
  return 1;
}
async function b() {
  const x = await a();
  return x + 1;
}
b().then(console.log);`,
        options: ["1", "2", "Promise{2}", "undefined"],
        correct: 1,
        explanation: "a() returns a Promise that resolves to 1. await unwraps it to 1. b() returns 1 + 1 = 2 as a resolved Promise. .then(console.log) prints 2.",
        reviewSlug: "async-promises",
      },

      // classes (2)
      {
        question: "What is logged?",
        code: `class Animal {
  constructor(name) { this.name = name; }
  speak() { return \`\${this.name} speaks\`; }
}
class Dog extends Animal {
  speak() { return super.speak() + '!'; }
}
console.log(new Dog('Rex').speak());`,
        options: ["Rex speaks", "Rex speaks!", "undefined speaks!", "TypeError"],
        correct: 1,
        explanation: "super.speak() calls Animal's speak() with this.name = 'Rex', returning 'Rex speaks'. Dog's speak() appends '!', giving 'Rex speaks!'.",
        reviewSlug: "classes",
      },
      {
        question: "What does this output?",
        code: `class Counter {
  #count = 0;
  increment() { this.#count++; }
  get value() { return this.#count; }
}
const c = new Counter();
c.increment();
c.increment();
console.log(c.value);`,
        options: ["0", "1", "2", "undefined"],
        correct: 2,
        explanation: "Private field #count starts at 0. Two calls to increment() bring it to 2. The getter returns the private field value, 2.",
        reviewSlug: "classes",
      },

      // destructuring (3)
      {
        question: "What is the value of b?",
        code: `const { a, b = 10 } = { a: 1 };
console.log(b);`,
        options: ["undefined", "10", "null", "1"],
        correct: 1,
        explanation: "Destructuring default values only kick in when the property is undefined. Since b is not present in the source object, it's undefined, so the default 10 is used.",
        reviewSlug: "destructuring",
      },
      {
        question: "What is logged?",
        code: `const [x, , z] = [1, 2, 3];
console.log(x, z);`,
        options: ["1 2", "1 3", "1 undefined", "undefined 3"],
        correct: 1,
        explanation: "Array destructuring uses position. x gets index 0 (1), the second slot is skipped with an empty comma, z gets index 2 (3).",
        reviewSlug: "destructuring",
      },
      {
        question: "What is the output?",
        code: `function greet({ name, greeting = 'Hello' }) {
  return \`\${greeting}, \${name}!\`;
}
console.log(greet({ name: 'Jason' }));`,
        options: ["Hello, Jason!", "undefined, Jason!", "Hello, undefined!", "TypeError"],
        correct: 0,
        explanation: "Object destructuring in the parameter with a default for greeting. Since greeting isn't passed, it defaults to 'Hello', giving 'Hello, Jason!'.",
        reviewSlug: "destructuring",
      },

      // error-handling (2)
      {
        question: "What is printed?",
        code: `try {
  null.property;
} catch (e) {
  console.log(e instanceof TypeError, e.message.includes('null'));
}`,
        options: ["false true", "true true", "true false", "false false"],
        correct: 1,
        explanation: "Accessing a property on null throws a TypeError. e instanceof TypeError is true. The message typically includes 'null', so both are true.",
        reviewSlug: "error-handling",
      },
      {
        question: "Which part of this code runs last?",
        code: `function riskyOp() {
  try {
    throw new Error('boom');
  } finally {
    console.log('finally');
  }
}
try {
  riskyOp();
} catch (e) {
  console.log('outer catch');
}`,
        options: ["finally", "outer catch", "finally → outer catch", "outer catch → finally"],
        correct: 2,
        explanation: "finally always runs before the error propagates out of the try block. So 'finally' logs first, then the error propagates to the outer catch which logs 'outer catch'.",
        reviewSlug: "error-handling",
      },

      // execution-flow (3)
      {
        question: "What is the output?",
        code: `console.log(typeof foo);
var foo = 5;`,
        options: ["ReferenceError", "'number'", "'undefined'", "5"],
        correct: 2,
        explanation: "var declarations are hoisted but not initialized. At the point typeof foo runs, foo exists (hoisted) but its value is undefined, so typeof returns 'undefined'.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is logged?",
        code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
        options: ["0 1 2", "3 3 3", "0 0 0", "undefined × 3"],
        correct: 1,
        explanation: "var is function-scoped, so all three arrow functions close over the same i. By the time the timeouts fire, i is 3. All three log 3.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is the output?",
        code: `let x = 1;
{
  console.log(x);
  let x = 2;
}`,
        options: ["1", "2", "undefined", "ReferenceError"],
        correct: 3,
        explanation: "let has a Temporal Dead Zone (TDZ). The inner let x creates a block-scoped binding that covers the whole block, including the console.log before the declaration. Accessing it before the declaration throws a ReferenceError.",
        reviewSlug: "execution-flow",
      },

      // generators (2)
      {
        question: "What does this print?",
        code: `function* gen() {
  yield 1;
  yield 2;
  return 3;
}
const g = gen();
console.log(g.next().value);
console.log(g.next().value);
console.log(g.next().value);
console.log(g.next().value);`,
        options: ["1 2 3 undefined", "1 2 3 3", "1 2 undefined undefined", "1 2 3 done"],
        correct: 0,
        explanation: "First two .next() calls yield 1 then 2. Third call hits return 3 — value is 3 but done is true. Fourth call after a finished generator returns {value: undefined, done: true}, so .value is undefined.",
        reviewSlug: "generators",
      },
      {
        question: "What happens when you call a generator function?",
        code: `function* counter() {
  console.log('started');
  yield 1;
}
const g = counter();
console.log('before next');
g.next();`,
        options: [
          "started → before next → 1",
          "before next → started",
          "started → before next",
          "before next → started → 1",
        ],
        correct: 1,
        explanation: "Calling counter() returns a generator object but does NOT execute the body. 'before next' logs. Only when .next() is called does the body run up to the first yield, logging 'started'.",
        reviewSlug: "generators",
      },

      // map-set (2)
      {
        question: "What is logged?",
        code: `const m = new Map();
m.set('a', 1);
m.set('b', 2);
m.set('a', 3);
console.log(m.size, m.get('a'));`,
        options: ["3 3", "2 3", "2 1", "3 1"],
        correct: 1,
        explanation: "Map keys are unique. Setting 'a' again updates its value rather than adding a duplicate. The Map has 2 entries, and m.get('a') returns the latest value, 3.",
        reviewSlug: "map-set",
      },
      {
        question: "What is the output?",
        code: `const s = new Set([1, 2, 2, 3, 3, 3]);
console.log(s.size);
console.log([...s][1]);`,
        options: ["6 → 2", "3 → 2", "3 → 3", "6 → 3"],
        correct: 1,
        explanation: "Set removes duplicates. The Set contains {1, 2, 3}, size is 3. Spreading preserves insertion order, so index 1 is 2.",
        reviewSlug: "map-set",
      },

      // modules (3)
      {
        question: "Which statement about ES module exports is correct?",
        options: [
          "You can have multiple default exports per module",
          "Named exports must be imported with the same name",
          "A module can have both named and default exports",
          "Default exports must be function declarations",
        ],
        correct: 2,
        explanation: "A module can have one default export AND any number of named exports simultaneously. Named exports can be aliased with 'as' on import. Default exports can be any expression.",
        reviewSlug: "modules",
      },
      {
        question: "What happens when you import the same module twice?",
        code: `// moduleA.js
let count = 0;
export function increment() { count++; }
export function getCount() { return count; }

// main.js
import { increment } from './moduleA.js';
import { getCount } from './moduleA.js';
increment();
console.log(getCount());`,
        options: ["0", "1", "2", "ReferenceError"],
        correct: 1,
        explanation: "ES modules are singletons — the module is evaluated once and cached. Both imports reference the same module instance. increment() mutates the shared count, so getCount() returns 1.",
        reviewSlug: "modules",
      },
      {
        question: "What is the correct syntax for a dynamic import?",
        options: [
          "require('./module')",
          "import('./module').then(m => ...)",
          "import { x } from('./module')",
          "await import { x } from './module'",
        ],
        correct: 1,
        explanation: "Dynamic import uses import() as a function call, returning a Promise that resolves to the module namespace object. This allows conditional or lazy loading unlike static import statements.",
        reviewSlug: "modules",
      },

      // spread-rest (2)
      {
        question: "What is the output?",
        code: `function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));`,
        options: ["10", "[1,2,3,4]", "undefined", "NaN"],
        correct: 0,
        explanation: "Rest parameters collect all arguments into a real array. reduce sums them: 0+1+2+3+4 = 10.",
        reviewSlug: "spread-rest",
      },
      {
        question: "What is logged?",
        code: `const a = [1, 2, 3];
const b = [...a, 4, 5];
a.push(0);
console.log(b);`,
        options: ["[1,2,3,0,4,5]", "[1,2,3,4,5]", "[0,1,2,3,4,5]", "[1,2,3,4,5,0]"],
        correct: 1,
        explanation: "Spread creates a shallow copy of the array values at that moment. b is [1,2,3,4,5] when created. Pushing to a afterward doesn't affect b.",
        reviewSlug: "spread-rest",
      },

      // syntax-compilation (3)
      {
        question: "What does Babel primarily do with modern JavaScript?",
        options: [
          "Minifies and compresses files for production",
          "Transpiles newer syntax to older compatible JavaScript",
          "Bundles multiple files into one",
          "Runs type-checking on TypeScript code",
        ],
        correct: 1,
        explanation: "Babel is a transpiler — it converts modern JavaScript (ES2020+, JSX, TypeScript) into older JavaScript that runs in environments without native support for those features.",
        reviewSlug: "syntax-compilation",
      },
      {
        question: "What does the nullish coalescing operator return?",
        code: `const x = 0 ?? 'default';
const y = null ?? 'default';
const z = '' ?? 'default';
console.log(x, y, z);`,
        options: ["default default default", "0 default ''", "0 default default", "default default ''"],
        correct: 1,
        explanation: "?? only falls back for null or undefined — not for other falsy values like 0 or ''. So 0 ?? 'default' is 0, null ?? 'default' is 'default', '' ?? 'default' is ''.",
        reviewSlug: "syntax-compilation",
      },
      {
        question: "What is compiled output of optional chaining?",
        code: `const val = obj?.foo?.bar;`,
        options: [
          "const val = obj.foo.bar;",
          "const val = obj && obj.foo && obj.foo.bar;",
          "const val = obj == null ? undefined : obj.foo == null ? undefined : obj.foo.bar;",
          "const val = typeof obj !== 'undefined' ? obj.foo.bar : undefined;",
        ],
        correct: 2,
        explanation: "Optional chaining compiles to null/undefined checks at each step using == null (which catches both null and undefined) before accessing the next property.",
        reviewSlug: "syntax-compilation",
      },

      // tagged-templates (2)
      {
        question: "What arguments does a tag function receive?",
        code: `function tag(strings, ...values) {
  console.log(strings.length, values.length);
}
const a = 1, b = 2;
tag\`sum: \${a} + \${b} = \${a+b}\`;`,
        options: ["3 2", "4 3", "2 3", "3 3"],
        correct: 1,
        explanation: "The strings array always has one more element than the interpolated values. Here there are 3 expressions, so strings has 4 elements and values has 3.",
        reviewSlug: "tagged-templates",
      },
      {
        question: "What can a tag function return?",
        options: [
          "Only a string",
          "Only the modified template string",
          "Any value — string, object, number, or anything else",
          "Only undefined or a string",
        ],
        correct: 2,
        explanation: "Tagged template literals are just function calls. The tag function can return anything — a string, DOM element, React component, number, or object.",
        reviewSlug: "tagged-templates",
      },

      // weakmap-weakset (3)
      {
        question: "Why can't you iterate over a WeakMap?",
        options: [
          "WeakMap doesn't have an iteration protocol implemented",
          "WeakMap keys are weakly held — the GC can remove them at any time, making a consistent snapshot impossible",
          "WeakMap only allows string keys",
          "WeakMap is not a standard built-in",
        ],
        correct: 1,
        explanation: "WeakMap holds its keys weakly, meaning the GC can collect them when no other references exist. Because entries can disappear non-deterministically, exposing an iterable would yield unpredictable results.",
        reviewSlug: "weakmap-weakset",
      },
      {
        question: "What happens when you try to use a primitive as a WeakMap key?",
        code: `const wm = new WeakMap();
wm.set('string-key', 42);`,
        options: [
          "It works — primitives are auto-boxed to objects",
          "TypeError: Invalid value used as weak map key",
          "The entry is silently ignored",
          "WeakMap converts the string to a Symbol",
        ],
        correct: 1,
        explanation: "WeakMap keys must be objects. Primitives like strings are rejected with a TypeError because they can't be garbage-collected the way object references can.",
        reviewSlug: "weakmap-weakset",
      },
      {
        question: "What is the primary use case for WeakMap?",
        options: [
          "Storing large datasets that need fast lookup",
          "Associating metadata with objects without preventing their garbage collection",
          "Caching computation results across module boundaries",
          "Replacing regular Map when key order matters",
        ],
        correct: 1,
        explanation: "WeakMap lets you attach private data or metadata to objects without keeping those objects alive. When the object is garbage collected, the WeakMap entry is automatically cleaned up.",
        reviewSlug: "weakmap-weakset",
      },
    ],

    // ── Variant 2 ──────────────────────────────────────────────────────────
    [
      // async-promises (2)
      {
        question: "What is the output?",
        code: `async function fetchData() {
  const result = await Promise.reject(new Error('network error'));
  return result;
}
fetchData().catch(e => console.log(e.message));`,
        options: ["network error", "undefined", "Promise rejection unhandled", "null"],
        correct: 0,
        explanation: "await on a rejected Promise throws inside the async function. Since there's no try/catch, the error propagates out as a rejected Promise. .catch() receives the Error and logs its message.",
        reviewSlug: "async-promises",
      },
      {
        question: "What is printed last?",
        code: `console.log('start');
setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('microtask'));
console.log('end');`,
        options: ["microtask", "timeout", "end", "start"],
        correct: 1,
        explanation: "Order: synchronous ('start', 'end') → microtask queue ('microtask') → macrotask queue ('timeout'). setTimeout callbacks are macrotasks, which run after all microtasks are drained.",
        reviewSlug: "async-promises",
      },

      // classes (3)
      {
        question: "What does this log?",
        code: `class Base {
  constructor() { this.type = 'base'; }
}
class Child extends Base {
  constructor() {
    super();
    this.type = 'child';
  }
}
const c = new Child();
console.log(c instanceof Base, c instanceof Child);`,
        options: ["false true", "true false", "true true", "false false"],
        correct: 2,
        explanation: "instanceof checks the prototype chain. Child extends Base, so instances of Child are also instances of Base. Both checks return true.",
        reviewSlug: "classes",
      },
      {
        question: "What is logged?",
        code: `class MyClass {
  static count = 0;
  constructor() { MyClass.count++; }
}
new MyClass();
new MyClass();
console.log(MyClass.count);`,
        options: ["0", "1", "2", "undefined"],
        correct: 2,
        explanation: "Static fields belong to the class itself, not instances. Each constructor call increments MyClass.count. After two instantiations, count is 2.",
        reviewSlug: "classes",
      },
      {
        question: "What error is thrown?",
        code: `class Foo {}
Foo();`,
        options: ["TypeError", "SyntaxError", "ReferenceError", "No error — returns undefined"],
        correct: 0,
        explanation: "Classes must be called with new. Calling a class as a plain function throws a TypeError: 'Class constructor Foo cannot be invoked without new'.",
        reviewSlug: "classes",
      },

      // destructuring (2)
      {
        question: "What is the value of rest?",
        code: `const { a, b, ...rest } = { a: 1, b: 2, c: 3, d: 4 };
console.log(rest);`,
        options: ["{ c: 3, d: 4 }", "{ a: 1, b: 2 }", "{ a: 1, b: 2, c: 3, d: 4 }", "[3, 4]"],
        correct: 0,
        explanation: "Object rest collects all enumerable own properties not already destructured. a and b are taken, so rest gets {c: 3, d: 4}.",
        reviewSlug: "destructuring",
      },
      {
        question: "What does this output?",
        code: `const matrix = [[1, 2], [3, 4]];
const [[a, b], [c, d]] = matrix;
console.log(a + d);`,
        options: ["5", "4", "3", "10"],
        correct: 0,
        explanation: "Nested array destructuring: a=1, b=2, c=3, d=4. a + d = 1 + 4 = 5.",
        reviewSlug: "destructuring",
      },

      // error-handling (3)
      {
        question: "What is printed?",
        code: `function riskyOp() {
  throw new RangeError('out of bounds');
}
try {
  riskyOp();
} catch (e) {
  if (e instanceof TypeError) {
    console.log('type error');
  } else {
    console.log('other:', e.message);
  }
}`,
        options: ["type error", "other: out of bounds", "RangeError: out of bounds", "nothing"],
        correct: 1,
        explanation: "RangeError is not a TypeError, so the instanceof TypeError check is false. The else branch logs 'other: out of bounds'.",
        reviewSlug: "error-handling",
      },
      {
        question: "What is the output?",
        code: `function test() {
  try {
    return 'try';
  } finally {
    return 'finally';
  }
}
console.log(test());`,
        options: ["'try'", "'finally'", "undefined", "TypeError"],
        correct: 1,
        explanation: "A return inside finally overrides the return inside try. The finally block always executes and its return value takes precedence.",
        reviewSlug: "error-handling",
      },
      {
        question: "What does this print?",
        code: `const p = new Promise((resolve, reject) => {
  reject(new Error('failed'));
});
p.catch(e => {
  console.log('caught:', e.message);
  return 'recovered';
}).then(val => console.log('then:', val));`,
        options: [
          "caught: failed",
          "caught: failed → then: recovered",
          "then: recovered",
          "Unhandled rejection",
        ],
        correct: 1,
        explanation: ".catch() handles the rejection and returns 'recovered', which converts it back to a resolved Promise. The .then() after .catch() receives 'recovered'.",
        reviewSlug: "error-handling",
      },

      // execution-flow (2)
      {
        question: "What is logged?",
        code: `function outer() {
  let x = 10;
  function inner() {
    console.log(x);
    x = 20;
  }
  inner();
  console.log(x);
}
outer();`,
        options: ["10 → 10", "10 → 20", "20 → 20", "undefined → 20"],
        correct: 1,
        explanation: "inner() closes over x from outer. It logs x (10), then sets x to 20. outer() then logs the now-mutated x (20).",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is the output?",
        code: `console.log(add(2, 3));
console.log(mul(2, 3));

function add(a, b) { return a + b; }
var mul = function(a, b) { return a * b; };`,
        options: ["5 → 6", "5 → TypeError", "TypeError → TypeError", "undefined → 6"],
        correct: 1,
        explanation: "Function declarations are fully hoisted, so add(2,3) works (5). var mul is hoisted as undefined — calling undefined as a function throws TypeError.",
        reviewSlug: "execution-flow",
      },

      // generators (3)
      {
        question: "What is logged?",
        code: `function* range(start, end) {
  for (let i = start; i < end; i++) yield i;
}
console.log([...range(2, 5)]);`,
        options: ["[2,3,4,5]", "[2,3,4]", "[1,2,3,4]", "[2,3,4,5,6]"],
        correct: 1,
        explanation: "The generator yields i while i < end. Starting at 2 and ending before 5 yields 2, 3, 4.",
        reviewSlug: "generators",
      },
      {
        question: "What is printed?",
        code: `function* gen() {
  const x = yield 'first';
  yield x * 2;
}
const g = gen();
g.next();
console.log(g.next(10).value);`,
        options: ["'first'", "10", "20", "undefined"],
        correct: 2,
        explanation: "First .next() runs to the first yield and pauses. Second .next(10) resumes, passing 10 as the value of the yield expression, so x = 10. Then it yields x * 2 = 20.",
        reviewSlug: "generators",
      },
      {
        question: "What is the difference between a generator and a regular function?",
        options: [
          "Generators run asynchronously by default",
          "Generators can pause execution mid-body and resume later using yield",
          "Generators must always return a value",
          "Generators cannot accept parameters",
        ],
        correct: 1,
        explanation: "Generators use function* syntax and yield to pause execution. Each .next() call resumes from where it left off. They are not inherently async.",
        reviewSlug: "generators",
      },

      // map-set (3)
      {
        question: "What is printed?",
        code: `const s = new Set();
s.add(1);
s.add('1');
s.add(1);
console.log(s.size);`,
        options: ["1", "2", "3", "0"],
        correct: 1,
        explanation: "Set uses SameValueZero equality. 1 (number) and '1' (string) are different values and both added. The second s.add(1) is a duplicate and is ignored. Size is 2.",
        reviewSlug: "map-set",
      },
      {
        question: "What is the correct way to iterate Map entries?",
        code: `const m = new Map([['a', 1], ['b', 2]]);
for (const [key, value] of m) {
  console.log(key, value);
}`,
        options: [
          "Throws — Map is not iterable",
          "Logs: a 1 → b 2",
          "Logs: ['a', 1] → ['b', 2]",
          "Logs: a → b",
        ],
        correct: 1,
        explanation: "Map is iterable. When you for...of a Map, each iteration gives a [key, value] pair which you can destructure. Output is 'a 1' then 'b 2'.",
        reviewSlug: "map-set",
      },
      {
        question: "What does this output?",
        code: `const obj1 = { id: 1 };
const obj2 = { id: 1 };
const m = new Map();
m.set(obj1, 'first');
m.set(obj2, 'second');
console.log(m.size, m.get(obj1));`,
        options: ["1 second", "2 first", "1 first", "2 second"],
        correct: 1,
        explanation: "Map uses reference equality for object keys. obj1 and obj2 are different object references even though they look the same. The Map has 2 entries. m.get(obj1) returns 'first'.",
        reviewSlug: "map-set",
      },

      // modules (2)
      {
        question: "What is the difference between named and default exports?",
        options: [
          "Named exports are faster than default exports",
          "A module can only have one default export; named exports can be as many as needed",
          "Default exports must be classes; named exports must be functions",
          "Named exports cannot be re-exported",
        ],
        correct: 1,
        explanation: "A module has at most one default export (import without curly braces), but can have unlimited named exports (imported with curly braces).",
        reviewSlug: "modules",
      },
      {
        question: "What does import * as Utils from './utils' do?",
        options: [
          "Imports only the default export as Utils",
          "Imports all named exports as properties of a namespace object called Utils",
          "Dynamically imports all exports at runtime",
          "Creates a copy of the module",
        ],
        correct: 1,
        explanation: "The namespace import collects all named exports into a single object. Utils.foo, Utils.bar etc. It does not include the default export unless you access Utils.default.",
        reviewSlug: "modules",
      },

      // spread-rest (3)
      {
        question: "What is logged?",
        code: `const a = { x: 1, y: 2 };
const b = { y: 3, z: 4 };
const c = { ...a, ...b };
console.log(c);`,
        options: [
          "{ x: 1, y: 2, z: 4 }",
          "{ x: 1, y: 3, z: 4 }",
          "{ x: 1, y: 2, y: 3, z: 4 }",
          "{ y: 2, x: 1, z: 4 }",
        ],
        correct: 1,
        explanation: "Object spread is applied left to right. ...a adds x:1, y:2. ...b then adds y:3 (overwriting y:2) and z:4. Result: {x:1, y:3, z:4}.",
        reviewSlug: "spread-rest",
      },
      {
        question: "What is logged?",
        code: `function test(first, ...rest) {
  console.log(first, rest.length);
}
test(1, 2, 3, 4);`,
        options: ["1 4", "1 3", "1 2", "undefined 4"],
        correct: 1,
        explanation: "first captures the first argument (1). ...rest captures all remaining arguments [2, 3, 4] as an array. rest.length is 3.",
        reviewSlug: "spread-rest",
      },
      {
        question: "What does the spread operator do with a string?",
        code: `const chars = [..."hello"];
console.log(chars);`,
        options: ["['hello']", "['h','e','l','l','o']", "['h','e','l','o']", "TypeError"],
        correct: 1,
        explanation: "Strings are iterable. Spreading a string iterates over its Unicode code points, turning each character into an array element.",
        reviewSlug: "spread-rest",
      },

      // syntax-compilation (2)
      {
        question: "What is the difference between ?? and ||?",
        code: `const a = 0 || 'fallback';
const b = 0 ?? 'fallback';
console.log(a, b);`,
        options: ["fallback fallback", "fallback 0", "0 fallback", "0 0"],
        correct: 1,
        explanation: "|| uses falsy checking — 0 is falsy so || returns 'fallback'. ?? only checks for null/undefined — 0 is neither, so ?? returns 0 itself.",
        reviewSlug: "syntax-compilation",
      },
      {
        question: "What does this optional chaining return if obj is null?",
        code: `const obj = null;
const result = obj?.name?.first;
console.log(result);`,
        options: ["null", "TypeError", "undefined", "''"],
        correct: 2,
        explanation: "Optional chaining short-circuits and returns undefined when it encounters null or undefined. obj is null, so obj?.name immediately returns undefined without throwing.",
        reviewSlug: "syntax-compilation",
      },

      // tagged-templates (3)
      {
        question: "What is logged?",
        code: `function highlight(strings, ...vals) {
  return strings.reduce((acc, str, i) =>
    acc + str + (vals[i] !== undefined ? \`[\${vals[i]}]\` : ''), '');
}
const name = 'Jason';
const score = 95;
console.log(highlight\`Name: \${name}, Score: \${score}\`);`,
        options: [
          "Name: Jason, Score: 95",
          "Name: [Jason], Score: [95]",
          "Name: , Score: ",
          "TypeError",
        ],
        correct: 1,
        explanation: "The tag wraps each interpolated value in brackets. strings[0]='Name: ', vals[0]='Jason' → 'Name: [Jason]'. strings[1]=', Score: ', vals[1]=95 → ', Score: [95]'.",
        reviewSlug: "tagged-templates",
      },
      {
        question: "What is strings.raw used for in a tag function?",
        options: [
          "To access the array of raw (unprocessed) string parts before escape sequences are interpreted",
          "To convert the template to a raw Buffer",
          "To strip whitespace from each string part",
          "To get the original interpolated values",
        ],
        correct: 0,
        explanation: "strings.raw contains the raw string parts as written in source code, with escape sequences NOT processed. For example \\n appears as the two characters \\ and n, not a newline.",
        reviewSlug: "tagged-templates",
      },
      {
        question: "What is the return value of a tagged template?",
        code: `function noop(strings, ...vals) {}
const result = noop\`hello \${'world'}\`;
console.log(result);`,
        options: ["'hello world'", "undefined", "['hello ', '']", "null"],
        correct: 1,
        explanation: "Tagged templates are function calls. noop returns undefined implicitly, so result is undefined. The tag function's return value is what the expression evaluates to.",
        reviewSlug: "tagged-templates",
      },

      // weakmap-weakset (2)
      {
        question: "What is a WeakSet used for?",
        options: [
          "Storing weak references to primitive values",
          "Tracking a set of objects without preventing their garbage collection",
          "A Set with faster lookup than a regular Set",
          "Storing key-value pairs with object keys",
        ],
        correct: 1,
        explanation: "WeakSet stores objects weakly — if no other reference to the object exists, it can be garbage collected even if it's in the WeakSet. Useful for tracking 'visited' objects.",
        reviewSlug: "weakmap-weakset",
      },
      {
        question: "What does WeakMap.has() return after the key object is garbage collected?",
        options: [
          "true — the entry is kept until explicitly deleted",
          "false — the entry is removed when the key is collected",
          "undefined — the method throws",
          "The old value associated with the key",
        ],
        correct: 1,
        explanation: "Once the key object is garbage collected, the WeakMap entry is automatically removed. .has() on a collected key returns false.",
        reviewSlug: "weakmap-weakset",
      },
    ],

    // ── Variant 3 ──────────────────────────────────────────────────────────
    [
      // async-promises (3)
      {
        question: "What is logged?",
        code: `Promise.resolve()
  .then(() => { return Promise.resolve(42); })
  .then(val => console.log(val));`,
        options: ["Promise{42}", "42", "undefined", "{}"],
        correct: 1,
        explanation: "When a .then() callback returns a Promise, the chain waits for it to settle and passes the resolved value to the next .then(). val receives 42, not the wrapper Promise.",
        reviewSlug: "async-promises",
      },
      {
        question: "What is printed?",
        code: `async function run() {
  try {
    await Promise.reject(new Error('bad'));
    console.log('after await');
  } catch (e) {
    console.log('caught:', e.message);
  }
  console.log('done');
}
run();`,
        options: [
          "after await → done",
          "caught: bad → done",
          "caught: bad",
          "done",
        ],
        correct: 1,
        explanation: "await on a rejected Promise throws, jumping to the catch block. 'caught: bad' is logged. After the try/catch, execution continues and 'done' is logged.",
        reviewSlug: "async-promises",
      },
      {
        question: "What does Promise.race return?",
        code: `Promise.race([
  new Promise(resolve => setTimeout(() => resolve('slow'), 100)),
  new Promise(resolve => setTimeout(() => resolve('fast'), 10)),
]).then(console.log);`,
        options: ["['slow', 'fast']", "'slow'", "'fast'", "undefined"],
        correct: 2,
        explanation: "Promise.race resolves or rejects with the first Promise to settle. The 'fast' Promise resolves after 10ms, so the race resolves with 'fast'.",
        reviewSlug: "async-promises",
      },

      // classes (2)
      {
        question: "What is logged?",
        code: `class Shape {
  area() { return 0; }
}
class Circle extends Shape {
  constructor(r) { super(); this.r = r; }
  area() { return Math.PI * this.r ** 2; }
}
const s = new Shape();
const c = new Circle(5);
console.log(s.area(), Math.round(c.area()));`,
        options: ["0 78", "0 79", "undefined 79", "0 undefined"],
        correct: 1,
        explanation: "s.area() returns 0 from Shape. c.area() overrides it: π × 25 ≈ 78.54, which rounds to 79.",
        reviewSlug: "classes",
      },
      {
        question: "What happens if you access this before super() in a subclass constructor?",
        code: `class Parent {}
class Child extends Parent {
  constructor() {
    this.x = 1;
    super();
  }
}
new Child();`,
        options: [
          "x is set to 1 normally",
          "ReferenceError: Must call super before accessing 'this'",
          "SyntaxError",
          "x is undefined",
        ],
        correct: 1,
        explanation: "In a derived class, 'this' is not available until super() is called. Accessing this before super() throws a ReferenceError.",
        reviewSlug: "classes",
      },

      // destructuring (2)
      {
        question: "What is the output?",
        code: `const [a = 1, b = 2, c = 3] = [10, undefined];
console.log(a, b, c);`,
        options: ["10 undefined 3", "10 2 3", "1 2 3", "10 undefined undefined"],
        correct: 1,
        explanation: "a gets 10 (defined in array). b gets undefined from the array — undefined triggers the default, so b = 2. c has no corresponding element — also undefined — so c = 3.",
        reviewSlug: "destructuring",
      },
      {
        question: "What is the renamed value?",
        code: `const { name: firstName, age } = { name: 'Jason', age: 25 };
console.log(firstName, age);`,
        options: ["undefined 25", "Jason 25", "Jason undefined", "TypeError"],
        correct: 1,
        explanation: "{ name: firstName } renames the destructured property: the value from name is stored in firstName. age is destructured normally.",
        reviewSlug: "destructuring",
      },

      // error-handling (3)
      {
        question: "What is printed?",
        code: `class AppError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
    this.name = 'AppError';
  }
}
const e = new AppError('Not found', 404);
console.log(e instanceof Error, e.code, e.name);`,
        options: [
          "false 404 AppError",
          "true 404 AppError",
          "true 404 Error",
          "true undefined AppError",
        ],
        correct: 1,
        explanation: "AppError extends Error, so e instanceof Error is true. super(message) sets the message. The constructor sets code and name.",
        reviewSlug: "error-handling",
      },
      {
        question: "What is logged?",
        code: `function a() { b(); }
function b() { throw new Error('from a'); }
function c() { b(); }
try {
  c();
} catch (e) {
  console.log(e.message);
}`,
        options: ["from a", "from b", "from c", "undefined"],
        correct: 0,
        explanation: "b() throws 'from a'. c() doesn't catch it so it propagates. The try/catch in the caller catches it. e.message is 'from a'.",
        reviewSlug: "error-handling",
      },
      {
        question: "What does this print?",
        code: `const result = (() => {
  try {
    throw 'string error';
  } catch (e) {
    return typeof e;
  }
})();
console.log(result);`,
        options: ["'Error'", "'object'", "'string'", "undefined"],
        correct: 2,
        explanation: "You can throw any value, not just Error objects. Here 'string error' is thrown. In catch, typeof e is 'string'.",
        reviewSlug: "error-handling",
      },

      // execution-flow (2)
      {
        question: "What is logged?",
        code: `const obj = {
  name: 'Alice',
  greet() { return this.name; },
  greetArrow: () => this?.name,
};
console.log(obj.greet(), obj.greetArrow());`,
        options: [
          "'Alice' 'Alice'",
          "'Alice' undefined",
          "undefined undefined",
          "'Alice' TypeError",
        ],
        correct: 1,
        explanation: "greet() is a regular method — this is obj when called as obj.greet(). Arrow functions capture this from their enclosing lexical scope (module/global), where this.name is undefined.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is the value of x inside the IIFE?",
        code: `let x = 5;
(function() {
  if (false) {
    var x = 10;
  }
  console.log(x);
})();`,
        options: ["5", "10", "undefined", "ReferenceError"],
        correct: 2,
        explanation: "var is function-scoped and hoisted to the top of the IIFE. Even though the if(false) block never runs, the var x declaration is hoisted, shadowing the outer x with an uninitialized var (undefined).",
        reviewSlug: "execution-flow",
      },

      // generators (2)
      {
        question: "What does generator.return(value) do?",
        options: [
          "Returns value as the next yield result",
          "Terminates the generator immediately and returns {value, done: true}",
          "Throws an error inside the generator",
          "Resets the generator to its initial state",
        ],
        correct: 1,
        explanation: "Calling .return(value) on a generator forces it to finish. It runs any pending finally blocks and returns {value: value, done: true}.",
        reviewSlug: "generators",
      },
      {
        question: "What is printed?",
        code: `function* fib() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}
const g = fib();
console.log(g.next().value, g.next().value, g.next().value);`,
        options: ["0 1 1", "1 1 2", "0 1 2", "1 2 3"],
        correct: 0,
        explanation: "Fibonacci starts at 0, 1. First next() yields 0. After: a=1, b=1. Second yields 1. After: a=1, b=2. Third yields 1. Output: 0 1 1.",
        reviewSlug: "generators",
      },

      // map-set (3)
      {
        question: "What is logged?",
        code: `const m = new Map([[1, 'a'], [2, 'b'], [3, 'c']]);
const result = [...m.keys()];
console.log(result);`,
        options: ["['a','b','c']", "[1,2,3]", "[[1,'a'],[2,'b'],[3,'c']]", "[1,'a',2,'b',3,'c']"],
        correct: 1,
        explanation: "m.keys() returns an iterator of the Map's keys in insertion order. Spreading it into an array gives [1, 2, 3].",
        reviewSlug: "map-set",
      },
      {
        question: "What is the output?",
        code: `const s = new Set([3, 1, 4, 1, 5, 9, 2, 6, 5]);
console.log([...s]);`,
        options: [
          "[1,2,3,4,5,6,9]",
          "[3,1,4,5,9,2,6]",
          "[9,6,5,4,3,2,1]",
          "[1,1,2,3,4,5,5,6,9]",
        ],
        correct: 1,
        explanation: "Set removes duplicates but preserves first insertion order. The first unique values in order: 3,1,4,5,9,2,6.",
        reviewSlug: "map-set",
      },
      {
        question: "What is the difference between Map and a plain object for key-value storage?",
        options: [
          "Map is always slower than a plain object",
          "Map allows any value (including objects) as keys; plain objects coerce keys to strings",
          "Plain objects preserve insertion order; Map does not",
          "Map cannot be iterated",
        ],
        correct: 1,
        explanation: "Map keys can be any value — objects, functions, NaN, etc. Plain object keys are always strings or Symbols. Map also guarantees insertion order and has a size property.",
        reviewSlug: "map-set",
      },

      // modules (3)
      {
        question: "What is the difference between static and dynamic imports?",
        options: [
          "Static imports are executed at runtime; dynamic imports at parse time",
          "Static imports are hoisted and evaluated at load time; dynamic imports return a Promise and can be conditional",
          "Dynamic imports cannot import default exports",
          "Static imports are only for JSON files",
        ],
        correct: 1,
        explanation: "Static import statements are hoisted and evaluated before the module's code runs. import() (dynamic) returns a Promise and can be called anywhere — inside functions, conditionally, etc.",
        reviewSlug: "modules",
      },
      {
        question: "What does export { foo as default } do?",
        options: [
          "Creates a named export called 'default'",
          "Re-exports foo as the module's default export",
          "Throws — you cannot export a variable as default",
          "Creates a copy of foo named default",
        ],
        correct: 1,
        explanation: "You can use the as keyword to export a named variable as the default export. This is equivalent to export default foo but lets you separate the declaration from the export.",
        reviewSlug: "modules",
      },
      {
        question: "What happens when a module has a syntax error?",
        options: [
          "The error is silently swallowed and the module exports {}",
          "Only the erroring module fails; other modules continue",
          "The entire module fails to parse; importing it throws a SyntaxError",
          "The module falls back to CommonJS",
        ],
        correct: 2,
        explanation: "ES modules are statically parsed. A syntax error prevents the module from being evaluated at all. Any import of that module will throw a SyntaxError at load time.",
        reviewSlug: "modules",
      },

      // spread-rest (2)
      {
        question: "What is the output?",
        code: `const arr = [1, [2, 3], 4];
const flat = [...arr];
console.log(flat);`,
        options: ["[1,2,3,4]", "[1,[2,3],4]", "[1,2,3,4,undefined]", "TypeError"],
        correct: 1,
        explanation: "Spread only does a shallow copy of the top-level iterable. The nested [2,3] array is copied as a reference, not flattened.",
        reviewSlug: "spread-rest",
      },
      {
        question: "What is logged?",
        code: `const [first, second, ...rest] = [10, 20, 30, 40, 50];
console.log(rest);`,
        options: ["[30, 40, 50]", "[10, 20]", "[30]", "[10, 20, 30, 40, 50]"],
        correct: 0,
        explanation: "first=10, second=20. The rest element collects all remaining elements into an array: [30, 40, 50].",
        reviewSlug: "spread-rest",
      },

      // syntax-compilation (3)
      {
        question: "What does this output?",
        code: `const user = { name: 'Jason', address: { city: 'Kingston' } };
const city = user?.address?.city ?? 'Unknown';
console.log(city);`,
        options: ["undefined", "null", "'Kingston'", "'Unknown'"],
        correct: 2,
        explanation: "user?.address?.city safely accesses the nested property. user.address.city is 'Kingston' — it's neither null nor undefined — so ?? passes it through unchanged.",
        reviewSlug: "syntax-compilation",
      },
      {
        question: "What is the output of logical assignment?",
        code: `let a = null;
let b = 5;
a ??= 'default';
b ??= 'default';
console.log(a, b);`,
        options: ["default default", "default 5", "null 5", "null default"],
        correct: 1,
        explanation: "??= (nullish assignment) only assigns if the left side is null or undefined. a is null so it gets 'default'. b is 5 so it stays 5.",
        reviewSlug: "syntax-compilation",
      },
      {
        question: "What feature does this code use?",
        code: `const double = x => x * 2;
const result = [1, 2, 3].map(double);`,
        options: [
          "Generator functions",
          "Arrow functions and array map",
          "Async/await",
          "Tagged templates",
        ],
        correct: 1,
        explanation: "double is an arrow function (x => x * 2) which is ES6 syntax. .map() passes each element to double and returns a new array [2, 4, 6].",
        reviewSlug: "syntax-compilation",
      },

      // tagged-templates (3)
      {
        question: "What is logged?",
        code: `function raw(strings) {
  return strings.raw[0];
}
console.log(raw\`Hello\\nWorld\`);`,
        options: ["Hello\nWorld", "Hello\\nWorld", "Hello World", "TypeError"],
        correct: 1,
        explanation: "strings.raw contains unprocessed escape sequences. The \\n in the source is two characters, not a newline. strings.raw[0] returns 'Hello\\nWorld' with the literal backslash-n.",
        reviewSlug: "tagged-templates",
      },
      {
        question: "What does the first argument to a tag function always contain?",
        options: [
          "The full template string as a single string",
          "An array of string literals between interpolations (with a .raw property)",
          "An array of interpolated values",
          "The number of interpolations",
        ],
        correct: 1,
        explanation: "The first argument to a tag function is a frozen array of the string parts between ${}. It also has a .raw property with the unprocessed versions. The rest arguments hold the interpolated expressions.",
        reviewSlug: "tagged-templates",
      },
      {
        question: "What is the output?",
        code: `function id(strings, ...vals) {
  return strings[0] + vals[0] + strings[1];
}
console.log(id\`hello \${'world'} goodbye\`);`,
        options: ["hello world goodbye", "hello  goodbye", "world", "undefined"],
        correct: 0,
        explanation: "strings[0] is 'hello ', vals[0] is 'world', strings[1] is ' goodbye'. Concatenated: 'hello world goodbye'.",
        reviewSlug: "tagged-templates",
      },

      // weakmap-weakset (2)
      {
        question: "What does this demonstrate about WeakMap?",
        code: `let key = {};
const wm = new WeakMap();
wm.set(key, 'data');
console.log(wm.has(key)); // true
key = null;`,
        options: [
          "WeakMap is slower than Map for all operations",
          "Setting a key to null removes it from the WeakMap immediately",
          "When the only reference to a key is removed, the WeakMap entry becomes eligible for GC",
          "WeakMap cannot store string values",
        ],
        correct: 2,
        explanation: "By setting key = null, the object that was the key has no more strong references. The WeakMap only holds a weak reference, so the GC can now collect the entry.",
        reviewSlug: "weakmap-weakset",
      },
      {
        question: "Which of these operations is NOT available on WeakMap?",
        options: ["wm.set(obj, value)", "wm.get(obj)", "wm.has(obj)", "wm.forEach(cb)"],
        correct: 3,
        explanation: "WeakMap only has get, set, has, and delete. forEach, keys, values, entries, and size are all absent — because iteration would expose GC timing behavior.",
        reviewSlug: "weakmap-weakset",
      },
    ],

    // ── Variant 4 ──────────────────────────────────────────────────────────
    [
      // async-promises (2)
      {
        question: "What is printed?",
        code: `const p = new Promise(resolve => {
  resolve(1);
  resolve(2);
  console.log('executor done');
});
p.then(v => console.log(v));`,
        options: ["executor done → 1", "executor done → 2", "1 → executor done", "executor done → 1 → 2"],
        correct: 0,
        explanation: "A Promise can only be resolved once — the second resolve(2) is ignored. The executor runs synchronously, so 'executor done' logs first. The .then() runs as a microtask afterward with value 1.",
        reviewSlug: "async-promises",
      },
      {
        question: "What is the output?",
        code: `async function test() {
  const [a, b] = await Promise.all([
    Promise.resolve(1),
    Promise.resolve(2),
  ]);
  return a + b;
}
test().then(console.log);`,
        options: ["1", "2", "3", "[1, 2]"],
        correct: 2,
        explanation: "Promise.all([resolve(1), resolve(2)]) resolves with [1, 2]. Destructuring gives a=1, b=2. a + b = 3.",
        reviewSlug: "async-promises",
      },

      // classes (3)
      {
        question: "What is logged?",
        code: `class Vehicle {
  constructor(make) { this.make = make; }
  toString() { return \`Vehicle: \${this.make}\`; }
}
const v = new Vehicle('Toyota');
console.log(String(v));`,
        options: ["[object Object]", "Vehicle: Toyota", "undefined", "TypeError"],
        correct: 1,
        explanation: "String(v) calls v.toString(). The class defines toString() which returns 'Vehicle: Toyota'.",
        reviewSlug: "classes",
      },
      {
        question: "What is logged?",
        code: `class A {
  foo() { return 'A'; }
}
class B extends A {
  foo() { return super.foo() + 'B'; }
}
class C extends B {
  foo() { return super.foo() + 'C'; }
}
console.log(new C().foo());`,
        options: ["ABC", "ACB", "CBA", "C"],
        correct: 0,
        explanation: "C.foo() calls B.foo() via super. B.foo() calls A.foo() via super, returning 'A'. B.foo() returns 'AB'. C.foo() returns 'AB' + 'C' = 'ABC'.",
        reviewSlug: "classes",
      },
      {
        question: "What is a getter in a class?",
        code: `class Temperature {
  constructor(c) { this._c = c; }
  get fahrenheit() { return this._c * 9/5 + 32; }
}
const t = new Temperature(100);
console.log(t.fahrenheit);`,
        options: ["TypeError — fahrenheit is not a method", "212", "100", "undefined"],
        correct: 1,
        explanation: "get defines a property accessor. t.fahrenheit accessed as a property (no ()) calls the getter. 100 * 9/5 + 32 = 212.",
        reviewSlug: "classes",
      },

      // destructuring (3)
      {
        question: "What is logged?",
        code: `const data = { items: [{ id: 1, name: 'a' }, { id: 2, name: 'b' }] };
const { items: [{ name: firstName }] } = data;
console.log(firstName);`,
        options: ["undefined", "{ id: 1, name: 'a' }", "'a'", "TypeError"],
        correct: 2,
        explanation: "Nested destructuring: items extracts the array, [{ name: firstName }] destructures the first element, renaming name to firstName. Result: 'a'.",
        reviewSlug: "destructuring",
      },
      {
        question: "What is the swap pattern using destructuring?",
        code: `let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b);`,
        options: ["1 2", "2 1", "2 2", "1 1"],
        correct: 1,
        explanation: "The right side [b, a] evaluates to [2, 1] first. Then destructuring assigns a=2, b=1. This is an idiomatic swap without a temporary variable.",
        reviewSlug: "destructuring",
      },
      {
        question: "What is logged?",
        code: `function process({ type, payload: { data } = {} } = {}) {
  return \`\${type}: \${data}\`;
}
console.log(process({ type: 'load', payload: { data: 42 } }));
console.log(process());`,
        options: [
          "load: 42 → undefined: undefined",
          "load: 42 → load: undefined",
          "TypeError → TypeError",
          "load: 42 → TypeError",
        ],
        correct: 0,
        explanation: "First call: type='load', data=42. Second call: defaults kick in — the outer = {} means the param defaults to {}, giving type=undefined, data is undefined. Result: 'undefined: undefined'.",
        reviewSlug: "destructuring",
      },

      // error-handling (2)
      {
        question: "What happens if you throw inside a Promise constructor?",
        code: `const p = new Promise((resolve, reject) => {
  throw new Error('thrown in constructor');
});
p.catch(e => console.log(e.message));`,
        options: [
          "Unhandled exception crashes the process",
          "The throw is equivalent to calling reject with that error",
          "The Promise resolves with undefined",
          "SyntaxError",
        ],
        correct: 1,
        explanation: "If you throw inside the Promise executor, it's automatically caught and treated as a rejection. .catch() receives the Error and logs 'thrown in constructor'.",
        reviewSlug: "error-handling",
      },
      {
        question: "What is printed?",
        code: `async function run() {
  try {
    const res = await fetch('invalid-url');
  } catch (e) {
    console.log('network error');
    throw e;
  }
}
run().catch(() => console.log('outer catch'));`,
        options: [
          "network error",
          "outer catch",
          "network error → outer catch",
          "nothing",
        ],
        correct: 2,
        explanation: "fetch('invalid-url') rejects. await throws, caught by the inner try/catch which logs 'network error' and re-throws. The re-throw causes run() to return a rejected Promise, caught by .catch().",
        reviewSlug: "error-handling",
      },

      // execution-flow (3)
      {
        question: "What is logged?",
        code: `const fn = () => {
  return this;
};
const obj = { fn };
console.log(obj.fn() === undefined);`,
        options: ["false", "true", "TypeError", "ReferenceError"],
        correct: 1,
        explanation: "Arrow functions do not have their own this — they inherit from their enclosing lexical scope. In a module, this at the top level is undefined. So obj.fn() returns undefined and === undefined is true.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is the output?",
        code: `function makeCounter() {
  let count = 0;
  return { inc: () => ++count, get: () => count };
}
const c = makeCounter();
c.inc(); c.inc(); c.inc();
console.log(c.get());`,
        options: ["0", "1", "3", "undefined"],
        correct: 2,
        explanation: "The closure over count is shared by both inc and get. Three inc() calls increment count to 3. get() returns the current count, 3.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is logged?",
        code: `let x = 'global';
function test() {
  console.log(x);
  let x = 'local';
  console.log(x);
}
try { test(); } catch(e) { console.log(e.name); }`,
        options: ["global → local", "undefined → local", "ReferenceError", "global → global"],
        correct: 2,
        explanation: "let x inside test creates a TDZ from the top of the block to the declaration. The first console.log(x) is inside the TDZ — it throws ReferenceError.",
        reviewSlug: "execution-flow",
      },

      // generators (3)
      {
        question: "What does yield* do?",
        code: `function* inner() { yield 'a'; yield 'b'; }
function* outer() {
  yield 1;
  yield* inner();
  yield 2;
}
console.log([...outer()]);`,
        options: ["[1, 2]", "[1, 'a', 'b', 2]", "[1, ['a','b'], 2]", "[1, inner(), 2]"],
        correct: 1,
        explanation: "yield* delegates to another iterable/generator, yielding each of its values in turn. outer() yields 1, then delegates to inner() (yielding 'a', 'b'), then yields 2.",
        reviewSlug: "generators",
      },
      {
        question: "What is printed?",
        code: `function* gen() {
  try {
    yield 1;
  } finally {
    yield 2;
  }
}
const g = gen();
g.next();
console.log(g.return('done').value);`,
        options: ["'done'", "2", "1", "undefined"],
        correct: 1,
        explanation: "Calling .return() on a generator triggers finally before closing. The finally block has yield 2, which is yielded instead of immediately closing. So .return('done').value is 2.",
        reviewSlug: "generators",
      },
      {
        question: "What is a generator object?",
        options: [
          "A regular object with next(), return(), and throw() methods that also implements the iterable protocol",
          "An async function that returns a Promise",
          "A special array type",
          "A lazy Promise chain",
        ],
        correct: 0,
        explanation: "Calling a generator function returns a generator object that is both an iterator (has next/return/throw) and an iterable (has Symbol.iterator that returns itself). Compatible with for...of, spread, destructuring, etc.",
        reviewSlug: "generators",
      },

      // map-set (2)
      {
        question: "What is logged?",
        code: `const s = new Set([1, 2, 3]);
s.delete(2);
s.add(4);
console.log([...s]);`,
        options: ["[1,3,4]", "[1,2,3,4]", "[1,4,3]", "[4,1,3]"],
        correct: 0,
        explanation: "delete(2) removes 2. add(4) appends 4 at the end. Set preserves insertion order. Result: [1, 3, 4].",
        reviewSlug: "map-set",
      },
      {
        question: "What does Map.entries() return?",
        options: [
          "An array of [key, value] arrays",
          "An iterator of [key, value] arrays",
          "An object with key-value pairs",
          "An array of keys",
        ],
        correct: 1,
        explanation: "Map.entries() returns an iterator (not an array) that yields [key, value] pairs in insertion order. You need to spread or for...of it to get an array.",
        reviewSlug: "map-set",
      },

      // modules (2)
      {
        question: "What is a module's scope?",
        options: [
          "Modules share the global scope with scripts",
          "Each module has its own private scope; top-level variables are not global",
          "Module scope is the same as function scope",
          "Modules have no scope — everything is exported",
        ],
        correct: 1,
        explanation: "ES modules have their own scope. Variables declared at the top level of a module are not added to the global object. Only explicitly exported names are accessible from outside.",
        reviewSlug: "modules",
      },
      {
        question: "When is a module's code executed?",
        options: [
          "Every time it is imported",
          "Only when explicitly called with module.execute()",
          "Once, the first time it is imported; subsequent imports reuse the cached instance",
          "At page load, regardless of imports",
        ],
        correct: 2,
        explanation: "ES modules are singletons. The module body is evaluated exactly once, then the result is cached. All subsequent imports receive the cached module namespace object.",
        reviewSlug: "modules",
      },

      // spread-rest (3)
      {
        question: "What is the difference between arguments and rest params?",
        code: `function a() { return arguments; }
function b(...args) { return args; }
console.log(Array.isArray(a(1,2,3)), Array.isArray(b(1,2,3)));`,
        options: ["true true", "false true", "true false", "false false"],
        correct: 1,
        explanation: "arguments is an array-like object, NOT a real array — Array.isArray returns false. Rest parameters (...args) create a real Array — Array.isArray returns true.",
        reviewSlug: "spread-rest",
      },
      {
        question: "What is logged?",
        code: `const obj = { a: 1 };
const copy = { ...obj };
copy.a = 99;
console.log(obj.a, copy.a);`,
        options: ["99 99", "1 99", "1 1", "undefined 99"],
        correct: 1,
        explanation: "Spread creates a shallow copy. copy.a is a copy of the primitive value 1 — modifying copy.a does not affect obj.a. Result: obj.a is 1, copy.a is 99.",
        reviewSlug: "spread-rest",
      },
      {
        question: "What is logged?",
        code: `const nums = [3, 1, 4, 1, 5];
const sorted = [...nums].sort((a, b) => a - b);
console.log(nums[0], sorted[0]);`,
        options: ["1 1", "3 1", "1 3", "3 3"],
        correct: 1,
        explanation: "Spread creates a copy of nums before sorting. The original nums is unchanged, so nums[0] is 3. sorted is the sorted copy, so sorted[0] is 1.",
        reviewSlug: "spread-rest",
      },

      // syntax-compilation (2)
      {
        question: "What does the exponentiation operator do?",
        code: `console.log(2 ** 10);`,
        options: ["20", "1024", "210", "2^10 (string)"],
        correct: 1,
        explanation: "** is the exponentiation operator (ES2016). 2 ** 10 = 2^10 = 1024. Equivalent to Math.pow(2, 10).",
        reviewSlug: "syntax-compilation",
      },
      {
        question: "What is the output of logical OR assignment?",
        code: `let a = '';
let b = 'hello';
a ||= 'default';
b ||= 'default';
console.log(a, b);`,
        options: ["default hello", "default default", "'' hello", "'' 'hello'"],
        correct: 0,
        explanation: "||= assigns only if the left side is falsy. '' is falsy, so a gets 'default'. 'hello' is truthy, so b stays 'hello'.",
        reviewSlug: "syntax-compilation",
      },

      // tagged-templates (2)
      {
        question: "What is the practical use case of tagged templates?",
        options: [
          "Only for string concatenation",
          "Libraries like styled-components CSS-in-JS, SQL query builders, and i18n translation functions",
          "Replacing regular function calls",
          "Only for logging",
        ],
        correct: 1,
        explanation: "Tagged templates are used widely in real libraries: styled-components uses them for CSS-in-JS, sql`` libraries build parameterized queries, and i18n libraries process translations.",
        reviewSlug: "tagged-templates",
      },
      {
        question: "What is logged?",
        code: `function repeat(strings, n) {
  return strings[0].repeat(n);
}
console.log(repeat\`ha\${3}\`);`,
        options: ["hahaha", "ha3", "ha", "TypeError"],
        correct: 0,
        explanation: "strings[0] is 'ha' (the part before the interpolation). n receives the interpolated value 3. 'ha'.repeat(3) is 'hahaha'.",
        reviewSlug: "tagged-templates",
      },

      // weakmap-weakset (3)
      {
        question: "What is the output?",
        code: `const ws = new WeakSet();
let obj = { name: 'test' };
ws.add(obj);
console.log(ws.has(obj));
ws.delete(obj);
console.log(ws.has(obj));`,
        options: ["true true", "true false", "false false", "true undefined"],
        correct: 1,
        explanation: "ws.add(obj) adds the object reference. ws.has(obj) is true. ws.delete(obj) removes it. ws.has(obj) is now false.",
        reviewSlug: "weakmap-weakset",
      },
      {
        question: "Can a WeakMap key be a string?",
        options: [
          "Yes — any value can be a WeakMap key",
          "No — WeakMap keys must be objects or non-registered Symbols",
          "Yes — but strings are auto-converted to Symbols",
          "Only if the string is longer than 10 characters",
        ],
        correct: 1,
        explanation: "WeakMap keys must be objects (or non-registered Symbols in modern JS). Strings, numbers, booleans and other primitives cannot be used as keys — they throw TypeError.",
        reviewSlug: "weakmap-weakset",
      },
      {
        question: "How does WeakMap help prevent memory leaks in DOM event handling?",
        options: [
          "It automatically removes event listeners when elements are removed",
          "It allows storing per-element data that is GC'd when the DOM element is removed, without manual cleanup",
          "It throttles event handler calls",
          "It deduplicates event listeners automatically",
        ],
        correct: 1,
        explanation: "If you store per-DOM-element state in a WeakMap keyed by the element, when the element is removed from the DOM and has no other references, the WeakMap entry is GC'd automatically without manual cleanup.",
        reviewSlug: "weakmap-weakset",
      },
    ],

    // ── Variant 5 ──────────────────────────────────────────────────────────
    [
      // async-promises (2)
      {
        question: "What does async/await do with errors from synchronous code inside the function?",
        code: `async function run() {
  JSON.parse('invalid json');
}
run().catch(e => console.log('caught:', e instanceof SyntaxError));`,
        options: [
          "The error is not caught — it throws synchronously",
          "caught: true",
          "caught: false",
          "Nothing is logged",
        ],
        correct: 1,
        explanation: "Any error thrown inside an async function — including synchronous ones — causes the returned Promise to reject. The .catch() handler catches the SyntaxError and logs 'caught: true'.",
        reviewSlug: "async-promises",
      },
      {
        question: "What is the difference between Promise.any() and Promise.race()?",
        options: [
          "They are identical",
          "Promise.any() ignores rejections and resolves with the first fulfillment; Promise.race() settles with the first to settle (either fulfill or reject)",
          "Promise.race() ignores rejections; Promise.any() doesn't",
          "Promise.any() waits for all Promises to resolve",
        ],
        correct: 1,
        explanation: "Promise.race() settles with whichever Promise settles first (fulfill or reject). Promise.any() only resolves with the first fulfilled Promise, ignoring rejections unless ALL reject.",
        reviewSlug: "async-promises",
      },

      // classes (2)
      {
        question: "What is the output?",
        code: `class Greeter {
  #greeting = 'Hello';
  greet(name) { return \`\${this.#greeting}, \${name}!\`; }
}
const g = new Greeter();
console.log(g.greet('World'));
// console.log(g.#greeting) — SyntaxError`,
        options: [
          "Hello, World!",
          "undefined, World!",
          "TypeError",
          "SyntaxError",
        ],
        correct: 0,
        explanation: "Private fields (#greeting) are only accessible inside the class body. g.greet('World') works fine and returns 'Hello, World!'.",
        reviewSlug: "classes",
      },
      {
        question: "What is logged?",
        code: `class Parent {
  constructor() { this.init(); }
  init() { this.value = 1; }
}
class Child extends Parent {
  init() { this.value = 2; }
}
const c = new Child();
console.log(c.value);`,
        options: ["1", "2", "undefined", "TypeError"],
        correct: 1,
        explanation: "new Child() calls Parent's constructor via implicit super(). Parent's constructor calls this.init(). Because this is an instance of Child, the overridden init() on Child runs, setting value=2.",
        reviewSlug: "classes",
      },

      // destructuring (3)
      {
        question: "What is logged?",
        code: `const { a: { b } } = { a: { b: 42 } };
console.log(b);`,
        options: ["{ b: 42 }", "42", "undefined", "TypeError"],
        correct: 1,
        explanation: "Nested destructuring: a is extracted, then b is extracted from a. b is 42.",
        reviewSlug: "destructuring",
      },
      {
        question: "What is printed?",
        code: `const people = [
  { name: 'Alice', age: 30 },
  { name: 'Bob', age: 25 },
];
const [{ name }, { age }] = people;
console.log(name, age);`,
        options: ["Alice 30", "Alice 25", "Bob 30", "Bob 25"],
        correct: 1,
        explanation: "Array destructuring takes the first element and extracts name='Alice'. The second element extracts age=25.",
        reviewSlug: "destructuring",
      },
      {
        question: "What error does this throw?",
        code: `const { x } = null;`,
        options: ["ReferenceError", "TypeError", "SyntaxError", "No error — x is undefined"],
        correct: 1,
        explanation: "Destructuring null or undefined throws a TypeError because the engine tries to access properties on them.",
        reviewSlug: "destructuring",
      },

      // error-handling (3)
      {
        question: "What is logged?",
        code: `function failsafe(fn) {
  try { return fn(); }
  catch (e) { return null; }
}
console.log(failsafe(() => { throw 42; }));`,
        options: ["42", "null", "undefined", "TypeError"],
        correct: 1,
        explanation: "fn() throws 42. The catch block catches it and returns null. failsafe returns null.",
        reviewSlug: "error-handling",
      },
      {
        question: "What is printed?",
        code: `function a() { b(); }
function b() { throw new Error('from b'); }
try { a(); } catch(e) {
  console.log(e.stack.includes('at b'));
}`,
        options: ["false", "true", "undefined", "TypeError"],
        correct: 1,
        explanation: "Error.stack contains the full call stack trace. Since b() threw the error, 'at b' should appear in the stack string.",
        reviewSlug: "error-handling",
      },
      {
        question: "What is printed?",
        code: `const p = Promise.reject(new Error('oops'));
setTimeout(() => {
  p.catch(e => console.log('caught:', e.message));
}, 100);`,
        options: [
          "caught: oops (after 100ms)",
          "UnhandledPromiseRejection error immediately, nothing after",
          "Nothing is ever logged",
          "caught: oops immediately",
        ],
        correct: 0,
        explanation: "Adding a .catch() handler even after a tick can still catch the rejection. The unhandled rejection warning may fire before the timeout, but the .catch() does handle it after 100ms.",
        reviewSlug: "error-handling",
      },

      // execution-flow (3)
      {
        question: "What is logged?",
        code: `function test() {
  console.log(a);
  console.log(b);
  var a = 1;
  let b = 2;
}
try { test(); } catch(e) { console.log(e.name); }`,
        options: ["undefined → 2", "undefined → ReferenceError", "ReferenceError", "1 → 2"],
        correct: 1,
        explanation: "var a is hoisted and initialized to undefined — console.log(a) outputs undefined. let b has a TDZ — console.log(b) before its declaration throws ReferenceError (caught and logged).",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is logged?",
        code: `const obj = {
  value: 42,
  getValue() { return this.value; }
};
const fn = obj.getValue;
console.log(fn());`,
        options: ["42", "undefined", "TypeError", "null"],
        correct: 1,
        explanation: "When a method is extracted and called as fn(), this is no longer obj — in strict mode it's undefined, in sloppy mode it's the global object. this.value is undefined.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is logged?",
        code: `for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
        options: ["0 1 2", "3 3 3", "0 0 0", "undefined × 3"],
        correct: 0,
        explanation: "Unlike var, let creates a new binding per loop iteration. Each arrow function closes over its own i. When the timeouts fire, each function has a different i: 0, 1, 2.",
        reviewSlug: "execution-flow",
      },

      // generators (2)
      {
        question: "What is logged?",
        code: `function* gen() {
  yield* [1, 2, 3];
}
const result = [...gen()];
console.log(result);`,
        options: ["[[1,2,3]]", "[1,2,3]", "[1,2,3,undefined]", "undefined"],
        correct: 1,
        explanation: "yield* delegates to the iterable [1,2,3], yielding each value. Spreading the generator collects all values: [1,2,3].",
        reviewSlug: "generators",
      },
      {
        question: "What is logged?",
        code: `function* gen() {
  const result = yield 'input?';
  yield result.toUpperCase();
}
const g = gen();
g.next();
console.log(g.next('hello').value);`,
        options: ["'input?'", "'hello'", "'HELLO'", "undefined"],
        correct: 2,
        explanation: "First .next() runs to yield 'input?' and pauses. Second .next('hello') passes 'hello' as the value of the yield expression, so result = 'hello'. Then yield result.toUpperCase() yields 'HELLO'.",
        reviewSlug: "generators",
      },

      // map-set (2)
      {
        question: "What is logged?",
        code: `const map = new Map();
map.set(NaN, 'not a number');
console.log(map.has(NaN), map.get(NaN));`,
        options: [
          "false undefined",
          "true 'not a number'",
          "false 'not a number'",
          "TypeError",
        ],
        correct: 1,
        explanation: "Map uses SameValueZero equality, which treats NaN === NaN (unlike ===). So NaN is a valid, findable key in a Map.",
        reviewSlug: "map-set",
      },
      {
        question: "What is the size of the union Set?",
        code: `const s = new Set([1,2,3]);
const t = new Set([2,3,4]);
const union = new Set([...s, ...t]);
console.log(union.size);`,
        options: ["6", "5", "4", "2"],
        correct: 2,
        explanation: "Spreading both Sets: [1,2,3,2,3,4]. new Set() removes duplicates: {1,2,3,4}. Size is 4.",
        reviewSlug: "map-set",
      },

      // modules (2)
      {
        question: "What is the difference between re-exporting and importing then exporting?",
        code: `// re-export (foo NOT in scope here)
export { foo } from './foo.js';
// vs import then export (foo IS in scope here)
import { foo } from './foo.js';
export { foo };`,
        options: [
          "They are identical",
          "Re-export is a shorthand that doesn't bind foo in the current module's scope",
          "Re-import creates a copy; re-export passes a reference",
          "Re-export is not valid ES module syntax",
        ],
        correct: 1,
        explanation: "export { foo } from './foo.js' is a re-export — foo is not available as a local binding in the current module. The import-then-export pattern binds foo locally first.",
        reviewSlug: "modules",
      },
      {
        question: "What happens if you try to mutate an imported named binding?",
        code: `// counter.js exports: export let count = 0;
import { count } from './counter.js';
count = 1; // ?`,
        options: [
          "count is updated to 1",
          "TypeError — imported bindings are read-only live bindings",
          "The module's count is updated",
          "SyntaxError",
        ],
        correct: 1,
        explanation: "Imported bindings are read-only live bindings — you cannot reassign them from the importing side. Attempting to do so throws a TypeError.",
        reviewSlug: "modules",
      },

      // spread-rest (2)
      {
        question: "What is logged?",
        code: `const original = { a: { b: 1 } };
const copy = { ...original };
copy.a.b = 99;
console.log(original.a.b);`,
        options: ["1", "99", "undefined", "TypeError"],
        correct: 1,
        explanation: "Object spread is shallow. copy.a and original.a point to the same nested object. Mutating copy.a.b also mutates original.a.b. Result: 99.",
        reviewSlug: "spread-rest",
      },
      {
        question: "What does this output?",
        code: `const add = (a, b, ...rest) => [a, b, rest];
console.log(add(1, 2, 3, 4, 5));`,
        options: [
          "[1, 2, 3, 4, 5]",
          "[1, 2, [3, 4, 5]]",
          "[1, 2, 3]",
          "TypeError",
        ],
        correct: 1,
        explanation: "a=1, b=2, rest collects remaining args [3,4,5]. The function returns [1, 2, [3,4,5]].",
        reviewSlug: "spread-rest",
      },

      // syntax-compilation (3)
      {
        question: "What is the output?",
        code: `const data = [1, 2, null, 3, undefined, 4];
const result = data.filter(Boolean);
console.log(result);`,
        options: ["[1,2,3,4]", "[1,2,null,3,undefined,4]", "[1,2,0,3,0,4]", "[null,undefined]"],
        correct: 0,
        explanation: "filter(Boolean) passes each element through the Boolean constructor as a predicate. null and undefined are falsy — they're filtered out. Result: [1,2,3,4].",
        reviewSlug: "syntax-compilation",
      },
      {
        question: "What is the output?",
        code: `const getUser = async (id) => {
  if (!id) throw new Error('No ID');
  return { id, name: 'User' };
};
getUser(0)
  .then(u => console.log(u.name))
  .catch(e => console.log(e.message));`,
        options: ["User", "No ID", "undefined", "TypeError"],
        correct: 1,
        explanation: "0 is falsy — !id is true — so the function throws. The async function's thrown error becomes a rejected Promise. .catch() handles it and logs 'No ID'.",
        reviewSlug: "syntax-compilation",
      },
      {
        question: "What does this Babel-compiled code represent before compilation?",
        code: `var _ref = obj !== null && obj !== void 0 ? obj : {},
    _ref$a = _ref.a,
    a = _ref$a !== undefined ? _ref$a : 10;`,
        options: [
          "const { a } = obj",
          "const { a = 10 } = obj ?? {}",
          "const a = obj?.a ?? 10",
          "const { a = 10 } = obj || {}",
        ],
        correct: 1,
        explanation: "The compiled code checks if obj is null/undefined (via void 0), defaults to {}, then checks if .a is undefined and defaults to 10. This is exactly what const { a = 10 } = obj ?? {} compiles to.",
        reviewSlug: "syntax-compilation",
      },

      // tagged-templates (2)
      {
        question: "What is logged?",
        code: `function count(strings, ...vals) {
  return { parts: strings.length, values: vals.length };
}
const a = 1, b = 2, c = 3;
const r = count\`\${a}\${b}\${c}\`;
console.log(r.parts, r.values);`,
        options: ["3 3", "4 3", "3 4", "2 3"],
        correct: 1,
        explanation: "Three interpolations and no surrounding text: strings is ['','','',''] (4 empty strings — one before, between, and after each interpolation). vals is [1,2,3]. parts=4, values=3.",
        reviewSlug: "tagged-templates",
      },
      {
        question: "What is the difference between String.raw and a custom tag?",
        options: [
          "String.raw creates HTML; custom tags create text",
          "String.raw is a built-in tag that returns the raw string with backslashes unprocessed; custom tags can do anything",
          "Custom tags cannot access strings.raw",
          "String.raw only works with template literals containing no interpolations",
        ],
        correct: 1,
        explanation: "String.raw is a built-in tagged template function that returns the template with escape sequences not interpreted. Custom tags receive the same arguments and can return anything.",
        reviewSlug: "tagged-templates",
      },

      // weakmap-weakset (2)
      {
        question: "What is logged?",
        code: `const cache = new WeakMap();
function process(obj) {
  if (cache.has(obj)) return cache.get(obj);
  const result = obj.value * 2;
  cache.set(obj, result);
  return result;
}
const item = { value: 21 };
process(item);
console.log(process(item));`,
        options: ["42", "21", "undefined", "NaN"],
        correct: 0,
        explanation: "First call: no cache entry, computes 21*2=42, stores in WeakMap. Second call: cache.has(item) is true, returns cached 42.",
        reviewSlug: "weakmap-weakset",
      },
      {
        question: "Why can't you use primitives as WeakSet values?",
        options: [
          "Primitives don't have prototype chains",
          "Primitives are value-type semantics and don't have object identity — WeakSet's weak reference semantics require objects",
          "Primitives are too small for WeakSet",
          "WeakSet only works with class instances",
        ],
        correct: 1,
        explanation: "WeakSet's value is storing objects weakly — when no strong reference to the object exists, it can be GC'd. Primitives are value types and don't have identity in the same way, making weak references to them meaningless.",
        reviewSlug: "weakmap-weakset",
      },
      {
        question: "What is logged?",
        code: `const p = Promise.resolve(42);
p.then(v => v * 2).then(v => console.log(v));
p.then(v => v + 1).then(v => console.log(v));`,
        options: ["84 then 43", "43 then 84", "84 and 43 in undefined order", "TypeError"],
        correct: 0,
        explanation: "Both chains start from the same resolved Promise (42). Chain 1: 42→84. Chain 2: 42→43. Microtasks run in FIFO order: chain 1's then runs first, logging 84, then chain 2 logs 43.",
        reviewSlug: "async-promises",
      },
      {
        question: "What is logged?",
        code: `function makeAdder(x) {
  return function(y) { return x + y; };
}
const add5 = makeAdder(5);
console.log(add5(3), add5(7));`,
        options: ["'8 12'", "'8 7'", "'5 5'", "NaN NaN"],
        correct: 0,
        explanation: "makeAdder returns a closure over x=5. add5(3) = 5+3=8, add5(7) = 5+7=12.",
        reviewSlug: "execution-flow",
      },
    ],
  ],
};
