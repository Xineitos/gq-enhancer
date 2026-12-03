import type { PracticeSet } from "./types";

export const javascriptPractice: PracticeSet[] = [
  {
    slug: "async-promises",
    questions: [
      {
        question: "What state does a newly created Promise start in?",
        options: ["fulfilled", "pending", "rejected", "settled"],
        correct: 1,
        explanation: "A Promise always starts in the pending state. It moves to fulfilled when resolve() is called, or rejected when reject() is called. Once settled, the state never changes.",
      },
      {
        question: "Given this code — what is the output order?\n\nsetTimeout(() => console.log('A'), 0);\nPromise.resolve().then(() => console.log('B'));\nconsole.log('C');",
        options: ["C → A → B", "A → B → C", "C → B → A", "B → C → A"],
        correct: 2,
        explanation: "Synchronous code runs first (C), then all microtasks (Promise .then) are drained (B), then macrotasks (setTimeout) run (A).",
      },
      {
        question: "What does an async function always return, regardless of what you write in the return statement?",
        options: ["The return value directly", "A Promise", "undefined", "An object"],
        correct: 1,
        explanation: "Async functions always wrap their return value in a Promise. Even `return 42` becomes `Promise.resolve(42)` from the caller's perspective.",
      },
      {
        question: "If Promise.resolve() resolves immediately, does .then() run synchronously?",
        options: ["Yes — it's already resolved so it runs right away", "No — .then() is always scheduled as a microtask and runs after current sync code", "Only if you use await", "It depends on the runtime"],
        correct: 1,
        explanation: "Even when a Promise is already resolved, .then() callbacks are always scheduled as microtasks. They never run synchronously inline — this is a deliberate design guarantee.",
      },
    ],
  },
  {
    slug: "classes",
    questions: [
      {
        question: "What must you call before using `this` in a subclass constructor?",
        options: ["this.init()", "parent()", "super()", "base()"],
        correct: 2,
        explanation: "super() calls the parent class constructor and must be invoked before you access `this` in a derived class. Skipping it throws a ReferenceError.",
      },
      {
        question: "What does the # prefix do to a class field?",
        options: ["Makes it static", "Makes it readonly", "Makes it private", "Makes it abstract"],
        correct: 2,
        explanation: "Fields prefixed with # are private to the class. Accessing them from outside throws a SyntaxError — not just a runtime error.",
      },
      {
        question: "How do you call a static method defined on a class?",
        options: ["On an instance: obj.method()", "On the class itself: MyClass.method()", "Either way works", "Using new MyClass().method()"],
        correct: 1,
        explanation: "Static methods belong to the class, not to instances. Calling them on an instance throws a TypeError.",
      },
      {
        question: "What is a JavaScript class syntactically?",
        options: ["A new type system added in ES6", "Syntactic sugar over prototype-based inheritance", "A compiled construct that runs differently", "A module with a single export"],
        correct: 1,
        explanation: "Classes are syntactic sugar over prototype-based inheritance. Under the hood, the same prototype chain is used — the syntax is just cleaner and more familiar.",
      },
    ],
  },
  {
    slug: "destructuring",
    questions: [
      {
        question: "What happens when you try to destructure null?",
        options: ["All variables get undefined", "Nothing — it's silently ignored", "A TypeError is thrown", "An empty object is used instead"],
        correct: 2,
        explanation: "Destructuring tries to access properties on the value. null and undefined have no properties, so JavaScript throws a TypeError immediately.",
      },
      {
        question: "When does a destructuring default value apply?",
        options: ["When the value is null", "When the value is false or 0", "When the value is undefined", "Any time the value is falsy"],
        correct: 2,
        explanation: "Default values only apply when the property is undefined (missing). null, 0, false, and '' are all present values — the default is not used for them.",
      },
      {
        question: "How do you rename a destructured property — for example, extracting `name` as `fullName`?",
        options: ["const { name = fullName } = obj", "const { fullName } = obj", "const { name: fullName } = obj", "const { name as fullName } = obj"],
        correct: 2,
        explanation: "Use colon syntax: { originalName: newVariableName }. The = sign is for defaults, not renaming. The as keyword doesn't exist in destructuring.",
      },
      {
        question: "What does the rest element (...rest) collect in array destructuring?",
        options: ["The first element of the array", "A shallow copy of the entire array", "The remaining elements after those explicitly named", "Only undefined values"],
        correct: 2,
        explanation: "...rest collects all remaining array elements (after those explicitly destructured) into a new array. It must always be the last element in the pattern.",
      },
    ],
  },
  {
    slug: "error-handling",
    questions: [
      {
        question: "Does `finally` run if the `try` block throws an error?",
        options: ["No — catch runs instead of finally", "No — only on success", "Yes, it always runs regardless of outcome", "Only if you re-throw in catch"],
        correct: 2,
        explanation: "finally always runs — whether try succeeded, threw, or even returned. It even runs if try or catch contains a return statement.",
      },
      {
        question: "What error type is thrown when you access a property on null?",
        options: ["ReferenceError", "SyntaxError", "TypeError", "RangeError"],
        correct: 2,
        explanation: "Accessing a property on null or undefined is a type mismatch — you're trying to do something to a value that doesn't support it. That's a TypeError.",
      },
      {
        question: "What error type is thrown when you reference an undeclared variable?",
        options: ["TypeError", "NameError", "ReferenceError", "ValueError"],
        correct: 2,
        explanation: "A ReferenceError means JavaScript tried to look up a name in scope and couldn't find it. This covers undeclared variables and accessing let/const in the TDZ.",
      },
      {
        question: "How do you handle errors from a rejected Promise when using async/await?",
        options: [".catch() chained to the await expression", "An error event listener", "try/catch around the await expression", "The rejected parameter"],
        correct: 2,
        explanation: "With async/await, use try/catch just like synchronous code. When an awaited Promise rejects, it throws, and catch intercepts it.",
      },
    ],
  },
  {
    slug: "execution-flow",
    questions: [
      {
        question: "In what order does the JavaScript event loop process work?",
        options: ["Macrotasks → microtasks → sync", "Sync → macrotasks → microtasks", "Sync → microtasks → macrotasks", "Random — it depends on timing"],
        correct: 2,
        explanation: "Synchronous code runs first (draining the call stack), then all pending microtasks (Promises) are drained, then one macrotask (setTimeout) is processed, then microtasks again, and so on.",
      },
      {
        question: "Promise callbacks belong to which queue?",
        options: ["Macrotask queue", "Call stack", "Microtask queue", "Event queue"],
        correct: 2,
        explanation: "Promise .then() callbacks are microtasks. They run after current synchronous code finishes but before any macrotasks (like setTimeout) are processed.",
      },
      {
        question: "What happens to other work while long synchronous code is running?",
        options: ["It runs in parallel on another thread", "It has no effect on other work", "Everything else is blocked — nothing can run until the sync code finishes", "React handles it in the background"],
        correct: 2,
        explanation: "JavaScript is single-threaded. While synchronous code runs, no events fire, no callbacks execute, no animations update. Long sync operations cause visible UI freezes.",
      },
      {
        question: "After a macrotask completes, what does the event loop do before picking the next macrotask?",
        options: ["Runs the next macrotask immediately", "Drains all pending microtasks first", "Waits for a render frame", "Checks for new events"],
        correct: 1,
        explanation: "After every macrotask, the event loop drains the entire microtask queue before picking the next macrotask. Microtasks scheduled inside a macrotask also run before the next macrotask.",
      },
    ],
  },
  {
    slug: "generators",
    questions: [
      {
        question: "What happens immediately when you call a generator function?",
        options: ["The function body starts executing", "A generator object is returned and the body does NOT run", "The first yield expression runs", "An error is thrown because you need new"],
        correct: 1,
        explanation: "Calling a generator function returns a generator object but does NOT execute the body. The body only starts running when you call .next() for the first time.",
      },
      {
        question: "What does `yield` do inside a generator function?",
        options: ["Returns a value and ends the generator", "Throws the value as an error", "Pauses execution and returns a value to the .next() caller", "Continues to the next yield automatically"],
        correct: 2,
        explanation: "yield pauses the generator and returns a value to whoever called .next(). The generator resumes from that exact point on the next .next() call.",
      },
      {
        question: "What shape does .next() always return?",
        options: ["Just the yielded value", "An object with value and done properties", "A Promise", "An array [value, done]"],
        correct: 1,
        explanation: ".next() always returns { value: <yielded value>, done: <boolean> }. done is false while there are more yields remaining, and true once the generator finishes.",
      },
      {
        question: "Why can generators represent infinite sequences without exhausting memory?",
        options: ["They compress values automatically", "They run on a background thread", "Values are produced lazily — only when .next() is called", "They automatically stop when memory gets low"],
        correct: 2,
        explanation: "Generators produce values on demand. An infinite while(true) loop in a generator won't exhaust memory because it only advances when .next() is called — the caller decides when to stop.",
      },
    ],
  },
  {
    slug: "map-set",
    questions: [
      {
        question: "What types of values can Map use as keys?",
        options: ["Strings and numbers only", "Strings, numbers, and Symbols only", "Any value — including objects, functions, and primitives", "Only serializable values"],
        correct: 2,
        explanation: "Map keys can be any type — objects, functions, arrays, primitives. This is unlike plain objects, which only support string/Symbol keys.",
      },
      {
        question: "What does Set do when you try to add a duplicate value?",
        options: ["Throws an error", "Keeps both values", "Silently ignores the duplicate — the Set is unchanged", "Replaces the existing value"],
        correct: 2,
        explanation: "Set only stores unique values. .add() with an already-existing value is silently ignored. The Set stays exactly as it was.",
      },
      {
        question: "Which of these correctly removes duplicates from an array?",
        options: ["array.filter(unique)", "[...new Set(array)]", "array.dedupe()", "Array.unique(array)"],
        correct: 1,
        explanation: "new Set(array) removes duplicates (Set only keeps unique values). Spreading it back ([...]) converts it back to an array. .filter(unique) and the others don't exist.",
      },
      {
        question: "How is Set.has() faster than Array.includes() for large collections?",
        options: ["Set is compiled differently", ".has() is O(1) — constant time — while .includes() is O(n) — it scans linearly", "Set uses parallelism", "They're the same speed"],
        correct: 1,
        explanation: "Set uses hash-based lookup, so .has() runs in constant time regardless of size. Array.includes() scans from start to end, getting slower as the array grows.",
      },
    ],
  },
  {
    slug: "modules",
    questions: [
      {
        question: "If module A and module B both import from module C, how many times does module C's code run?",
        options: ["Twice — once per import", "Once per file that imports it", "Once total — modules are singletons", "Every time the module is imported"],
        correct: 2,
        explanation: "Modules are evaluated exactly once. After the first import, the exports are cached. All subsequent imports get the same cached exports without re-running the module code.",
      },
      {
        question: "What does dynamic import() return?",
        options: ["The module directly", "A Promise that resolves to the module", "undefined until the module loads", "A callback"],
        correct: 1,
        explanation: "Dynamic import() is async and returns a Promise. This is what enables code splitting and lazy loading — the module is fetched and evaluated on demand.",
      },
      {
        question: "How many default exports can a single module have?",
        options: ["Unlimited", "Two — one for class, one for function", "Exactly one", "None — default exports are deprecated"],
        correct: 2,
        explanation: "A module can have at most one default export. It can have any number of named exports alongside that one default.",
      },
      {
        question: "Named exports must be imported using what syntax?",
        options: ["import name from '...'", "import * from '...'", "import { name } from '...'", "require(name)"],
        correct: 2,
        explanation: "Named exports use curly brace syntax: import { name } from '...'. Without braces, you're importing the default export. import * brings everything in as a namespace object.",
      },
    ],
  },
  {
    slug: "spread-rest",
    questions: [
      {
        question: "Where must the rest parameter (...args) appear in a function signature?",
        options: ["First", "Anywhere", "Last", "Second"],
        correct: 2,
        explanation: "The rest parameter must always be last because it collects all remaining arguments. Having parameters after it would be impossible to satisfy.",
      },
      {
        question: "When two objects are spread and share a key, which value wins?",
        options: ["The first (leftmost) one", "They're merged into an array", "The last (rightmost) one", "A TypeError is thrown"],
        correct: 2,
        explanation: "Properties spread later override earlier ones. { ...defaults, ...overrides } means overrides takes precedence — this is the standard pattern for immutable updates.",
      },
      {
        question: "Object spread performs what kind of copy?",
        options: ["A deep clone of all nested objects", "A reference copy — same object", "A shallow copy of own enumerable properties", "No copy — it modifies the original"],
        correct: 2,
        explanation: "Object spread copies own enumerable properties one level deep. Nested objects are still references to the same values — a deep clone requires other approaches (structuredClone, etc.).",
      },
      {
        question: "What is the core difference between spread (...) and rest (...) syntax?",
        options: ["They're completely different operators", "Spread expands a value into multiple elements; rest collects multiple elements into one", "Rest is for arrays only, spread for objects only", "Spread works in function calls; rest works everywhere else"],
        correct: 1,
        explanation: "Same syntax, opposite meanings. In a function call or array/object literal, ... spreads values out. In a function parameter list or destructuring pattern, ... collects remaining values into one.",
      },
    ],
  },
  {
    slug: "syntax-compilation",
    questions: [
      {
        question: "What does `const` prevent?",
        options: ["Mutation of the value's contents", "Reassignment of the variable binding", "Both reassignment and mutation", "Use before declaration"],
        correct: 1,
        explanation: "const prevents reassigning the variable to a new value, but the value itself can still be mutated. A const object can have its properties changed — only the binding is locked.",
      },
      {
        question: "What is the Temporal Dead Zone (TDZ)?",
        options: ["The time between renders in React", "The window between a let/const declaration entering scope and reaching its initialization line — accessing it here throws a ReferenceError", "The period before a module loads", "A garbage collection phase"],
        correct: 1,
        explanation: "let and const are hoisted but not initialized. The TDZ is the gap between the start of their block scope and the actual declaration line. Accessing in this window throws ReferenceError.",
      },
      {
        question: "Why does using var in a for loop closure print the same final value each time?",
        options: ["Closures don't work in loops", "var creates a new binding per iteration", "var is function-scoped — all iterations share the same variable reference", "setTimeout delays execution"],
        correct: 2,
        explanation: "var is function-scoped, not block-scoped. All loop iterations share the same var variable. When closures run later, they all read the same variable — which is at its final value. let gives a new binding per iteration.",
      },
      {
        question: "Function declarations are hoisted how?",
        options: ["They are not hoisted at all", "Only the name is hoisted as undefined", "The entire function (name + body) is fully hoisted — callable before its definition", "Same as var — name only"],
        correct: 2,
        explanation: "Function declarations are fully hoisted. Both name and body are available before the declaration line. This is unlike function expressions assigned to var, which are only hoisted as undefined.",
      },
    ],
  },
  {
    slug: "tagged-templates",
    questions: [
      {
        question: "What is the first argument passed to a tag function?",
        options: ["The first interpolated value", "An array of the static string parts between the interpolations", "The entire template string as one string", "A template object with a raw property"],
        correct: 1,
        explanation: "The first argument is an array of the string literals (the parts between ${}). The interpolated values come as the remaining arguments, typically collected with rest (...values).",
      },
      {
        question: "Can a tag function return something other than a string?",
        options: ["No — it must return a string", "Yes — it can return any value", "Only if the template has no interpolations", "Only numbers or strings"],
        correct: 1,
        explanation: "A tag function can return anything — a string, number, React element, SQL query object, etc. styled-components uses this to return a React component from a tagged template.",
      },
      {
        question: "What does `strings.raw` provide inside a tag function?",
        options: ["The strings with HTML entities escaped", "The strings after escape sequences are processed", "The raw strings before escape processing — \\n stays as backslash + n", "A regex-safe version"],
        correct: 2,
        explanation: "strings.raw gives you the string exactly as written, without processing escape sequences. String.raw is a built-in tag that uses this to return paths and regex patterns without interpreting backslashes.",
      },
      {
        question: "Which library is a well-known real-world user of tagged templates?",
        options: ["Lodash", "Redux", "styled-components", "React Router"],
        correct: 2,
        explanation: "styled-components uses tagged template literals to write CSS inside JavaScript. The tag function processes the CSS and prop-based interpolations to generate scoped class names.",
      },
    ],
  },
  {
    slug: "weakmap-weakset",
    questions: [
      {
        question: "What type of values can WeakMap use as keys?",
        options: ["Any value", "Only primitives (strings, numbers)", "Only objects", "Strings and objects"],
        correct: 2,
        explanation: "WeakMap keys must be objects. Primitives can't be used because the 'weak reference' mechanism only works with objects in the garbage collector.",
      },
      {
        question: "If a WeakMap holds the only remaining reference to an object key, what can happen?",
        options: ["Nothing — WeakMap keeps it alive permanently", "The entry is automatically eligible for garbage collection", "An error is thrown when the object is dereferenced", "The entry is moved to a regular Map"],
        correct: 1,
        explanation: "That's the point of 'weak' references. If the only reference to an object is inside a WeakMap, the garbage collector can reclaim that object and the WeakMap entry disappears.",
      },
      {
        question: "Which of these does WeakMap NOT have?",
        options: [".get()", ".set()", ".size", ".has()"],
        correct: 2,
        explanation: "WeakMap has no .size property and is not iterable (no .keys(), .values(), forEach). Since GC can happen at any time, the number of entries is non-deterministic.",
      },
      {
        question: "Using a regular Map to associate metadata with DOM elements can cause what problem?",
        options: ["Key collisions", "Slower lookups", "Memory leaks — the Map holds a strong reference preventing GC of removed elements", "TypeError on non-string keys"],
        correct: 2,
        explanation: "A regular Map holds strong references to its keys. If you use a DOM element as a key, the Map prevents it from being garbage collected even after it's removed from the DOM. WeakMap avoids this.",
      },
    ],
  },
];
