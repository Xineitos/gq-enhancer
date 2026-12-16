import type { Lesson } from "./types";

export const javascriptLessons: Lesson[] = [
  {
    slug: "async-promises",
    title: "Async / Promises",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Nearly every real-world JavaScript app does something that takes time — loading data from a server, waiting for a file to upload, checking if a payment went through. Promises are the standard way JavaScript handles all of that. Use case 1: Fetching user data from an API when a page loads — you need to wait for the server to respond before showing the dashboard. Use case 2: Sending a form submission to a backend and showing a success or error message based on the result. Use case 3: Loading multiple pieces of data at the same time (user info + their posts + their notifications) and waiting for all of them before rendering. Without understanding Promises, you can't work with any external data source — APIs, databases, file systems, or anything else that isn't instant.",
      },
      {
        heading: "What is a Promise?",
        content: "A Promise represents the eventual result of an asynchronous operation. It exists in one of three states: pending (initial), fulfilled (operation succeeded), or rejected (operation failed). Once a Promise settles, its state never changes — a later resolve() or reject() call is simply ignored, so a Promise can't succeed and then fail.",
        code: `const p = new Promise((resolve, reject) => {
  resolve(42);       // moves to fulfilled
  // reject(new Error("failed")); // moves to rejected
});

p.then(value => console.log(value)); // 42`,
      },
      {
        heading: ".then(), .catch(), .finally()",
        content: ".then(onFulfilled) handles a fulfilled Promise. .catch(fn) is shorthand for .then(null, fn) and handles rejection. .finally(fn) always runs regardless of outcome and receives no value. All three return new Promises, enabling chaining.",
        code: `fetch('/api/data')
  .then(res => res.json())
  .catch(err => console.error(err))
  .finally(() => setLoading(false));`,
      },
      {
        heading: "Promise Chaining",
        content: "Each .then() returns a new Promise. Returning a plain value from .then() wraps it in a resolved Promise. Returning a Promise passes it through — the chain waits for it. Throwing inside .then() rejects the returned Promise.",
        code: `fetch('/api/user')
  .then(res => res.json())
  .then(user => user.name)
  .then(name => console.log(name));

// Throwing rejects the chain
Promise.resolve(1)
  .then(() => { throw new Error("oops"); })
  .catch(e => console.log(e.message)); // "oops"`,
      },
      {
        heading: "Promise Combinators",
        content: "Promise.all(arr) resolves when ALL resolve, and rejects as soon as any one rejects — you get that error but none of the successful results. Promise.race(arr) settles as soon as the first one settles. Promise.allSettled(arr) waits for all and returns results with a status field — it never rejects. Promise.any(arr) resolves with the first fulfilled value (it rejects only if every one rejects).",
        code: `const [a, b] = await Promise.all([
  fetch('/api/a').then(r => r.json()),
  fetch('/api/b').then(r => r.json()),
]);

const results = await Promise.allSettled([p1, p2]);
results.forEach(r => {
  if (r.status === 'fulfilled') console.log(r.value);
  else console.log(r.reason);
});`,
      },
      {
        heading: "async / await",
        content: "async functions always return a Promise. await pauses execution inside the async function until the Promise settles — it does not block the main thread (the one thread that also handles clicks and screen updates), so the page stays responsive. Use try/catch for error handling. await can only be used inside async functions or at the top level of an ES module — anywhere else it's a SyntaxError.",
        code: `async function getUser(id) {
  try {
    const res = await fetch(\`/api/users/\${id}\`);
    const user = await res.json();
    return user;
  } catch (err) {
    console.error("Failed:", err.message);
    return null;
  }
}`,
      },
      {
        heading: "What await Actually Does: Unwrapping the Value",
        content: "Without await, calling an async function gives you a Promise — a wrapper object, not the actual result. await takes that wrapper, waits for it to settle, and hands you the value inside. This is why you can write code that reads top-to-bottom, like synchronous code, even though it's doing async work. fetch() returns a Promise<Response>. Without await, you'd have to chain .then() to get anything useful out of it. With await, you write const res = await fetch(url) and res IS the Response — no wrapper, no .then(). This is also why a typical fetch needs two awaits: one to get the Response object when the server replies, and a second to wait for the body bytes to finish parsing into JSON.",
        code: `// Without await — you have a Promise, not the value
const promise = fetch('/api/user');
console.log(promise); // Promise { <pending> }

// With await — you have the actual Response
const res = await fetch('/api/user');
console.log(res); // Response { status: 200, ... }

// Two awaits — two Promises to unwrap
async function getUser() {
  const res  = await fetch('/api/user'); // Promise<Response> → Response
  const data = await res.json();         // Promise<object>   → object
  return data;                           // { name: "Jason", role: "admin" }
}`,
      },
      {
        heading: "fetch Doesn't Reject on HTTP Errors",
        content: "fetch() only rejects its Promise when the network request fails entirely — no internet connection, DNS failure, the server is unreachable. A 400, 404, or 500 response from the server RESOLVES the Promise. It arrived successfully, it just has a bad status code. This catches nearly everyone out the first time. The fix: check res.ok after the first await. res.ok is true for status codes 200–299. If it's false, throw manually so your catch block handles it like any other error.",
        code: `async function getUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);

  // The Promise resolved — but the server may have returned 404 or 500
  console.log(res.status); // could be 200, 404, 500...

  if (!res.ok) {
    throw new Error(\`Server error: \${res.status}\`); // manually reject
  }

  return res.json(); // only parse if status is 200-299
}

// Without the res.ok check, a 404 still resolves. res.json() then
// rejects with a confusing SyntaxError (the body is an HTML error
// page, not JSON) — or, if the error body IS JSON, your code
// treats the error message as if it were real data.`,
      },
      {
        heading: "Execution Order",
        content: "Promise callbacks are microtasks — they run after the current synchronous code finishes but before the next macrotask (setTimeout, setInterval). Synchronous code always runs first, then microtasks are drained, then the next macrotask runs.",
        code: `console.log("1");
setTimeout(() => console.log("2"), 0); // macrotask
Promise.resolve().then(() => console.log("3")); // microtask
console.log("4");

// Output: 1 → 4 → 3 → 2`,
      },
      {
        heading: "Think of a Promise Like a Restaurant Receipt",
        content: "When you order food, you get a receipt — that's the Promise object. The food (the actual value) doesn't exist yet. You can hand the receipt to someone else, do other things, and when the food is ready the kitchen calls your number. You don't stand at the counter waiting — that's the whole point. The receipt is pending until the food arrives (fulfilled) or the kitchen says they're out (rejected).",
      },
      {
        heading: ".then() is Always Asynchronous — Even for Instant Resolves",
        content: "A common misconception: if a Promise resolves immediately, surely the .then() callback runs immediately too? No. Even when Promise.resolve() is called with a plain value, the .then() callback is always scheduled as a microtask and runs after the current synchronous code finishes. This is deliberate: the code after .then() always runs first, whether the value was already there or arrives later — so the order your code runs in never depends on timing you can't see.",
        code: `const p = Promise.resolve(42);
p.then(val => console.log("async:", val));
console.log("sync");

// Output: "sync" → "async: 42"
// The .then() always comes after, even though p was already resolved`,
      },
    ],
  },
  {
    slug: "classes",
    title: "Classes",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Classes let you create blueprints for objects that share the same structure and behavior. Use case 1: Modeling a User in a backend service — every user has a name, email, and methods like getFullName() or isAdmin(), all defined once on the class. Use case 2: Creating custom error types (like ValidationError or AuthError) so you can selectively catch specific errors and handle them differently from unexpected ones. Use case 3: Building reusable UI utilities — a Tooltip or Modal class that knows how to attach to a DOM element, position itself, and clean up after itself. Even in a React codebase, error boundaries still require class components, so you need to understand the syntax.",
      },
      {
        heading: "Class Syntax",
        content: "Classes are syntactic sugar over prototype-based inheritance. The class body always runs in strict mode — JavaScript's stricter rule set, where some silent mistakes become errors (for example, assigning to an undeclared variable throws instead of creating a global). The constructor is called when you use new. If no constructor is defined, a default empty one is used automatically.",
        code: `class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return \`\${this.name} makes a sound.\`;
  }
}

const a = new Animal("Dog");
console.log(a.speak()); // "Dog makes a sound."`,
      },
      {
        heading: "Class Fields",
        content: "Public class fields are declared directly in the class body. Private fields use the # prefix and are only accessible within the class — writing obj.#secret outside the class is a SyntaxError, reported when the file is parsed, so none of that file runs. Private fields aren't ordinary properties: they don't show up in Object.keys(), for...in or JSON.stringify(), and code outside the class has no way to reach them.",
        code: `class Counter {
  count = 0;      // public field
  #secret = 42;   // private field

  increment() { this.count++; }
  getSecret() { return this.#secret; }
}

const c = new Counter();
c.increment();
console.log(c.count);      // 1
// console.log(c.#secret); // SyntaxError`,
      },
      {
        heading: "Static Methods and Properties",
        content: "Static members belong to the class itself, not to instances. Use the static keyword. Call static methods on the class directly — not on instances. Static fields are useful for constants, counters, or factory methods.",
        code: `class MathHelper {
  static PI = 3.14159;

  static square(x) {
    return x * x;
  }
}

console.log(MathHelper.PI);        // 3.14159
console.log(MathHelper.square(4)); // 16
// new MathHelper().square(4);     // TypeError`,
      },
      {
        heading: "Inheritance with extends",
        content: "extends sets up the prototype chain. super() in the constructor calls the parent constructor and must be called before accessing this — until the parent constructor has run, this doesn't exist yet, so touching it throws a ReferenceError. super.method() calls a parent method. Subclasses can override parent methods entirely.",
        code: `class Animal {
  constructor(name) { this.name = name; }
  speak() { return \`\${this.name} makes a sound.\`; }
}

class Dog extends Animal {
  constructor(name) {
    super(name); // must call before 'this'
  }
  speak() {
    return \`\${this.name} barks.\`; // override
  }
}

const d = new Dog("Rex");
console.log(d.speak()); // "Rex barks."`,
      },
      {
        heading: "Getters and Setters",
        content: "Define get name() and set name(value) to run logic when a property is read or written. The getter is called when you access instance.name. The setter is called when you assign instance.name = value. From outside the class, they look and behave like plain properties — no parentheses needed. Common uses: computed/derived properties, validation on write, and read-only properties (define a getter with no setter — assigning to it throws a TypeError in strict-mode code such as modules and classes, and is silently ignored in old non-strict scripts; either way the value doesn't change).",
        code: `class Temperature {
  #celsius;

  constructor(c) { this.#celsius = c; }

  get fahrenheit() {
    return this.#celsius * 9/5 + 32; // computed on every read
  }

  get celsius() { return this.#celsius; }

  set celsius(value) {
    if (value < -273.15) throw new RangeError("Below absolute zero");
    this.#celsius = value; // validated on every write
  }
}

const t = new Temperature(100);
console.log(t.fahrenheit); // 212 — reads like a property, no ()
t.celsius = 0;
console.log(t.fahrenheit); // 32
t.celsius = -300;           // RangeError`,
      },
      {
        heading: "this Binding Pitfall: Methods as Callbacks",
        content: "Class methods are defined on the prototype, not bound to the instance. When you detach a method and pass it as a callback (like an event handler or a setTimeout), it loses its 'this' binding. Called on its own, 'this' is undefined (class bodies are strict mode), so reading this.label throws a TypeError. setTimeout and event listeners do supply a 'this' — the window or the element — but it still isn't your instance, so you silently get undefined instead. There are two fixes: bind the method in the constructor, or define it as an arrow function class field. Arrow function fields are own properties on each instance and always have the correct 'this' — the most common modern solution.",
        code: `class Button {
  label = "Click me";

  // BROKEN — 'this' is lost when the method is detached
  handleClickBroken() {
    console.log(this.label);
  }

  // FIX 1: bind in the constructor
  constructor() {
    this.handleClick = this.handleClick.bind(this);
  }
  handleClick() { console.log(this.label); }

  // FIX 2: arrow function field — 'this' is always the instance
  handleClickArrow = () => {
    console.log(this.label); // "Click me"
  };
}

const btn = new Button();
setTimeout(btn.handleClickArrow, 100);  // "Click me" — works
setTimeout(btn.handleClick, 100);       // "Click me" — bound in constructor
setTimeout(btn.handleClickBroken, 100); // undefined — 'this' isn't btn (it's the window in a browser)

const detached = btn.handleClickBroken;
try { detached(); } catch (e) { console.log(e.message); } // Cannot read properties of undefined (reading 'label')`,
      },
    ],
  },
  {
    slug: "destructuring",
    title: "Destructuring",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Destructuring is everywhere in modern JavaScript — it's one of the most-used features in day-to-day code. Use case 1: Pulling specific fields out of an API response without manually accessing each one — const { name, email, role } = await fetchUser(id) is cleaner and more readable than three separate assignments. Use case 2: Writing clean React functional components that extract only the props they need — function Card({ title, description, imageUrl }) makes it immediately obvious what the component expects. Use case 3: Swapping two variables in place without a temporary variable — [a, b] = [b, a]. You'll see destructuring in virtually every modern codebase, and writing code without it is immediately obvious as a gap in knowledge.",
      },
      {
        heading: "Array Destructuring",
        content: "Array destructuring assigns array elements to variables by position. Skip elements with commas. The rest element (...) collects remaining items into a new array. Set default values for missing elements.",
        code: `const [a, b, c] = [1, 2, 3];

// Skip elements
const [first, , third] = [1, 2, 3];

// Rest element
const [head, ...tail] = [1, 2, 3, 4];
console.log(tail); // [2, 3, 4]

// Default values
const [x = 10, y = 20] = [5];
console.log(x, y); // 5 20`,
      },
      {
        heading: "Object Destructuring",
        content: "Object destructuring extracts properties by name. Rename with colon syntax. Default values apply when the property is undefined. A missing property yields undefined unless a default is provided.",
        code: `const user = { name: "Jason", age: 25 };

const { name, age } = user;

// Rename
const { name: fullName } = user;

// Default value
const { country = "Jamaica" } = user;
console.log(country); // "Jamaica"

// Rename + default
const { role: userRole = "guest" } = user;
console.log(userRole); // "guest"`,
      },
      {
        heading: "Nested Destructuring",
        content: "Mirror the object/array structure to destructure nested values. Each level adds another pattern. If an intermediate property is undefined, the entire destructure throws a TypeError (there's nothing to read the inner values from) — guard against this with defaults at the right level.",
        code: `const data = {
  user: { name: "Jason", address: { city: "Kingston" } }
};

const { user: { name, address: { city } } } = data;
console.log(name, city); // "Jason" "Kingston"

// Array inside object
const { scores: [first, second] } = { scores: [90, 85] };
console.log(first, second); // 90 85`,
      },
      {
        heading: "Function Parameter Destructuring",
        content: "Destructure directly in function parameters to make it clear what properties a function uses. This is extremely common with React props and API response objects. Default values work the same way inside parameter destructuring.",
        code: `function greet({ name, role = "member" }) {
  return \`Hello, \${name}! Your role: \${role}.\`;
}

greet({ name: "Jason", role: "admin" });
// "Hello, Jason! Your role: admin."

greet({ name: "Sam" });
// "Hello, Sam! Your role: member."`,
      },
      {
        heading: "Watch Out: Destructuring null or undefined Throws",
        content: "Destructuring works by looking up properties on the value you're destructuring. If that value is null or undefined, JavaScript has nothing to look up properties on — it throws a TypeError immediately. Default values only help if a property is missing (undefined) — they do NOT save you from destructuring null itself (and a property whose value is null keeps null; only undefined triggers the default). Always guard against null/undefined before destructuring from API responses or optional data.",
        code: `// Each of these throws a TypeError:
// const { name } = undefined; // Cannot destructure property 'name' of 'undefined'
// const { name } = null;      // Cannot destructure property 'name' of 'null'

// Default values only apply to missing properties, not null
// const { name = "Unknown" } = null; // still throws!

// Safe guard:
function display(user) {
  if (!user) return "No user";
  const { name, role = "guest" } = user;
  return \`\${name} (\${role})\`;
}`,
      },
    ],
  },
  {
    slug: "error-handling",
    title: "Error Handling",
    sections: [
      {
        heading: "Why should you know this?",
        content: "If you don't handle errors, your application silently breaks or crashes entirely — users see a blank page or a frozen UI with no explanation. Use case 1: Fetching data from an API that might be down — wrap the fetch in try/catch to show a user-friendly error message instead of crashing the whole page. Use case 2: Parsing user-provided JSON input — JSON.parse throws if the input is malformed, so you need to catch it and reject the input gracefully with a helpful message. Use case 3: Running a chain of database operations where any step might fail — you need try/catch or .catch() to roll back changes and report exactly what went wrong. Good error handling is what separates apps that break gracefully from apps that break badly.",
      },
      {
        heading: "try / catch / finally",
        content: "Code in try executes normally. If anything throws, control jumps to catch — the error is the catch parameter. finally always runs whether or not an error occurred, even if there's a return in try or catch. Use finally for cleanup like closing connections.",
        code: `try {
  const data = JSON.parse("invalid");
} catch (err) {
  console.log(err.message);
} finally {
  console.log("always runs");
}

// finally after return
function test() {
  try { return "try"; }
  finally { console.log("runs before return"); }
}`,
      },
      {
        heading: "The Error Object",
        content: "Built-in Errors have a name property (e.g. 'TypeError'), a message, and a stack trace. All built-in error types inherit from Error. You can inspect the name to identify the error type programmatically.",
        code: `try {
  null.property;
} catch (err) {
  console.log(err.name);    // "TypeError"
  console.log(err.message); // "Cannot read properties of null (reading 'property')" — wording varies by browser
  console.log(err instanceof Error); // true
}`,
      },
      {
        heading: "Built-in Error Types",
        content: "TypeError: wrong type (calling non-function, accessing property of null/undefined). ReferenceError: variable not found in scope. RangeError: value out of valid range (e.g. new Array(-1)). SyntaxError: invalid syntax — usually found when the code is parsed, before anything runs (JSON.parse also throws one at runtime on malformed JSON). All inherit from Error.",
        code: `// TypeError
// null.toString();         // TypeError: Cannot read properties of null

// ReferenceError
// console.log(notDefined); // ReferenceError: notDefined is not defined

// RangeError
// new Array(-1);           // RangeError: Invalid array length

// All inherit from Error
const e = new TypeError("bad");
console.log(e instanceof Error);     // true
console.log(e instanceof TypeError); // true`,
      },
      {
        heading: "Custom Errors",
        content: "Extend the Error class to create domain-specific error types. Set the name property so it shows correctly in stack traces. Custom errors work with instanceof, so you can selectively catch specific error types and re-throw unexpected ones.",
        code: `class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

try {
  throw new ValidationError("Required", "email");
} catch (err) {
  if (err instanceof ValidationError) {
    console.log(err.field); // "email"
  } else {
    throw err; // re-throw unexpected errors
  }
}`,
      },
      {
        heading: "Async Error Handling",
        content: "With async/await, use try/catch to handle rejected Promises — it works exactly like synchronous error handling. Without try/catch, the rejection propagates: the async function's own Promise rejects, and if nothing ever catches it the browser logs 'Uncaught (in promise)' and Node.js (v15+) stops the whole process. Don't mix .catch() and try/catch on the same await: the .catch() handles the error first and hands back a value, so your catch block never runs and the code after the await carries on with that value — easy to misread.",
        code: `async function fetchData() {
  try {
    const res = await fetch('/api/data');
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.error("Fetch failed:", err.message);
    return null;
  }
}`,
      },
      {
        heading: "throw Can Throw Any Value — Always Check instanceof",
        content: "throw does not require an Error object — you can throw a string, a number, a plain object, anything. In a catch block, the caught value could be any type at all. Reading .message on a thrown string or number just gives undefined, so your log or error message shows \"undefined\" instead of the real problem (and if someone threw null, reading .message throws a fresh TypeError). The safe pattern: check instanceof Error before accessing Error-specific properties. TypeScript in strict mode (the useUnknownInCatchVariables setting, part of strict) types the catch variable as unknown rather than any, which forces you to narrow the type before using it.",
        code: `// You can throw anything — not just Errors (each throw stops the script, so they are commented out)
// throw "something went wrong";
// throw 404;
// throw { code: "NOT_FOUND", detail: "user missing" };
// throw new Error("standard"); // best practice — always throw Error instances

// In catch — the value could be ANYTHING
try {
  riskyOperation();
} catch (err) {
  // UNSAFE — err might not have .message
  console.log(err.message); // undefined for a string or number; TypeError if null was thrown

  // SAFE — check first
  if (err instanceof Error) {
    console.log(err.message); // only access if it's an Error
    console.log(err.name);    // "Error", "TypeError", etc.
  } else {
    console.log(String(err)); // handle anything else
  }
}`,
      },
    ],
  },
  {
    slug: "execution-flow",
    title: "Execution Flow",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Understanding how JavaScript actually runs your code — the call stack, event loop, and task queues — is what lets you reason about timing and avoid subtle bugs. Use case 1: Debugging why a console.log inside a setTimeout shows an unexpected value — the event loop deferred it, so state had already changed by then. Use case 2: Knowing why a UI update doesn't appear until after a click handler finishes — synchronous code blocks the render, so long-running logic freezes the page. Use case 3: Understanding why Promise callbacks always run after the current synchronous code, even if the Promise was already resolved — microtask queue ordering. Without this knowledge, timing bugs feel like magic and are impossible to reason about.",
      },
      {
        heading: "The Call Stack",
        content: "JavaScript is single-threaded with one call stack. When a function is called, a frame is pushed. When it returns, the frame is popped. If the stack is empty, the event loop can process the next queued task. A stack overflow occurs when too many nested calls fill the stack — usually a function calling itself with no stopping point — and JavaScript throws RangeError: Maximum call stack size exceeded.",
        code: `function a() { b(); }
function b() { c(); }
function c() { console.log("c"); }

a();
// Stack: [a] → [a, b] → [a, b, c] → [a, b] → [a] → []`,
      },
      {
        heading: "The Event Loop",
        content: "The event loop monitors the call stack and task queues. When the call stack is empty, it picks the next task from the queue and pushes it onto the stack. It processes one task at a time. Long-running synchronous code blocks the loop — clicks, timers and screen updates all wait, so the page freezes until it finishes.",
        code: `setTimeout(() => console.log("later"), 0);
console.log("now");

// Output: "now" → "later"
// setTimeout schedules a task; synchronous code runs first`,
      },
      {
        heading: "Microtasks vs Macrotasks",
        content: "Macrotasks (setTimeout, setInterval, I/O events) go in the task queue. Microtasks (Promise callbacks, queueMicrotask) go in the microtask queue. After each macrotask, ALL pending microtasks are drained before the next macrotask runs.",
        code: `console.log("start");

setTimeout(() => console.log("setTimeout"), 0); // macrotask

Promise.resolve()
  .then(() => console.log("promise 1")) // microtask
  .then(() => console.log("promise 2")); // microtask (queued after promise 1)

console.log("end");

// Output: start → end → promise 1 → promise 2 → setTimeout`,
      },
      {
        heading: "Tracing Execution Order",
        content: "To trace execution: (1) run all synchronous code, (2) drain all microtasks (Promises), (3) run the next macrotask, (4) repeat. Microtasks scheduled inside a macrotask run before the next macrotask — not after all macrotasks.",
        code: `console.log("A");

setTimeout(() => {
  console.log("B");
  Promise.resolve().then(() => console.log("C")); // microtask inside macrotask
}, 0);

Promise.resolve().then(() => console.log("D"));

console.log("E");

// Output: A → E → D → B → C`,
      },
    ],
  },
  {
    slug: "generators",
    title: "Generators",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Generators shine when you need to produce values lazily — on demand rather than all at once, without loading everything into memory. Use case 1: Implementing server-side pagination where you fetch the next page only when the user scrolls to the bottom — the generator holds the cursor position between calls. Use case 2: Building an infinite scroll feed that generates item requests on demand, so you're never loading a thousand items when the user only sees twenty. Use case 3: Redux Saga, a popular middleware library for managing side effects in React apps, is built entirely on generators — understanding them is a prerequisite for working with it. Generators also power custom iterators for tree traversal and streaming data processing.",
      },
      {
        heading: "Generator Functions",
        content: "A generator function is defined with function* and returns a generator object when called. The body does not execute immediately — it pauses at each yield and only resumes when .next() is called. Generators implement both the iterator and iterable protocols — they have a .next() method, and they work directly with for...of and spread.",
        code: `function* counter() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = counter();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }`,
      },
      {
        heading: "yield and Two-way Communication",
        content: "yield pauses and returns a value out of the generator. The value passed to .next(value) becomes the result of the yield expression inside the generator. This creates a two-way communication channel between the generator and its consumer.",
        code: `function* dialogue() {
  const name = yield "What is your name?";
  yield \`Hello, \${name}!\`;
}

const gen = dialogue();
console.log(gen.next().value);        // "What is your name?"
console.log(gen.next("Jason").value); // "Hello, Jason!"`,
      },
      {
        heading: "Infinite Sequences",
        content: "Because generators produce values on demand (lazily), they can represent infinite sequences without exhausting memory. Simply stop calling .next() when you have enough values. Never spread one or loop over it with for...of without a break — it would try to collect values forever, hanging the program until it runs out of memory.",
        code: `function* naturals(start = 1) {
  while (true) {
    yield start++;
  }
}

const nums = naturals();
console.log(nums.next().value); // 1
console.log(nums.next().value); // 2
console.log(nums.next().value); // 3`,
      },
      {
        heading: "for...of and yield* Delegation",
        content: "Since generators are iterable, for...of and spread work directly on them (only finite ones — on an infinite generator they never finish). yield* delegates to another iterable, yielding each of its values in turn — useful for composing generators.",
        code: `function* range(start, end) {
  for (let i = start; i <= end; i++) yield i;
}

for (const n of range(1, 3)) {
  console.log(n); // 1, 2, 3
}

function* combined() {
  yield* range(1, 2);
  yield* range(5, 6);
}
console.log([...combined()]); // [1, 2, 5, 6]`,
      },
      {
        heading: "Calling a Generator Doesn't Run It",
        content: "This catches people out every time. When you call a generator function, the body does NOT start executing. You get back a generator object that is paused at the very start. The body only begins running when you call .next() for the first time. Think of a generator like a movie on pause — pressing play (calling .next()) advances it to the next pause point (yield). Each .next() call runs the code up to the next yield, then stops again.",
        code: `function* example() {
  console.log("Step 1"); // doesn't run on creation
  yield "a";
  console.log("Step 2"); // doesn't run until second .next()
  yield "b";
}

const gen = example(); // nothing logged yet

gen.next(); // logs "Step 1", returns { value: "a", done: false }
gen.next(); // logs "Step 2", returns { value: "b", done: false }
gen.next(); // returns { value: undefined, done: true }`,
      },
    ],
  },
  {
    slug: "map-set",
    title: "Map / Set",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Map and Set solve specific problems that plain objects and arrays handle inefficiently or incorrectly. Use case 1: Deduplicating a list of user IDs from analytics events — new Set(ids) gives you a unique collection in one line, and it's faster than filtering an array for large datasets. Use case 2: Building a cache for API responses where the key is a request config object — Map supports object keys while plain objects only support strings and symbols. Use case 3: Implementing a tag system for posts where each tag should appear exactly once and you need fast lookups for 'does this post have this tag?' — Set handles both uniqueness and O(1) membership checks. Use Map when you need a dictionary with non-string keys; use Set when uniqueness is the requirement.",
      },
      {
        heading: "Map vs Object",
        content: "Map is a key-value store where keys can be any type (objects, functions, primitives). Objects only support string/Symbol keys — any other key is converted to a string, so obj[{ id: 1 }] and obj[{ id: 2 }] both become the key \"[object Object]\" and overwrite each other. Map preserves insertion order and has a .size property. Use Map when keys are dynamic, non-string, or when you need to iterate in insertion order.",
        code: `const map = new Map();
map.set("name", "Jason");
map.set(42, "answer");
map.set({ id: 1 }, "user object key");

console.log(map.size);    // 3
console.log(map.get(42)); // "answer"
console.log(map.has("name")); // true
map.delete("name");`,
      },
      {
        heading: "Map Iteration",
        content: "Map has built-in iteration: .keys(), .values(), .entries(). for...of on a Map yields [key, value] pairs. Map does NOT have .map() or .filter() — spread it into an array first to use those.",
        code: `const map = new Map([["a", 1], ["b", 2]]);

for (const [key, value] of map) {
  console.log(key, value); // "a" 1, then "b" 2
}

const values = [...map.values()];  // [1, 2]
const entries = [...map.entries()]; // [["a",1],["b",2]]`,
      },
      {
        heading: "Set Basics",
        content: "Set stores unique values of any type — duplicates are silently ignored. Order of insertion is preserved. .has() is O(1) — about the same speed however big the set is — while Array.includes() may check every item, so Set is much faster for large collections. The most common use: removing duplicates from an array.",
        code: `const set = new Set([1, 2, 2, 3, 3]);
console.log(set.size); // 3

set.add(4).add(5); // chainable
set.has(3);        // true
set.delete(1);

// Remove array duplicates
const unique = [...new Set([1, 1, 2, 3, 3])]; // [1, 2, 3]`,
      },
      {
        heading: "Set Operations",
        content: "Union combines all elements from both sets. Intersection keeps only elements in both. Difference keeps elements in A that are not in B. Newer engines (ES2025: Node 22+, Chrome 122+, Firefox 127+, Safari 17+) have these built in as a.union(b), a.intersection(b) and a.difference(b). On older browsers there are no built-ins, but spread and filter do the job and work everywhere.",
        code: `const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5, 6]);

const union        = new Set([...a, ...b]);
const intersection = new Set([...a].filter(x => b.has(x)));
const difference   = new Set([...a].filter(x => !b.has(x)));

console.log([...union]);        // [1,2,3,4,5,6]
console.log([...intersection]); // [3,4]
console.log([...difference]);   // [1,2]

// ES2025 built-ins give the same results
console.log([...a.intersection(b)]); // [3,4]`,
      },
    ],
  },
  {
    slug: "modules",
    title: "Modules",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Modules are how you split a codebase into maintainable, reusable files — every import statement in a React app is working with the module system. Use case 1: Organizing a project so each component, utility, and constant lives in its own file and other files only import exactly what they need — the foundation of every modern JavaScript project. Use case 2: Tree-shaking — bundlers like Webpack and Vite use static analysis of named exports to remove unused code from the final bundle, directly reducing your app's load time. Use case 3: Code-splitting a React app with React.lazy — dynamic import() tells the bundler to split that module into a separate chunk that only loads when the user navigates to that page. Without understanding modules, you can't work in any modern JavaScript or TypeScript project.",
      },
      {
        heading: "Named Exports",
        content: "Named exports let a module export multiple bindings. Import them by exact name in curly braces. Rename on import with as. Named exports are statically analyzable — bundlers can tree-shake unused ones.",
        code: `// math.js
export const PI = 3.14159;
export function add(a, b) { return a + b; }

// main.js
import { PI, add } from './math.js';
import { add as sum } from './math.js'; // renamed

console.log(PI);    // 3.14159
console.log(sum(1, 2)); // 3`,
      },
      {
        heading: "Default Exports",
        content: "A module can have one default export. Import it without curly braces and with any name. Default and named exports can coexist. Default exports are common for the main class or function a module provides.",
        code: `// user.js
export default class User {
  constructor(name) { this.name = name; }
}
export const VERSION = "1.0";

// main.js — 'User' can be any name you choose
import User, { VERSION } from './user.js';

const u = new User("Jason");
console.log(VERSION); // "1.0"`,
      },
      {
        heading: "Module Evaluation",
        content: "A module is evaluated exactly once — the first time it is imported. All subsequent imports get the same exported bindings. This means modules are singletons. Exported bindings are live — if the module updates a variable internally, importers see the new value.",
        code: `// counter.js
let count = 0;
export function increment() { count++; }
export function getCount() { return count; }

// a.js
import { increment } from './counter.js';
increment();

// b.js — same module instance
import { getCount } from './counter.js';
console.log(getCount()); // 1`,
      },
      {
        heading: "Dynamic Import",
        content: "import() is a function that loads a module asynchronously and returns a Promise. This enables code splitting and lazy loading. It can be called anywhere — not just at the top level — and is what React.lazy uses internally.",
        code: `// Load only when needed
async function loadEditor() {
  const { Editor } = await import('./Editor.js');
  return new Editor();
}

// React.lazy uses dynamic import
const LazyPage = React.lazy(() => import('./Page'));`,
      },
      {
        heading: "Re-exports and Barrel Files",
        content: "A module can re-export bindings from other modules without importing them first. This enables barrel files — an index.ts that collects and re-exports everything from a folder. Consumers import from the folder path instead of deep file paths, and you have one place to control the public API of a folder. Almost every React component library and large codebase uses this pattern. The tradeoff: barrel files can slow down bundlers if overused, since the bundler must process every re-exported module even for a single import.",
        code: `// components/Button.tsx
export function Button() { /* ... */ }

// components/Input.tsx
export function Input() { /* ... */ }

// components/index.ts — the barrel file
export { Button } from './Button';
export { Input } from './Input';
// or re-export everything from a module:
export * from './Card';

// Consumers import from the folder, not individual files
import { Button, Input } from '@/components';
// instead of:
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';`,
      },
    ],
  },
  {
    slug: "spread-rest",
    title: "Spread / Rest",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Spread and rest syntax are core tools for working with arrays, objects, and function arguments cleanly and immutably. Use case 1: Performing immutable state updates in a React reducer — { ...currentState, theme: 'dark' } creates a new object with one field changed, without mutating the original — React needs this because it spots changes by checking whether state is a new object, so mutating the old one leaves the screen un-updated. Use case 2: Merging user settings with defaults where user preferences override the defaults — { ...defaults, ...userPreferences } in one line. Use case 3: Writing variadic utility functions that accept any number of arguments — function log(level, ...messages) collects all messages into an array regardless of how many are passed. Spread and rest appear constantly in React, Redux, and virtually every modern JavaScript codebase.",
      },
      {
        heading: "Spread in Arrays",
        content: "The spread operator (...) expands an iterable into individual elements. Use it to copy arrays, merge arrays, or spread arguments into function calls. Spread performs a shallow copy — nested objects are still references to the same values.",
        code: `const a = [1, 2, 3];
const b = [4, 5, 6];

const copy   = [...a];         // [1, 2, 3]
const merged = [...a, ...b];   // [1, 2, 3, 4, 5, 6]
const extra  = [...a, 0];      // [1, 2, 3, 0]

Math.max(...a); // equivalent to Math.max(1, 2, 3)`,
      },
      {
        heading: "Spread in Objects",
        content: "Object spread copies own enumerable properties. Later properties override earlier ones when keys conflict. This is a shallow copy. Object spread is the standard way to do immutable state updates — create a new object with changed properties.",
        code: `const defaults = { theme: "dark", lang: "en" };
const user     = { name: "Jason", theme: "light" };

const config = { ...defaults, ...user };
// { theme: "light", lang: "en", name: "Jason" }

// Immutable update
const updated = { ...user, theme: "dark" };
// { name: "Jason", theme: "dark" }`,
      },
      {
        heading: "Rest Parameters",
        content: "The rest syntax in function parameters collects remaining arguments into a real Array. It must be the last parameter. Unlike the old arguments object, rest parameters are a proper Array with all Array methods available.",
        code: `function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

function log(level, ...messages) {
  messages.forEach(m => console.log(\`[\${level}] \${m}\`));
}
log("INFO", "starting", "ready");`,
      },
      {
        heading: "Rest in Destructuring",
        content: "Rest also appears in destructuring to collect remaining elements or properties. In array destructuring it gathers leftover elements. In object destructuring it collects remaining enumerable properties not explicitly named.",
        code: `// Array rest
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(rest); // [3, 4, 5]

// Object rest
const { a, b, ...others } = { a: 1, b: 2, c: 3, d: 4 };
console.log(others); // { c: 3, d: 4 }`,
      },
      {
        heading: "The Shallow Copy Trap",
        content: "Spread copies only the top level — nested objects and arrays are not duplicated, they remain the same reference in both the original and the copy. Mutating a nested value through the copy also mutates the original. In React this is a silent bug: editing the copy's nested object also edits the old state, and anything that checks whether that nested object is new (memo, effect dependencies) sees the same object and doesn't update. The fix: spread at every level you are changing, not just the top.",
        code: `const original = { name: "Jason", address: { city: "Kingston" } };
const copy = { ...original };

// Top-level properties are independent copies
copy.name = "Sam";
console.log(original.name); // "Jason" — unaffected

// Nested objects are SHARED references — same object in memory
copy.address.city = "London";
console.log(original.address.city); // "London" — original mutated!

// React state bug: the top level is new, but address is the same object
const newState = { ...original };
newState.address.city = "Paris";
console.log(original.address.city); // "Paris" — old state changed too

// Correct: spread at the level you're changing
const fixed = {
  ...original,
  address: { ...original.address, city: "London" },
};
console.log(fixed.address === original.address); // false — a new address object`,
      },
    ],
  },
  {
    slug: "syntax-compilation",
    title: "Syntax / Compilation",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Understanding scoping, hoisting, and closures is foundational — these are the rules the language runs on, and bugs caused by misunderstanding them are some of the hardest to track down. Use case 1: Debugging the classic loop bug where a var in a setTimeout callback always logs the same final value — block scoping with let fixes it, but only if you understand why. Use case 2: Creating private module state using closures — a makeCounter() factory returns functions that share access to a count variable that nothing outside can touch, a common pattern for encapsulation. Use case 3: Understanding why function declarations can be called before they appear in the file (hoisting) while function expressions cannot — this affects how you structure utility files. This knowledge is what separates 'it works but I don't know why' from actually understanding the language.",
      },
      {
        heading: "var vs let vs const",
        content: "var is function-scoped and hoisted with an initial value of undefined. let and const are block-scoped and are hoisted but NOT initialized — accessing them before declaration throws a ReferenceError (Temporal Dead Zone). const requires initialization and prevents reassignment, but does not make objects immutable.",
        code: `console.log(x); // undefined — var hoisted
var x = 5;

// console.log(y); // ReferenceError — TDZ
let y = 10;

const z = 15;
// z = 20; // TypeError

const obj = { a: 1 };
obj.a = 2; // OK — object content can change`,
      },
      {
        heading: "Hoisting",
        content: "Function declarations are fully hoisted — you can call them before their definition. var declarations are hoisted as undefined. let/const declarations are hoisted but sit in the Temporal Dead Zone (TDZ) until the declaration line is reached. Function expressions are NOT fully hoisted: only the variable is. With var, calling the function before its line gives a TypeError (the variable is still undefined); with let or const it's a ReferenceError (TDZ).",
        code: `greet(); // works — fully hoisted
function greet() { console.log("Hello"); }

console.log(a); // undefined — hoisted as undefined
var a = 1;

// sayHi(); // TypeError — not a function yet
var sayHi = function() { console.log("Hi"); };

// sayBye(); // ReferenceError — let/const are in the TDZ
const sayBye = function() { console.log("Bye"); };`,
      },
      {
        heading: "Closures",
        content: "A closure is a function that retains access to its outer scope's variables even after the outer function has returned. Every function in JavaScript forms a closure. They enable data privacy and factory patterns.",
        code: `function makeCounter() {
  let count = 0;

  return {
    increment() { count++; },
    getCount() { return count; }
  };
}

const counter = makeCounter();
counter.increment();
counter.increment();
console.log(counter.getCount()); // 2
// count is inaccessible from outside`,
      },
      {
        heading: "Block Scope and the Loop Bug",
        content: "let and const are block-scoped — they live only within the {} they're declared in. var leaks out of blocks (but not functions). The classic loop bug: var in a setTimeout callback captures the same variable, while let creates a new binding per iteration.",
        code: `// var leaks from block
for (var i = 0; i < 3; i++) {}
console.log(i); // 3

// Classic bug with var
for (var k = 0; k < 3; k++) {
  setTimeout(() => console.log(k), 0); // 3 3 3
}

// Fixed with let — new binding per iteration
for (let k = 0; k < 3; k++) {
  setTimeout(() => console.log(k), 0); // 0 1 2
}`,
      },
      {
        heading: "Arrow Functions",
        content: "Arrow functions are a shorter way to write a function, and they behave differently from regular functions in three important ways. First: They don't have their own `this` — an arrow function uses the `this` of the code around it, which is why it's the fix for the class method callback problem and why it works correctly inside setTimeout and event listeners. Second: They don't have an `arguments` object — use rest parameters (`...args`) instead. Third: They can't be used as constructors — calling `new` on an arrow function throws a TypeError. One more difference: a single-expression arrow function returns that expression automatically, without the `return` keyword.",
        code: `// Concise syntax — implicit return
const double = x => x * 2;
const add    = (a, b) => a + b;
const getObj = id => ({ id, active: true }); // wrap object literal in ()

// No own 'this' — inherits from surrounding scope
class Timer {
  seconds = 0;

  start() {
    setInterval(() => {
      this.seconds++; // 'this' is the Timer instance — arrow inherits it
    }, 1000);

    setInterval(function() {
      this.seconds++; // BUG — 'this' isn't the Timer (it's the window in a browser),
    }, 1000);         // so the Timer's seconds never changes
  }
}

// No arguments object — use rest instead
const noArgs = (...args) => args; // correct
// const bad = () => arguments;  // ReferenceError at the top level of a module;
//                                  // inside a normal function it would use that function's arguments

// Cannot be a constructor
const Obj = () => {};
new Obj(); // TypeError: Obj is not a constructor`,
      },
      {
        heading: "Truthy and Falsy Values",
        content: "Every value in JavaScript is either truthy or falsy when evaluated in a boolean context — if statements, &&, ||, and ternaries all check truthiness. There are six falsy values you'll meet every day: false, 0, empty string '', null, undefined, and NaN (plus the rarer -0 and 0n, the BigInt zero). Everything else is truthy — including empty arrays [], empty objects {}, and the string '0'. This surprises people who expect arrays and objects to be falsy when empty. Knowing the falsy list is essential for writing correct conditionals.",
        code: `// The six everyday falsy values (-0 and 0n are falsy too)
Boolean(false)     // false
Boolean(0)         // false
Boolean("")        // false
Boolean(null)      // false
Boolean(undefined) // false
Boolean(NaN)       // false

// Everything else is truthy — including "empty" structures
Boolean([])        // true — empty array!
Boolean({})        // true — empty object!
Boolean("0")       // true — non-empty string
Boolean(-1)        // true — any non-zero number

// Common bug: checking if an array has items
const items = [];
if (items) console.log("truthy"); // logs — [] is truthy!
if (items.length) console.log("has items"); // doesn't log — 0 is falsy ✓

// Common bug: 0 as a valid value getting treated as "nothing"
const count = 0;
const display = count || "No items"; // "No items" — 0 is falsy
const display2 = count ?? "No items"; // 0 — ?? only triggers on null/undefined`,
      },
      {
        heading: "Optional Chaining (?.) and Nullish Coalescing (??)",
        content: "Optional chaining (?.) short-circuits and returns undefined instead of throwing when you access a property on null or undefined. It works on property access, method calls, and array indexing. Nullish coalescing (??) returns the right side only when the left is null or undefined — unlike ||, it does NOT trigger on 0, false, or empty string. This distinction matters constantly: use || when any falsy value should trigger a fallback, use ?? when only a missing value should.",
        code: `const user = null;

// Without optional chaining — throws TypeError
// user.address.city; // Cannot read properties of null (reading 'address')

// With optional chaining — returns undefined instead of throwing
user?.address?.city         // undefined
user?.getName?.()           // undefined — method call that may not exist
user?.scores?.[0]           // undefined — array index

// ?? vs || for defaults
const count = 0;
const a = count || 10;  // 10 — 0 is falsy, || triggers
const b = count ?? 10;  // 0  — 0 is not null/undefined, ?? does not trigger

const name = "";
const c = name || "Guest";  // "Guest" — "" is falsy
const d = name ?? "Guest";  // ""      — "" is not null/undefined

// Combined: safe deep access with a fallback
const city = user?.address?.city ?? "Unknown city";`,
      },
      {
        heading: "Short-Circuit Evaluation",
        content: "Logical operators && and || return one of their operands — not necessarily a boolean. && returns the first falsy value it encounters, or the last value if all are truthy. || returns the first truthy value, or the last value if all are falsy. This powers two of the most common React patterns: && for conditional rendering (only render the right side if the left is truthy) and || for default values. One gotcha in React: 0 && <Child /> renders the number 0 on screen because 0 is a valid React node. Use !! to convert to boolean first.",
        code: `// && returns first falsy or last value
"hello" && "world"  // "world" — both truthy, returns last
null && "world"     // null    — first falsy, short-circuits
0 && "world"        // 0       — first falsy, short-circuits

// || returns first truthy or last value
null || "Guest"     // "Guest" — first truthy
"Jason" || "Guest"  // "Jason" — first truthy
null || undefined   // undefined — both falsy, returns last

// React JSX conditional rendering
function Dashboard({ isLoaded, count }) {
  return (
    <div>
      {isLoaded && <Charts />}  {/* renders Charts only when isLoaded */}

      {count && <Badge />}      {/* BUG — renders "0" when count is 0! */}
      {count > 0 && <Badge />}  {/* SAFE — explicit boolean check */}
      {!!count && <Badge />}    {/* also safe — !! converts to boolean */}
    </div>
  );
}`,
      },
    ],
  },
  {
    slug: "tagged-templates",
    title: "Tagged Templates",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Tagged templates are the mechanism behind some of the most popular JavaScript libraries — you're already using them if you use styled-components, GraphQL, or SQL query builders. Use case 1: styled-components — writing component-scoped CSS directly in JavaScript, e.g. const Button = styled.button`color: red;`. The tag function receives the styles and dynamic values, and returns a React component. Use case 2: Safe SQL queries — libraries like Drizzle and Postgres.js use tagged templates to send each interpolated value to the database separately from the SQL text (as a query parameter), so user input can never run as SQL — no SQL injection, and no manual escaping on your part. Use case 3: GraphQL — the gql tag from Apollo and urql parses your query string into an AST that the client can understand. If you've written gql`query { ... }`, you've used a tagged template.",
      },
      {
        heading: "Template Literal Review",
        content: "Template literals use backticks and ${} for interpolation. Any JavaScript expression can be interpolated. They support multi-line strings naturally. The expression result is converted to a string, like String(value) — so a plain object shows up as [object Object] unless it has its own toString().",
        code: `const name = "Jason";
const greeting = \`Hello, \${name}!\`;
const math = \`2 + 2 = \${2 + 2}\`;
const multiLine = \`
  Line 1
  Line 2
\`;`,
      },
      {
        heading: "Tag Functions",
        content: "A tagged template calls a function with the template's parts as arguments. The first argument is an array of the literal text pieces (between interpolations). Remaining arguments are the evaluated interpolated values. The tag function's return value is the result of the entire expression.",
        code: `function tag(strings, ...values) {
  console.log(strings); // ["Hello ", "! You are ", "."]
  console.log(values);  // ["Jason", 25]

  return strings.reduce((result, str, i) => {
    return result + str + (values[i] ?? "");
  }, "");
}

const name = "Jason", age = 25;
const result = tag\`Hello \${name}! You are \${age}.\`;
console.log(result); // "Hello Jason! You are 25."`,
      },
      {
        heading: "The raw Property",
        content: "strings.raw contains the raw string literals before escape processing. \\n appears as the two characters \\ and n, not a newline. String.raw is a built-in tag that returns the raw string — useful for file paths and regular expressions.",
        code: `function showRaw(strings) {
  console.log(strings[0]);     // actual newline character
  console.log(strings.raw[0]); // literal backslash + n
}
showRaw\`line1\\nline2\`;

// String.raw built-in tag
const path = String.raw\`C:\\Users\\Jason\\n\`;
console.log(path); // C:\\Users\\Jason\\n — no actual newline`,
      },
      {
        heading: "Real-world Use Cases",
        content: "Tagged templates power many popular libraries. styled-components uses them for CSS-in-JS. SQL libraries use them to send each value separately from the query text (a parameterised query), so user input can't change the SQL. GraphQL uses them for query strings. The tag function has full control over how values are interpolated.",
        code: `// styled-components pattern
const Button = styled.button\`
  background: \${props => props.primary ? "blue" : "white"};
  color: \${props => props.primary ? "white" : "black"};
\`;

// Safe SQL — userId is sent as a separate parameter, never pasted into the SQL text
const result = await sql\`
  SELECT * FROM users WHERE id = \${userId}
\`;`,
      },
      {
        heading: "Tag Functions Can Return Anything",
        content: "Most tagged template examples return strings, but a tag function can return whatever it wants — an object, an array, a React element, anything. styled-components uses this to return a React component. A SQL tag can return a prepared statement object. The return value of the tag function becomes the value of the entire tagged template expression.",
        code: `// A tag that returns a number (sum of interpolated values)
function sum(strings, ...values) {
  return values.reduce((acc, v) => acc + v, 0);
}

const total = sum\`Items: \${10} and \${20} and \${5}\`;
console.log(total); // 35 — not a string!

// A tag that sanitizes HTML
function safe(strings, ...values) {
  return strings.reduce((result, str, i) => {
    const val = String(values[i] ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;"); // escape all five HTML characters
    return result + str + val;
  }, "");
}`,
      },
    ],
  },
  {
    slug: "weakmap-weakset",
    title: "WeakMap / WeakSet",
    sections: [
      {
        heading: "Why should you know this?",
        content: "WeakMap and WeakSet solve a specific but important problem: associating data with objects without accidentally preventing garbage collection and causing memory leaks. Use case 1: Storing per-instance private data for a class — the WeakMap uses the class instance as the key, so the associated data is automatically cleaned up when the instance is garbage collected. Use case 2: Caching expensive computed results tied to DOM nodes — when the DOM node is removed from the page, the cache entry disappears automatically, preventing the memory leak you'd get with a regular Map. Use case 3: Tracking which nodes have been visited in a graph traversal algorithm — WeakSet holds the visited set without keeping those objects alive longer than the algorithm needs them. These are niche but important for writing memory-safe code in long-running applications.",
      },
      {
        heading: "Weak References and Garbage Collection",
        content: "WeakMap and WeakSet hold weak references to their keys (WeakMap) or values (WeakSet). If the only remaining reference to an object is inside a WeakMap/WeakSet, the garbage collector can reclaim that object — the entry disappears automatically. This prevents memory leaks: data you attach to an object goes away with the object, instead of piling up in memory for as long as the app runs.",
        code: `let obj = { name: "Jason" };
const weak = new WeakMap();
weak.set(obj, "some metadata");

// If obj is dereferenced, the WeakMap entry is eligible for GC
obj = null; // entry may be garbage collected now`,
      },
      {
        heading: "WeakMap vs Map",
        content: "WeakMap keys must be objects (recent engines also accept symbols) — strings and numbers throw a TypeError. WeakMap has no .size property and is not iterable — no .keys(), .values(), .entries(), or forEach. It only has .get(), .set(), .has(), .delete(). These restrictions exist because garbage-collection (GC) timing is non-deterministic: an entry can vanish at any moment, so a size or a list of keys could change between two lines of your code.",
        code: `const wm = new WeakMap();
const key1 = {};
const key2 = {};

wm.set(key1, "value 1");
wm.set(key2, "value 2");

console.log(wm.has(key1)); // true
console.log(wm.get(key1)); // "value 1"
wm.delete(key1);

// wm.size       // undefined — does not exist
// [...wm]       // TypeError — not iterable
// wm.set(1, x)  // TypeError — primitive key`,
      },
      {
        heading: "WeakSet vs Set",
        content: "WeakSet stores objects only (no strings or numbers). Like WeakMap, it has no .size and is not iterable. It only has .add(), .has(), .delete(). WeakSet is useful for tracking whether an object belongs to a group without preventing it from being garbage collected.",
        code: `const processed = new WeakSet();

function process(obj) {
  if (processed.has(obj)) return; // skip if already done
  // ... do work
  processed.add(obj);
}

let item = { id: 1 };
process(item); // processed
process(item); // skipped
item = null;   // item eligible for GC — WeakSet doesn't prevent it`,
      },
      {
        heading: "Common Use Cases",
        content: "WeakMap: storing private data associated with objects (the key is the instance), caching computed results tied to an object's lifetime. WeakSet: tracking which objects have been visited or processed. Both avoid the memory leak risk that Map and Set have when holding object references.",
        code: `// Private data pattern with WeakMap
const _private = new WeakMap();

class Person {
  constructor(name, age) {
    _private.set(this, { name, age });
  }
  getName() {
    return _private.get(this).name;
  }
}

const p = new Person("Jason", 25);
console.log(p.getName()); // "Jason"
// _private data is inaccessible outside the class`,
      },
      {
        heading: "Why Not Just Use a Regular Map?",
        content: "If you use a regular Map to associate metadata with objects, the Map holds a strong reference to those objects. This means the object can never be garbage collected as long as the Map exists — even if nothing else in your code uses it anymore. This is a memory leak. WeakMap avoids this because its references are weak: once the object has no other references, the garbage collector can reclaim it and the WeakMap entry disappears automatically. Use WeakMap whenever you need to tag objects with extra data but don't want to control their lifetime.",
        code: `// Memory leak with regular Map
const cache = new Map();
let element = document.getElementById("btn");
cache.set(element, { clickCount: 0 });
element.remove(); // node taken off the page...
element = null;   // ...and our variable cleared — but cache still holds it!
// The node can't be garbage collected for as long as cache exists

// No memory leak with WeakMap
const safeCache = new WeakMap();
let el = document.getElementById("save-btn"); // a different node
safeCache.set(el, { clickCount: 0 });
el.remove();
el = null; // the node is now eligible for GC — WeakMap won't prevent it`,
      },
    ],
  },
];
