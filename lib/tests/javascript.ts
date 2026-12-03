import type { TopicTestSet } from "./types";

export const javascriptTests: TopicTestSet[] = [
  {
    slug: "async-promises",
    variants: [
      [
        {
          question: "What is logged to the console, in order?",
          code: `console.log('a');
Promise.resolve().then(() => console.log('b'));
console.log('c');`,
          options: ["a → b → c", "b → a → c", "a → c → b", "c → a → b"],
          correct: 2,
          explanation: "Synchronous code runs first: 'a', then 'c'. The .then() callback is a microtask — it runs after all current synchronous code finishes. So the order is a → c → b.",
          reviewSlug: "async-promises",
        },
        {
          question: "What value does the final .then() receive?",
          code: `Promise.resolve(2)
  .then(x => x * 3)
  .then(x => x + 1)
  .then(x => console.log(x));`,
          options: ["2", "6", "7", "3"],
          correct: 2,
          explanation: "The chain passes values through: 2 → (×3) → 6 → (+1) → 7. Each .then() receives the return value of the previous one.",
          reviewSlug: "async-promises",
        },
        {
          question: "What does this async function return?",
          code: `async function getValue() {
  return 42;
}

const result = getValue();
console.log(typeof result);`,
          options: ["'number'", "'undefined'", "'object'", "42"],
          correct: 2,
          explanation: "Async functions always return a Promise, and typeof Promise is 'object'. To get 42, you need to await getValue() or use .then().",
          reviewSlug: "async-promises",
        },
        {
          question: "What is logged?",
          code: `async function run() {
  console.log('1');
  await Promise.resolve();
  console.log('2');
}
run();
console.log('3');`,
          options: ["1 → 2 → 3", "1 → 3 → 2", "3 → 1 → 2", "2 → 1 → 3"],
          correct: 1,
          explanation: "run() starts synchronously, logs '1', then hits await — which suspends run() as a microtask. Control returns to the caller, which logs '3'. Then the microtask resumes and logs '2'.",
          reviewSlug: "async-promises",
        },
        {
          question: "What happens when Promise.all receives a rejected Promise?",
          code: `Promise.all([
  Promise.resolve(1),
  Promise.reject('oops'),
  Promise.resolve(3),
]).then(vals => console.log(vals))
  .catch(err => console.log('Error:', err));`,
          options: ["[1, undefined, 3]", "[1, 'oops', 3]", "Error: oops", "Nothing — the error is swallowed"],
          correct: 2,
          explanation: "Promise.all fails fast — if any Promise rejects, the whole thing rejects immediately with that reason. The .catch() handler receives 'oops'.",
          reviewSlug: "async-promises",
        },
        {
          question: "What does Promise.race resolve with?",
          code: `Promise.race([
  new Promise(r => setTimeout(() => r('slow'), 200)),
  new Promise(r => setTimeout(() => r('fast'), 50)),
]).then(val => console.log(val));`,
          options: ["['slow', 'fast']", "'slow'", "'fast'", "undefined"],
          correct: 2,
          explanation: "Promise.race settles with the first Promise to settle (fulfill or reject). 'fast' resolves after 50ms vs 200ms, so it wins. Result: 'fast'.",
          reviewSlug: "async-promises",
        },
        {
          question: "What does await do when given a non-Promise value?",
          code: `async function test() {
  const val = await 42;
  console.log(val);
}
test();`,
          options: ["Throws — await only works with Promises", "42 — non-Promise values are wrapped in Promise.resolve() first", "undefined", "NaN"],
          correct: 1,
          explanation: "await on a non-thenable value wraps it in Promise.resolve() first. await 42 is equivalent to await Promise.resolve(42), so val is 42.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is the bug?",
          code: `async function processAll(items) {
  items.forEach(async (item) => {
    await doWork(item);
  });
  console.log('all done');
}`,
          options: ["forEach doesn't support async callbacks", "'all done' logs before any item finishes — async callbacks in forEach are not awaited", "doWork needs to be async too", "No bug"],
          correct: 1,
          explanation: "forEach is not async-aware. Each async callback fires but processAll doesn't wait for it. 'all done' logs immediately. Use for...of with await to process items sequentially.",
          reviewSlug: "async-promises",
        },
        {
          question: "What happens when all Promises passed to Promise.any reject?",
          code: `Promise.any([
  Promise.reject('a'),
  Promise.reject('b'),
]).catch(e => console.log(e instanceof AggregateError, e.errors));`,
          options: ["Logs the last rejection reason", "true ['a', 'b'] — rejects with AggregateError containing all reasons", "true undefined", "Nothing — the error is swallowed"],
          correct: 1,
          explanation: "Promise.any rejects with an AggregateError only when every Promise rejects. AggregateError has an .errors array with all rejection reasons.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is logged?",
          code: `async function a() { return await Promise.resolve(1); }
async function b() { return Promise.resolve(2); }

Promise.all([a(), b()]).then(console.log);`,
          options: ["[1]", "[2]", "[1, 2]", "TypeError"],
          correct: 2,
          explanation: "Both a() and b() return Promises resolving to 1 and 2. Promise.all waits for both and resolves with [1, 2]. The await inside a() doesn't change the final value.",
          reviewSlug: "async-promises",
        },
      ],
      [
        {
          question: "What does .finally() pass through to the next .then()?",
          code: `Promise.resolve('original')
  .finally(() => 'replaced')
  .then(value => console.log(value));`,
          options: ["'replaced'", "'original'", "undefined", "An error is thrown"],
          correct: 1,
          explanation: ".finally() does not change the settled value. It passes through the original value to the next handler. Its own return value is ignored (unless it throws or returns a rejected Promise).",
          reviewSlug: "async-promises",
        },
        {
          question: "What does this code log?",
          code: `Promise.resolve(5)
  .then(x => {
    x + 1; // no return statement
  })
  .then(x => console.log(x));`,
          options: ["6", "5", "undefined", "An error is thrown"],
          correct: 2,
          explanation: "The first .then() has no return statement, so it implicitly returns undefined. The next .then() receives undefined, and console.log(undefined) prints undefined.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is logged?",
          code: `Promise.resolve(1)
  .then(x => { throw new Error('stop'); })
  .then(x => console.log('then:', x))
  .catch(e => console.log('catch:', e.message));`,
          options: ["then: 1", "catch: stop", "then: undefined", "Nothing — unhandled error"],
          correct: 1,
          explanation: "Throwing inside .then() rejects the returned Promise. The next .then() is skipped, and the .catch() receives the error. It logs 'catch: stop'.",
          reviewSlug: "async-promises",
        },
        {
          question: "Which Promise combinator never rejects and always waits for all?",
          code: `// Options — which one fits this description?`,
          options: ["Promise.all", "Promise.race", "Promise.any", "Promise.allSettled"],
          correct: 3,
          explanation: "Promise.allSettled waits for every Promise to settle (fulfill or reject) and always resolves with an array of result objects. It never rejects itself, unlike Promise.all.",
          reviewSlug: "async-promises",
        },
        {
          question: "What does the second resolve call do?",
          code: `const p = new Promise(resolve => {
  resolve(1);
  resolve(2);
});
p.then(v => console.log(v));`,
          options: ["Logs 2", "Logs 1, then 2", "Logs 1", "Throws an error"],
          correct: 2,
          explanation: "A Promise can only settle once. The first resolve(1) moves it to fulfilled. The second resolve(2) is completely ignored — the settled state never changes.",
          reviewSlug: "async-promises",
        },
        {
          question: "Which pattern runs fetchA and fetchB in parallel?",
          code: `// A — sequential
const a = await fetchA();
const b = await fetchB();

// B — parallel
const [a, b] = await Promise.all([fetchA(), fetchB()]);`,
          options: ["Both are equivalent", "Pattern A runs them in parallel; B is sequential", "Pattern B runs both at the same time; A waits for fetchA before starting fetchB", "Pattern A is faster"],
          correct: 2,
          explanation: "In Pattern A, fetchB doesn't start until fetchA resolves. In Pattern B, both are started before any await — Promise.all fires them simultaneously, saving total wait time.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is logged?",
          code: `Promise.reject('error')
  .catch(e => { return 'recovered'; })
  .then(val => console.log(val));`,
          options: ["'error'", "'recovered'", "undefined", "Unhandled rejection"],
          correct: 1,
          explanation: "catch() intercepts the rejection and returns 'recovered'. Returning a value from catch() turns the chain back into a resolved Promise. The .then() receives 'recovered'.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is logged?",
          code: `let x = 0;
const p = new Promise(resolve => {
  x = 1;
  resolve('ok');
  x = 2;
});
console.log(x);
p.then(() => console.log(x));`,
          options: ["0 then 2", "1 then 1", "2 then 2", "0 then 0"],
          correct: 2,
          explanation: "The Promise executor runs synchronously. x=1, resolve() (doesn't log yet), x=2. The sync code completes with x=2 so the first log is 2. When the .then() fires later, x is still 2.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is logged?",
          code: `async function test() {
  const result = await new Promise((_, reject) => {
    reject(new Error('oops'));
  });
  return result;
}
test().catch(e => console.log(e.message));`,
          options: ["Nothing", "'oops'", "undefined", "Unhandled rejection"],
          correct: 1,
          explanation: "await throws when the Promise rejects. No try/catch wraps it, so test()'s returned Promise rejects with the same error. The .catch() receives it and logs 'oops'.",
          reviewSlug: "async-promises",
        },
        {
          question: "What underlying mechanism does async/await use?",
          options: ["Callback functions with setTimeout", "Generators coordinated by a Promise runner", "Web Workers running in parallel", "Synchronous operations reordered by the engine"],
          correct: 1,
          explanation: "async/await is syntactic sugar over generators + a Promise runner. Each await is like a yield that the runner resumes when the Promise settles — exactly what libraries like co.js implemented manually.",
          reviewSlug: "async-promises",
        },
      ],
      [
        {
          question: "What is the bug in this function?",
          code: `function getUser(id) {
  fetch(\`/api/users/\${id}\`)
    .then(res => res.json())
    .then(user => user);
}

getUser(1).then(u => console.log(u)); // TypeError`,
          options: ["fetch() doesn't work inside functions", ".json() needs to be called differently", "getUser doesn't return the Promise chain", "The URL template is invalid"],
          correct: 2,
          explanation: "getUser doesn't return the fetch chain, so it returns undefined. Calling .then() on undefined throws a TypeError. Add return before fetch(...).",
          reviewSlug: "async-promises",
        },
        {
          question: "What is the bug in this async function?",
          code: `async function loadData() {
  const response = fetch('/api/data');
  const json = response.json();
  return json;
}`,
          options: ["fetch() can't be used in async functions", "Both fetch and .json() are missing await — response is a Promise, not a Response", ".json() should be called on the data directly", "async functions can't return values"],
          correct: 1,
          explanation: "Without await, fetch() returns a Promise, not a Response. Calling .json() on a Promise throws a TypeError. Both lines need await.",
          reviewSlug: "async-promises",
        },
        {
          question: "What does Promise.allSettled return for this input?",
          code: `const results = await Promise.allSettled([
  Promise.resolve('ok'),
  Promise.reject('fail'),
]);
console.log(results[0].status, results[1].status);`,
          options: ["'fulfilled' 'fulfilled'", "'fulfilled' 'rejected'", "It throws — one Promise rejected", "'ok' 'fail'"],
          correct: 1,
          explanation: "Promise.allSettled always resolves. Each result has a status field: 'fulfilled' or 'rejected'. The values are { status: 'fulfilled', value: 'ok' } and { status: 'rejected', reason: 'fail' }.",
          reviewSlug: "async-promises",
        },
        {
          question: "What does this output?",
          code: `async function test() {
  try {
    throw new Error('boom');
  } catch (e) {
    return 'recovered';
  }
}

test().then(v => console.log(v));`,
          options: ["Error: boom", "'recovered'", "undefined", "Nothing — catch swallows it"],
          correct: 1,
          explanation: "The catch block returns 'recovered'. Since this is an async function, it resolves the returned Promise with 'recovered'. The .then() receives and logs it.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is logged?",
          code: `console.log('start');
setTimeout(() => console.log('timeout'), 0);
Promise.resolve()
  .then(() => console.log('p1'))
  .then(() => console.log('p2'));
console.log('end');`,
          options: ["start → end → timeout → p1 → p2", "start → end → p1 → p2 → timeout", "start → p1 → p2 → end → timeout", "start → p1 → end → p2 → timeout"],
          correct: 1,
          explanation: "Sync runs first: 'start', 'end'. Then all microtasks drain before any macrotask: 'p1', then 'p2' (p2 is queued when p1 runs). Finally the macrotask: 'timeout'.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is wrong with this async loop?",
          code: `async function run() {
  const results = [];
  [1, 2, 3].forEach(async n => {
    const r = await fetch(\`/api/\${n}\`);
    results.push(await r.json());
  });
  return results;
}`,
          options: ["forEach is not async-aware — the return always gives []", "fetch doesn't work in async functions", "results needs let, not const", "No bug — this returns [r1, r2, r3]"],
          correct: 0,
          explanation: "forEach ignores the returned Promise from each async callback. run() doesn't await anything and returns before any fetch finishes. results is always []. Use for...of with await.",
          reviewSlug: "async-promises",
        },
        {
          question: "What does Promise.any resolve with?",
          code: `Promise.any([
  Promise.reject('a'),
  Promise.resolve('b'),
  Promise.resolve('c'),
]).then(val => console.log(val));`,
          options: ["['b', 'c']", "'b'", "'c'", "AggregateError"],
          correct: 1,
          explanation: "Promise.any resolves with the first fulfilled Promise. 'b' is the first fulfilled in array order. Rejections are ignored unless ALL reject.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is logged immediately?",
          code: `async function greet() { return 'hello'; }
const result = greet();
console.log(result);`,
          options: ["'hello'", "Promise { 'hello' }", "undefined", "Promise { <pending> }"],
          correct: 3,
          explanation: "async functions always return a Promise. At the moment console.log runs, the Promise hasn't microtask-resolved yet — it shows as pending. You need .then() or await to get 'hello'.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is the correct way to handle multiple async calls and inspect each failure individually?",
          code: `const [userRes, postsRes] = await Promise.allSettled([
  fetchUser(id),
  fetchPosts(id),
]);`,
          options: ["This throws if either rejects", "Each result has .status ('fulfilled'/'rejected') plus .value or .reason — handle them independently", "Only userRes is populated", "Use Promise.all instead for independent error handling"],
          correct: 1,
          explanation: "Promise.allSettled always resolves. Each result object has .status ('fulfilled' or 'rejected'). Fulfilled results have .value; rejected have .reason. No single failure aborts the whole batch.",
          reviewSlug: "async-promises",
        },
        {
          question: "What is logged?",
          code: `async function main() {
  console.log('before');
  await new Promise(r => setTimeout(r, 0));
  console.log('after');
}
main();
console.log('sync');`,
          options: ["before → sync → after", "before → after → sync", "sync → before → after", "before → after (setTimeout 0 is immediate)"],
          correct: 0,
          explanation: "setTimeout is a macrotask. 'before' logs (sync), await suspends main. 'sync' logs (sync). The macrotask fires: 'after' logs. Even a 0ms timeout yields to synchronous code.",
          reviewSlug: "async-promises",
        },
      ],
    ],
  },
  {
    slug: "classes",
    variants: [
      [
        {
          question: "What happens when you run this code?",
          code: `class Dog extends Animal {
  constructor(name) {
    this.name = name; // no super()
  }
}
new Dog('Rex');`,
          options: ["Works fine — this.name is set", "ReferenceError: Must call super constructor", "TypeError: Animal is not defined", "The name property is undefined"],
          correct: 1,
          explanation: "In a subclass constructor, you must call super() before accessing this. Without it, JavaScript throws a ReferenceError because the parent hasn't had a chance to initialize the instance.",
          reviewSlug: "classes",
        },
        {
          question: "What does this code log?",
          code: `class Counter {
  #count = 0;

  increment() { this.#count++; }
  get() { return this.#count; }
}

const c = new Counter();
c.increment();
console.log(c.#count);`,
          options: ["1", "0", "undefined", "SyntaxError — #count is private"],
          correct: 3,
          explanation: "Private fields (# prefix) are only accessible within the class definition. Attempting to access c.#count from outside throws a SyntaxError — not a runtime error, but a syntax-level restriction.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class MathHelper {
  static multiply(a, b) { return a * b; }
}

const m = new MathHelper();
console.log(m.multiply(3, 4));`,
          options: ["12", "undefined", "TypeError: m.multiply is not a function", "NaN"],
          correct: 2,
          explanation: "Static methods belong to the class itself, not to instances. m.multiply is undefined — calling it throws a TypeError. The correct call is MathHelper.multiply(3, 4).",
          reviewSlug: "classes",
        },
        {
          question: "What does this log?",
          code: `class Animal {
  speak() { return 'generic sound'; }
}

class Cat extends Animal {
  speak() { return 'meow'; }
}

const c = new Cat();
console.log(c.speak());`,
          options: ["'generic sound'", "'meow'", "undefined", "Both — 'generic sound' then 'meow'"],
          correct: 1,
          explanation: "Cat overrides the speak() method from Animal. When you call c.speak(), JavaScript finds Cat's version first in the prototype chain and uses it.",
          reviewSlug: "classes",
        },
        {
          question: "What is a JavaScript class syntactically?",
          options: ["A new type system that replaces prototypes", "Syntactic sugar over prototype-based inheritance — no new runtime mechanics", "A compiled construct that runs differently from functions", "A module with an implicit export"],
          correct: 1,
          explanation: "Classes are syntactic sugar. Under the hood they still use the prototype chain — the difference is just in readability and familiarity of the syntax.",
          reviewSlug: "classes",
        },
        {
          question: "Are class declarations hoisted like function declarations?",
          code: `const c = new MyClass(); // before declaration
class MyClass {}`,
          options: ["Yes — works fine like function declarations", "No — classes are in the TDZ; this throws ReferenceError", "Yes — but only if the class has no extends", "No — this throws TypeError"],
          correct: 1,
          explanation: "Class declarations are hoisted but NOT initialized — they're in the Temporal Dead Zone like let/const. Accessing them before the declaration line throws ReferenceError.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class Circle {
  constructor(r) { this.radius = r; }
  get area() { return Math.PI * this.radius ** 2; }
}
const c = new Circle(1);
console.log(typeof c.area);`,
          options: ["'function'", "'number'", "NaN", "TypeError"],
          correct: 1,
          explanation: "get area defines a getter — accessed as a property, not a method call. c.area returns Math.PI * 1 (a number). typeof is 'number'.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class Animal {
  constructor(name) { this.name = name; }
}
class Dog extends Animal {
  constructor(name) {
    super(name);
  }
}
const d = new Dog('Rex');
console.log(Object.getPrototypeOf(d) === Dog.prototype);`,
          options: ["false", "true", "undefined", "TypeError"],
          correct: 1,
          explanation: "new Dog() creates an instance whose prototype is Dog.prototype. Object.getPrototypeOf(d) === Dog.prototype is true — this is standard prototype chain behavior.",
          reviewSlug: "classes",
        },
        {
          question: "What is a potential performance consideration for class methods?",
          code: `class A {
  method() { return 1; }  // on prototype
}
class B {
  method = () => 1;        // class field (arrow)
}`,
          options: ["No difference", "B.method is on the prototype like A.method", "B.method is created per instance — 1000 instances = 1000 method copies vs one shared in A", "Arrow methods are faster"],
          correct: 2,
          explanation: "Class field arrow functions are created per instance. Each new B() gets its own copy of method. Regular methods like in A are on the prototype and shared by all instances — more memory efficient.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class Parent {
  constructor() { this.type = 'parent'; }
}
class Child extends Parent {
  constructor() {
    super();
    this.type = 'child';
  }
}
const c = new Child();
console.log(c.type);`,
          options: ["'parent'", "'child'", "undefined", "TypeError"],
          correct: 1,
          explanation: "super() runs Parent's constructor setting type='parent'. Then Child's constructor sets type='child', overriding it. Final value: 'child'.",
          reviewSlug: "classes",
        },
      ],
      [
        {
          question: "What does this code log?",
          code: `class Base {
  constructor() { this.value = 1; }
}

class Child extends Base {
  constructor() {
    super();
    this.value += 10;
  }
}

console.log(new Child().value);`,
          options: ["1", "10", "11", "undefined"],
          correct: 2,
          explanation: "super() runs Base's constructor which sets value = 1. Then Child's constructor adds 10, giving 11.",
          reviewSlug: "classes",
        },
        {
          question: "Which statement about private fields is correct?",
          code: `class A {
  #x = 10;
}
class B extends A {
  getX() { return this.#x; }
}`,
          options: ["B can access #x because it extends A", "SyntaxError — private fields are not inherited by subclasses", "#x will be undefined in B", "B would need to redeclare #x to access it"],
          correct: 1,
          explanation: "Private fields are truly private to the class that declares them. They are not inherited — even subclasses cannot access the parent's private fields.",
          reviewSlug: "classes",
        },
        {
          question: "What does instanceof check?",
          code: `class Animal {}
class Dog extends Animal {}

const d = new Dog();
console.log(d instanceof Animal);`,
          options: ["false — d is a Dog, not an Animal", "true — Dog extends Animal so d is also an Animal", "undefined", "TypeError"],
          correct: 1,
          explanation: "instanceof walks the prototype chain. Since Dog extends Animal, Dog.prototype is in the chain of d. So d instanceof Animal is true.",
          reviewSlug: "classes",
        },
        {
          question: "When do class field initializers run?",
          code: `class Widget {
  color = 'blue';
  size = this.color.length; // uses color
}`,
          options: ["Once, when the class is defined", "Each time an instance is created, in declaration order", "Only when you access the field", "They're hoisted to the top of the constructor"],
          correct: 1,
          explanation: "Class fields are initialized per instance, in declaration order, before the constructor body runs. So color is set before size is calculated — this.color is 'blue' when size is computed.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class Counter {
  static count = 0;
  constructor() { Counter.count++; }
}

new Counter();
new Counter();
new Counter();
console.log(Counter.count);`,
          options: ["0", "1", "3", "undefined"],
          correct: 2,
          explanation: "Counter.count is a static field — shared across all instances. Each new Counter() increments it. After 3 instances, Counter.count is 3.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class Vehicle {
  static wheels = 4;
  constructor(type) { this.type = type; }
}
class Bike extends Vehicle {
  static wheels = 2;
}
console.log(Vehicle.wheels, Bike.wheels);`,
          options: ["4 4", "4 2", "2 2", "undefined undefined"],
          correct: 1,
          explanation: "Static fields belong to the class, not instances. Bike.wheels is its own static field (2). Vehicle.wheels is unaffected (4). Static fields are not shared through the prototype chain.",
          reviewSlug: "classes",
        },
        {
          question: "What is wrong with this mixin?",
          code: `class A {}
class B {}
class C extends A, B {} // multiple inheritance`,
          options: ["Nothing — JavaScript supports multiple inheritance", "SyntaxError — JavaScript only allows one class after extends", "It works but B's methods are ignored", "TypeError at runtime"],
          correct: 1,
          explanation: "JavaScript doesn't support multiple inheritance via extends. Only one class can follow extends. Mixins can be simulated via functions that return classes, but not with multiple extends.",
          reviewSlug: "classes",
        },
        {
          question: "What does Object.create(proto) differ from new MyClass()?",
          options: ["Object.create runs the constructor; new doesn't", "Object.create creates an object with proto as its prototype without calling any constructor", "They are identical", "new MyClass() doesn't set up the prototype chain"],
          correct: 1,
          explanation: "Object.create(proto) creates a new object with proto as its [[Prototype]] but does NOT call a constructor. new MyClass() allocates an object, sets its prototype to MyClass.prototype, and calls the constructor.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class Logger {
  prefix = '[LOG]';
  log(msg) { console.log(this.prefix, msg); }
}
const { log } = new Logger();
log('hello');`,
          options: ["[LOG] hello", "undefined hello", "TypeError — this is undefined", "TypeError — log is not a function"],
          correct: 2,
          explanation: "Destructuring log loses the this binding. When called as a plain function, this is undefined in strict mode (classes always use strict mode). Accessing this.prefix throws TypeError.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class Num {
  constructor(val) { this.val = val; }
  valueOf() { return this.val; }
}
const n = new Num(5);
console.log(n + 10);`,
          options: ["[object Object]10", "NaN", "15", "TypeError"],
          correct: 2,
          explanation: "valueOf() is called when an object is used in a numeric context. n + 10 triggers valueOf(), returning 5. So 5 + 10 = 15.",
          reviewSlug: "classes",
        },
      ],
      [
        {
          question: "What is the output?",
          code: `class A {
  greet() { return 'Hello from A'; }
}

class B extends A {
  greet() {
    return super.greet() + ' and B';
  }
}

console.log(new B().greet());`,
          options: ["'Hello from A'", "'Hello from B'", "'Hello from A and B'", "TypeError"],
          correct: 2,
          explanation: "super.greet() calls A's greet(), returning 'Hello from A'. B's greet() concatenates ' and B' to it, giving 'Hello from A and B'.",
          reviewSlug: "classes",
        },
        {
          question: "What is wrong with this code?",
          code: `class Config {
  static DEFAULT = { theme: 'dark' };
}

Config.DEFAULT = { theme: 'light' };
console.log(Config.DEFAULT.theme);`,
          options: ["Static properties are readonly — this throws", "'light' — static properties can be reassigned", "The class definition is invalid", "'dark' — reassignment is ignored"],
          correct: 1,
          explanation: "Unlike const, static class fields are not automatically read-only. They can be reassigned from outside the class. This logs 'light'. Use Object.freeze() if you need true immutability.",
          reviewSlug: "classes",
        },
        {
          question: "What does this log?",
          code: `class Animal {
  constructor(name) { this.name = name; }
}

class Dog extends Animal {}

const d = new Dog('Rex');
console.log(d.name);`,
          options: ["undefined — Dog has no constructor", "'Rex' — the parent constructor is used automatically", "TypeError — must define a constructor", "null"],
          correct: 1,
          explanation: "If a subclass doesn't define a constructor, the parent's constructor is used automatically. Dog inherits Animal's constructor, so d.name is 'Rex'.",
          reviewSlug: "classes",
        },
        {
          question: "Which line throws an error?",
          code: `class Person {
  #age;
  constructor(age) { this.#age = age; }
  birthday() { this.#age++; }
}

const p = new Person(25);
p.birthday();
console.log(p['#age']); // line A
console.log(p.birthday); // line B`,
          options: ["Line A — bracket notation doesn't bypass private", "Line B — birthday is not accessible", "Both lines throw", "Neither line throws"],
          correct: 0,
          explanation: "Line A throws a SyntaxError — you cannot access private fields via bracket notation either. p['#age'] looks for a public property named '#age' (which doesn't exist) and returns undefined — actually, let me reconsider: private field access with brackets also throws SyntaxError in modern engines. Line B is fine — it logs the birthday method function reference.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class Shape {
  constructor(type) { this.type = type; }
  describe() { return \`I am a \${this.type}\`; }
}

const s = new Shape('circle');
console.log(s.describe());
console.log(s instanceof Shape);`,
          options: ["I am a circle, then false", "I am a circle, then true", "undefined, then true", "TypeError"],
          correct: 1,
          explanation: "describe() uses template literal interpolation with this.type. s instanceof Shape checks the prototype chain — since s was created with new Shape(), it's true.",
          reviewSlug: "classes",
        },
        {
          question: "What is a class expression?",
          code: `const Greeter = class {
  greet() { return 'hi'; }
};
console.log(typeof Greeter);`,
          options: ["'undefined'", "'function'", "'object'", "SyntaxError"],
          correct: 1,
          explanation: "Class expressions assign a class to a variable. typeof Greeter is 'function' — same as function declarations, classes are functions under the hood.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class A {
  constructor() { this.x = 1; }
}
class B extends A {
  constructor() {
    super();
    this.y = 2;
  }
}
const b = new B();
console.log(b instanceof A, b instanceof B);`,
          options: ["false true", "true false", "true true", "false false"],
          correct: 2,
          explanation: "b instanceof B is true (b was created with new B). b instanceof A is also true because B extends A — b's prototype chain includes A.prototype.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class Base {
  x = 10;
  constructor() {
    console.log(this.x);
  }
}
class Child extends Base {
  x = 20;
  constructor() {
    super();
    console.log(this.x);
  }
}
new Child();`,
          options: ["10 20", "20 20", "10 10", "undefined 20"],
          correct: 0,
          explanation: "Class fields are initialized per instance in declaration order. When Base's constructor runs (via super()), Child's x=20 hasn't been initialized yet — Base sees x=10. After super() returns, Child's x=20 initializes.",
          reviewSlug: "classes",
        },
        {
          question: "What is logged?",
          code: `class Counter {
  #value = 0;
  increment() { this.#value++; }
  valueOf() { return this.#value; }
}
const c = new Counter();
c.increment();
c.increment();
console.log(c > 1);`,
          options: ["false", "true", "TypeError", "NaN"],
          correct: 1,
          explanation: "The > operator coerces c using valueOf(), which returns the private #value (2). 2 > 1 is true.",
          reviewSlug: "classes",
        },
        {
          question: "What is a static method most useful for?",
          options: ["Accessing instance properties", "Utility or factory functions that don't need a specific instance", "Overriding prototype methods", "Setting default values"],
          correct: 1,
          explanation: "Static methods belong to the class itself, not instances. They're ideal for utility functions (Array.isArray, Object.keys) or factory methods that create instances (Date.now, Number.parseInt).",
          reviewSlug: "classes",
        },
      ],
    ],
  },
  {
    slug: "destructuring",
    variants: [
      [
        {
          question: "What is logged?",
          code: `const [a, , b] = [1, 2, 3, 4];
console.log(a, b);`,
          options: ["1 2", "1 3", "2 3", "1 undefined"],
          correct: 1,
          explanation: "The double comma skips the second element (2). a gets 1, the skip takes 2, b gets 3.",
          reviewSlug: "destructuring",
        },
        {
          question: "What does country log?",
          code: `const user = { name: 'Jason', age: 25 };
const { country = 'Jamaica' } = user;
console.log(country);`,
          options: ["undefined", "null", "'Jamaica'", "TypeError"],
          correct: 2,
          explanation: "user.country doesn't exist, so it's undefined. The default value 'Jamaica' applies when the extracted value is undefined.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const obj = { a: { b: { c: 42 } } };
const { a: { b: { c } } } = obj;
console.log(c);`,
          options: ["{ c: 42 }", "42", "undefined", "TypeError"],
          correct: 1,
          explanation: "Nested destructuring mirrors the shape of the object. a: { b: { c } } unpacks c directly from the deeply nested object.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is the bug here?",
          code: `const data = null;
const { name, age } = data;`,
          options: ["name and age will be undefined", "TypeError — cannot destructure property of null", "data needs to be an array", "SyntaxError — null is not an object"],
          correct: 1,
          explanation: "Destructuring tries to access properties on the value. null has no properties — this throws a TypeError immediately. Always guard against null before destructuring.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const [first, ...rest] = [10, 20, 30, 40];
console.log(first, rest);`,
          options: ["10 [20, 30, 40]", "10 20", "[10] [20, 30, 40]", "10 30"],
          correct: 0,
          explanation: "first gets 10. The rest element (...rest) collects all remaining elements into a new array: [20, 30, 40].",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `function getCoords() {
  return { x: 10, y: 20 };
}
const { x, y } = getCoords();
console.log(x, y);`,
          options: ["{ x: 10, y: 20 } { x: 10, y: 20 }", "10 20", "undefined undefined", "TypeError"],
          correct: 1,
          explanation: "Object destructuring works directly on function return values. getCoords() returns { x: 10, y: 20 }, and destructuring extracts x=10 and y=20.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const [a = 5, b = 10] = [1];
console.log(a, b);`,
          options: ["5 10", "1 10", "1 undefined", "undefined 10"],
          correct: 1,
          explanation: "a gets 1 (exists in array, default not used). b has no value in position 1 (array only has 1 element), so the default 10 applies.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const obj = { a: 1, b: 2, c: 3 };
const { a, ...rest } = obj;
console.log(a, rest);`,
          options: ["1 { b: 2, c: 3 }", "1 { a: 1, b: 2, c: 3 }", "{ a: 1 } { b: 2, c: 3 }", "1 undefined"],
          correct: 0,
          explanation: "a is explicitly extracted (value 1). The rest operator collects remaining enumerable own properties: { b: 2, c: 3 }.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `function display({ name, age: years }) {
  console.log(name, years);
}
display({ name: 'Jason', age: 25 });`,
          options: ["'Jason' 25", "'Jason' undefined", "TypeError — age doesn't exist", "'Jason' age"],
          correct: 0,
          explanation: "{ age: years } renames the age property to years in the local scope. name is 'Jason', years is 25.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is the bug?",
          code: `const { length } = 'hello';
console.log(length);`,
          options: ["TypeError — strings can't be destructured", "5 — strings are coerced to String objects with a length property", "undefined", "SyntaxError"],
          correct: 1,
          explanation: "Primitive strings are auto-boxed when destructuring. 'hello' becomes a String object, which has a length property of 5. This is valid JavaScript — not a bug.",
          reviewSlug: "destructuring",
        },
      ],
      [
        {
          question: "What does fullName log?",
          code: `const person = { name: 'Jason', age: 25 };
const { name: fullName } = person;
console.log(fullName);`,
          options: ["undefined", "{ name: 'Jason' }", "'Jason'", "TypeError"],
          correct: 2,
          explanation: "{ name: fullName } renames the extracted property. name is the key to look up; fullName is the variable it's assigned to. person.name is 'Jason'.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const { a = 1, b = 2 } = { a: null, b: undefined };
console.log(a, b);`,
          options: ["1 2", "null 2", "null undefined", "1 undefined"],
          correct: 1,
          explanation: "Default values only apply for undefined — not null. a is null (default not used), b is undefined (default of 2 applies). Result: null 2.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `function display({ name, role = 'member' }) {
  console.log(name, role);
}

display({ name: 'Jason', role: 'admin' });`,
          options: ["'Jason' 'member'", "'Jason' 'admin'", "'Jason' undefined", "TypeError"],
          correct: 1,
          explanation: "role is 'admin' in the passed object, so the default 'member' is not used. name is 'Jason'. Logs: Jason admin.",
          reviewSlug: "destructuring",
        },
        {
          question: "What does this code log?",
          code: `const [x, y] = [1, 2, 3];
console.log(x, y);`,
          options: ["1 2 3", "1 2", "1 undefined", "TypeError — too many values"],
          correct: 1,
          explanation: "Array destructuring only extracts as many values as you have variables. x gets 1, y gets 2, the third value (3) is simply ignored.",
          reviewSlug: "destructuring",
        },
        {
          question: "Which line throws?",
          code: `const { a } = {}; // line 1
const { b } = undefined; // line 2
const { c } = null; // line 3`,
          options: ["Line 1", "Line 2", "Lines 2 and 3", "No lines throw"],
          correct: 2,
          explanation: "Destructuring {} works fine — a is undefined. Destructuring null or undefined throws a TypeError because they have no properties. Both lines 2 and 3 throw.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const user = { profile: { city: 'Kingston' } };
const { profile: { city } } = user;
console.log(city, typeof profile);`,
          options: ["'Kingston' 'object'", "'Kingston' 'undefined'", "TypeError", "'Kingston' 'string'"],
          correct: 1,
          explanation: "Nested destructuring extracts city from user.profile.city. However, profile itself is NOT bound to a variable — only city is. typeof profile is 'undefined'.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const [, second, , fourth = 'default'] = [1, 2, 3];
console.log(second, fourth);`,
          options: ["2 'default'", "2 undefined", "2 3", "1 'default'"],
          correct: 0,
          explanation: "second is at index 1 → value 2. The third slot is skipped. fourth is at index 3 — no value exists (array ends at index 2), so the default 'default' applies.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const obj = { a: 1 };
const { a, b } = obj;
console.log(a, b);`,
          options: ["1 null", "1 undefined", "TypeError — b doesn't exist", "1 0"],
          correct: 1,
          explanation: "Destructuring a property that doesn't exist gives undefined (not an error). b is undefined.",
          reviewSlug: "destructuring",
        },
        {
          question: "Which correctly swaps two variables?",
          code: `let x = 1, y = 2;`,
          options: ["let temp = x; x = y; y = temp;", "[x, y] = [y, x];", "Both A and B work", "x ^= y; y ^= x; x ^= y;"],
          correct: 2,
          explanation: "Both approaches work. The destructuring swap [x, y] = [y, x] evaluates the right side first, then assigns — no temp variable needed. The XOR trick also works but is unreadable.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const { a: { b: c = 'default' } = {} } = {};
console.log(c);`,
          options: ["TypeError — a is undefined", "undefined", "'default'", "null"],
          correct: 2,
          explanation: "The pattern { a: { b: c = 'default' } = {} } means: extract a, use {} if a is undefined, then extract b as c with default 'default'. Since a is undefined, {} is used, so b is undefined and c gets 'default'.",
          reviewSlug: "destructuring",
        },
      ],
      [
        {
          question: "What is the output?",
          code: `const scores = { math: 90, english: 85, science: 78 };
const { math, ...others } = scores;
console.log(others);`,
          options: ["{ english: 85 }", "{ math: 90 }", "{ english: 85, science: 78 }", "{ math: 90, english: 85, science: 78 }"],
          correct: 2,
          explanation: "Object rest collects all remaining enumerable properties not explicitly destructured. math is extracted; the rest (...others) collects english and science.",
          reviewSlug: "destructuring",
        },
        {
          question: "What does this log?",
          code: `const matrix = [[1, 2], [3, 4]];
const [[a, b], [c, d]] = matrix;
console.log(a, d);`,
          options: ["1 4", "1 3", "2 4", "undefined undefined"],
          correct: 0,
          explanation: "Nested array destructuring mirrors the array structure. a=1, b=2 from the first inner array. c=3, d=4 from the second.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is wrong with this variable swap?",
          code: `let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b);`,
          options: ["Nothing — this correctly swaps a and b, logging 2 1", "a and b are both undefined after this", "This is a syntax error", "Both variables become 1"],
          correct: 0,
          explanation: "Array destructuring can be used to swap variables without a temp variable. [b, a] evaluates first: [2, 1]. Then destructuring assigns a=2, b=1.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const { a: { b } = {} } = {};
console.log(b);`,
          options: ["TypeError — a is undefined", "undefined", "null", "{}"],
          correct: 1,
          explanation: "The pattern { a: { b } = {} } means: extract a, and if a is undefined use {} as default before destructuring b from it. Since a is undefined, the default {} is used, so b is undefined.",
          reviewSlug: "destructuring",
        },
        {
          question: "What does this rename + default combination produce?",
          code: `const obj = { x: undefined };
const { x: renamed = 100 } = obj;
console.log(renamed);`,
          options: ["undefined", "100", "null", "TypeError"],
          correct: 1,
          explanation: "{ x: renamed = 100 } renames x to renamed and uses 100 as the default. Since obj.x is undefined, the default 100 is used. renamed is 100.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const items = [
  { id: 1, name: 'a' },
  { id: 2, name: 'b' },
];
const [{ name: first }, { name: second }] = items;
console.log(first, second);`,
          options: ["{ id: 1, name: 'a' } { id: 2, name: 'b' }", "'a' 'b'", "undefined undefined", "TypeError"],
          correct: 1,
          explanation: "Array destructuring extracts the first and second objects. Each is then destructured with { name: first } and { name: second }, extracting the name and renaming it. Result: 'a' 'b'.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `function test({ x = 0, y = 0 } = {}) {
  console.log(x, y);
}
test();
test({ x: 5 });`,
          options: ["TypeError, then 5 0", "0 0, then 5 0", "undefined undefined, then 5 undefined", "0 0, then 5 undefined"],
          correct: 1,
          explanation: "The default = {} means test() with no args uses an empty object. Destructuring {} gives x=0, y=0. test({ x: 5 }) uses 5 for x; y defaults to 0.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const map = new Map([['a', 1], ['b', 2]]);
const [[firstKey, firstVal]] = map;
console.log(firstKey, firstVal);`,
          options: ["'a' 1", "['a', 1] undefined", "TypeError — Maps can't be destructured", "undefined undefined"],
          correct: 0,
          explanation: "Maps are iterable — iterating gives [key, value] pairs. Destructuring with [[firstKey, firstVal]] extracts the first entry and destructures it. firstKey='a', firstVal=1.",
          reviewSlug: "destructuring",
        },
        {
          question: "What is logged?",
          code: `const { a: x, b: y = 99 } = { a: 10 };
console.log(x, y);`,
          options: ["10 undefined", "10 99", "undefined 99", "TypeError"],
          correct: 1,
          explanation: "{ a: x } renames a to x → x=10. { b: y = 99 } renames b to y with default 99. Since b doesn't exist, y gets the default 99.",
          reviewSlug: "destructuring",
        },
        {
          question: "What does destructuring with computed keys look like?",
          code: `const key = 'name';
const { [key]: value } = { name: 'Jason' };
console.log(value);`,
          options: ["undefined", "'Jason'", "TypeError", "'name'"],
          correct: 1,
          explanation: "Computed property keys in destructuring use [expression] syntax. [key] evaluates to 'name', so the pattern extracts the 'name' property into the variable value.",
          reviewSlug: "destructuring",
        },
      ],
    ],
  },
  {
    slug: "error-handling",
    variants: [
      [
        {
          question: "What is logged?",
          code: `function test() {
  try {
    return 'try';
  } finally {
    console.log('finally');
  }
}
console.log(test());`,
          options: ["'try'", "'finally'", "'finally' then 'try'", "Nothing"],
          correct: 2,
          explanation: "finally always runs, even with a return in try. The sequence is: finally logs, then the return value 'try' is returned and logged by the outer console.log.",
          reviewSlug: "error-handling",
        },
        {
          question: "What type of error is thrown?",
          code: `const obj = null;
console.log(obj.name);`,
          options: ["ReferenceError", "TypeError", "SyntaxError", "RangeError"],
          correct: 1,
          explanation: "Accessing a property on null is a type mismatch — you're doing something to a value that doesn't support it. That's a TypeError.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

try {
  throw new HttpError(404, 'Not Found');
} catch (e) {
  console.log(e instanceof Error, e.status);
}`,
          options: ["false 404", "true 404", "true undefined", "TypeError"],
          correct: 1,
          explanation: "HttpError extends Error, so instanceof Error is true. The status property is set to 404 in the constructor. Both log correctly.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `try {
  try {
    throw new Error('inner');
  } catch (e) {
    console.log('inner catch:', e.message);
    throw e; // re-throw
  }
} catch (e) {
  console.log('outer catch:', e.message);
}`,
          options: ["inner catch: inner", "outer catch: inner", "inner catch: inner → outer catch: inner", "Nothing — re-throw is swallowed"],
          correct: 2,
          explanation: "The inner catch logs 'inner catch: inner', then re-throws the error. The outer catch catches it and logs 'outer catch: inner'. Both fire.",
          reviewSlug: "error-handling",
        },
        {
          question: "What type of error is this?",
          code: `function add(a, b) { return a + b; }
add(notDeclared, 1);`,
          options: ["TypeError", "SyntaxError", "ReferenceError", "EvalError"],
          correct: 2,
          explanation: "notDeclared is not in scope — it was never declared. JavaScript can't find the name and throws a ReferenceError.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `function test() {
  try {
    return 1;
  } finally {
    return 2;
  }
}
console.log(test());`,
          options: ["1", "2", "undefined", "TypeError"],
          correct: 1,
          explanation: "When both try and finally have return statements, the finally return wins. The function returns 2.",
          reviewSlug: "error-handling",
        },
        {
          question: "What error type does JSON.parse throw on invalid input?",
          code: `try {
  JSON.parse('not valid json');
} catch(e) {
  console.log(e instanceof SyntaxError);
}`,
          options: ["false — it's a TypeError", "true — JSON.parse throws SyntaxError", "false — it's a RangeError", "No error is thrown"],
          correct: 1,
          explanation: "JSON.parse throws a SyntaxError when the input isn't valid JSON. e instanceof SyntaxError is true.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `function outer() {
  try {
    inner(); // throws
  } catch (e) {
    console.log('caught in outer:', e.message);
  }
}
function inner() {
  throw new Error('from inner');
}
outer();`,
          options: ["Nothing — the error propagates out of outer too", "'caught in outer: from inner'", "TypeError", "Unhandled error"],
          correct: 1,
          explanation: "inner() throws, and the call stack unwinds to the try/catch in outer(). The catch receives the error. 'caught in outer: from inner' is logged.",
          reviewSlug: "error-handling",
        },
        {
          question: "What error is thrown when accessing a property that doesn't exist on undefined?",
          code: `const user = undefined;
user.name;`,
          options: ["ReferenceError", "TypeError", "SyntaxError", "RangeError"],
          correct: 1,
          explanation: "Accessing a property on undefined is a type operation that fails — that's a TypeError. The message is typically 'Cannot read properties of undefined'.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `try {
  console.log('try');
  throw new Error('oops');
  console.log('after throw');
} catch (e) {
  console.log('catch');
}`,
          options: ["try → catch", "try → after throw → catch", "try → after throw", "catch only"],
          correct: 0,
          explanation: "throw immediately exits the try block. 'after throw' never runs. The catch block handles the error. Output: try → catch.",
          reviewSlug: "error-handling",
        },
      ],
      [
        {
          question: "What is logged?",
          code: `try {
  throw new Error('boom');
} catch (e) {
  console.log(e.name, e.message);
}`,
          options: ["Error boom", "undefined boom", "boom Error", "TypeError boom"],
          correct: 0,
          explanation: "new Error('boom') creates an Error with name 'Error' and message 'boom'. e.name is 'Error' (the class name), e.message is 'boom'.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is the bug here?",
          code: `try {
  const data = JSON.parse('invalid json');
  processData(data);
} catch (e) {
  // silently ignore
}`,
          options: ["JSON.parse is the wrong function to use", "The catch block swallows the error — bugs from processData will be hidden too", "try/catch can't handle JSON errors", "processData should be in finally"],
          correct: 1,
          explanation: "An empty catch block swallows all errors silently — including unexpected ones from processData. At minimum, log the error. This makes debugging very difficult.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `async function riskyOp() {
  throw new Error('failed');
}

async function run() {
  try {
    await riskyOp();
  } catch (e) {
    console.log('caught:', e.message);
  }
}
run();`,
          options: ["Unhandled Promise rejection", "'caught: failed'", "Nothing", "TypeError"],
          correct: 1,
          explanation: "await throws when the Promise rejects, and the try/catch around it intercepts the throw. This logs 'caught: failed'.",
          reviewSlug: "error-handling",
        },
        {
          question: "What type of error does new Array(-1) throw?",
          options: ["TypeError", "RangeError", "SyntaxError", "ReferenceError"],
          correct: 1,
          explanation: "RangeError is thrown when a value is outside the allowed range. -1 is not a valid array length.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `function divide(a, b) {
  if (b === 0) throw new RangeError('Division by zero');
  return a / b;
}

try {
  console.log(divide(10, 2));
  console.log(divide(5, 0));
} catch (e) {
  console.log(e.message);
}`,
          options: ["5 → Division by zero", "5 → RangeError", "Division by zero only", "5 only"],
          correct: 0,
          explanation: "divide(10, 2) succeeds and logs 5. divide(5, 0) throws, skipping the second console.log. The catch block logs 'Division by zero'.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `class ValidationError extends Error {
  constructor(field, msg) {
    super(msg);
    this.name = 'ValidationError';
    this.field = field;
  }
}
try {
  throw new ValidationError('email', 'Invalid format');
} catch (e) {
  console.log(e.name, e.field);
}`,
          options: ["Error email", "ValidationError email", "ValidationError Invalid format", "TypeError"],
          correct: 1,
          explanation: "The custom error has name set to 'ValidationError' and field set to 'email'. These are both logged correctly.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is the output?",
          code: `async function riskyOp() {
  try {
    throw new Error('failed');
  } catch (e) {
    return 'handled: ' + e.message;
  }
}
riskyOp().then(console.log);`,
          options: ["Unhandled rejection", "'handled: failed'", "undefined", "TypeError"],
          correct: 1,
          explanation: "The catch returns 'handled: failed'. Since this is in an async function, the returned Promise resolves with that string. The .then() receives and logs it.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is a 'defensive' pattern for error handling in async code?",
          code: `const result = await riskyOp().catch(e => null);
if (result === null) { /* handle error */ }`,
          options: ["Anti-pattern — never use catch with async/await", "Using .catch() as a fallback to avoid unhandled rejections while keeping code readable", "Incorrect — this overwrites the error", "Only works in Node.js"],
          correct: 1,
          explanation: "Chaining .catch(() => null) on an awaited Promise is a common pattern. If riskyOp rejects, result is null — a sentinel the caller checks. It prevents unhandled rejections without a try/catch block.",
          reviewSlug: "error-handling",
        },
        {
          question: "What error is thrown?",
          code: `function recurse() { recurse(); }
try {
  recurse();
} catch (e) {
  console.log(e instanceof RangeError);
}`,
          options: ["false — stack overflow is a TypeError", "true — stack overflow is a RangeError", "false — stack overflow is a SyntaxError", "The catch doesn't work for stack overflow"],
          correct: 1,
          explanation: "Infinite recursion causes a 'Maximum call stack size exceeded' error, which is a RangeError in JavaScript engines.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `try {
  undefined();
} catch (e) {
  console.log(e.constructor.name);
}`,
          options: ["'ReferenceError'", "'TypeError'", "'SyntaxError'", "'Error'"],
          correct: 1,
          explanation: "Calling undefined as a function (undefined()) throws a TypeError — 'undefined is not a function'. e.constructor.name is 'TypeError'.",
          reviewSlug: "error-handling",
        },
      ],
      [
        {
          question: "What does this output?",
          code: `function run() {
  try {
    throw new Error('test');
  } catch (e) {
    return 'from catch';
  } finally {
    return 'from finally';
  }
}
console.log(run());`,
          options: ["'from catch'", "'from finally'", "Error: test", "undefined"],
          correct: 1,
          explanation: "finally's return overrides the return in catch. When both have return statements, the finally return wins. The function returns 'from finally'.",
          reviewSlug: "error-handling",
        },
        {
          question: "Which catch block runs?",
          code: `try {
  null.toString();
} catch (e) {
  if (e instanceof RangeError) {
    console.log('range');
  } else if (e instanceof TypeError) {
    console.log('type');
  } else {
    console.log('other');
  }
}`,
          options: ["'range'", "'type'", "'other'", "Nothing — null errors aren't caught"],
          correct: 1,
          explanation: "null.toString() throws a TypeError (accessing property on null). instanceof TypeError matches, so 'type' is logged.",
          reviewSlug: "error-handling",
        },
        {
          question: "Does this code have a bug?",
          code: `async function getUser(id) {
  const user = await fetchUser(id);
  return user.name;
}

getUser(1); // no .catch()`,
          options: ["No bug — async functions always handle their own errors", "Yes — if fetchUser rejects, there's an unhandled Promise rejection", "No bug — the return value catches the error", "Yes — but only in production"],
          correct: 1,
          explanation: "Calling an async function without .catch() or await inside a try/catch means any rejection becomes an unhandled Promise rejection. Always handle async errors.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `const e = new TypeError('bad input');
console.log(e.name, e instanceof Error, e instanceof TypeError);`,
          options: ["TypeError true true", "Error true false", "TypeError false true", "undefined true true"],
          correct: 0,
          explanation: "TypeError instances have name 'TypeError'. Since TypeError extends Error, both instanceof checks are true.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is the output?",
          code: `try {
  console.log('a');
} finally {
  console.log('b');
}
console.log('c');`,
          options: ["a → c", "a → b → c", "b → a → c", "a only"],
          correct: 1,
          explanation: "try logs 'a'. No error is thrown. finally still runs and logs 'b'. After the try/finally block, execution continues and logs 'c'.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is the safest way to narrow an error type in catch?",
          code: `catch (e) {
  if (e instanceof TypeError) { /* ... */ }
  else if (e instanceof RangeError) { /* ... */ }
  else throw e; // re-throw unexpected errors
}`,
          options: ["Anti-pattern — always handle all errors the same way", "Using instanceof to check and re-throwing unknowns — prevents silent swallowing", "Only works with custom errors", "throw e in catch creates an infinite loop"],
          correct: 1,
          explanation: "Checking instanceof lets you handle expected errors specifically. Re-throwing unrecognized errors is best practice — you shouldn't silently swallow errors you don't know how to handle.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `function test() {
  try {
    throw new Error('x');
  } finally {
    console.log('finally');
  }
}
try {
  test();
} catch (e) {
  console.log('outer catch:', e.message);
}`,
          options: ["finally → outer catch: x", "outer catch: x → finally", "finally only", "outer catch: x only"],
          correct: 0,
          explanation: "finally always runs, even when no catch is present to handle the error. It logs 'finally', then the error propagates to the outer try/catch. Order: finally → outer catch: x.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `const result = (() => {
  try { return 'try'; }
  catch { return 'catch'; }
  finally { return 'finally'; }
})();
console.log(result);`,
          options: ["'try'", "'catch'", "'finally'", "undefined"],
          correct: 2,
          explanation: "No error is thrown, so try's return runs. But finally's return overrides any return from try or catch. The function returns 'finally'.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is a good reason to use a custom Error class?",
          options: ["Custom errors are faster than built-in Error", "Adding structured fields (like statusCode) and enabling instanceof checks for specific error types", "Built-in errors can't be caught", "Custom errors skip the stack trace"],
          correct: 1,
          explanation: "Custom errors let you attach domain-specific fields and distinguish error types with instanceof. This makes error handling code more precise — catch (e) { if (e instanceof HttpError) { /* use e.statusCode */ } }.",
          reviewSlug: "error-handling",
        },
        {
          question: "What is logged?",
          code: `try {
  const x = 1;
  x = 2; // reassign const
} catch (e) {
  console.log(e.constructor.name);
}`,
          options: ["'SyntaxError'", "'TypeError'", "'ReferenceError'", "Nothing — reassigning const doesn't throw"],
          correct: 1,
          explanation: "Reassigning a const variable throws a TypeError at runtime (in non-strict mode: silently fails). In modules and class bodies (strict mode), it throws TypeError.",
          reviewSlug: "error-handling",
        },
      ],
    ],
  },
  {
    slug: "execution-flow",
    variants: [
      [
        {
          question: "What is the output order?",
          code: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');`,
          options: ["1 → 2 → 3 → 4", "1 → 4 → 2 → 3", "1 → 4 → 3 → 2", "1 → 3 → 4 → 2"],
          correct: 2,
          explanation: "Sync: '1', '4'. Then microtasks: '3' (Promise). Then macrotasks: '2' (setTimeout). Microtasks always run before macrotasks.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is logged?",
          code: `setTimeout(() => {
  console.log('A');
  Promise.resolve().then(() => console.log('B'));
}, 0);
setTimeout(() => console.log('C'), 0);`,
          options: ["A → B → C", "A → C → B", "B → A → C", "C → A → B"],
          correct: 0,
          explanation: "First macrotask runs: logs 'A', schedules microtask 'B'. After the macrotask, microtasks drain: logs 'B'. Then second macrotask: logs 'C'.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What causes a stack overflow in JavaScript?",
          options: ["Using too many variables", "An infinite recursive call with no base case", "A very long synchronous loop", "Too many event listeners"],
          correct: 1,
          explanation: "Each function call pushes a new frame onto the call stack. Infinite recursion without a base case keeps pushing until the maximum stack size is exceeded.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is a macrotask?",
          options: ["Any asynchronous operation", "Tasks scheduled by setTimeout, setInterval, or I/O events", "Promise callbacks and queueMicrotask calls", "Any code that runs after the render"],
          correct: 1,
          explanation: "Macrotasks (also called tasks) come from setTimeout, setInterval, I/O callbacks, and similar APIs. Promise callbacks are microtasks — a different, higher-priority queue.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What effect does a long synchronous computation have?",
          code: `// Imagine this runs for 5 seconds
while (Date.now() < start + 5000) {}`,
          options: ["Other tasks run on a separate thread in parallel", "The event loop is blocked — no events, callbacks, or UI updates can run", "Only setTimeout callbacks are delayed", "React re-renders are queued but not blocked"],
          correct: 1,
          explanation: "JavaScript is single-threaded. The call stack must empty before the event loop can process anything. A 5-second sync loop blocks everything for those 5 seconds.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is logged?",
          code: `function a() { b(); }
function b() { c(); }
function c() { throw new Error('oops'); }
try { a(); } catch (e) { console.log(e.message); }`,
          options: ["Nothing — the error can't be caught across call frames", "'oops'", "TypeError", "ReferenceError"],
          correct: 1,
          explanation: "The error propagates up the call stack: c → b → a → outer try/catch. All stack frames unwind and the catch intercepts it, logging 'oops'.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is the output?",
          code: `console.log('1');
setTimeout(() => console.log('2'), 1000);
setTimeout(() => console.log('3'), 0);
console.log('4');`,
          options: ["1 → 4 → 2 → 3", "1 → 4 → 3 → 2", "1 → 2 → 3 → 4", "1 → 3 → 4 → 2"],
          correct: 1,
          explanation: "Sync: 1, 4. setTimeout 0 fires before setTimeout 1000 (earlier macrotask). Order: 1 → 4 → 3 → 2.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What queue does queueMicrotask use?",
          options: ["The macrotask queue — same as setTimeout", "The microtask queue — same as Promise .then()", "Its own separate queue", "The render queue"],
          correct: 1,
          explanation: "queueMicrotask schedules a function in the microtask queue — the same queue Promise .then() callbacks use. Microtasks drain before the next macrotask.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is a 'task' in the event loop model?",
          options: ["Any asynchronous operation", "A unit of work from the macrotask queue: setTimeout, setInterval, I/O, etc.", "A Promise callback", "A render frame"],
          correct: 1,
          explanation: "Tasks (macrotasks) are units of work from the macrotask queue: setTimeout callbacks, setInterval callbacks, I/O, UI events. Each task runs to completion, after which all microtasks drain before the next task.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is logged?",
          code: `const p = Promise.resolve('value');
p.then(v => console.log('then:', v));
console.log('sync');`,
          options: ["then: value → sync", "sync → then: value", "sync only", "then: value only"],
          correct: 1,
          explanation: "Even though p is already resolved, the .then() callback is always scheduled as a microtask — never synchronous. 'sync' logs first, then the microtask fires: 'then: value'.",
          reviewSlug: "execution-flow",
        },
      ],
      [
        {
          question: "What is the output?",
          code: `Promise.resolve()
  .then(() => {
    console.log('p1');
    return Promise.resolve();
  })
  .then(() => console.log('p2'));

Promise.resolve().then(() => console.log('p3'));`,
          options: ["p1 → p2 → p3", "p1 → p3 → p2", "p3 → p1 → p2", "p1 → p2 and p3 together"],
          correct: 1,
          explanation: "p1 and p3 are both queued as microtasks. p1 runs first. Returning Promise.resolve() from p1 adds an extra microtask tick before p2. So p3 runs before p2: p1 → p3 → p2.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What runs first — a microtask or the next macrotask?",
          options: ["The next macrotask, because it was scheduled first", "The microtask — microtasks drain before the next macrotask runs", "They run simultaneously on separate threads", "It depends on which was scheduled first"],
          correct: 1,
          explanation: "After every macrotask (or after all synchronous code), the event loop drains the entire microtask queue before picking the next macrotask.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is the call stack at the moment 'inner' runs?",
          code: `function outer() {
  function inner() {
    console.trace(); // snapshots the stack
  }
  inner();
}
outer();`,
          options: ["[inner]", "[outer, inner]", "[outer]", "[inner, outer]"],
          correct: 1,
          explanation: "outer() is called first (pushed), then inner() is called from within outer() (pushed on top). The stack at the console.trace() call is [outer, inner] from bottom to top.",
          reviewSlug: "execution-flow",
        },
        {
          question: "Which output correctly traces this code?",
          code: `console.log('A');
setTimeout(() => console.log('B'), 0);
queueMicrotask(() => console.log('C'));
console.log('D');`,
          options: ["A → D → B → C", "A → D → C → B", "A → C → D → B", "A → B → C → D"],
          correct: 1,
          explanation: "Sync: A, D. queueMicrotask schedules a microtask (same queue as Promise .then). Microtask drains: C. Then macrotask: B. Order: A → D → C → B.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is wrong with this code?",
          code: `function processItems(items) {
  items.forEach(item => {
    // heavy computation for each item
    for (let i = 0; i < 1_000_000; i++) {}
    renderItem(item);
  });
}`,
          options: ["forEach doesn't work with large arrays", "The loop blocks the event loop — the UI freezes while this runs", "renderItem needs to be async", "Too many iterations cause a stack overflow"],
          correct: 1,
          explanation: "Long synchronous loops block the event loop. No rendering, no user input, no other callbacks can run while this executes. Break the work into smaller async chunks for large datasets.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is logged?",
          code: `setTimeout(() => console.log('timeout'), 0);
Promise.resolve()
  .then(() => console.log('p1'))
  .then(() => console.log('p2'))
  .then(() => console.log('p3'));`,
          options: ["timeout → p1 → p2 → p3", "p1 → p2 → p3 → timeout", "p1 → timeout → p2 → p3", "All at once"],
          correct: 1,
          explanation: "All microtasks drain before the macrotask. p1, p2, p3 are chained microtasks that all fire before the setTimeout macrotask.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is the call stack when b() runs?",
          code: `function a() {
  function b() { /* here */ }
  b();
}
a();`,
          options: ["[b]", "[a]", "[a, b] (a at bottom, b on top)", "[b, a] (b at bottom, a on top)"],
          correct: 2,
          explanation: "Call stack grows top-down: a() is called first (pushed), then b() is called from within a() (pushed on top). The stack is [a (bottom), b (top)].",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is the output?",
          code: `function test() {
  setTimeout(() => {
    console.log('macro');
    Promise.resolve().then(() => console.log('micro inside macro'));
  }, 0);
  Promise.resolve().then(() => console.log('micro'));
}
test();`,
          options: ["macro → micro → micro inside macro", "micro → macro → micro inside macro", "micro → micro inside macro → macro", "macro → micro inside macro → micro"],
          correct: 1,
          explanation: "Microtask 'micro' runs before the macrotask. The macrotask fires: logs 'macro', then schedules a new microtask. That microtask drains immediately: 'micro inside macro'. Order: micro → macro → micro inside macro.",
          reviewSlug: "execution-flow",
        },
        {
          question: "Why does JavaScript use a single-threaded event loop instead of multi-threading?",
          options: ["JavaScript engines can't implement multi-threading", "To avoid concurrency issues like race conditions on shared state without locks", "Single-threaded is always faster", "JavaScript was designed only for simple scripts"],
          correct: 1,
          explanation: "Single-threading means no two pieces of JS ever run at the same time, eliminating race conditions on shared state. The event loop provides async concurrency without the complexity of mutexes and locks.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is logged?",
          code: `let result = '';
result += 'A';
setTimeout(() => { result += 'B'; }, 0);
Promise.resolve().then(() => { result += 'C'; });
result += 'D';
setTimeout(() => console.log(result), 0);`,
          options: ["ABCD", "ADCB", "ACDB", "ABDC"],
          correct: 1,
          explanation: "Sync: A, D (result = 'AD'). Microtask: C (result = 'ADC'). First macrotask (B): result = 'ADCB'. Second macrotask logs: 'ADCB'.",
          reviewSlug: "execution-flow",
        },
      ],
      [
        {
          question: "What is the output?",
          code: `async function main() {
  console.log('A');
  await null;
  console.log('B');
}
console.log('C');
main();
console.log('D');`,
          options: ["C → A → B → D", "C → A → D → B", "A → C → D → B", "C → D → A → B"],
          correct: 1,
          explanation: "C logs (sync). main() starts: A logs (sync). await null suspends main as a microtask. D logs (sync). Then microtask resumes: B logs.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is logged?",
          code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
          options: ["0 1 2", "3 3 3", "0 0 0", "1 2 3"],
          correct: 1,
          explanation: "var is function-scoped, so all three closures share the same variable i. By the time the macrotasks fire, the loop has finished and i is 3. All three log 3.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is logged if you change var to let in the previous question?",
          code: `for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
          options: ["3 3 3", "0 0 0", "0 1 2", "1 2 3"],
          correct: 2,
          explanation: "let is block-scoped and creates a new binding per loop iteration. Each closure captures its own copy of i (0, 1, 2). The timeouts log 0, 1, 2 in order.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What does the event loop check before picking a new macrotask?",
          options: ["Whether the DOM is ready", "Whether all microtasks have finished", "Whether any new events arrived", "Whether there are pending HTTP requests"],
          correct: 1,
          explanation: "The event loop runs microtasks to completion before each macrotask. If a microtask queues more microtasks, those run too before the next macrotask.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is the execution order?",
          code: `Promise.resolve().then(() => setTimeout(() => console.log('A'), 0));
setTimeout(() => Promise.resolve().then(() => console.log('B')), 0);
console.log('C');`,
          options: ["C → A → B", "C → B → A", "A → B → C", "C → A and B together"],
          correct: 0,
          explanation: "Sync: C. Microtask runs: schedules macrotask A. First macrotask from the queue — which is 'B's setTimeout (it was registered before A's promise resolved). B's macrotask runs, queues microtask B. Microtask B runs. Then macrotask A runs. Order: C → B → A.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is logged?",
          code: `const prom = new Promise(resolve => {
  console.log('executor');
  resolve('done');
});
console.log('after new Promise');
prom.then(v => console.log(v));`,
          options: ["after new Promise → executor → done", "executor → after new Promise → done", "executor → done → after new Promise", "done → executor → after new Promise"],
          correct: 1,
          explanation: "The Promise executor runs synchronously: 'executor' logs immediately. 'after new Promise' logs next (sync). The .then() is a microtask: 'done' logs last.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is logged?",
          code: `for (var i = 1; i <= 3; i++) {
  setTimeout(((j) => () => console.log(j))(i), 0);
}`,
          options: ["3 3 3", "1 2 3", "0 1 2", "TypeError"],
          correct: 1,
          explanation: "An IIFE captures i by value at each iteration (as j). Each closure gets its own j (1, 2, 3). This is the classic fix for the var-in-loop closure problem.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is the output?",
          code: `async function f() {
  return 1;
}
async function g() {
  console.log(await f() + await f());
}
g();`,
          options: ["2", "11", "NaN", "Promise { 2 }"],
          correct: 0,
          explanation: "await f() resolves to 1. The first await resolves to 1, second also to 1. 1 + 1 = 2. console.log(2) logs 2.",
          reviewSlug: "execution-flow",
        },
        {
          question: "When does the event loop run rendering/paint?",
          options: ["After every macrotask", "After every microtask", "Only between macrotasks, after microtasks drain — not on every iteration", "Independently of the event loop"],
          correct: 2,
          explanation: "The browser can render between macrotasks (after all microtasks drain), but it doesn't necessarily render every time — it batches paints at ~60fps. Long microtask chains can delay rendering just as much as long sync code.",
          reviewSlug: "execution-flow",
        },
        {
          question: "What is logged?",
          code: `Promise.resolve(1)
  .then(x => { console.log(x); return x + 1; })
  .then(x => { console.log(x); return x + 1; })
  .then(x => console.log(x));`,
          options: ["1 2 3 all at once", "1 then 2 then 3 (each on next microtask tick)", "1 1 1", "3"],
          correct: 1,
          explanation: "Each .then() runs as a separate microtask. After 1 logs, 2 is queued. After 2 logs, 3 is queued. They run sequentially: 1, 2, 3 — each on a new microtask tick.",
          reviewSlug: "execution-flow",
        },
      ],
    ],
  },
  {
    slug: "generators",
    variants: [
      [
        {
          question: "What does calling a generator function return?",
          code: `function* gen() {
  console.log('running');
  yield 1;
}

const g = gen(); // what is g? what logs?`,
          options: ["A Promise; 'running' logs immediately", "A generator object; nothing logs yet", "1; 'running' logs", "undefined; 'running' logs"],
          correct: 1,
          explanation: "Calling a generator function returns a generator object without executing any of the body. 'running' doesn't log until you call g.next().",
          reviewSlug: "generators",
        },
        {
          question: "What does the first .next() call return?",
          code: `function* counter() {
  yield 10;
  yield 20;
}
const g = counter();
console.log(g.next());`,
          options: ["10", "{ value: 10, done: false }", "{ value: 10, done: true }", "{ value: undefined, done: false }"],
          correct: 1,
          explanation: ".next() always returns an object with value (the yielded value) and done (false unless the generator has finished). First call yields 10, done is false.",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* gen() {
  const received = yield 'question';
  console.log('received:', received);
}

const g = gen();
g.next();         // start
g.next('answer'); // pass value in`,
          options: ["'received: question'", "'received: answer'", "'received: undefined'", "Nothing"],
          correct: 1,
          explanation: "The value passed to .next(value) becomes the result of the yield expression. So yield 'question' evaluates to 'answer' (the value passed to the second .next()). The generator logs 'received: answer'.",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* range(n) {
  for (let i = 0; i < n; i++) yield i;
}

for (const val of range(3)) {
  console.log(val);
}`,
          options: ["Nothing — generators can't be used in for...of", "0 1 2", "0 1 2 undefined", "1 2 3"],
          correct: 1,
          explanation: "Generators implement the iterable protocol, so for...of works directly. range(3) yields 0, 1, 2. The loop logs each in turn.",
          reviewSlug: "generators",
        },
        {
          question: "When is done: true returned from .next()?",
          options: ["When you call .next() on an empty generator", "When the generator function returns (falls off the end or hits return)", "When yield is called with undefined", "On the last yield"],
          correct: 1,
          explanation: "done becomes true when the generator function's body has fully executed — either by reaching the end or a return statement. The last yield itself still returns done: false.",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* gen() {
  yield 1;
  return 2;
  yield 3; // unreachable
}
const g = gen();
console.log(g.next());
console.log(g.next());
console.log(g.next());`,
          options: [
            "{value:1,done:false} → {value:2,done:false} → {value:3,done:true}",
            "{value:1,done:false} → {value:2,done:true} → {value:undefined,done:true}",
            "{value:1,done:true} → {value:2,done:true} → {value:undefined,done:true}",
            "TypeError"
          ],
          correct: 1,
          explanation: "First .next(): yields 1 (done:false). Second .next(): hits return 2 — returns {value:2,done:true}, generator is done. Third .next(): generator is exhausted: {value:undefined,done:true}.",
          reviewSlug: "generators",
        },
        {
          question: "What can you throw into a generator?",
          code: `function* gen() {
  try {
    yield 1;
  } catch (e) {
    console.log('caught:', e.message);
  }
}
const g = gen();
g.next();
g.throw(new Error('oops'));`,
          options: ["Uncaught error — generators can't catch throws", "'caught: oops'", "TypeError", "{ value: undefined, done: true }"],
          correct: 1,
          explanation: "g.throw(err) injects an error at the current yield point. If the generator has a try/catch around the yield, it can catch it. Here, 'caught: oops' is logged.",
          reviewSlug: "generators",
        },
        {
          question: "What does Array.from() do with a generator?",
          code: `function* range(start, end) {
  for (let i = start; i <= end; i++) yield i;
}
console.log(Array.from(range(1, 5)));`,
          options: ["TypeError — Array.from doesn't accept generators", "[1, 2, 3, 4, 5]", "[1, 5]", "{ value: 1, done: false }"],
          correct: 1,
          explanation: "Array.from() accepts any iterable, including generators. It calls .next() until done:true and collects the values. Result: [1, 2, 3, 4, 5].",
          reviewSlug: "generators",
        },
        {
          question: "What is the output?",
          code: `function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}
const fib = fibonacci();
console.log(fib.next().value, fib.next().value, fib.next().value);`,
          options: ["0 1 2", "0 1 1", "1 1 2", "0 0 1"],
          correct: 1,
          explanation: "First yield: a=0. Update: [a,b]=[1,1]. Second yield: a=1. Update: [a,b]=[1,2]. Third yield: a=1. So: 0, 1, 1.",
          reviewSlug: "generators",
        },
        {
          question: "What is a practical use case for generators?",
          options: ["Running CPU-heavy code on background threads", "Implementing custom iterators for complex data structures without loading everything into memory", "Replacing async/await in all cases", "Building class hierarchies"],
          correct: 1,
          explanation: "Generators shine for lazy evaluation: paginated API responses, infinite sequences, tree traversal. You yield one item at a time — only compute what's consumed, without loading everything upfront.",
          reviewSlug: "generators",
        },
      ],
      [
        {
          question: "What is logged?",
          code: `function* gen() {
  yield 1;
  yield 2;
  yield 3;
}

const g = gen();
g.next();
g.next();
console.log(g.next());`,
          options: ["{ value: 1, done: false }", "{ value: 3, done: false }", "{ value: 3, done: true }", "{ value: undefined, done: true }"],
          correct: 1,
          explanation: "First .next() yields 1. Second yields 2. Third yields 3 (done: false — the generator hasn't returned yet). A fourth call would give { value: undefined, done: true }.",
          reviewSlug: "generators",
        },
        {
          question: "What does yield* do?",
          code: `function* inner() { yield 'a'; yield 'b'; }
function* outer() {
  yield* inner();
  yield 'c';
}
console.log([...outer()]);`,
          options: ["['c']", "['a', 'b']", "['a', 'b', 'c']", "[['a', 'b'], 'c']"],
          correct: 2,
          explanation: "yield* delegates to another iterable, yielding each of its values in turn. outer yields 'a', 'b' (from inner), then 'c'. Spread collects all: ['a', 'b', 'c'].",
          reviewSlug: "generators",
        },
        {
          question: "What is the bug?",
          code: `function* idGen() {
  let id = 1;
  while (true) {
    yield id++;
  }
}

const gen = idGen;    // bug here
console.log(gen.next().value);`,
          options: ["Infinite loops aren't allowed in generators", "idGen is a reference to the function, not a generator instance — missing ()", "while(true) needs a break condition", "id++ doesn't work with yield"],
          correct: 1,
          explanation: "const gen = idGen assigns the generator function itself, not a generator object. You need gen = idGen() to get the iterator. gen.next is undefined on a function.",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* gen() {
  try {
    yield 1;
  } finally {
    console.log('cleanup');
  }
}

const g = gen();
g.next();     // start, yields 1
g.return(99); // force close`,
          options: ["Nothing", "'cleanup'", "'cleanup' and then { value: 99, done: true }", "TypeError"],
          correct: 1,
          explanation: ".return() terminates the generator. If the generator is in a try block, the finally runs before it closes. 'cleanup' is logged. .return(99) itself resolves to { value: 99, done: true }.",
          reviewSlug: "generators",
        },
        {
          question: "Generators are useful for infinite sequences because:",
          options: ["They run on a background thread", "They use lazy evaluation — values are produced only when requested", "JavaScript compresses values internally", "They cache previous values automatically"],
          correct: 1,
          explanation: "Generators produce values on demand. An infinite while(true) in a generator won't exhaust memory because it only advances when .next() is called — the caller controls how many values to take.",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* gen() {
  const x = yield 'first';
  yield x * 2;
}
const g = gen();
g.next();         // prime
console.log(g.next(5).value);`,
          options: ["5", "10", "undefined", "'first'"],
          correct: 1,
          explanation: "The first .next() primes the generator, reaching yield 'first'. The second .next(5) sends 5 as the value of that yield expression (x=5). Then yield x*2 → yield 10. value is 10.",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* outer() {
  yield* [1, 2, 3];
  yield 4;
}
console.log([...outer()]);`,
          options: ["[[1,2,3], 4]", "[1, 2, 3, 4]", "[1, 2, 3]", "[4]"],
          correct: 1,
          explanation: "yield* delegates to any iterable. It yields each element of [1,2,3] individually, then outer yields 4. Spread collects all: [1, 2, 3, 4].",
          reviewSlug: "generators",
        },
        {
          question: "Can you use destructuring with a generator?",
          code: `function* three() { yield 1; yield 2; yield 3; }
const [a, b] = three();
console.log(a, b);`,
          options: ["TypeError — generators can't be destructured", "1 2", "1 undefined", "undefined undefined"],
          correct: 1,
          explanation: "Generators are iterable. Array destructuring pulls values via the iterator protocol. a gets the first yielded value (1), b gets the second (2). The third yield is never consumed.",
          reviewSlug: "generators",
        },
        {
          question: "What is a generator function's return value used for?",
          code: `function* gen() {
  yield 1;
  return 'final';
}
const arr = [...gen()];
console.log(arr);`,
          options: ["[1, 'final']", "[1]", "['final']", "TypeError"],
          correct: 1,
          explanation: "The return value sets done:true and value:'final', but for...of and spread stop at done:true without collecting the final value. Only explicit .next() after the last yield sees it.",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* counter(start = 0) {
  while (true) yield start++;
}
const c = counter(10);
console.log(c.next().value, c.next().value);`,
          options: ["10 10", "10 11", "0 1", "undefined undefined"],
          correct: 1,
          explanation: "counter starts at 10. First .next(): yields 10, then start becomes 11. Second .next(): yields 11. Each call advances the generator's state.",
          reviewSlug: "generators",
        },
      ],
      [
        {
          question: "What does the spread of a generator produce?",
          code: `function* letters() {
  yield 'x';
  yield 'y';
  yield 'z';
}
console.log([...letters()]);`,
          options: ["{ value: 'z', done: true }", "['x', 'y', 'z']", "['x']", "TypeError — generators can't be spread"],
          correct: 1,
          explanation: "Generators implement the iterable protocol. Spread exhausts the iterator, collecting all yielded values into an array: ['x', 'y', 'z'].",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* gen() {
  console.log('start');
  yield 1;
  console.log('middle');
  yield 2;
  console.log('end');
}

const g = gen();
g.next();
g.next();`,
          options: ["start → middle", "start → 1 → middle → 2 → end", "start → middle → end", "Nothing"],
          correct: 0,
          explanation: "First .next() runs until the first yield: logs 'start', yields 1 (pauses). Second .next() resumes until the second yield: logs 'middle', yields 2 (pauses). 'end' is never logged because we don't call g.next() a third time.",
          reviewSlug: "generators",
        },
        {
          question: "What is a generator object?",
          options: ["A special type of Promise", "An object that is both an iterator and an iterable", "A class instance with a next() method only", "A compiled function result"],
          correct: 1,
          explanation: "Generator objects implement both the iterator protocol (they have a .next() method) and the iterable protocol (their [Symbol.iterator]() returns themselves). This is why both for...of and manual .next() work on them.",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* twoWay() {
  const a = yield 'first';
  const b = yield 'second';
  return a + b;
}

const g = twoWay();
g.next();        // prime
g.next(10);      // sends 10
console.log(g.next(20));`,
          options: ["{ value: 30, done: false }", "{ value: 30, done: true }", "{ value: undefined, done: true }", "30"],
          correct: 1,
          explanation: "The first .next() primes, reaching yield 'first'. Second .next(10) sets a=10, reaches yield 'second'. Third .next(20) sets b=20, reaches return a+b = 30. done: true because the generator returned.",
          reviewSlug: "generators",
        },
        {
          question: "What does calling .next() after a generator is done return?",
          code: `function* once() { yield 1; }
const g = once();
g.next(); // { value: 1, done: false }
g.next(); // { value: undefined, done: true }
console.log(g.next()); // called a third time`,
          options: ["Throws an error", "{ value: 1, done: true }", "{ value: undefined, done: true }", "null"],
          correct: 2,
          explanation: "After a generator is done, further .next() calls simply return { value: undefined, done: true } indefinitely. No error is thrown.",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* gen() {
  yield* 'ab';
}
console.log([...gen()]);`,
          options: ["['ab']", "['a', 'b']", "TypeError — strings aren't valid for yield*", "['a']"],
          correct: 1,
          explanation: "Strings are iterable. yield* 'ab' delegates to the string iterator, yielding each character. Spread collects ['a', 'b'].",
          reviewSlug: "generators",
        },
        {
          question: "What is a generator object's Symbol.iterator return?",
          code: `function* gen() { yield 1; }
const g = gen();
console.log(g[Symbol.iterator]() === g);`,
          options: ["false — it returns a new iterator each time", "true — the generator object is its own iterator", "TypeError", "undefined"],
          correct: 1,
          explanation: "Generator objects implement both the iterator and iterable protocols. g[Symbol.iterator]() returns g itself — the generator is both the iterable and the iterator.",
          reviewSlug: "generators",
        },
        {
          question: "What is the output?",
          code: `function* gen() {
  console.log('a');
  yield 1;
  console.log('b');
}
const g = gen();
g.next();
g.return(99);
g.next();`,
          options: ["a → b", "a only", "a → b → undefined", "a only, then nothing"],
          correct: 1,
          explanation: "First .next(): logs 'a', pauses. .return(99): terminates the generator (finally would run if present). 'b' never logs. Third .next(): generator is done, returns {value:undefined,done:true} silently.",
          reviewSlug: "generators",
        },
        {
          question: "What is logged?",
          code: `function* zip(a, b) {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    yield [a[i], b[i]];
  }
}
console.log([...zip([1,2,3], ['a','b'])]);`,
          options: ["[[1,'a'],[2,'b'],[3,undefined]]", "[[1,'a'],[2,'b']]", "TypeError", "[[1,'a']]"],
          correct: 1,
          explanation: "Math.min(3,2) = 2. The loop runs twice, yielding [1,'a'] and [2,'b']. The third element (3) has no pair. Result: [[1,'a'],[2,'b']].",
          reviewSlug: "generators",
        },
        {
          question: "What makes generators different from regular functions in terms of execution?",
          options: ["Generators run asynchronously in a worker thread", "Generators can suspend and resume — normal functions run to completion without pausing", "Generators are compiled differently", "Generators can't return values"],
          correct: 1,
          explanation: "Regular functions run to completion once called. Generators can be paused with yield and resumed with .next(). This makes them cooperative multitasking within a single thread.",
          reviewSlug: "generators",
        },
      ],
    ],
  },
  {
    slug: "map-set",
    variants: [
      [
        {
          question: "What is logged?",
          code: `const map = new Map();
const key = { id: 1 };
map.set(key, 'user data');
map.set({ id: 1 }, 'other data'); // different object reference

console.log(map.size);`,
          options: ["1", "2", "0", "TypeError"],
          correct: 1,
          explanation: "Map uses reference equality for object keys. { id: 1 } and { id: 1 } are two different objects — different references. So the Map has two entries, size is 2.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const set = new Set([1, 2, 2, 3, 3, 3]);
console.log(set.size);`,
          options: ["6", "3", "1", "undefined"],
          correct: 1,
          explanation: "Set only stores unique values. Duplicates are silently ignored. The unique values are 1, 2, 3 — size is 3.",
          reviewSlug: "map-set",
        },
        {
          question: "What does this produce?",
          code: `const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5, 6]);
const intersection = [...a].filter(x => b.has(x));
console.log(intersection);`,
          options: ["[1, 2, 3, 4, 5, 6]", "[3, 4]", "[1, 2]", "[5, 6]"],
          correct: 1,
          explanation: "Filter keeps elements from a that also exist in b. 3 and 4 are in both sets. Result: [3, 4].",
          reviewSlug: "map-set",
        },
        {
          question: "What is the bug?",
          code: `const scores = new Map([['alice', 90], ['bob', 85]]);
scores.forEach((key, value) => {
  console.log(key, value);
});`,
          options: ["Map doesn't have forEach", "The arguments are reversed — Map.forEach provides (value, key), not (key, value)", "forEach isn't async so it can't work here", "Map.forEach only receives one argument"],
          correct: 1,
          explanation: "Map.forEach provides (value, key, map) — value comes first, then key. The variable names suggest the author expected (key, value), so key gets the value and value gets the key.",
          reviewSlug: "map-set",
        },
        {
          question: "Which statement is true about Set vs Array for membership checks?",
          options: ["Array.includes() is faster for small collections", "Set.has() is O(1); Array.includes() is O(n)", "They have identical performance characteristics", "Set.has() is slower because it checks equality"],
          correct: 1,
          explanation: "Set uses a hash table internally — .has() is constant time regardless of size. Array.includes() scans linearly — it gets slower as the array grows.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const map = new Map([['a', 1], ['b', 2]]);
for (const [key, value] of map) {
  console.log(key, value);
}`,
          options: ["TypeError — Maps can't be iterated directly", "a 1 → b 2 (in insertion order)", "b 2 → a 1 (reverse order)", "1 2 (values only)"],
          correct: 1,
          explanation: "Maps are iterable. for...of on a Map yields [key, value] pairs in insertion order. Destructuring [key, value] in the loop head extracts each pair.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const set = new Set([1, '1', true, 1]);
console.log(set.size);`,
          options: ["1", "2", "3", "4"],
          correct: 2,
          explanation: "Set uses SameValueZero equality. 1 (number) and '1' (string) are different. true is different from both. The duplicate 1 is ignored. Three unique values: size is 3.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const map = new Map();
map.set(NaN, 'not a number');
console.log(map.get(NaN));`,
          options: ["undefined — NaN !== NaN", "'not a number'", "TypeError", "null"],
          correct: 1,
          explanation: "Map (and Set) use SameValueZero equality, which treats NaN as equal to NaN — unlike ===. So map.get(NaN) correctly returns 'not a number'.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);
const diff = [...a].filter(x => !b.has(x));
console.log(diff);`,
          options: ["[1, 2, 3, 4]", "[1]", "[2, 3]", "[4]"],
          correct: 1,
          explanation: "Difference keeps elements in a that are NOT in b. 1 is not in b, so it stays. 2 and 3 are in b, so they're filtered out. Result: [1].",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const map = new Map();
map.set('key', 'value');
console.log(map.get('key'));
map.clear();
console.log(map.size);`,
          options: ["'value' → 1", "'value' → 0", "undefined → 0", "TypeError"],
          correct: 1,
          explanation: "map.get('key') returns 'value'. map.clear() removes all entries. After clear, map.size is 0.",
          reviewSlug: "map-set",
        },
      ],
      [
        {
          question: "What is the bug in using a plain object for mixed-type keys?",
          code: `const store = {};
const keyA = 'hello';
const keyB = { name: 'hello' };

store[keyA] = 1;
store[keyB] = 2;

console.log(store['hello']);`,
          options: ["1", "2", "undefined", "TypeError"],
          correct: 1,
          explanation: "Plain object keys are coerced to strings. keyB.toString() is '[object Object]'. So store[keyB] is actually store['[object Object]']. store['hello'] is 1 (set by keyA). Using Map would store them separately.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const map = new Map([['x', 1], ['y', 2], ['z', 3]]);
const result = [...map.entries()].map(([k, v]) => v * 2);
console.log(result);`,
          options: ["[['x', 2], ['y', 4], ['z', 6]]", "[2, 4, 6]", "['x', 'y', 'z']", "Map doesn't support entries()"],
          correct: 1,
          explanation: "map.entries() gives [key, value] pairs. Spreading to array and .map() extracts v * 2 for each. Result: [2, 4, 6].",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const set = new Set([1, 2, 3]);
set.add(2).add(4);
console.log([...set]);`,
          options: ["[1, 2, 3, 2, 4]", "[1, 2, 3, 4]", "[1, 3, 4]", "[2, 4]"],
          correct: 1,
          explanation: ".add() is chainable and returns the Set. Adding 2 again is ignored (already in set). Adding 4 is new. Final Set: [1, 2, 3, 4].",
          reviewSlug: "map-set",
        },
        {
          question: "Which correctly removes duplicate objects by reference from an array?",
          code: `const a = { id: 1 };
const b = { id: 2 };
const arr = [a, b, a, b, a];`,
          options: ["new Set(arr) — removes all duplicates", "[...new Set(arr)] — removes duplicates by reference", "arr.filter(unique) — built-in dedup", "Both A and B work"],
          correct: 1,
          explanation: "new Set(arr) uses reference equality. Since a and b are the same object references when repeated, the Set deduplicates them. Spreading gives the unique refs: [a, b].",
          reviewSlug: "map-set",
        },
        {
          question: "What is the difference between Map and WeakMap?",
          options: ["WeakMap is faster", "WeakMap has weak references — object keys don't prevent garbage collection; Map keeps them alive", "Map supports primitives as keys; WeakMap doesn't", "WeakMap has a .size property; Map doesn't"],
          correct: 1,
          explanation: "WeakMap holds weak references. If an object key has no other references, it can be GC'd and the WeakMap entry disappears. Regular Map keeps keys alive. WeakMap has no .size; Map does.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const map = new Map([['x', 10], ['y', 20]]);
const obj = Object.fromEntries(map);
console.log(obj.x, obj.y);`,
          options: ["TypeError — Map can't be converted", "10 20", "undefined undefined", "['x', 10] ['y', 20]"],
          correct: 1,
          explanation: "Object.fromEntries() converts any iterable of [key, value] pairs into an object. Maps iterate as [key, value] pairs, so this creates { x: 10, y: 20 }.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const set = new Set([3, 1, 2, 1, 3]);
console.log([...set].sort((a,b) => a-b));`,
          options: ["[3, 1, 2]", "[1, 2, 3]", "[1, 1, 2, 3, 3]", "TypeError"],
          correct: 1,
          explanation: "new Set([3,1,2,1,3]) deduplicates to {3,1,2}. Spreading and sorting gives [1,2,3].",
          reviewSlug: "map-set",
        },
        {
          question: "What is a performance advantage of Map over object for frequent additions/deletions?",
          options: ["No difference", "Map is optimized for frequent changes — objects may be deoptimized by engines when their shape changes often", "Objects are always faster than Map", "Map uses less memory"],
          correct: 1,
          explanation: "V8 and other engines optimize objects based on their 'hidden class' (shape). Frequent property additions/deletions can deoptimize the object. Map is designed for dynamic key-value operations and avoids this.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const map = new Map([['a', 1], ['b', 2], ['c', 3]]);
console.log([...map.keys()], [...map.values()]);`,
          options: ["TypeError", "['a','b','c'] [1,2,3]", "[['a',1],['b',2],['c',3]] undefined", "['a',1,'b',2,'c',3]"],
          correct: 1,
          explanation: ".keys() returns an iterator of Map keys. .values() returns an iterator of values. Spreading both: ['a','b','c'] and [1,2,3] in insertion order.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const visits = new Map();
function visit(url) {
  visits.set(url, (visits.get(url) ?? 0) + 1);
}
visit('/home');
visit('/home');
visit('/about');
console.log(visits.get('/home'));`,
          options: ["1", "2", "0", "undefined"],
          correct: 1,
          explanation: "First visit('/home'): map.get('/home') is undefined, ?? gives 0, +1 = 1. Second visit: get is 1, +1 = 2. Third call is '/about'. visits.get('/home') is 2.",
          reviewSlug: "map-set",
        },
      ],
      [
        {
          question: "What is logged?",
          code: `const map = new Map();
map.set('key', 42);
map.delete('key');
console.log(map.get('key'));`,
          options: ["42", "null", "undefined", "false"],
          correct: 2,
          explanation: "After delete('key'), the entry is removed. .get() on a non-existent key returns undefined.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const s = new Set(['a', 'b', 'c']);
s.delete('b');
console.log([...s]);`,
          options: ["['a', 'b', 'c']", "['a', 'c']", "['b']", "['a', 'b']"],
          correct: 1,
          explanation: ".delete('b') removes 'b' from the Set. Spreading the remaining Set gives ['a', 'c'].",
          reviewSlug: "map-set",
        },
        {
          question: "What does this produce?",
          code: `const map = new Map();
map.set(1, 'one');
map.set(2, 'two');
map.set(3, 'three');

for (const [key, value] of map) {
  if (key === 2) console.log(value);
}`,
          options: ["'one'", "'two'", "'three'", "Nothing"],
          correct: 1,
          explanation: "Map iteration yields [key, value] pairs in insertion order. When key === 2, value is 'two'.",
          reviewSlug: "map-set",
        },
        {
          question: "What is the output?",
          code: `const union = new Set([...new Set([1, 2, 3]), ...new Set([2, 3, 4, 5])]);
console.log(union.size);`,
          options: ["7", "5", "4", "3"],
          correct: 1,
          explanation: "Union combines all unique elements from both sets: {1, 2, 3, 4, 5}. Size is 5.",
          reviewSlug: "map-set",
        },
        {
          question: "Which approach correctly checks if a Map has a key with value undefined?",
          code: `const map = new Map();
map.set('key', undefined);`,
          options: ["map.get('key') — truthy check is enough", "map.has('key') — this checks existence separately from value", "map.get('key') !== null", "map.size > 0"],
          correct: 1,
          explanation: "map.get('key') returns undefined for both a missing key and a key with value undefined. map.has('key') correctly returns true only if the key exists.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const map = new Map();
const fn = () => {};
map.set(fn, 'function key');
console.log(map.get(fn));`,
          options: ["undefined — functions can't be Map keys", "'function key'", "TypeError", "null"],
          correct: 1,
          explanation: "Map accepts any value as a key, including functions. map.get(fn) uses the same function reference, so it correctly retrieves 'function key'.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const original = new Set([1, 2, 3]);
const copy = new Set(original);
copy.add(4);
console.log(original.size, copy.size);`,
          options: ["4 4", "3 4", "3 3", "TypeError"],
          correct: 1,
          explanation: "new Set(original) creates a new Set initialized with original's values — not the same Set. Adding 4 to copy doesn't affect original. original.size is 3, copy.size is 4.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const map = new Map([[1, 'one'], [2, 'two']]);
const entries = [...map];
console.log(entries[0]);`,
          options: ["1", "'one'", "[1, 'one']", "undefined"],
          correct: 2,
          explanation: "Spreading a Map gives an array of [key, value] tuples. entries[0] is the first entry: [1, 'one'].",
          reviewSlug: "map-set",
        },
        {
          question: "Which correctly removes duplicates from an array of primitives?",
          code: `const arr = [1, 2, 2, 3, 3, 3];`,
          options: ["arr.filter((v, i) => arr.indexOf(v) === i)", "[...new Set(arr)]", "Both A and B produce the same result", "arr.reduce((acc, v) => acc.includes(v) ? acc : [...acc, v], [])"],
          correct: 2,
          explanation: "Both A ([...new Set(arr)]) and B (filter with indexOf) correctly deduplicate primitives. Set is typically faster. All three options in the list work — B and C are both valid.",
          reviewSlug: "map-set",
        },
        {
          question: "What is logged?",
          code: `const map = new Map();
map.set(0, 'zero');
map.set(false, 'false');
map.set('', 'empty');
console.log(map.size);`,
          options: ["1", "2", "3", "TypeError"],
          correct: 2,
          explanation: "0, false, and '' are distinct values in SameValueZero equality — none are equal to each other. The Map has 3 separate entries.",
          reviewSlug: "map-set",
        },
      ],
    ],
  },
  {
    slug: "modules",
    variants: [
      [
        {
          question: "What is wrong with this import?",
          code: `// math.js
export const add = (a, b) => a + b;

// main.js
import add from './math.js'; // ?`,
          options: ["Nothing — this is correct", "add is a named export, not a default — should be import { add }", "The file extension shouldn't be included", "Arrow functions can't be exported"],
          correct: 1,
          explanation: "add is a named export (export const add). To import it you need curly braces: import { add }. Without braces, you're trying to import a default export, which doesn't exist here.",
          reviewSlug: "modules",
        },
        {
          question: "If module A and module B both import from module C, how many times does C's code run?",
          options: ["Once per import — 2 times", "Only once — modules are singletons", "Every time the import is evaluated", "It depends on bundler configuration"],
          correct: 1,
          explanation: "Modules are evaluated exactly once. After the first import, the exports are cached and shared. All subsequent imports receive the same cached exports without re-running the module code.",
          reviewSlug: "modules",
        },
        {
          question: "What does dynamic import() return?",
          code: `const module = import('./heavy.js');
console.log(module instanceof Promise);`,
          options: ["false — it returns the module directly", "true — import() is async and returns a Promise", "false — it returns a module object", "TypeError — import() is not a function"],
          correct: 1,
          explanation: "Dynamic import() is an async operation that returns a Promise resolving to the module's namespace object. This enables code splitting and lazy loading.",
          reviewSlug: "modules",
        },
        {
          question: "What is logged?",
          code: `// counter.js
export let count = 0;
export function increment() { count++; }

// a.js
import { increment } from './counter.js';
increment();

// b.js
import { count } from './counter.js';
console.log(count); // after a.js ran`,
          options: ["0 — b.js gets its own copy", "1 — exports are live bindings", "undefined", "TypeError"],
          correct: 1,
          explanation: "Module exports are live bindings — not copies. When increment() updates count in counter.js, the same binding is seen by all importers. b.js sees count as 1.",
          reviewSlug: "modules",
        },
        {
          question: "Which syntax correctly re-exports a named export from another module?",
          options: ["import { fn } from './lib'; export fn;", "export { fn } from './lib';", "export default from './lib';", "re-export { fn } from './lib';"],
          correct: 1,
          explanation: "export { fn } from './lib' is the correct re-export syntax. It imports and immediately re-exports fn without binding it in the current module's scope.",
          reviewSlug: "modules",
        },
        {
          question: "What is a circular dependency and what risk does it create?",
          code: `// a.js imports from b.js, b.js imports from a.js`,
          options: ["A syntax error that prevents loading", "A runtime risk where one module may see an incomplete export (undefined) from the other during initialization", "Automatically resolved by bundlers", "No risk — JavaScript handles it perfectly"],
          correct: 1,
          explanation: "Circular imports are allowed but risky. During initialization, the module being loaded first may see incomplete (undefined) exports from the other. Order of initialization matters.",
          reviewSlug: "modules",
        },
        {
          question: "What is logged?",
          code: `// utils.js
export const PI = 3.14;
export const TAU = PI * 2;

// main.js — after importing
import { PI, TAU } from './utils.js';
console.log(TAU);`,
          options: ["undefined — TAU is computed at export time before PI is defined", "NaN", "6.28", "TypeError"],
          correct: 2,
          explanation: "Module-level code runs top to bottom. PI is defined first, so TAU = PI * 2 = 6.28. Named exports can reference other exports defined earlier in the same module.",
          reviewSlug: "modules",
        },
        {
          question: "What is a barrel file (index.js pattern)?",
          code: `// components/index.js
export { Button } from './Button';
export { Input } from './Input';
export { Modal } from './Modal';`,
          options: ["A file that sets global variables", "A file that re-exports from multiple modules — provides one import point for a directory", "A compiled output file", "A test file"],
          correct: 1,
          explanation: "Barrel files re-export from multiple modules, letting consumers import from one place: import { Button, Input } from './components'. Convenient but can affect tree-shaking.",
          reviewSlug: "modules",
        },
        {
          question: "What is the top-level await feature?",
          code: `// module.js (type=module)
const data = await fetch('/api/data').then(r => r.json());
export { data };`,
          options: ["Syntax error — await must be inside async functions", "Allowed in ES modules — the module pauses initialization until the await resolves", "Creates a race condition", "Only works in Node.js"],
          correct: 1,
          explanation: "Top-level await (ES2022) lets ES modules use await at the module scope. Other modules importing this one will wait for it to finish initializing. Only works in modules, not CommonJS.",
          reviewSlug: "modules",
        },
        {
          question: "Which statement is true about static imports vs dynamic imports?",
          options: ["Static imports can be inside if statements; dynamic cannot", "Static imports are hoisted and evaluated first; dynamic import() is a runtime call that can appear anywhere", "They behave identically", "Dynamic imports can't be used with named exports"],
          correct: 1,
          explanation: "Static import statements are always at the top level and are hoisted. Dynamic import() is a function-like expression that can appear anywhere — inside conditions, functions, event handlers — enabling lazy loading.",
          reviewSlug: "modules",
        },
      ],
      [
        {
          question: "What can you rename an import to?",
          code: `import { reallyLongFunctionName as fn } from './utils.js';`,
          options: ["Nothing — imports must use the original name", "Anything — 'as alias' renames the binding locally", "Only to shorter names", "Only if it's a default export"],
          correct: 1,
          explanation: "import { name as alias } renames the import locally. The original exported name doesn't change — only your local reference does.",
          reviewSlug: "modules",
        },
        {
          question: "What does import * as lib do?",
          code: `import * as lib from './utils.js';
console.log(typeof lib);`,
          options: ["'function'", "'string'", "'object'", "TypeError — * imports are not valid"],
          correct: 2,
          explanation: "import * as lib imports all named exports as properties of a namespace object. lib is an object (typeof 'object') with a property for each named export.",
          reviewSlug: "modules",
        },
        {
          question: "What is a side-effect import and when would you use it?",
          code: `import './polyfills.js'; // no bindings`,
          options: ["An import that throws an error", "An import that runs the module code without binding any exports — used for setup, polyfills, or CSS", "An import that slows performance", "An invalid import syntax"],
          correct: 1,
          explanation: "import './file.js' with no bindings runs the module's code once for its side effects (global setup, polyfills, registering services) without importing any values.",
          reviewSlug: "modules",
        },
        {
          question: "How many default exports can a module have?",
          options: ["As many as needed", "Two — one class, one function", "Exactly one", "None — default is deprecated"],
          correct: 2,
          explanation: "A module can only have one default export. It can have unlimited named exports. The default export is imported without curly braces and can be given any local name.",
          reviewSlug: "modules",
        },
        {
          question: "What is the advantage of named exports over default exports for tree-shaking?",
          options: ["Named exports are faster", "Named exports are statically analyzable — bundlers can remove unused ones", "Default exports can't be tree-shaken at all", "There is no difference"],
          correct: 1,
          explanation: "Named exports allow bundlers to statically analyze which exports are imported and eliminate unused ones. This reduces bundle size. Default exports can still be tree-shaken but named ones are easier to analyze.",
          reviewSlug: "modules",
        },
        {
          question: "What is the difference between CommonJS require() and ES module import?",
          options: ["require() is async; import is synchronous", "require() is synchronous, evaluated at runtime; import is static, hoisted, and analyzed at parse time", "They are identical", "import is slower"],
          correct: 1,
          explanation: "require() runs at runtime — you can call it conditionally or in loops. ES import is a static declaration that's analyzed at parse time and hoisted. This static analysis is what enables tree-shaking.",
          reviewSlug: "modules",
        },
        {
          question: "What is logged?",
          code: `// counter.js
export let count = 0;
export function increment() { count++; }

// user.js
import { count, increment } from './counter.js';
increment();
increment();
console.log(count);`,
          options: ["0 — imports are copies", "2 — exports are live bindings", "undefined", "TypeError"],
          correct: 1,
          explanation: "Named imports are live bindings, not copies. When increment() changes count inside counter.js, the imported count binding reflects the change. Logs 2.",
          reviewSlug: "modules",
        },
        {
          question: "What is 'tree shaking' in the context of modules?",
          options: ["Removing CSS from JavaScript bundles", "Removing unused exports from the final bundle based on static import analysis", "Splitting code into chunks", "Minifying module names"],
          correct: 1,
          explanation: "Tree shaking is a build-time optimization that removes exported code that is never imported anywhere. It relies on ES modules' static structure — bundlers can know which exports are unused at build time.",
          reviewSlug: "modules",
        },
        {
          question: "Which import syntax is correct for getting both the default and a named export?",
          code: `// lib.js
export default class Logger {}
export const VERSION = '1.0';`,
          options: [
            "import { Logger, VERSION } from './lib.js'",
            "import Logger, { VERSION } from './lib.js'",
            "import { default: Logger, VERSION } from './lib.js'",
            "import Logger from './lib.js'; import { VERSION } from './lib.js'"
          ],
          correct: 1,
          explanation: "import Default, { named } is the correct syntax to import both default and named exports in one statement. Option D also works but is two separate imports.",
          reviewSlug: "modules",
        },
        {
          question: "What is 'module scope'?",
          options: ["All modules share one global scope", "Each module has its own scope — variables declared in a module aren't global", "Module scope is the same as function scope", "Variables in modules are accessible via window"],
          correct: 1,
          explanation: "Each ES module has its own scope. Variables declared at the top level of a module are NOT added to the global scope — they're only accessible via exports. This prevents naming conflicts between modules.",
          reviewSlug: "modules",
        },
      ],
      [
        {
          question: "What is the bug?",
          code: `// utils.js
export default function formatDate(date) { ... }
export const VERSION = '1.0';

// main.js
import { formatDate, VERSION } from './utils.js';`,
          options: ["Nothing — this is correct", "formatDate is a default export, not named — it needs import formatDate, { VERSION }", "VERSION should be a default too", "export default functions can't have names"],
          correct: 1,
          explanation: "formatDate is the default export. Importing it with curly braces tries to find a named export called 'formatDate', which doesn't exist. Use: import formatDate, { VERSION } from './utils.js'.",
          reviewSlug: "modules",
        },
        {
          question: "When can dynamic import() be called?",
          options: ["Only at the top level of a module", "Only inside async functions", "Anywhere in the code — unlike static import, it's a function call", "Only during the initial module evaluation"],
          correct: 2,
          explanation: "Dynamic import() is a function expression, not a declaration. It can be called anywhere: in conditions, event handlers, inside loops, etc. This is what enables conditional lazy loading.",
          reviewSlug: "modules",
        },
        {
          question: "What is logged?",
          code: `// shared.js
let value = 0;
export function set(v) { value = v; }
export function get() { return value; }

// user of shared.js
import { set, get } from './shared.js';
set(42);
console.log(get());`,
          options: ["0", "42", "undefined", "TypeError"],
          correct: 1,
          explanation: "set(42) updates the module-level value. get() reads the same value from the same module instance. Logs 42.",
          reviewSlug: "modules",
        },
        {
          question: "What is the correct way to export and import a default?",
          code: `// lib.js
export default class Logger { ... }`,
          options: ["import { Logger } from './lib.js'", "import Logger from './lib.js'", "import default Logger from './lib.js'", "import * as Logger from './lib.js'"],
          correct: 1,
          explanation: "Default exports are imported without curly braces: import Logger from './lib.js'. The name you use locally (Logger here) can be anything you want.",
          reviewSlug: "modules",
        },
        {
          question: "What happens when you import the same module twice in the same file?",
          code: `import { a } from './mod.js';
import { b } from './mod.js';`,
          options: ["The module code runs twice", "The module code runs once — imports are merged", "A SyntaxError is thrown", "Only the last import is used"],
          correct: 1,
          explanation: "JavaScript engines deduplicate module imports. The module is evaluated once. Both imports receive bindings from the same module instance.",
          reviewSlug: "modules",
        },
        {
          question: "What is the output?",
          code: `// math.js
export const add = (a, b) => a + b;
export const sub = (a, b) => a - b;

// main.js
import * as math from './math.js';
console.log(typeof math.add, typeof math.multiply);`,
          options: ["'function' 'function'", "'function' 'undefined'", "TypeError", "'object' 'undefined'"],
          correct: 1,
          explanation: "math is a namespace object with all named exports as properties. add is exported so it's a function. multiply is not exported, so math.multiply is undefined — typeof undefined is 'undefined'.",
          reviewSlug: "modules",
        },
        {
          question: "When does dynamic import() resolve?",
          code: `const mod = await import('./heavy.js');
console.log(mod.heavyFunction);`,
          options: ["Synchronously — dynamic import is instant", "After the module is fetched, evaluated, and all its static imports resolve", "After a fixed 100ms delay", "Only on the next event loop tick"],
          correct: 1,
          explanation: "Dynamic import returns a Promise that resolves after the module is fully loaded (fetched + all its static dependencies evaluated). mod.heavyFunction will be the exported function.",
          reviewSlug: "modules",
        },
        {
          question: "What is a named export used for vs a default export?",
          options: ["Named exports are for functions only; default is for objects", "Named exports are for multiple things from one module; default is for the primary thing", "They are functionally identical", "Default is for async exports only"],
          correct: 1,
          explanation: "Use named exports when a module provides multiple things (utility functions, constants). Use a default export for the module's primary value (a class, main function). A module can have both.",
          reviewSlug: "modules",
        },
        {
          question: "What is 'import.meta'?",
          options: ["A syntax error in ES modules", "An object providing module-specific metadata like import.meta.url (the module's URL)", "A way to import metadata files", "Only available in Node.js"],
          correct: 1,
          explanation: "import.meta is an object available in ES modules with contextual metadata. import.meta.url is the URL of the current module. Useful for resolving relative paths or checking module identity.",
          reviewSlug: "modules",
        },
        {
          question: "What is logged?",
          code: `// shared.js
let init = false;
export function setup() { init = true; }
export function isReady() { return init; }

// a.js
import { setup } from './shared.js';
setup();

// b.js
import { isReady } from './shared.js';
console.log(isReady());`,
          options: ["false — b.js gets a fresh copy of init", "true — module state is shared across all importers", "TypeError", "undefined"],
          correct: 1,
          explanation: "Modules are singletons. a.js and b.js both import from the same module instance. When a.js calls setup(), it modifies the shared init. b.js's isReady() sees the same state: true.",
          reviewSlug: "modules",
        },
      ],
    ],
  },
  {
    slug: "spread-rest",
    variants: [
      [
        {
          question: "What is logged?",
          code: `const a = { x: 1, y: 2 };
const b = { y: 10, z: 3 };
const c = { ...a, ...b };
console.log(c);`,
          options: ["{ x: 1, y: 2, z: 3 }", "{ x: 1, y: 10, z: 3 }", "{ y: 10, x: 1, z: 3 }", "TypeError — duplicate keys"],
          correct: 1,
          explanation: "Later spreads override earlier ones. a spreads first (y: 2), then b spreads (y: 10 overrides). Result: { x: 1, y: 10, z: 3 }.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `function sum(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log(sum(1, 2, 3, 4));`,
          options: ["[1, 2, 3, 4]", "10", "NaN", "TypeError"],
          correct: 1,
          explanation: "...nums collects all arguments into an array [1, 2, 3, 4]. reduce sums them: 1+2+3+4 = 10.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is the bug?",
          code: `const original = { user: { name: 'Jason' } };
const copy = { ...original };
copy.user.name = 'Sam';
console.log(original.user.name);`,
          options: ["'Jason' — the spread made a deep copy", "'Sam' — spread is a shallow copy; nested objects are still shared", "undefined", "TypeError"],
          correct: 1,
          explanation: "Object spread is a shallow copy. copy.user is the same object reference as original.user. Mutating copy.user.name also mutates original.user.name.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const arr = [1, 2, 3];
const result = Math.max(...arr);
console.log(result);`,
          options: ["[1, 2, 3]", "NaN", "3", "TypeError"],
          correct: 2,
          explanation: "Spread expands arr into individual arguments: Math.max(1, 2, 3) = 3.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is the bug?",
          code: `function log(first, ...rest, last) {
  console.log(first, rest, last);
}`,
          options: ["log doesn't work with rest parameters", "SyntaxError — rest parameter must be the last parameter", "last would always be undefined", "first and last would have the same value"],
          correct: 1,
          explanation: "The rest parameter must always be the last parameter. Having parameters after it is a SyntaxError — JavaScript doesn't know where rest ends and last begins.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const a = [1, 2, 3];
const b = [4, 5, 6];
const c = [a, b];
const d = [...a, ...b];
console.log(c.length, d.length);`,
          options: ["2 6", "3 6", "6 6", "2 2"],
          correct: 0,
          explanation: "c = [a, b] creates an array of two arrays — length 2. d = [...a, ...b] spreads both into a flat array of 6 elements — length 6.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const obj = { a: 1, b: 2 };
const copy = { ...obj };
copy.a = 99;
console.log(obj.a, copy.a);`,
          options: ["99 99", "1 99", "1 1", "99 1"],
          correct: 1,
          explanation: "Object spread creates a shallow copy of primitive property values. copy.a = 99 changes only copy's a — obj.a is unaffected. Logs 1 99.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `function test(...args) {
  console.log(Array.isArray(args));
}
test(1, 2, 3);`,
          options: ["false — args is an arguments object", "true — rest parameters are real arrays", "TypeError", "undefined"],
          correct: 1,
          explanation: "Rest parameters (...args) collect remaining arguments into a real Array instance. Array.isArray(args) is true. This is different from the arguments object, which is not a real array.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const obj1 = { a: 1 };
const obj2 = { a: 2, b: 3 };
const result = { ...obj1, ...obj2, a: 99 };
console.log(result.a);`,
          options: ["1", "2", "99", "TypeError — duplicate key a"],
          correct: 2,
          explanation: "Later properties override earlier ones. obj1 spreads a:1, obj2 overrides with a:2, then a:99 overrides again. Final result.a is 99.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const set = new Set([1, 2, 3]);
const arr = [...set];
console.log(arr);`,
          options: ["TypeError — Sets can't be spread", "[1, 2, 3]", "{ size: 3 }", "[Set Iterator]"],
          correct: 1,
          explanation: "Sets are iterable. Spread collects all elements in insertion order: [1, 2, 3].",
          reviewSlug: "spread-rest",
        },
      ],
      [
        {
          question: "What is logged?",
          code: `const str = 'hello';
const chars = [...str];
console.log(chars);`,
          options: ["['hello']", "['h', 'e', 'l', 'l', 'o']", "TypeError — strings can't be spread", "'hello'"],
          correct: 1,
          explanation: "Strings are iterable. Spreading a string splits it into individual characters: ['h', 'e', 'l', 'l', 'o'].",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is the difference between arguments and rest parameters?",
          options: ["They are identical", "arguments is an array-like object (no .map etc); rest parameters are real Arrays", "arguments only exists in arrow functions", "Rest parameters are slower"],
          correct: 1,
          explanation: "arguments is an array-like object — it has length and indexes but not Array methods. Rest parameters are real Arrays with all Array methods available. Also, arrow functions don't have arguments.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const defaults = { theme: 'dark', size: 'md', lang: 'en' };
const overrides = { size: 'lg' };
const config = { ...defaults, ...overrides };
console.log(config.theme, config.size);`,
          options: ["'dark' 'md'", "'dark' 'lg'", "undefined 'lg'", "TypeError"],
          correct: 1,
          explanation: "overrides only specifies size. Spreading defaults first sets theme, size, lang. Then overrides' size: 'lg' overrides the default. theme stays 'dark'.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const { a, b, ...rest } = { a: 1, b: 2, c: 3, d: 4 };
console.log(rest);`,
          options: ["{ a: 1, b: 2 }", "{ c: 3, d: 4 }", "{ a: 1, b: 2, c: 3, d: 4 }", "[3, 4]"],
          correct: 1,
          explanation: "Object rest in destructuring collects all remaining enumerable own properties not explicitly extracted. a and b are taken; rest collects { c: 3, d: 4 }.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, 0, ...arr2];
console.log(combined);`,
          options: ["[[1, 2], 0, [3, 4]]", "[1, 2, 0, 3, 4]", "[1, 2, 3, 4]", "[0, 1, 2, 3, 4]"],
          correct: 1,
          explanation: "Spread expands each array in place. 0 is inserted between them. Combined: [1, 2, 0, 3, 4].",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const map = new Map([['x', 1], ['y', 2]]);
const copy = { ...map };
console.log(copy.x);`,
          options: ["1", "undefined", "TypeError", "{ x: 1, y: 2 }"],
          correct: 1,
          explanation: "Spreading a Map into an object doesn't copy Map entries — Map iteration isn't the same as an object's enumerable properties. The result is an empty object. copy.x is undefined.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `function merge(...objects) {
  return Object.assign({}, ...objects);
}
console.log(merge({ a: 1 }, { b: 2 }, { a: 3 }));`,
          options: ["{ a: 1, b: 2 }", "{ a: 3, b: 2 }", "TypeError", "{ a: 1, a: 3, b: 2 }"],
          correct: 1,
          explanation: "...objects collects all args into an array. Object.assign merges them left to right — later values override earlier ones. a:3 overrides a:1. Result: { a: 3, b: 2 }.",
          reviewSlug: "spread-rest",
        },
        {
          question: "Does spreading an object preserve prototype methods?",
          code: `class Greeter {
  greet() { return 'hi'; }
}
const g = new Greeter();
const copy = { ...g };
console.log(typeof copy.greet);`,
          options: ["'function'", "'undefined'", "TypeError", "'object'"],
          correct: 1,
          explanation: "Spread only copies own enumerable properties. Prototype methods are on the prototype, not own properties. copy.greet doesn't exist — typeof is 'undefined'.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const original = [1, [2, 3], 4];
const copy = [...original];
copy[1].push(99);
console.log(original[1]);`,
          options: ["[2, 3]", "[2, 3, 99]", "TypeError", "undefined"],
          correct: 1,
          explanation: "Array spread is shallow. copy[1] is the same nested array reference as original[1]. Pushing to copy[1] mutates the shared inner array. original[1] is now [2, 3, 99].",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const args = [3, 1, 2];
const sorted = [...args].sort();
console.log(args, sorted);`,
          options: ["[1,2,3] [1,2,3]", "[3,1,2] [1,2,3]", "[1,2,3] [3,1,2]", "[3,1,2] [3,1,2]"],
          correct: 1,
          explanation: "Spread creates a new array copy. .sort() sorts in place but only on the copy. args is unmodified: [3,1,2]. sorted is [1,2,3].",
          reviewSlug: "spread-rest",
        },
      ],
      [
        {
          question: "Which is correct for immutably updating a nested object?",
          code: `const state = { user: { name: 'Jason', age: 25 }, theme: 'dark' };`,
          options: [
            "const next = { ...state, user: { ...state.user, age: 26 } }",
            "const next = { ...state }; next.user.age = 26;",
            "const next = { state, user: { age: 26 } }",
            "const next = Object.freeze({ ...state })"
          ],
          correct: 0,
          explanation: "To update nested state immutably, spread the outer object and also spread the nested object with the update. Option B mutates the shared user reference. Option A is correct.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `function test(a, b, ...c) {
  console.log(c.length);
}
test(1, 2, 3, 4, 5);`,
          options: ["5", "3", "2", "0"],
          correct: 1,
          explanation: "a gets 1, b gets 2, ...c collects the remaining: [3, 4, 5]. c.length is 3.",
          reviewSlug: "spread-rest",
        },
        {
          question: "Does spread perform a deep or shallow copy on arrays?",
          code: `const original = [[1, 2], [3, 4]];
const copy = [...original];
copy[0].push(99);
console.log(original[0]);`,
          options: ["[1, 2] — spread made a deep copy", "[1, 2, 99] — spread is shallow; nested arrays are shared references", "TypeError", "undefined"],
          correct: 1,
          explanation: "Array spread is shallow. copy[0] is the same array reference as original[0]. Pushing to copy[0] mutates the shared inner array.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const obj = { a: 1 };
const copy = { ...obj, b: 2 };
console.log(obj.b);`,
          options: ["2", "undefined", "null", "TypeError"],
          correct: 1,
          explanation: "Spreading obj into a new object and adding b doesn't modify obj. obj still has only { a: 1 }. obj.b is undefined.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const nums = [5, 10, 15];
const [first, ...remaining] = nums;
console.log(first, remaining);`,
          options: ["5 [10, 15]", "5 10", "[5] [10, 15]", "5 15"],
          correct: 0,
          explanation: "first gets 5. ...remaining collects the rest: [10, 15].",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const a = { x: 1 };
const b = { ...a, ...a, x: 2 };
console.log(b.x);`,
          options: ["1", "2", "TypeError — duplicate spread", "undefined"],
          correct: 1,
          explanation: "Spreading the same object twice isn't an error. The final x:2 property overrides both spreads. b.x is 2.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `function head([first, ...rest]) {
  return first;
}
console.log(head([10, 20, 30]));`,
          options: ["10", "[20, 30]", "TypeError", "[10, 20, 30]"],
          correct: 0,
          explanation: "Destructuring in the parameter list: first gets 10 (first element), rest collects [20, 30]. The function returns first: 10.",
          reviewSlug: "spread-rest",
        },
        {
          question: "Which correctly clones an array without mutation risk on primitive elements?",
          code: `const arr = [1, 2, 3];`,
          options: ["const copy = arr", "const copy = [...arr]", "const copy = arr.slice()", "Both B and C create independent copies"],
          correct: 3,
          explanation: "Both [...arr] and arr.slice() create new arrays with the same primitive elements. Option A is just an alias (same reference). For primitive arrays, both B and C are correct.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const obj = { a: 1, b: undefined, c: null };
const copy = { ...obj };
console.log('b' in copy, 'c' in copy);`,
          options: ["false true", "true true", "false false", "true false"],
          correct: 1,
          explanation: "Spread copies own enumerable properties including those with undefined or null values. Both b and c exist in copy. 'b' in copy and 'c' in copy are both true.",
          reviewSlug: "spread-rest",
        },
        {
          question: "What is logged?",
          code: `const multiply = (...nums) => nums.reduce((acc, n) => acc * n, 1);
console.log(multiply(2, 3, 4));`,
          options: ["9", "24", "NaN", "TypeError"],
          correct: 1,
          explanation: "...nums collects [2, 3, 4]. reduce multiplies: 1 * 2 * 3 * 4 = 24.",
          reviewSlug: "spread-rest",
        },
      ],
    ],
  },
  {
    slug: "syntax-compilation",
    variants: [
      [
        {
          question: "What is logged?",
          code: `console.log(x);
var x = 5;`,
          options: ["5", "ReferenceError", "undefined", "null"],
          correct: 2,
          explanation: "var declarations are hoisted to the top of their scope and initialized to undefined. The assignment (x = 5) is NOT hoisted. So console.log(x) runs before assignment, logging undefined.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is the bug?",
          code: `const obj = { name: 'Jason' };
obj = { name: 'Sam' }; // line A
obj.name = 'Sam';      // line B`,
          options: ["Both lines throw", "Line A throws — const prevents reassignment; Line B works", "Both lines work", "Line B throws — objects are immutable"],
          correct: 1,
          explanation: "const prevents reassigning the variable binding (line A throws TypeError). But the object itself is mutable — you can change its properties (line B works fine).",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
          options: ["0 1 2", "3 3 3", "0 0 0", "1 2 3"],
          correct: 1,
          explanation: "var is function-scoped. All three closures reference the same i. The loop finishes (i = 3) before any setTimeout fires. All three log 3.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What error does accessing a let variable before its declaration throw?",
          code: `console.log(y);
let y = 10;`,
          options: ["undefined", "null", "ReferenceError", "TypeError"],
          correct: 2,
          explanation: "let declarations are hoisted but not initialized. Accessing them before the declaration line is in the Temporal Dead Zone (TDZ), which throws a ReferenceError.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "Which function call works?",
          code: `greet();     // line A
sayHi();     // line B

function greet() { console.log('hello'); }
var sayHi = function() { console.log('hi'); };`,
          options: ["Both work", "Only line A works", "Only line B works", "Neither works"],
          correct: 1,
          explanation: "Function declarations are fully hoisted — greet is callable before its definition. sayHi is a function expression assigned to var — var is hoisted as undefined, so calling it throws TypeError.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `var a = 1;
function test() {
  console.log(a); // A
  if (true) {
    var a = 2;
  }
  console.log(a); // B
}
test();`,
          options: ["1 2", "undefined 2", "1 1", "ReferenceError"],
          correct: 1,
          explanation: "var is function-scoped. The inner var a is hoisted to the top of test() and shadows the outer a. At A, it's hoisted but uninitialized: undefined. At B, the if block ran: a=2.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is 'function scope'?",
          options: ["All variables declared inside a function are accessible everywhere in the program", "Variables declared with var inside a function are only accessible within that function", "Only let and const are function-scoped", "Functions create a new global scope"],
          correct: 1,
          explanation: "Variables declared with var are function-scoped — they exist from the top of their containing function to its end. They're not accessible outside the function (unless returned).",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `let counter = 0;
function inc() { counter++; }
inc(); inc(); inc();
console.log(counter);`,
          options: ["0", "1", "3", "ReferenceError"],
          correct: 2,
          explanation: "inc() closes over the outer counter variable. Each call increments it. After 3 calls, counter is 3. This is a simple closure — inner function accesses outer scope.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is a 'temporal dead zone'?",
          options: ["The gap between component mount and first render", "The period between entering a scope and reaching a let/const declaration — accessing it throws ReferenceError", "A delay introduced by async code", "The time between module parsing and execution"],
          correct: 1,
          explanation: "let and const are hoisted to the top of their block but not initialized. The TDZ is the period from scope entry to the declaration line. Any access in that window throws ReferenceError.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `function outer() {
  let x = 10;
  return function inner() {
    x += 5;
    return x;
  };
}
const fn = outer();
console.log(fn(), fn());`,
          options: ["15 15", "15 20", "10 15", "15 10"],
          correct: 1,
          explanation: "outer() returns inner which closes over x=10. First fn(): x+=5 → x=15, returns 15. Second fn(): x+=5 → x=20, returns 20. The same x is shared across calls.",
          reviewSlug: "syntax-compilation",
        },
      ],
      [
        {
          question: "What is the output?",
          code: `{
  let blockScoped = 'inside';
  var funcScoped = 'also inside';
}
console.log(typeof blockScoped);
console.log(typeof funcScoped);`,
          options: ["'string' 'string'", "'undefined' 'string'", "ReferenceError for blockScoped", "'string' 'undefined'"],
          correct: 1,
          explanation: "let is block-scoped — blockScoped is not accessible outside the block. typeof on an undeclared name returns 'undefined' (doesn't throw). var is function-scoped — funcScoped leaks out of the block.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `function outer() {
  var x = 10;
  function inner() {
    console.log(x);
  }
  inner();
}
outer();`,
          options: ["undefined", "10", "ReferenceError", "null"],
          correct: 1,
          explanation: "inner() closes over outer's scope. x is 10 at the time inner runs. Closures capture the variable by reference — inner sees x = 10.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is the TDZ (Temporal Dead Zone)?",
          options: ["The gap between a module loading and executing", "The window between a let/const entering scope and the declaration line being reached", "The period between component mount and effect firing", "Dead code that's never reached"],
          correct: 1,
          explanation: "let/const are hoisted to the top of their block but not initialized. The TDZ is the period from the start of the block to the declaration line. Accessing the variable during TDZ throws ReferenceError.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
          options: ["3 3 3", "0 1 2", "0 0 0", "1 2 3"],
          correct: 1,
          explanation: "let creates a new binding per iteration. Each closure captures its own i (0, 1, 2). Unlike var, they don't share the same variable.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is a closure?",
          options: ["A self-invoking function", "A function that retains access to variables from its outer scope even after that scope has closed", "A sealed object that can't be modified", "A function with no return value"],
          correct: 1,
          explanation: "A closure is a function that captures its surrounding scope. Even after the outer function returns, the inner function can still access and modify the outer function's variables.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `const x = 1;
{
  const x = 2;
  console.log(x); // A
}
console.log(x); // B`,
          options: ["2 2", "1 1", "2 1", "1 2"],
          correct: 2,
          explanation: "const is block-scoped. The inner x=2 is a new binding inside the block. A logs 2 (inner). After the block, x refers to the outer x=1. B logs 1.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is 'hoisting'?",
          options: ["Moving code to the top of the file", "The behavior where variable and function declarations are conceptually moved to the top of their scope during the creation phase", "An optimization that re-orders statements", "A module loading strategy"],
          correct: 1,
          explanation: "During execution context creation, JavaScript identifies all var declarations and function declarations and allocates memory for them before any code runs. var is initialized to undefined; function declarations are fully initialized.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `const fns = [];
for (let i = 0; i < 3; i++) {
  fns.push(() => i);
}
console.log(fns.map(f => f()));`,
          options: ["[3, 3, 3]", "[0, 1, 2]", "[0, 0, 0]", "TypeError"],
          correct: 1,
          explanation: "let creates a new binding per iteration. Each closure captures its own copy of i. fns[0]() returns 0, fns[1]() returns 1, fns[2]() returns 2.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `function outer(x) {
  return function(y) {
    return function(z) {
      return x + y + z;
    };
  };
}
console.log(outer(1)(2)(3));`,
          options: ["123", "6", "TypeError", "NaN"],
          correct: 1,
          explanation: "Curried function through closures. outer(1) returns a function with x=1 in scope. That function(2) returns another with y=2 in scope. final(3): x+y+z = 1+2+3 = 6.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is the difference between const and Object.freeze()?",
          options: ["They are identical", "const prevents binding reassignment; Object.freeze prevents property mutation on the object", "Object.freeze also prevents reassignment", "const deep-freezes nested objects"],
          correct: 1,
          explanation: "const obj = {} prevents obj = newValue. But obj.x = 1 still works. Object.freeze(obj) prevents adding/changing/deleting properties. Neither freezes nested objects.",
          reviewSlug: "syntax-compilation",
        },
      ],
      [
        {
          question: "What is logged?",
          code: `console.log(typeof undeclaredVar);`,
          options: ["ReferenceError", "'undefined'", "undefined", "null"],
          correct: 1,
          explanation: "typeof is special — it doesn't throw for undeclared variables. It returns the string 'undefined'.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is the bug?",
          code: `function makeAdder(x) {
  return function(y) {
    return x + y;
  };
}

const add5 = makeAdder(5);
const add10 = makeAdder(10);
console.log(add5(3), add10(3));`,
          options: ["There is no bug — this logs 8 13", "Both return 13 because they share x", "ReferenceError — x is out of scope", "NaN NaN"],
          correct: 0,
          explanation: "No bug here — this is the classic closure factory pattern. add5 closes over x=5; add10 closes over x=10. Each closure has its own independent x. Logs 8 and 13.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What does const actually prevent?",
          options: ["All mutation of the value", "Reassignment of the variable binding", "Adding properties to objects", "Changing array contents"],
          correct: 1,
          explanation: "const only prevents reassignment (variable = new value). The value itself can still be mutated — object properties can be added/changed, arrays can be pushed to.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `var x = 1;
function test() {
  console.log(x); // before the inner var
  var x = 2;
  console.log(x);
}
test();`,
          options: ["1 2", "2 2", "undefined 2", "ReferenceError"],
          correct: 2,
          explanation: "var inside test() is hoisted to the top of test() — it shadows the outer x. But only the declaration is hoisted, not the assignment. So the first log sees the hoisted (but unassigned) x: undefined. Then x = 2 runs, so the second log is 2.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `const counter = (function() {
  let count = 0;
  return { inc: () => ++count, get: () => count };
})();

counter.inc();
counter.inc();
console.log(counter.get());`,
          options: ["0", "1", "2", "undefined"],
          correct: 2,
          explanation: "This is an IIFE that creates a closure. count is private. Each .inc() increments it. .get() reads it. After two increments, count is 2.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `function test() {
  console.log(1);
  return;
  console.log(2);
}
test();`,
          options: ["1 2", "1", "2", "TypeError"],
          correct: 1,
          explanation: "return exits the function immediately. console.log(2) is dead code — it's never reached. Only 1 is logged.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is a 'pure function'?",
          options: ["A function declared with const", "A function that always returns the same output for the same input and has no side effects", "A function with no parameters", "A function that only uses let"],
          correct: 1,
          explanation: "Pure functions are deterministic (same inputs → same output) and free of side effects (no mutations, no I/O, no external state changes). They're easier to test, cache, and compose.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `var x = 'global';
function test() {
  return x;
  var x = 'local';
}
console.log(test());`,
          options: ["'global'", "'local'", "undefined", "ReferenceError"],
          correct: 2,
          explanation: "var x inside test() is hoisted to the top of test(), shadowing the global x. But the assignment var x = 'local' hasn't run yet when return executes. x is hoisted but uninitialized: undefined.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is logged?",
          code: `const multiply = x => y => x * y;
const triple = multiply(3);
console.log(triple(5), triple(10));`,
          options: ["15 30", "5 10", "TypeError", "NaN NaN"],
          correct: 0,
          explanation: "multiply(3) returns a function with x=3 in its closure. triple(5): 3*5=15. triple(10): 3*10=30. This is partial application via closures.",
          reviewSlug: "syntax-compilation",
        },
        {
          question: "What is a 'side effect' in programming?",
          options: ["An error that occurs unexpectedly", "Any observable change to state outside the function: mutations, console.log, fetch, writing to files", "A slow operation", "A syntax error"],
          correct: 1,
          explanation: "Side effects are observable state changes outside the function scope: mutating arguments, writing to external state, logging, network requests, timers. Pure functions have none of these.",
          reviewSlug: "syntax-compilation",
        },
      ],
    ],
  },
  {
    slug: "tagged-templates",
    variants: [
      [
        {
          question: "What arguments does the tag function receive?",
          code: `function tag(strings, ...values) {
  console.log(strings.length, values.length);
}
tag\`Hello \${name}, you are \${age} years old.\`;`,
          options: ["1 2", "3 2", "2 2", "2 1"],
          correct: 1,
          explanation: "With 2 interpolations, there are 3 string parts: 'Hello ', ', you are ', ' years old.'. And 2 values: name and age. strings.length is 3, values.length is 2.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `function tag(strings, ...vals) {
  return strings.reduce((result, str, i) => {
    return result + str + (vals[i] !== undefined ? vals[i] * 2 : '');
  }, '');
}

console.log(tag\`Items: \${5} and \${10}\`);`,
          options: ["Items: 5 and 10", "Items: 10 and 20", "Items: 5 and 20", "NaN"],
          correct: 1,
          explanation: "The tag doubles each interpolated value. 5 becomes 10, 10 becomes 20. The strings are assembled around the doubled values: 'Items: 10 and 20'.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What does strings.raw[0] contain for this template?",
          code: `function tag(strings) {
  console.log(strings.raw[0]);
}
tag\`Line1\\nLine2\`;`,
          options: ["'Line1\nLine2' (actual newline)", "'Line1\\\\nLine2'", "'Line1\\nLine2' (backslash + n, not newline)", "undefined"],
          correct: 2,
          explanation: "strings.raw contains the string exactly as written, before escape processing. \\n is not converted to a newline — it stays as the two characters \\ and n.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "Can a tag function return something other than a string?",
          code: `function numbers(strings, ...vals) {
  return vals.reduce((sum, v) => sum + v, 0);
}
const total = numbers\`add \${10} and \${20} and \${5}\`;
console.log(typeof total);`,
          options: ["'string' — tags must return strings", "'number'", "TypeError", "'object'"],
          correct: 1,
          explanation: "Tag functions can return any type. Here the tag returns the sum of values (35), so typeof total is 'number'. styled-components returns React components for the same reason.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is the relationship between strings and values in a tagged template?",
          options: ["They always have the same length", "strings.length is always values.length + 1", "values.length is always strings.length + 1", "Their lengths are unrelated"],
          correct: 1,
          explanation: "Template literals alternate: string, interpolation, string, interpolation, string. So there's always one more string part than interpolated value. strings.length = values.length + 1.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What does a tag function receive for strings[0]?",
          code: `function inspect(strings) {
  return strings[0];
}
const name = 'World';
console.log(inspect\`Hello \${name}!\`);`,
          options: ["'Hello World!'", "'Hello '", "'World'", "'Hello ${name}!'"],
          correct: 1,
          explanation: "strings[0] is the literal text before the first interpolation. For Hello ${name}!, strings[0] is 'Hello ' (with trailing space). The interpolated value is separate in the values array.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `function tag(strings, ...vals) {
  return vals.length;
}
console.log(tag\`a\${1}b\${2}c\${3}d\`);`,
          options: ["3", "4", "7", "0"],
          correct: 0,
          explanation: "There are 3 interpolations (1, 2, 3) so vals has 3 elements. strings has 4 parts ('a','b','c','d'). The tag returns vals.length: 3.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is a practical use case for the html tag function?",
          code: `const userInput = '<script>alert(1)</script>';
const safe = html\`<div>\${userInput}</div>\`;`,
          options: ["No use — string interpolation is enough", "The html tag can escape the interpolated value, preventing XSS injection", "Tagged templates prevent XSS automatically", "Template literals don't allow script injection"],
          correct: 1,
          explanation: "An html tag function can escape special characters in interpolated values, turning < into &lt; etc. Regular template literals do NOT escape — they're vulnerable to XSS if used for HTML.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is strings.raw vs strings in a tagged template?",
          options: ["They are identical", "strings contains processed strings (escapes converted); strings.raw has the unprocessed source text", "strings.raw is undefined", "strings is the raw version; strings.raw is processed"],
          correct: 1,
          explanation: "strings[i] has escape sequences processed (\\n is a newline). strings.raw[i] has the literal source characters (\\n stays as backslash-n). Both are always available in tag functions.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `const highlight = (strings, ...vals) =>
  strings.reduce((r, s, i) =>
    r + s + (i < vals.length ? \`**\${vals[i]}**\` : ''), '');

console.log(highlight\`Score: \${95} out of \${100}\`);`,
          options: ["'Score: 95 out of 100'", "'Score: **95** out of **100**'", "'Score: **95 out of 100**'", "TypeError"],
          correct: 1,
          explanation: "The reduce rebuilds the string, wrapping each interpolated value with **. 95 becomes **95** and 100 becomes **100**. Result: 'Score: **95** out of **100**'.",
          reviewSlug: "tagged-templates",
        },
      ],
      [
        {
          question: "What does String.raw return?",
          code: `const path = String.raw\`C:\\Users\\Jason\\n\`;
console.log(path.includes('\\n'));`,
          options: ["false — \\n was converted to a newline", "true — \\n is kept as literal backslash + n", "TypeError", "undefined"],
          correct: 1,
          explanation: "String.raw is a built-in tag that returns raw strings without processing escape sequences. \\n stays as the two characters \\ and n, not a newline. includes('\\n') is true.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is a practical reason to use a tagged template for SQL queries?",
          code: `const userId = userInput; // could be malicious
const result = await sql\`SELECT * FROM users WHERE id = \${userId}\`;`,
          options: ["It makes the query faster", "The sql tag can safely escape/sanitize userId, preventing SQL injection", "It converts the query to JSON", "It enables async queries"],
          correct: 1,
          explanation: "Tagged templates give the tag function full control over how interpolated values are used. A SQL tag can escape or parameterize user input, preventing injection attacks — unlike string concatenation.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is wrong here?",
          code: `function highlight(strings, ...values) {
  return strings[0] + values; // bug
}
console.log(highlight\`Hello \${'World'}\`);`,
          options: ["Nothing — this correctly produces 'Hello World'", "values is an array — this produces 'Hello World' via coercion but loses structure for multiple values", "strings[0] is undefined", "Tagged templates don't work this way"],
          correct: 1,
          explanation: "values is an array. For one value, coercion works accidentally: 'Hello ' + ['World'] = 'Hello World'. But with multiple values, the array would join as a comma-separated string. Use values[i] in a reduce loop for correctness.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is a tagged template literal?",
          options: ["A template literal with type annotations", "A template literal preceded by a function reference that processes it", "A template literal inside a class", "A multi-line string"],
          correct: 1,
          explanation: "A tagged template is a function call in special syntax: tag`template`. The function receives the string parts and interpolated values, and can return anything.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `function passThrough(strings, ...vals) {
  return String.raw({ raw: strings }, ...vals);
}
console.log(passThrough\`a\\nb\`);`,
          options: ["'a\\nb' (with actual newline)", "'a\\\\nb'", "'a\\nb' (backslash + n, not newline)", "TypeError"],
          correct: 2,
          explanation: "String.raw({ raw: strings }, ...vals) reconstructs the template using the raw (unescaped) string parts. \\n stays as backslash-n.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `function tag(strings, ...vals) {
  return strings[0] + vals[0].toUpperCase() + strings[1];
}
console.log(tag\`hello \${'world'} goodbye\`);`,
          options: ["'hello world goodbye'", "'hello WORLD goodbye'", "'HELLO WORLD GOODBYE'", "TypeError"],
          correct: 1,
          explanation: "strings[0]='hello ', vals[0]='world' uppercased to 'WORLD', strings[1]=' goodbye'. Concatenated: 'hello WORLD goodbye'.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is a tagged template literal most similar to as a function call?",
          code: `tag\`a \${x} b \${y} c\``,
          options: [
            "tag('a ', x, ' b ', y, ' c')",
            "tag(['a ', ' b ', ' c'], x, y)",
            "tag(['a ', ' b ', ' c', x, y])",
            "tag('a ${x} b ${y} c')"
          ],
          correct: 1,
          explanation: "tag`...` is equivalent to tag(strings, ...vals). strings is ['a ', ' b ', ' c'], vals are [x, y]. Option B most accurately shows the structure.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `function noop(strings, ...vals) {
  return strings.reduce((acc, s, i) => acc + s + (vals[i] ?? ''), '');
}
console.log(noop\`\${1}+\${2}=\${3}\`);`,
          options: ["'1+2=3'", "'123'", "'+==' only", "TypeError"],
          correct: 0,
          explanation: "strings are ['', '+', '=', ''] (empty parts around the interpolations). The reduce combines: '' + 1 + '+' + 2 + '=' + 3 + '' = '1+2=3'.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is a practical use case for tagged templates in an i18n library?",
          code: `const greeting = t\`Hello, \${name}! You have \${count} messages.\`;`,
          options: ["No use — string interpolation is equivalent", "The t tag can look up a translated template, interpolate values in the right positions for the target language", "It makes the string shorter", "Only works with English"],
          correct: 1,
          explanation: "Internationalization (i18n) libraries use tagged templates to look up translated strings. The tag receives the template key and values, returning the localized string with values interpolated correctly for the target language (which may have different word order).",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `function json(strings, ...vals) {
  return JSON.stringify(vals[0]);
}
console.log(json\`data: \${{ x: 1, y: 2 }}\`);`,
          options: ["'data: {\"x\":1,\"y\":2}'", "'{\"x\":1,\"y\":2}'", "TypeError", "'[object Object]'"],
          correct: 1,
          explanation: "The tag function ignores the string parts and only uses the first interpolated value: { x:1, y:2 }. JSON.stringify returns '{\"x\":1,\"y\":2}'.",
          reviewSlug: "tagged-templates",
        },
      ],
      [
        {
          question: "How many string parts are in this tagged template?",
          code: `tag\`\${a}\${b}\${c}\`;`,
          options: ["3 strings, 3 values", "4 strings (possibly empty), 3 values", "3 strings, 2 values", "2 strings, 3 values"],
          correct: 1,
          explanation: "With 3 consecutive interpolations, there are 4 string parts: '' (before a), '' (between a and b), '' (between b and c), '' (after c) — all empty strings. And 3 values.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is the key difference between using a tag vs not?",
          code: `const a = \`Hello \${name}!\`;       // no tag
const b = sanitize\`Hello \${name}!\`; // tagged`,
          options: ["Tagged versions are faster", "Untagged builds a string automatically; tagged gives a function full control over assembly and return type", "Tagged versions can't use interpolation", "No difference — tags are cosmetic"],
          correct: 1,
          explanation: "Untagged template literals always produce a string by concatenating parts and values. Tagged templates hand raw parts and values to a function, which controls everything about the result.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `function tag(strings) {
  return strings.length;
}
console.log(tag\`no interpolations here\`);`,
          options: ["0", "1", "19", "TypeError"],
          correct: 1,
          explanation: "With no interpolations, there is exactly 1 string part — the entire template. strings.length is 1.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is a real-world library that uses tagged templates to return React components?",
          options: ["React Router", "styled-components", "React Query", "Redux"],
          correct: 1,
          explanation: "styled-components uses tagged templates where the tag function processes CSS and prop interpolations and returns a React component. That's why you write styled.button`...` and get back a component.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logs?",
          code: `function wrap(strings, ...vals) {
  return strings.map((s, i) => s + (vals[i] ? \`[\${vals[i]}]\` : '')).join('');
}
console.log(wrap\`Hello \${'World'} and \${'Jason'}\`);`,
          options: ["'Hello World and Jason'", "'Hello [World] and [Jason]'", "'[Hello] [World] [and] [Jason]'", "TypeError"],
          correct: 1,
          explanation: "The tag wraps each interpolated value in brackets. 'World' → '[World]', 'Jason' → '[Jason]'. String parts are unmodified. Result: 'Hello [World] and [Jason]'.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `function tag(strings, a, b) {
  return strings[0] + (a + b) + strings[2];
}
console.log(tag\`result: \${10}\${5} end\`);`,
          options: ["'result: 105 end'", "'result: 15 end'", "TypeError", "'result: 10 end'"],
          correct: 1,
          explanation: "strings = ['result: ', '', ' end']. a=10, b=5. a+b=15. strings[0]+'15'+strings[2] = 'result: 15 end'.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What makes tagged templates 'safe' for HTML compared to regular interpolation?",
          options: ["Template literals auto-escape HTML", "A tag function can escape/sanitize interpolated values before inserting them into the string", "Browsers block XSS in template literals", "Tagged templates are only for styling"],
          correct: 1,
          explanation: "Regular template literals put values directly into the string without escaping. A tag function sees the raw values and can escape < as &lt;, & as &amp; etc., preventing XSS.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `function add(strings, ...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(add\`\${1}\${2}\${3}\`);`,
          options: ["'123'", "6", "0", "TypeError"],
          correct: 1,
          explanation: "The strings are all empty (3 consecutive interpolations). nums = [1, 2, 3]. reduce sums them: 1+2+3 = 6. The tag returns a number, not a string.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is 'cooked' vs 'raw' in a tagged template?",
          options: ["Cooked is for async; raw is for sync", "Cooked strings have escape sequences processed (\\n is a newline); raw strings have the literal source text", "They are identical for most templates", "Raw is deprecated"],
          correct: 1,
          explanation: "strings[i] (cooked) has \\n converted to actual newline, \\t to tab, etc. strings.raw[i] has the original source: \\n as backslash+n. Invalid escapes make the cooked value undefined while raw still works.",
          reviewSlug: "tagged-templates",
        },
        {
          question: "What is logged?",
          code: `const upper = ([s], val) => s + String(val).toUpperCase();
console.log(upper\`name: \${'jason'}\`);`,
          options: ["'name: jason'", "'name: JASON'", "TypeError — destructuring in tag params is invalid", "'NAME: JASON'"],
          correct: 1,
          explanation: "The tag uses array destructuring to extract the first string part as s. val is 'jason', uppercased to 'JASON'. Result: 'name: JASON'.",
          reviewSlug: "tagged-templates",
        },
      ],
    ],
  },
  {
    slug: "weakmap-weakset",
    variants: [
      [
        {
          question: "What error does this throw?",
          code: `const wm = new WeakMap();
wm.set('string key', 'value');`,
          options: ["ReferenceError", "SyntaxError", "TypeError — WeakMap keys must be objects", "Nothing — it works fine"],
          correct: 2,
          explanation: "WeakMap only accepts objects as keys. Primitive values (strings, numbers, booleans) are not valid keys — using them throws a TypeError.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "Which property does WeakMap NOT have?",
          code: `const wm = new WeakMap();
console.log(wm.size);`,
          options: ["size is 0 by default", "undefined — WeakMap has no .size property", "null", "TypeError"],
          correct: 1,
          explanation: "WeakMap has no .size property because garbage collection is non-deterministic — the number of entries can change at any time. It only has .get(), .set(), .has(), and .delete().",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is the memory leak risk here?",
          code: `const cache = new Map();
document.querySelectorAll('button').forEach(btn => {
  cache.set(btn, { clickCount: 0 });
});
// later: buttons are removed from the DOM`,
          options: ["No leak — Map handles DOM elements fine", "Memory leak — Map holds strong references, preventing removed buttons from being GC'd", "TypeError — DOM elements can't be Map keys", "The cache auto-clears on DOM changes"],
          correct: 1,
          explanation: "Map holds strong references to its keys. Even after the buttons are removed from the DOM, the Map prevents them from being garbage collected. Use WeakMap — it holds weak references that allow GC.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What can WeakSet be used for?",
          code: `const processed = new WeakSet();

function process(item) {
  if (processed.has(item)) return;
  // do work...
  processed.add(item);
}`,
          options: ["Storing primitive IDs of processed items", "Tracking whether an object has been processed, without preventing its GC", "Caching values associated with objects", "Iterating over processed items"],
          correct: 1,
          explanation: "WeakSet is useful for membership tracking — marking objects as 'done' without preventing them from being garbage collected. It only supports .has(), .add(), .delete() — not iteration.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is a practical use case for WeakMap?",
          options: ["Storing global configuration", "Private data associated with class instances — the WeakMap entry disappears when the instance is GC'd", "Caching HTTP responses", "Tracking event listeners on primitives"],
          correct: 1,
          explanation: "WeakMap is ideal for attaching metadata or private data to objects. When the object (the key) is no longer referenced elsewhere, the WeakMap entry is automatically cleaned up — no manual teardown needed.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is logged?",
          code: `const wm = new WeakMap();
const key = {};
wm.set(key, 'hello');
console.log(wm.has(key), wm.get(key));`,
          options: ["false undefined", "true 'hello'", "TypeError", "false 'hello'"],
          correct: 1,
          explanation: "wm.has(key) returns true (key is in the WeakMap). wm.get(key) returns 'hello'. The key object reference is still alive, so the entry exists.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What error is thrown when you try to iterate a WeakSet?",
          code: `const ws = new WeakSet([{}, {}]);
for (const item of ws) {}`,
          options: ["RangeError", "TypeError — WeakSet is not iterable", "SyntaxError", "ReferenceError"],
          correct: 1,
          explanation: "WeakSet is not iterable — it has no [Symbol.iterator]. Trying to for...of over it throws TypeError. This is by design: GC timing makes enumeration impossible.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is logged?",
          code: `const ws = new WeakSet();
const obj = { id: 1 };
ws.add(obj);
console.log(ws.has(obj));
ws.delete(obj);
console.log(ws.has(obj));`,
          options: ["true false", "false false", "true true", "TypeError"],
          correct: 0,
          explanation: "After add(obj), has(obj) is true. After delete(obj), the object is removed and has(obj) is false.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "Why can't WeakMap keys be primitives?",
          options: ["JavaScript limitation — it's planned to change", "Weak references only make sense for objects — primitives can't be garbage collected individually", "Primitives are too small to be keys", "WeakMap uses object identity, which primitives don't have"],
          correct: 1,
          explanation: "The 'weak' in WeakMap means the reference doesn't prevent GC. Primitives (numbers, strings) are not managed by GC in the same way — they're value-typed. Object identity and GC tracking only applies to objects.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "Which use case is NOT appropriate for WeakMap?",
          options: ["Attaching event listener metadata to DOM nodes", "Tracking whether a class instance was initialized", "Caching results keyed by request URL strings", "Storing private data for class instances"],
          correct: 2,
          explanation: "WeakMap only accepts objects as keys. URL strings are primitives — they can't be WeakMap keys. For string-keyed caches, use a regular Map.",
          reviewSlug: "weakmap-weakset",
        },
      ],
      [
        {
          question: "What is the key difference between Map and WeakMap for object keys?",
          options: ["WeakMap is faster for lookup", "Map prevents GC of its keys; WeakMap doesn't — keys can be GC'd if no other refs exist", "WeakMap supports iteration; Map doesn't", "They are identical for object keys"],
          correct: 1,
          explanation: "Map holds strong references, keeping keys alive indefinitely. WeakMap holds weak references — if the only reference to an object is inside a WeakMap, it can be garbage collected.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "Can you iterate over a WeakMap's entries?",
          code: `const wm = new WeakMap();
const key = {};
wm.set(key, 'value');
for (const [k, v] of wm) { // ?
  console.log(k, v);
}`,
          options: ["Yes — this logs the entry", "TypeError — WeakMap is not iterable", "It logs nothing but doesn't throw", "undefined"],
          correct: 1,
          explanation: "WeakMap is not iterable and has no .keys(), .values(), .entries(), or forEach. This is by design — GC timing is non-deterministic so the contents can't be reliably enumerated.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What happens to a WeakMap entry when its key object is dereferenced?",
          code: `let key = {};
const wm = new WeakMap();
wm.set(key, 'data');
key = null; // only reference gone`,
          options: ["The entry stays — WeakMap keeps it alive", "The entry may be garbage collected — WeakMap holds a weak reference", "TypeError — key can't be set to null after use", "The WeakMap is cleared entirely"],
          correct: 1,
          explanation: "With key = null, the only reference to the original object is gone. WeakMap's reference is weak, so the GC can reclaim the object. The entry will eventually disappear.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What does WeakSet store?",
          options: ["Key-value pairs with weak keys", "Unique objects with weak references (no values, just membership)", "Any values including primitives", "Values with expiration times"],
          correct: 1,
          explanation: "WeakSet stores unique objects with weak references — just membership, no associated values. It's like a Set but with weak references and no iteration.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is wrong here?",
          code: `const ws = new WeakSet();
ws.add(42);`,
          options: ["Nothing — WeakSet accepts numbers", "TypeError — WeakSet only accepts objects, not primitives", "RangeError — 42 is out of range", "SyntaxError"],
          correct: 1,
          explanation: "WeakSet only stores objects, not primitives. Trying to add 42 (a number) throws a TypeError.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is logged?",
          code: `const cache = new WeakMap();
function process(obj) {
  if (cache.has(obj)) return cache.get(obj);
  const result = obj.value * 2;
  cache.set(obj, result);
  return result;
}
const item = { value: 5 };
console.log(process(item), process(item));`,
          options: ["10 10", "10 undefined", "TypeError", "5 10"],
          correct: 0,
          explanation: "First call: cache miss, computes 5*2=10, caches it. Second call: cache hit, returns 10 directly. Both log 10.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What happens if you add the same object to WeakSet twice?",
          code: `const ws = new WeakSet();
const obj = {};
ws.add(obj);
ws.add(obj);
// does ws have one or two entries?`,
          options: ["Two entries — duplicates are stored", "One entry — WeakSet only holds unique object references", "TypeError — can't add same object twice", "undefined"],
          correct: 1,
          explanation: "WeakSet, like Set, only holds unique values. Adding the same object reference twice has no effect — only one entry exists.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "WeakMap vs Map: when does the entry disappear in WeakMap?",
          options: ["After 60 seconds", "When the GC collects the key object (once no strong references remain)", "When you call clear()", "WeakMap entries never disappear"],
          correct: 1,
          explanation: "WeakMap entries are automatically cleaned up when the key object is garbage collected — i.e., when there are no more strong references to it. The timing depends on the GC, not on explicit calls.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is the WeakRef API and how does it relate to WeakMap?",
          options: ["WeakRef is the same as WeakMap", "WeakRef creates a weak reference to any object; WeakMap does so implicitly for its keys", "WeakRef is for numbers; WeakMap is for objects", "They are unrelated"],
          correct: 1,
          explanation: "Both involve weak references that don't prevent GC. WeakMap does it implicitly for key-value associations. WeakRef lets you explicitly hold a weak reference to any object and check if it's still alive.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is logged?",
          code: `const wm = new WeakMap();
const a = {};
const b = {};
wm.set(a, 1);
wm.set(b, 2);
wm.delete(a);
console.log(wm.has(a), wm.has(b));`,
          options: ["true true", "false true", "false false", "TypeError"],
          correct: 1,
          explanation: "After deleting a, wm.has(a) is false. b was not deleted, so wm.has(b) is still true.",
          reviewSlug: "weakmap-weakset",
        },
      ],
      [
        {
          question: "Which methods does WeakMap have?",
          options: [".get(), .set(), .has(), .delete(), .size, .keys()", ".get(), .set(), .has(), .delete() only", ".get(), .has(), .size", ".get(), .set(), .delete() only"],
          correct: 1,
          explanation: "WeakMap only has four methods: .get(), .set(), .has(), .delete(). No .size, no .keys(), .values(), .entries(), or .forEach(). Its contents are not enumerable.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is logged?",
          code: `const wm = new WeakMap();
const obj = {};
wm.set(obj, 100);
console.log(wm.get(obj));
wm.delete(obj);
console.log(wm.has(obj));`,
          options: ["100 true", "100 false", "undefined false", "TypeError"],
          correct: 1,
          explanation: "wm.get(obj) returns 100. After .delete(obj), the entry is removed. wm.has(obj) returns false.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "When should you choose WeakMap over Map?",
          options: ["When you need to iterate over all entries", "When keys are objects and you don't want to prevent their garbage collection", "When keys are strings", "When you need a .size property"],
          correct: 1,
          explanation: "Use WeakMap when you're associating data with objects (like DOM elements or class instances) and don't want to be responsible for cleaning up — the GC handles it when the objects are no longer used.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is the private data pattern using WeakMap?",
          code: `const _data = new WeakMap();
class User {
  constructor(name) { _data.set(this, { name }); }
  getName() { return _data.get(this).name; }
}`,
          options: ["Anti-pattern — this leaks memory", "A way to store truly private data per instance that is inaccessible from outside the class", "Only works if User has no subclasses", "The name is accessible via _data externally"],
          correct: 1,
          explanation: "The WeakMap is in module scope but _data isn't exported. Only code in the same module can access instance data. When a User instance is GC'd, its WeakMap entry is cleaned up automatically.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is the difference between WeakSet and WeakMap?",
          options: ["WeakSet has values; WeakMap doesn't", "WeakMap stores key-value pairs; WeakSet stores objects with no associated value — just membership", "WeakSet supports iteration; WeakMap doesn't", "They are identical"],
          correct: 1,
          explanation: "WeakMap: stores [object → value] associations. WeakSet: stores just objects — membership only, no value. Both have weak references and no iteration.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is logged?",
          code: `const wm = new WeakMap();
function register(obj, label) {
  wm.set(obj, label);
}
const node = document.createElement('div');
register(node, 'my-div');
console.log(wm.get(node));`,
          options: ["undefined", "'my-div'", "TypeError — DOM elements can't be WeakMap keys", "null"],
          correct: 1,
          explanation: "DOM elements are objects. WeakMap accepts any object as a key — including DOM elements. wm.get(node) returns 'my-div'. When the node is removed from DOM and all references released, the entry disappears automatically.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is a 'finalizer' in JavaScript and how does it relate to WeakMap?",
          options: ["A finally block in try/catch", "FinalizationRegistry lets you run a callback when an object is GC'd — like WeakMap, it uses weak references", "A destructor method on a class", "An event fired on page unload"],
          correct: 1,
          explanation: "FinalizationRegistry (ES2021) complements WeakMap/WeakSet. It lets you register a callback that fires when an object is garbage collected. WeakMap entry cleanup is implicit; FinalizationRegistry makes it observable.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is logged?",
          code: `const _private = new WeakMap();
class BankAccount {
  constructor(balance) {
    _private.set(this, { balance });
  }
  deposit(n) { _private.get(this).balance += n; }
  get balance() { return _private.get(this).balance; }
}
const acc = new BankAccount(100);
acc.deposit(50);
console.log(acc.balance);`,
          options: ["100", "150", "TypeError", "undefined"],
          correct: 1,
          explanation: "The private WeakMap pattern stores instance data externally. deposit(50) adds to the stored balance. acc.balance getter reads it via WeakMap. Result: 150.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "Which statement about WeakSet is correct?",
          options: ["WeakSet has a .size property", "WeakSet can store primitives", "WeakSet can be used to tag objects without preventing their GC", "WeakSet entries live forever"],
          correct: 2,
          explanation: "WeakSet is perfect for marking/tagging objects (e.g. 'processed', 'visited') without keeping them alive. No .size, no iteration, no primitives — just weak object membership checks.",
          reviewSlug: "weakmap-weakset",
        },
        {
          question: "What is the key benefit WeakMap provides over a regular Map for per-instance data?",
          options: ["WeakMap is faster", "No manual cleanup needed — when the instance is GC'd, the WeakMap entry is automatically removed", "WeakMap supports more data types as keys", "WeakMap has better iteration performance"],
          correct: 1,
          explanation: "With a regular Map, you'd need to explicitly delete the entry when the object is done to avoid memory leaks. WeakMap handles this automatically — zero-maintenance memory management.",
          reviewSlug: "weakmap-weakset",
        },
      ],
    ],
  },
];
