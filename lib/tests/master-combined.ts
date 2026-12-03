import type { MasterTestSet } from "./types";

export const combinedMasterTest: MasterTestSet = {
  subject: "combined",
  variants: [
    // ── VARIANT 1 ──────────────────────────────────────────────────────────
    [
      // JS ─ async-promises
      {
        question: "What is logged?",
        code: `const p = new Promise((resolve) => {
  resolve(1);
  resolve(2);
});
p.then(v => console.log(v));`,
        options: ["1", "2", "1 then 2", "undefined"],
        correct: 0,
        explanation: "A Promise can only be resolved once. The second resolve(2) is silently ignored.",
        reviewSlug: "async-promises",
      },
      {
        question: "What does Promise.allSettled log here?",
        code: `Promise.allSettled([
  Promise.resolve('ok'),
  Promise.reject('err'),
]).then(r => console.log(r[1].status));`,
        options: ["'fulfilled'", "'rejected'", "undefined", "throws an error"],
        correct: 1,
        explanation: "Promise.allSettled never rejects. Each result object has a status of 'fulfilled' or 'rejected'.",
        reviewSlug: "async-promises",
      },
      // JS ─ classes
      {
        question: "What is logged?",
        code: `class Animal {
  constructor(name) { this.name = name; }
  speak() { return \`\${this.name} speaks\`; }
}
class Dog extends Animal {
  speak() { return super.speak() + ' (woof)'; }
}
console.log(new Dog('Rex').speak());`,
        options: ["'Rex speaks (woof)'", "'undefined speaks (woof)'", "'Animal speaks (woof)'", "TypeError"],
        correct: 0,
        explanation: "super.speak() calls the parent method with the current instance's this, so name is 'Rex'.",
        reviewSlug: "classes",
      },
      {
        question: "What is logged?",
        code: `class Counter {
  #count = 0;
  increment() { this.#count++; }
  get value() { return this.#count; }
}
const c = new Counter();
c.increment(); c.increment();
console.log(c.value);`,
        options: ["0", "1", "2", "undefined"],
        correct: 2,
        explanation: "Private fields (#count) are instance-specific. Two increments bring it to 2.",
        reviewSlug: "classes",
      },
      // JS ─ destructuring
      {
        question: "What is logged?",
        code: `const { a: x = 10, b: y = 20 } = { a: 1 };
console.log(x, y);`,
        options: ["'1 20'", "'10 20'", "'1 undefined'", "'undefined undefined'"],
        correct: 0,
        explanation: "a is renamed to x and has value 1 (default unused). b is absent so y gets default 20.",
        reviewSlug: "destructuring",
      },
      // JS ─ error-handling
      {
        question: "What is logged?",
        code: `function riskyOp() {
  try {
    throw new Error('fail');
  } finally {
    return 'cleaned up';
  }
}
console.log(riskyOp());`,
        options: ["'fail'", "'cleaned up'", "undefined", "throws Error"],
        correct: 1,
        explanation: "A return in finally overrides any thrown error. The function returns 'cleaned up'.",
        reviewSlug: "error-handling",
      },
      // JS ─ execution-flow
      {
        question: "What is logged?",
        code: `console.log(typeof undeclaredVar);`,
        options: ["undefined", "'undefined'", "ReferenceError", "null"],
        correct: 1,
        explanation: "typeof on an undeclared variable returns the string 'undefined' — it doesn't throw.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is logged?",
        code: `let x = 1;
{
  let x = 2;
  console.log(x);
}
console.log(x);`,
        options: ["'2 2'", "'2 1'", "'1 1'", "ReferenceError"],
        correct: 1,
        explanation: "let is block-scoped. Inside the block x is 2; outside the block x is still 1.",
        reviewSlug: "execution-flow",
      },
      // JS ─ generators
      {
        question: "What three values are logged?",
        code: `function* gen() {
  yield 1;
  yield 2;
  return 3;
}
const g = gen();
console.log(g.next().value);
console.log(g.next().done);
console.log(g.next().value);`,
        options: ["1 false 3", "1 true 3", "1 false undefined", "undefined false 3"],
        correct: 0,
        explanation: "First next() yields 1 (done:false). Second yields 2 (done:false). Third hits return 3 (done:true, value:3).",
        reviewSlug: "generators",
      },
      // JS ─ map-set
      {
        question: "What is logged?",
        code: `const map = new Map();
const key = { id: 1 };
map.set(key, 'value');
console.log(map.get({ id: 1 }));`,
        options: ["'value'", "undefined", "null", "TypeError"],
        correct: 1,
        explanation: "Map uses reference equality for object keys. A new { id:1 } literal is a different reference.",
        reviewSlug: "map-set",
      },
      // JS ─ modules
      {
        question: "What is logged?",
        code: `// util.js
export let count = 0;
export function increment() { count++; }

// main.js
import { count, increment } from './util.js';
increment();
console.log(count);`,
        options: ["0", "1", "undefined", "ReferenceError"],
        correct: 1,
        explanation: "ES module exports are live bindings. increment() modifies the exported count, so the import reflects 1.",
        reviewSlug: "modules",
      },
      // JS ─ spread-rest
      {
        question: "What is logged?",
        code: `function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
const args = [1, 2, 3];
console.log(sum(...args, 4));`,
        options: ["6", "10", "NaN", "TypeError"],
        correct: 1,
        explanation: "Spread expands [1,2,3] and 4 appends, giving sum(1,2,3,4) = 10.",
        reviewSlug: "spread-rest",
      },
      // JS ─ syntax-compilation
      {
        question: "What does Babel do with optional chaining for older environments?",
        code: `const val = obj?.nested?.value;`,
        options: [
          "Throws if obj is undefined",
          "Transpiles to nested null/undefined conditional checks",
          "Leaves it unchanged since all browsers support it",
          "Converts it to a try/catch block",
        ],
        correct: 1,
        explanation: "Babel transpiles optional chaining into equivalent null/undefined guards for environments that don't support it.",
        reviewSlug: "syntax-compilation",
      },
      // JS ─ tagged-templates
      {
        question: "What is logged?",
        code: `function tag(strings) {
  return strings.raw[0];
}
console.log(tag\`Hello\\nWorld\`);`,
        options: ["'Hello\\nWorld'", "'Hello↵World'", "'Hello\\\\nWorld'", "undefined"],
        correct: 0,
        explanation: "strings.raw gives the raw source string. The \\n escape is preserved as literal backslash-n, not a newline.",
        reviewSlug: "tagged-templates",
      },
      // JS ─ weakmap-weakset
      {
        question: "Which statement about WeakMap is correct?",
        options: [
          "WeakMap keys can be primitive values",
          "WeakMap is iterable with for...of",
          "WeakMap keys are held weakly and can be garbage collected",
          "WeakMap has a .size property",
        ],
        correct: 2,
        explanation: "WeakMap keys must be objects and are weakly held — no size, no iteration, GC-friendly.",
        reviewSlug: "weakmap-weakset",
      },
      // React ─ component-identity
      {
        question: "What happens when this component's key changes?",
        code: `<UserCard key={isAdmin ? 'admin' : 'user'} />`,
        options: [
          "The component re-renders with new props",
          "React preserves state and updates props only",
          "React unmounts the old component and mounts a fresh one",
          "An error is thrown",
        ],
        correct: 2,
        explanation: "Changing a key signals a different identity to React. It unmounts the old instance (state destroyed) and mounts a new one.",
        reviewSlug: "component-identity",
      },
      // React ─ rendering-tracing
      {
        question: "How many re-renders happen when the button is clicked?",
        code: `function Counter() {
  const [n, setN] = useState(0);
  return (
    <button onClick={() => { setN(1); setN(1); }}>
      {n}
    </button>
  );
}`,
        options: ["0", "1", "2", "3"],
        correct: 1,
        explanation: "React batches state updates in event handlers. Both setN(1) calls use the same value; at most one re-render occurs.",
        reviewSlug: "rendering-tracing",
      },
      // React ─ custom-hooks
      {
        question: "Why must custom hooks start with 'use'?",
        options: [
          "React requires it at runtime or throws",
          "It allows the eslint-plugin-react-hooks linter to enforce hook rules inside them",
          "It prevents the hook from being used in class components",
          "It enables automatic memoization",
        ],
        correct: 1,
        explanation: "The 'use' prefix is a convention that the React hooks linter uses to detect and enforce hook rules (no conditional calls, etc.).",
        reviewSlug: "custom-hooks",
      },
      // React ─ event-handling
      {
        question: "What is logged when the button is clicked?",
        code: `function App() {
  function handleClick(e) {
    console.log(e.target.tagName);
  }
  return <div onClick={handleClick}><button>Click</button></div>;
}`,
        options: ["'DIV'", "'BUTTON'", "null", "undefined"],
        correct: 1,
        explanation: "e.target is the element that triggered the event (the button). e.currentTarget would be the div.",
        reviewSlug: "event-handling",
      },
      // React ─ use-callback
      {
        question: "When does useCallback actually prevent a child re-render?",
        options: [
          "Whenever the dependency array is empty",
          "Only when the child is wrapped in React.memo",
          "Always — useCallback always prevents re-renders",
          "When the callback has no arguments",
        ],
        correct: 1,
        explanation: "useCallback returns a stable reference when deps are unchanged, but the child must use React.memo to bail out when props haven't changed.",
        reviewSlug: "use-callback",
      },
      // React ─ error-boundaries
      {
        question: "What can Error Boundaries NOT catch?",
        options: [
          "Errors in render methods",
          "Errors in lifecycle methods",
          "Errors in event handlers",
          "Errors in child constructors",
        ],
        correct: 2,
        explanation: "Error Boundaries don't catch event handler errors — those happen outside React's render cycle. Use try/catch inside event handlers.",
        reviewSlug: "error-boundaries",
      },
      // React ─ suspense
      {
        question: "What does React render while a lazy component loads?",
        code: `<Suspense fallback={<Spinner />}>
  <LazyComponent />
</Suspense>`,
        options: ["null", "<Spinner />", "An empty div", "It throws until loaded"],
        correct: 1,
        explanation: "While the lazy component's bundle is pending, React renders the fallback — <Spinner /> here.",
        reviewSlug: "suspense",
      },
      // React ─ use-effect
      {
        question: "When does the cleanup function run?",
        code: `useEffect(() => {
  const id = setInterval(() => tick(), 1000);
  return () => clearInterval(id);
}, []);`,
        options: [
          "Before the initial render",
          "After every render including the first",
          "Before the next effect fires, or on unmount",
          "Synchronously during render",
        ],
        correct: 2,
        explanation: "The cleanup returned from useEffect runs just before the next effect execution or when the component unmounts.",
        reviewSlug: "use-effect",
      },
      // React ─ functional-state
      {
        question: "What is the final count after clicking once?",
        code: `function App() {
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(c => c + 1);
    setCount(c => c + 1);
  }
  return <button onClick={handleClick}>{count}</button>;
}`,
        options: ["0", "1", "2", "undefined"],
        correct: 2,
        explanation: "Functional updates chain on the latest queued state. 0→1→2, so count ends up 2.",
        reviewSlug: "functional-state",
      },
      // React ─ key-remounting
      {
        question: "Why should you avoid using array index as key in dynamic lists?",
        options: [
          "Index keys cause syntax errors",
          "Index keys cause React to log performance warnings",
          "Reordering items with index keys can assign wrong state to components",
          "Index keys are not valid in React",
        ],
        correct: 2,
        explanation: "If items reorder or are deleted, the index-to-item mapping shifts, causing React to associate stale state with the wrong components.",
        reviewSlug: "key-remounting",
      },
      // React ─ render-effect-order
      {
        question: "What is the correct mount order?",
        options: [
          "useLayoutEffect → render → useEffect",
          "render → useLayoutEffect → useEffect",
          "useEffect → render → useLayoutEffect",
          "render → useEffect → useLayoutEffect",
        ],
        correct: 1,
        explanation: "React renders, commits to DOM, then fires useLayoutEffect (synchronously), then useEffect (after paint).",
        reviewSlug: "render-effect-order",
      },
      // React ─ context-providers
      {
        question: "What is logged?",
        code: `const ThemeCtx = createContext('light');
function App() {
  return (
    <ThemeCtx.Provider value="dark">
      <Child />
    </ThemeCtx.Provider>
  );
}
function Child() {
  const t = useContext(ThemeCtx);
  console.log(t);
  return null;
}`,
        options: ["'light'", "'dark'", "undefined", "null"],
        correct: 1,
        explanation: "useContext reads the nearest Provider's value. The Provider sets 'dark', so the default 'light' is ignored.",
        reviewSlug: "context-providers",
      },
      // JS ─ destructuring (additional)
      {
        question: "What is logged?",
        code: `const { a: { b } } = { a: { b: 42 } };
console.log(b);`,
        options: ["42", "undefined", "{ b: 42 }", "TypeError"],
        correct: 0,
        explanation: "Nested destructuring: a is an object, b is extracted from it. b = 42.",
        reviewSlug: "destructuring",
      },
      // JS ─ error-handling (additional)
      {
        question: "What is logged?",
        code: `function parse(str) {
  try {
    return JSON.parse(str);
  } catch {
    throw new SyntaxError('Invalid input');
  }
}
try {
  parse('bad json');
} catch (e) {
  console.log(e instanceof SyntaxError);
}`,
        options: ["true", "false", "undefined", "TypeError"],
        correct: 0,
        explanation: "parse throws a SyntaxError. The outer catch catches it; e instanceof SyntaxError is true.",
        reviewSlug: "error-handling",
      },
      // JS ─ generators (additional)
      {
        question: "What is logged?",
        code: `function* inner() { yield 'a'; yield 'b'; }
function* outer() { yield* inner(); yield 'c'; }
console.log([...outer()].join(','));`,
        options: ["'a,b,c'", "'a,b'", "'c'", "'a,c'"],
        correct: 0,
        explanation: "yield* delegates to another iterable. outer yields 'a', 'b' from inner then 'c' itself.",
        reviewSlug: "generators",
      },
      // JS ─ map-set (additional)
      {
        question: "What is logged?",
        code: `const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);
const union = new Set([...a, ...b]);
console.log(union.size);`,
        options: ["6", "4", "3", "2"],
        correct: 1,
        explanation: "Spreading both Sets into a new Set deduplicates. Union of {1,2,3} and {2,3,4} is {1,2,3,4} — size 4.",
        reviewSlug: "map-set",
      },
      // JS ─ modules (additional)
      {
        question: "What does `import * as utils from './utils.js'` produce?",
        options: [
          "An array of all exports",
          "The default export only",
          "A namespace object with all named exports as properties",
          "A copy of the module file contents as a string",
        ],
        correct: 2,
        explanation: "import * as creates a module namespace object. Each named export becomes a property on that object.",
        reviewSlug: "modules",
      },
      // JS ─ spread-rest (additional)
      {
        question: "What is logged?",
        code: `const [head, ...tail] = [1, 2, 3, 4];
console.log(tail);`,
        options: ["[2,3,4]", "[1,2,3]", "[1]", "undefined"],
        correct: 0,
        explanation: "head captures 1, rest syntax collects the remaining elements [2,3,4] into tail.",
        reviewSlug: "spread-rest",
      },
      // React ─ component-identity (additional)
      {
        question: "What is the problem with this pattern?",
        code: `function Outer() {
  function Inner() { return <span>hi</span>; }
  return <Inner />;
}`,
        options: [
          "Inner cannot access Outer's scope",
          "A new Inner type is created each render, so React unmounts and remounts Inner every time Outer re-renders",
          "Inner must be defined outside any component",
          "Arrow function components can't be nested",
        ],
        correct: 1,
        explanation: "Every render creates a new Inner function reference. React sees a different component type each render and remounts Inner from scratch.",
        reviewSlug: "component-identity",
      },
      // React ─ rendering-tracing (additional)
      {
        question: "How do you give a child a stable object prop without causing re-renders?",
        code: `function Parent() {
  const [count, setCount] = useState(0);
  const config = useMemo(() => ({ theme: 'dark' }), []);
  return <Child config={config} />;
}`,
        options: [
          "useRef instead of useMemo",
          "useMemo memoizes the object so its reference stays stable across renders",
          "Object literals are always stable",
          "useCallback on the config object",
        ],
        correct: 1,
        explanation: "Without useMemo, { theme: 'dark' } is a new object reference every render. useMemo returns the same reference as long as deps don't change.",
        reviewSlug: "rendering-tracing",
      },
      // React ─ custom-hooks (additional)
      {
        question: "Can a custom hook call other hooks?",
        options: [
          "No — only the built-in React hooks can call other hooks",
          "Yes — custom hooks can compose any other hooks",
          "Only if the custom hook name contains 'use' twice",
          "Only useEffect and useState can be called inside custom hooks",
        ],
        correct: 1,
        explanation: "Custom hooks are regular functions that follow hook rules. They can freely compose useState, useEffect, and other custom hooks.",
        reviewSlug: "custom-hooks",
      },
      // React ─ event-handling (additional)
      {
        question: "What is logged when the button is clicked?",
        code: `<div onClick={() => console.log('outer')}>
  <button onClick={e => { e.stopPropagation(); console.log('inner'); }}>
    click
  </button>
</div>`,
        options: ["'inner' then 'outer'", "'outer' then 'inner'", "'inner' only", "'outer' only"],
        correct: 2,
        explanation: "stopPropagation prevents the event from bubbling to the parent div. Only 'inner' is logged.",
        reviewSlug: "event-handling",
      },
      // React ─ use-callback (additional)
      {
        question: "useCallback(fn, deps) is equivalent to what?",
        options: [
          "useMemo(() => fn(), deps)",
          "useMemo(() => fn, deps)",
          "useRef(fn)",
          "useEffect(() => fn, deps)",
        ],
        correct: 1,
        explanation: "useCallback is syntactic sugar for useMemo that returns the function itself (not its result). useMemo(() => fn, deps) memoizes the function reference.",
        reviewSlug: "use-callback",
      },
      // React ─ error-boundaries (additional)
      {
        question: "Can an Error Boundary catch errors from async code like setTimeout callbacks?",
        options: [
          "Yes — Error Boundaries catch all JS errors",
          "No — Error Boundaries only catch errors during the React rendering lifecycle",
          "Only if the Error Boundary wraps the setTimeout call",
          "Yes, with the useErrorBoundary hook",
        ],
        correct: 1,
        explanation: "Error Boundaries only catch errors that occur during rendering, lifecycle methods, and constructors of their descendants. Async errors (setTimeout, fetch, event handlers) are not caught.",
        reviewSlug: "error-boundaries",
      },
      // React ─ suspense (additional)
      {
        question: "With nested Suspense boundaries, which fallback shows when the inner component suspends?",
        code: `<Suspense fallback={<OuterFallback />}>
  <A />
  <Suspense fallback={<InnerFallback />}>
    <B />
  </Suspense>
</Suspense>`,
        options: [
          "<OuterFallback /> always",
          "<InnerFallback /> for B, <OuterFallback /> for A",
          "Both fallbacks at once",
          "Nothing — nested Suspense is not supported",
        ],
        correct: 1,
        explanation: "React uses the nearest Suspense boundary. B suspending shows InnerFallback. A suspending shows OuterFallback (since there's no closer boundary for A).",
        reviewSlug: "suspense",
      },
    ],

    // ── VARIANT 2 ──────────────────────────────────────────────────────────
    [
      // JS ─ async-promises
      {
        question: "What is logged in order?",
        code: `async function run() {
  console.log('A');
  await Promise.resolve();
  console.log('B');
}
run();
console.log('C');`,
        options: ["A B C", "A C B", "C A B", "B A C"],
        correct: 1,
        explanation: "run() starts synchronously, logs A, then suspends at await. Control returns to caller, logs C. Microtask resumes and logs B.",
        reviewSlug: "async-promises",
      },
      {
        question: "What does Promise.race return?",
        code: `Promise.race([
  new Promise(r => setTimeout(() => r('slow'), 100)),
  Promise.resolve('fast'),
]).then(v => console.log(v));`,
        options: ["'slow'", "'fast'", "['slow','fast']", "undefined"],
        correct: 1,
        explanation: "Promise.race resolves/rejects with the first settled promise. Promise.resolve('fast') settles immediately, so 'fast' wins.",
        reviewSlug: "async-promises",
      },
      // JS ─ classes
      {
        question: "What is logged?",
        code: `class Base {
  greet() { return 'Hello from Base'; }
}
class Child extends Base {}
console.log(new Child().greet());`,
        options: ["'Hello from Base'", "undefined", "TypeError", "null"],
        correct: 0,
        explanation: "Child inherits greet from Base through the prototype chain. It logs 'Hello from Base'.",
        reviewSlug: "classes",
      },
      // JS ─ destructuring
      {
        question: "What is logged?",
        code: `const [a, [b, c]] = [1, [2, 3]];
console.log(b + c);`,
        options: ["5", "23", "undefined", "TypeError"],
        correct: 0,
        explanation: "Nested destructuring: a=1, b=2, c=3. b+c = 5.",
        reviewSlug: "destructuring",
      },
      {
        question: "What is logged?",
        code: `const { x, ...rest } = { x: 1, y: 2, z: 3 };
console.log(rest);`,
        options: ["{ x:1 }", "{ y:2, z:3 }", "{ x:1, y:2, z:3 }", "undefined"],
        correct: 1,
        explanation: "Object rest collects all remaining own enumerable properties not already destructured. rest is { y:2, z:3 }.",
        reviewSlug: "destructuring",
      },
      // JS ─ error-handling
      {
        question: "What is logged?",
        code: `try {
  null.property;
} catch (e) {
  console.log(e instanceof TypeError);
}`,
        options: ["true", "false", "undefined", "ReferenceError"],
        correct: 0,
        explanation: "Accessing a property on null throws a TypeError. e instanceof TypeError is true.",
        reviewSlug: "error-handling",
      },
      // JS ─ execution-flow
      {
        question: "What is logged?",
        code: `var x = 'global';
function test() {
  console.log(x);
  var x = 'local';
}
test();`,
        options: ["'global'", "'local'", "undefined", "ReferenceError"],
        correct: 2,
        explanation: "var declarations are hoisted to the top of the function but not their assignments. x is declared but undefined at the console.log.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is logged?",
        code: `for (var i = 0; i < 3; i++) {}
console.log(i);`,
        options: ["2", "3", "undefined", "ReferenceError"],
        correct: 1,
        explanation: "var is function-scoped. The loop increments i to 3 before the condition fails, then i is accessible outside the for block.",
        reviewSlug: "execution-flow",
      },
      // JS ─ generators
      {
        question: "What is logged?",
        code: `function* counter() {
  let n = 0;
  while (true) yield n++;
}
const gen = counter();
gen.next(); gen.next(); gen.next();
console.log(gen.next().value);`,
        options: ["0", "3", "4", "undefined"],
        correct: 1,
        explanation: "Each next() yields and increments: 0,1,2 on the first three calls. The fourth call yields 3.",
        reviewSlug: "generators",
      },
      // JS ─ map-set
      {
        question: "What is logged?",
        code: `const set = new Set([1, 2, 2, 3, 3, 3]);
console.log(set.size);`,
        options: ["6", "3", "1", "undefined"],
        correct: 1,
        explanation: "Set stores unique values only. Duplicates are ignored, leaving {1,2,3} with size 3.",
        reviewSlug: "map-set",
      },
      // JS ─ modules
      {
        question: "Which import syntax is correct for a default export?",
        code: `// math.js
export default function add(a, b) { return a + b; }`,
        options: [
          "import { add } from './math.js'",
          "import add from './math.js'",
          "import * as add from './math.js'",
          "import { default: add } from './math.js'",
        ],
        correct: 1,
        explanation: "Default exports are imported without curly braces. The local name can be anything you choose.",
        reviewSlug: "modules",
      },
      // JS ─ spread-rest
      {
        question: "What is logged?",
        code: `const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = { ...obj1, ...obj2 };
console.log(merged.b);`,
        options: ["1", "2", "3", "undefined"],
        correct: 2,
        explanation: "Object spread is last-write-wins. obj2.b (3) overwrites obj1.b (2) since it spreads later.",
        reviewSlug: "spread-rest",
      },
      // JS ─ syntax-compilation
      {
        question: "What does the nullish coalescing operator return?",
        code: `const val = null ?? 'default';
console.log(val);`,
        options: ["null", "'default'", "undefined", "false"],
        correct: 1,
        explanation: "?? returns the right-hand side when the left is null or undefined — not for other falsy values like 0 or ''.",
        reviewSlug: "syntax-compilation",
      },
      // JS ─ tagged-templates
      {
        question: "What does this tag function return?",
        code: `function highlight(strings, ...values) {
  return strings.reduce((acc, str, i) =>
    acc + str + (values[i] !== undefined ? \`<b>\${values[i]}</b>\` : ''),
  '');
}
const name = 'Alice';
console.log(highlight\`Hello \${name}!\`);`,
        options: ["'Hello Alice!'", "'Hello <b>Alice</b>!'", "'Hello !'", "TypeError"],
        correct: 1,
        explanation: "The tag wraps interpolated values in <b> tags. 'Alice' becomes '<b>Alice</b>', resulting in 'Hello <b>Alice</b>!'.",
        reviewSlug: "tagged-templates",
      },
      // JS ─ weakmap-weakset
      {
        question: "What is the primary use-case for WeakMap?",
        options: [
          "Storing large datasets efficiently",
          "Associating private data with objects without preventing garbage collection",
          "Creating ordered maps with index access",
          "Caching computed values across all instances",
        ],
        correct: 1,
        explanation: "WeakMap lets you associate metadata/private data with objects. When the object is GC'd, the WeakMap entry disappears too — no memory leaks.",
        reviewSlug: "weakmap-weakset",
      },
      // React ─ component-identity
      {
        question: "What happens to state when the same component renders at the same tree position?",
        code: `{isLoggedIn ? <Profile /> : <Profile />}`,
        options: [
          "State resets every time isLoggedIn changes",
          "State is preserved because the component type and position are the same",
          "React throws a reconciliation error",
          "State resets because JSX creates new objects each render",
        ],
        correct: 1,
        explanation: "Same component type at the same tree position → React reuses the instance and preserves its state across renders.",
        reviewSlug: "component-identity",
      },
      // React ─ rendering-tracing
      {
        question: "What causes an unnecessary re-render here?",
        code: `function Parent() {
  const [count, setCount] = useState(0);
  const style = { color: 'red' };
  return <Child style={style} />;
}`,
        options: [
          "useState always causes Child to re-render",
          "A new object literal is created every render, so Child always gets a new reference",
          "Child is a function component and always re-renders",
          "setCount is recreated every render",
        ],
        correct: 1,
        explanation: "Every render creates a new { color: 'red' } object. Even if Child uses React.memo, the reference changes so it re-renders.",
        reviewSlug: "rendering-tracing",
      },
      // React ─ custom-hooks
      {
        question: "What is wrong with this custom hook?",
        code: `function useData(id) {
  if (id) {
    const [data, setData] = useState(null);
    return data;
  }
  return null;
}`,
        options: [
          "It doesn't return a cleanup function",
          "Hooks cannot be called conditionally — this violates the Rules of Hooks",
          "useState must be called outside of custom hooks",
          "The hook name must include 'State'",
        ],
        correct: 1,
        explanation: "Hooks must always be called in the same order. Wrapping useState in an if-statement violates the Rules of Hooks.",
        reviewSlug: "custom-hooks",
      },
      // React ─ event-handling
      {
        question: "How do you prevent a form's default page reload on submit?",
        code: `<form onSubmit={handleSubmit}>`,
        options: [
          "return false from handleSubmit",
          "Call e.preventDefault() in handleSubmit",
          "Add type='button' to the form",
          "Use onSubmitCapture instead",
        ],
        correct: 1,
        explanation: "In React (and the DOM), e.preventDefault() stops the default browser action. Returning false does not work in React unlike old jQuery patterns.",
        reviewSlug: "event-handling",
      },
      // React ─ use-callback
      {
        question: "What is the issue here?",
        code: `function Search({ onSearch }) {
  const handleChange = useCallback((e) => {
    onSearch(e.target.value);
  }, []);
  return <input onChange={handleChange} />;
}`,
        options: [
          "useCallback is not needed for event handlers",
          "onSearch is missing from the dependency array — it may be stale",
          "e.target.value cannot be accessed in useCallback",
          "The dependency array should contain e",
        ],
        correct: 1,
        explanation: "onSearch is used inside the callback but not listed as a dependency. If it changes, handleChange will call a stale version of it.",
        reviewSlug: "use-callback",
      },
      // React ─ error-boundaries
      {
        question: "Which lifecycle method makes a class component an Error Boundary?",
        options: [
          "componentDidCatch only",
          "static getDerivedStateFromError only",
          "Either componentDidCatch or static getDerivedStateFromError",
          "render with try/catch",
        ],
        correct: 2,
        explanation: "A component becomes an Error Boundary if it implements static getDerivedStateFromError (to render fallback) and/or componentDidCatch (to log errors).",
        reviewSlug: "error-boundaries",
      },
      // React ─ suspense
      {
        question: "Which data-fetching pattern triggers a Suspense fallback?",
        options: [
          "fetch inside useEffect",
          "A library that throws a Promise (like React Query's Suspense mode)",
          "setState called with a Promise",
          "async event handlers",
        ],
        correct: 1,
        explanation: "Suspense is triggered when a component throws a Promise during render. Libraries like React Query implement this pattern. fetch in useEffect runs after render and doesn't trigger Suspense.",
        reviewSlug: "suspense",
      },
      // React ─ use-effect
      {
        question: "What is logged on first mount in development (Strict Mode)?",
        code: `useEffect(() => {
  console.log('mount');
  return () => console.log('unmount');
}, []);`,
        options: [
          "'mount'",
          "'mount' then 'unmount' then 'mount'",
          "'unmount' then 'mount'",
          "Nothing — effects are skipped on first render",
        ],
        correct: 1,
        explanation: "React 18 Strict Mode intentionally double-invokes effects in development to help detect side-effect bugs: mount → unmount → mount.",
        reviewSlug: "use-effect",
      },
      // React ─ functional-state
      {
        question: "What is logged synchronously inside handleClick?",
        code: `function App() {
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(count + 1);
    setCount(count + 1);
    console.log(count);
  }
  return <button onClick={handleClick}>{count}</button>;
}`,
        options: ["1", "2", "0", "undefined"],
        correct: 2,
        explanation: "setCount does not mutate count synchronously. The console.log reads the stale closed-over value: 0.",
        reviewSlug: "functional-state",
      },
      // React ─ key-remounting
      {
        question: "What happens when a key is added to an existing component?",
        code: `<InputField key={userId} />`,
        options: [
          "React updates only the changed props",
          "React unmounts and remounts InputField fresh whenever userId changes",
          "React throws if key changes unexpectedly",
          "The component's state doubles",
        ],
        correct: 1,
        explanation: "Assigning a key tied to userId causes React to unmount and remount InputField fresh whenever userId changes — a deliberate state reset.",
        reviewSlug: "key-remounting",
      },
      // React ─ render-effect-order
      {
        question: "What is logged on first mount?",
        code: `function App() {
  console.log('render');
  useEffect(() => { console.log('effect'); });
  useLayoutEffect(() => { console.log('layout'); });
  return null;
}`,
        options: [
          "'render' → 'effect' → 'layout'",
          "'render' → 'layout' → 'effect'",
          "'layout' → 'render' → 'effect'",
          "'effect' → 'layout' → 'render'",
        ],
        correct: 1,
        explanation: "Function body runs first ('render'), then useLayoutEffect fires synchronously after DOM commit ('layout'), then useEffect fires after paint ('effect').",
        reviewSlug: "render-effect-order",
      },
      // React ─ context-providers
      {
        question: "What is re-rendered when a Context value changes?",
        options: [
          "The entire component tree",
          "Only the Provider component",
          "All components that consume the context via useContext",
          "Only direct children of the Provider",
        ],
        correct: 2,
        explanation: "Only components that subscribe to the context via useContext re-render when the value changes.",
        reviewSlug: "context-providers",
      },
      {
        question: "What is logged?",
        code: `const Ctx = createContext(0);
function Child() {
  const v = useContext(Ctx);
  return <span>{v}</span>;
}
// Rendered as: <Child /> (no Provider)`,
        options: ["0", "undefined", "null", "throws"],
        correct: 0,
        explanation: "When no Provider is found above in the tree, useContext returns the default value passed to createContext — here, 0.",
        reviewSlug: "context-providers",
      },
      // JS ─ async-promises (additional)
      {
        question: "What is the difference in timing between these two approaches?",
        code: `// Sequential
const a = await fetchA();
const b = await fetchB();

// Parallel
const [a, b] = await Promise.all([fetchA(), fetchB()]);`,
        options: [
          "They are identical in timing",
          "Sequential waits for fetchA before starting fetchB; parallel starts both simultaneously",
          "Parallel always fails if either rejects",
          "Sequential is faster because it avoids Promise overhead",
        ],
        correct: 1,
        explanation: "Sequential awaits block: fetchB doesn't start until fetchA completes. Promise.all fires both at once, completing in max(A, B) time instead of A+B.",
        reviewSlug: "async-promises",
      },
      // JS ─ classes (additional)
      {
        question: "What is logged?",
        code: `class Config {
  static defaultTimeout = 3000;
}
console.log(Config.defaultTimeout);
console.log(new Config().defaultTimeout);`,
        options: ["3000 and 3000", "3000 and undefined", "undefined and 3000", "TypeError"],
        correct: 1,
        explanation: "Static fields belong to the class itself, not instances. Config.defaultTimeout is 3000. Instance access returns undefined.",
        reviewSlug: "classes",
      },
      // JS ─ generators (additional)
      {
        question: "What is logged?",
        code: `function* gen() {
  yield 1; yield 2; yield 3;
}
const g = gen();
g.next();
console.log(g.return('done').value, g.next().done);`,
        options: ["'done' true", "1 false", "'done' false", "undefined true"],
        correct: 0,
        explanation: "g.return('done') forces the generator to finish immediately with value 'done'. After that, g.next() returns { done: true }.",
        reviewSlug: "generators",
      },
      // JS ─ map-set (additional)
      {
        question: "What is logged?",
        code: `const map = new Map([['c', 3], ['a', 1], ['b', 2]]);
const keys = [...map.keys()];
console.log(keys.join(','));`,
        options: ["'a,b,c'", "'c,a,b'", "'b,a,c'", "undefined"],
        correct: 1,
        explanation: "Map preserves insertion order. Keys were inserted as c, a, b, so iteration returns them in that order.",
        reviewSlug: "map-set",
      },
      // JS ─ modules (additional)
      {
        question: "What does this syntax do?",
        code: `export { add, subtract } from './math.js';`,
        options: [
          "Imports add and subtract for local use",
          "Re-exports add and subtract from math.js without importing them locally",
          "Creates new functions add and subtract",
          "Only valid in CommonJS modules",
        ],
        correct: 1,
        explanation: "Export-from syntax re-exports named exports from another module without making them available locally in the current file.",
        reviewSlug: "modules",
      },
      // JS ─ tagged-templates (additional)
      {
        question: "What pattern does this represent?",
        code: `const query = sql\`
  SELECT * FROM users WHERE id = \${userId}
\`;`,
        options: [
          "String concatenation",
          "A tagged template that can safely escape userId to prevent SQL injection",
          "A template literal stored as an array",
          "A regular expression",
        ],
        correct: 1,
        explanation: "The sql tag function receives strings and interpolated values separately, allowing it to parameterize userId instead of concatenating it — preventing SQL injection.",
        reviewSlug: "tagged-templates",
      },
      // React ─ component-identity (additional)
      {
        question: "What happens when you give a Fragment a key?",
        code: `{items.map(item => (
  <React.Fragment key={item.id}>
    <dt>{item.term}</dt>
    <dd>{item.def}</dd>
  </React.Fragment>
))}`,
        options: [
          "It's invalid — fragments can't have keys",
          "React uses the key to track the Fragment's identity in the list",
          "The key is forwarded to the first child",
          "It causes a render warning",
        ],
        correct: 1,
        explanation: "React.Fragment (not shorthand <>) supports a key prop for list rendering. It allows React to track identity without introducing a wrapper DOM element.",
        reviewSlug: "component-identity",
      },
      // React ─ rendering-tracing (additional)
      {
        question: "What can you pass to React.memo to customize the comparison?",
        options: [
          "A deep-equal function as the second argument",
          "A list of prop names to compare",
          "A selector function",
          "React.memo does not support custom comparison",
        ],
        correct: 0,
        explanation: "React.memo(Component, arePropsEqual) accepts an optional second argument — a comparison function that returns true to skip re-rendering.",
        reviewSlug: "rendering-tracing",
      },
      // React ─ custom-hooks (additional)
      {
        question: "What is true about useRef inside a custom hook?",
        code: `function useInterval(callback, delay) {
  const savedCallback = useRef(callback);
  useEffect(() => { savedCallback.current = callback; });
  useEffect(() => {
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}`,
        options: [
          "useRef inside custom hooks resets on every render",
          "savedCallback.current always holds the latest callback without restarting the interval",
          "useRef causes the hook to re-run on every render",
          "This pattern is invalid — refs cannot be used in custom hooks",
        ],
        correct: 1,
        explanation: "Storing the callback in a ref lets the interval read the latest version without being listed as a dependency — the interval only restarts when delay changes.",
        reviewSlug: "custom-hooks",
      },
      // React ─ event-handling (additional)
      {
        question: "What is the difference between a controlled and uncontrolled input?",
        options: [
          "Controlled inputs use defaultValue; uncontrolled use value",
          "Controlled inputs have their value driven by React state; uncontrolled inputs manage their own DOM state",
          "Controlled inputs fire onChange; uncontrolled inputs fire onInput",
          "There is no functional difference",
        ],
        correct: 1,
        explanation: "A controlled input's value is set by React state and updated via onChange. An uncontrolled input manages its own value in the DOM; you read it with a ref.",
        reviewSlug: "event-handling",
      },
      // React ─ key-remounting (additional)
      {
        question: "When is it appropriate to use a key on a non-list component?",
        options: [
          "Never — keys are only for list items",
          "When you want to force a full state reset when a prop changes",
          "When the component uses context",
          "When the component has more than one child",
        ],
        correct: 1,
        explanation: "Giving any component a key tied to a value (like userId) forces React to fully remount it whenever that value changes — intentionally resetting state.",
        reviewSlug: "key-remounting",
      },
      // React ─ render-effect-order (additional)
      {
        question: "In what order do cleanups and effects run when a component re-renders?",
        options: [
          "New effect → old cleanup",
          "Old cleanup → new effect",
          "They run simultaneously",
          "Old cleanup only runs on unmount",
        ],
        correct: 1,
        explanation: "On re-render: React runs the previous effect's cleanup first, then runs the new effect. This ensures the old side-effect is torn down before the new one starts.",
        reviewSlug: "render-effect-order",
      },
    ],

    // ── VARIANT 3 ──────────────────────────────────────────────────────────
    [
      // JS ─ async-promises
      {
        question: "What is the output?",
        code: `Promise.resolve()
  .then(() => { throw new Error('oops'); })
  .catch(e => e.message)
  .then(v => console.log(v));`,
        options: ["'oops'", "undefined", "throws uncaught", "null"],
        correct: 0,
        explanation: ".catch() handles the thrown error and returns e.message ('oops'). The chained .then() receives 'oops' and logs it.",
        reviewSlug: "async-promises",
      },
      {
        question: "What does async/await do with a rejected promise?",
        code: `async function run() {
  try {
    const v = await Promise.reject(new Error('bad'));
    console.log(v);
  } catch (e) {
    console.log(e.message);
  }
}
run();`,
        options: ["'bad'", "undefined", "logs nothing", "throws uncaught error"],
        correct: 0,
        explanation: "await unwraps the rejection as a thrown error. The catch block catches it and logs e.message: 'bad'.",
        reviewSlug: "async-promises",
      },
      // JS ─ classes
      {
        question: "What is logged?",
        code: `class Shape {
  static describe() { return 'I am a shape'; }
}
class Circle extends Shape {}
console.log(Circle.describe());`,
        options: ["'I am a shape'", "undefined", "TypeError", "'I am a Circle'"],
        correct: 0,
        explanation: "Static methods are inherited through the class prototype chain. Circle.describe() delegates to Shape.describe().",
        reviewSlug: "classes",
      },
      // JS ─ destructuring
      {
        question: "What is logged?",
        code: `function greet({ name = 'stranger', greeting = 'Hello' } = {}) {
  console.log(\`\${greeting}, \${name}!\`);
}
greet({ name: 'Alice' });`,
        options: ["'Hello, Alice!'", "'Hello, stranger!'", "TypeError", "undefined"],
        correct: 0,
        explanation: "name is provided as 'Alice'; greeting is not provided so its default 'Hello' is used. Output: 'Hello, Alice!'.",
        reviewSlug: "destructuring",
      },
      // JS ─ error-handling
      {
        question: "What is logged?",
        code: `async function fetchData() {
  throw new Error('network error');
}
fetchData().catch(e => console.log(e.message));`,
        options: ["'network error'", "undefined", "throws uncaught", "null"],
        correct: 0,
        explanation: "An async function that throws returns a rejected Promise. .catch() handles it and logs e.message.",
        reviewSlug: "error-handling",
      },
      // JS ─ execution-flow
      {
        question: "What is logged?",
        code: `const fns = [];
for (let i = 0; i < 3; i++) {
  fns.push(() => i);
}
console.log(fns[0](), fns[1](), fns[2]());`,
        options: ["'0 1 2'", "'3 3 3'", "'2 2 2'", "undefined"],
        correct: 0,
        explanation: "let creates a new binding per iteration. Each closure captures its own i (0, 1, 2). Unlike var, they don't all share one final value.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is logged?",
        code: `console.log(1 + '2');
console.log('3' - 1);`,
        options: ["'12' and 2", "'3' and 2", "3 and 2", "'12' and '31'"],
        correct: 0,
        explanation: "1 + '2': + with a string coerces the number to string → '12'. '3' - 1: - coerces the string to number → 2.",
        reviewSlug: "execution-flow",
      },
      // JS ─ generators
      {
        question: "What is logged?",
        code: `function* gen() {
  const x = yield 'first';
  yield x * 2;
}
const g = gen();
g.next();
console.log(g.next(10).value);`,
        options: ["20", "10", "undefined", "'first'"],
        correct: 0,
        explanation: "The value passed to .next(10) becomes the result of the yield expression. So x = 10, and the next yield produces 20.",
        reviewSlug: "generators",
      },
      // JS ─ map-set
      {
        question: "What is logged?",
        code: `const map = new Map([['a', 1], ['b', 2], ['c', 3]]);
map.delete('b');
console.log([...map.keys()].join(','));`,
        options: ["'a,b,c'", "'a,c'", "'b'", "undefined"],
        correct: 1,
        explanation: "delete removes the 'b' entry. The remaining keys in insertion order are 'a' and 'c'.",
        reviewSlug: "map-set",
      },
      // JS ─ modules
      {
        question: "What happens when you import the same module twice?",
        code: `import './setup.js';
import './setup.js';`,
        options: [
          "setup.js executes twice",
          "setup.js executes once; modules are cached after first evaluation",
          "An error is thrown for duplicate imports",
          "The second import is ignored at parse time",
        ],
        correct: 1,
        explanation: "ES modules are cached after first evaluation. Subsequent imports of the same module return the cached module without re-executing it.",
        reviewSlug: "modules",
      },
      // JS ─ spread-rest
      {
        question: "What is logged?",
        code: `const arr = [3, 1, 4, 1, 5];
console.log(Math.max(...arr));`,
        options: ["5", "3", "NaN", "TypeError"],
        correct: 0,
        explanation: "Spread expands the array into individual arguments for Math.max: Math.max(3,1,4,1,5) = 5.",
        reviewSlug: "spread-rest",
      },
      // JS ─ syntax-compilation
      {
        question: "What does the logical assignment operator do?",
        code: `let a = null;
a ||= 'default';
console.log(a);`,
        options: ["null", "'default'", "undefined", "false"],
        correct: 1,
        explanation: "||= assigns the right side only if the left side is falsy. null is falsy, so a becomes 'default'.",
        reviewSlug: "syntax-compilation",
      },
      // JS ─ tagged-templates
      {
        question: "How many elements does the strings array have?",
        code: `function tag(strings, ...vals) {
  console.log(strings.length);
}
const a = 1, b = 2;
tag\`\${a} + \${b} = 3\`;`,
        options: ["2", "3", "1", "4"],
        correct: 1,
        explanation: "The strings array always has one more element than the number of interpolations. Two interpolations → three string segments (before, between, after).",
        reviewSlug: "tagged-templates",
      },
      // JS ─ weakmap-weakset
      {
        question: "Can you iterate over a WeakSet?",
        options: [
          "Yes, with for...of",
          "Yes, with WeakSet.prototype.forEach",
          "No — WeakSet has no iteration methods",
          "Yes, but only with Object.keys()",
        ],
        correct: 2,
        explanation: "WeakSet is intentionally non-iterable. Its entries can be GC'd at any time, making iteration semantically meaningless.",
        reviewSlug: "weakmap-weakset",
      },
      // React ─ component-identity
      {
        question: "What happens when you switch between these two branches?",
        code: `{isA ? <ComponentA /> : <ComponentB />}`,
        options: [
          "React updates props on the existing instance",
          "React unmounts the current component and mounts the other",
          "Both components are mounted simultaneously",
          "React throws if types differ at the same position",
        ],
        correct: 1,
        explanation: "Different component types at the same tree position cause React to unmount the old one and mount the new one from scratch.",
        reviewSlug: "component-identity",
      },
      // React ─ rendering-tracing
      {
        question: "Does React.memo prevent all re-renders?",
        options: [
          "Yes — a memoized component never re-renders",
          "No — it only skips re-renders when props are shallowly equal",
          "Yes — it also bails out when context changes",
          "No — it only helps class components",
        ],
        correct: 1,
        explanation: "React.memo does a shallow comparison of props. If any prop reference changes (even if the value is equivalent), it still re-renders.",
        reviewSlug: "rendering-tracing",
      },
      // React ─ custom-hooks
      {
        question: "What does this custom hook return on the first render?",
        code: `function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return width;
}`,
        options: [
          "undefined",
          "The current window inner width",
          "0",
          "A Promise",
        ],
        correct: 1,
        explanation: "useState initializes with window.innerWidth evaluated at call time. The first render returns that initial width.",
        reviewSlug: "custom-hooks",
      },
      // React ─ event-handling
      {
        question: "What is React's event delegation strategy?",
        options: [
          "React attaches a listener to each DOM element individually",
          "React attaches a single listener at the root and delegates events down",
          "React uses the browser's native capture phase for all events",
          "React clones the DOM to intercept events",
        ],
        correct: 1,
        explanation: "React attaches a single event listener at the root container and handles all events through delegation — improving performance for large trees.",
        reviewSlug: "event-handling",
      },
      // React ─ use-callback
      {
        question: "What is logged on each parent re-render?",
        code: `function Parent() {
  const [n, setN] = useState(0);
  const fn = useCallback(() => n, [n]);
  return <Child fn={fn} onClick={() => setN(c => c + 1)} />;
}`,
        options: [
          "fn is always the same reference",
          "fn is a new reference only when n changes",
          "fn is a new reference on every render",
          "useCallback throws if deps include state",
        ],
        correct: 1,
        explanation: "useCallback returns the same function reference as long as n hasn't changed. When n changes, a new function is created capturing the new n.",
        reviewSlug: "use-callback",
      },
      // React ─ error-boundaries
      {
        question: "What renders if a child throws during render and an Error Boundary wraps it?",
        options: [
          "The child renders with an empty state",
          "The entire app unmounts",
          "The Error Boundary's fallback UI renders",
          "React retries rendering the child automatically",
        ],
        correct: 2,
        explanation: "When a descendant throws during render, the nearest Error Boundary catches it and renders its fallback UI instead.",
        reviewSlug: "error-boundaries",
      },
      // React ─ suspense
      {
        question: "Can a single Suspense boundary wrap multiple lazy components?",
        code: `<Suspense fallback={<Loading />}>
  <LazyA />
  <LazyB />
</Suspense>`,
        options: [
          "No — each lazy component needs its own Suspense",
          "Yes — both show the fallback while either is loading",
          "Yes — but only the first lazy component triggers the fallback",
          "No — this causes a React invariant violation",
        ],
        correct: 1,
        explanation: "One Suspense boundary can cover multiple lazy children. The fallback shows while any of them are still loading.",
        reviewSlug: "suspense",
      },
      // React ─ use-effect
      {
        question: "What is the bug in this effect?",
        code: `useEffect(() => {
  fetch(\`/api/user/\${userId}\`)
    .then(r => r.json())
    .then(setUser);
}, []);`,
        options: [
          "fetch cannot be used inside useEffect",
          "userId is used but missing from the dependency array — stale userId on updates",
          "setUser must be in the dependency array",
          "The effect must return a cleanup function",
        ],
        correct: 1,
        explanation: "userId is referenced inside the effect but not declared as a dependency. If userId changes, the effect won't re-run and stale data persists.",
        reviewSlug: "use-effect",
      },
      // React ─ functional-state
      {
        question: "What is the initial value of count?",
        code: `const [count, setCount] = useState(() => {
  return expensiveComputation();
});`,
        options: [
          "A function reference",
          "The return value of expensiveComputation()",
          "undefined until expensiveComputation resolves",
          "0 — lazy initializers aren't supported",
        ],
        correct: 1,
        explanation: "Passing a function to useState runs it once to compute the initial state. This avoids re-running expensive computations on every render.",
        reviewSlug: "functional-state",
      },
      // React ─ key-remounting
      {
        question: "What happens to the internal state of this component when id changes?",
        code: `<ProfileForm key={id} userId={id} />`,
        options: [
          "State persists — only props update",
          "State resets completely because the key changed",
          "State merges with the new userId's data",
          "React throws a key-change error",
        ],
        correct: 1,
        explanation: "Changing key forces a full unmount/remount. All internal state is destroyed and re-initialized fresh.",
        reviewSlug: "key-remounting",
      },
      // React ─ render-effect-order
      {
        question: "When does useLayoutEffect fire relative to browser paint?",
        options: [
          "After browser paint — same as useEffect",
          "Before browser paint, synchronously after DOM mutations",
          "Before render, to calculate layout",
          "During render, alongside the function body",
        ],
        correct: 1,
        explanation: "useLayoutEffect fires synchronously after React mutates the DOM but before the browser paints — allowing layout reads/writes without visual flicker.",
        reviewSlug: "render-effect-order",
      },
      // React ─ context-providers
      {
        question: "Why does splitting context into multiple providers help performance?",
        options: [
          "Multiple providers allow async updates",
          "Consumers only re-render when their specific context changes, not all contexts",
          "It reduces the bundle size",
          "React limits re-renders to 1 provider at a time",
        ],
        correct: 1,
        explanation: "If you split rarely-changing data (theme) from frequently-changing data (user), components consuming only the theme won't re-render when user updates.",
        reviewSlug: "context-providers",
      },
      // JS ─ async-promises (additional)
      {
        question: "What is logged?",
        code: `async function run() {
  try {
    const result = await Promise.reject(new Error('failed'));
  } catch (e) {
    console.log(e.message);
  }
}
run();`,
        options: ["'failed'", "undefined", "throws uncaught", "null"],
        correct: 0,
        explanation: "await unwraps a rejected Promise as a thrown error. The try/catch captures it and logs e.message: 'failed'.",
        reviewSlug: "async-promises",
      },
      // JS ─ classes (additional)
      {
        question: "What is logged?",
        code: `class Vehicle {
  static wheels = 4;
  static describe() { return \`\${this.wheels} wheels\`; }
}
class Bike extends Vehicle {
  static wheels = 2;
}
console.log(Bike.describe());`,
        options: ["'4 wheels'", "'2 wheels'", "TypeError", "undefined"],
        correct: 1,
        explanation: "Static method inheritance: Bike.describe() calls Vehicle.describe() with this = Bike. this.wheels resolves to Bike.wheels = 2.",
        reviewSlug: "classes",
      },
      // JS ─ destructuring (additional)
      {
        question: "What is logged?",
        code: `let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b);`,
        options: ["'1 2'", "'2 1'", "'2 2'", "SyntaxError"],
        correct: 1,
        explanation: "Array destructuring is a clean way to swap variables. The right side creates [2,1] which is then assigned to [a,b].",
        reviewSlug: "destructuring",
      },
      // JS ─ error-handling (additional)
      {
        question: "What is logged?",
        code: `const e = new Error('oops');
console.log(e.name, e.message);`,
        options: ["'Error oops'", "'oops Error'", "'TypeError oops'", "undefined undefined"],
        correct: 0,
        explanation: "Error instances have name ('Error' by default) and message (the constructor argument). Subclasses like TypeError have their class name as .name.",
        reviewSlug: "error-handling",
      },
      // JS ─ execution-flow (additional)
      {
        question: "What is logged?",
        code: `{
  console.log(x);
  let x = 5;
}`,
        options: ["undefined", "5", "ReferenceError", "null"],
        correct: 2,
        explanation: "let variables are in the Temporal Dead Zone (TDZ) from the start of their block until their declaration. Accessing x before the declaration throws ReferenceError.",
        reviewSlug: "execution-flow",
      },
      // JS ─ generators (additional)
      {
        question: "What is logged?",
        code: `function* naturals() {
  let n = 1;
  while (true) yield n++;
}
function take(gen, n) {
  return [...Array(n)].map(() => gen.next().value);
}
console.log(take(naturals(), 4));`,
        options: ["[1,2,3,4]", "[0,1,2,3]", "[1,2,3]", "infinite loop"],
        correct: 0,
        explanation: "naturals() yields 1, 2, 3... indefinitely. take() pulls exactly 4 values: [1,2,3,4].",
        reviewSlug: "generators",
      },
      // JS ─ map-set (additional)
      {
        question: "When should you use Map over a plain object for key-value storage?",
        options: [
          "Always — Map is faster than objects",
          "When keys are non-strings, insertion order matters, or you need frequent size checks",
          "Only when keys are symbols",
          "Only when values are functions",
        ],
        correct: 1,
        explanation: "Map supports any value as a key, guarantees insertion order, has a .size property, and performs better for frequent additions/removals.",
        reviewSlug: "map-set",
      },
      // React ─ component-identity (additional)
      {
        question: "What determines whether React reuses a component instance or creates a new one?",
        options: [
          "The component's displayName",
          "The component function's name",
          "The component type (reference) at the same position in the tree",
          "The props object reference",
        ],
        correct: 2,
        explanation: "React matches by component type reference at a given tree position. Same type → reuse and preserve state. Different type → unmount and mount fresh.",
        reviewSlug: "component-identity",
      },
      // React ─ rendering-tracing (additional)
      {
        question: "What happens in React 18 when setState is called in a setTimeout?",
        code: `setTimeout(() => {
  setA(1);
  setB(2);
}, 1000);`,
        options: [
          "Two separate re-renders (one per setState)",
          "One batched re-render (React 18 auto-batches everywhere)",
          "No re-renders — setTimeout is not tracked",
          "setB is ignored because setA ran first",
        ],
        correct: 1,
        explanation: "React 18 introduced automatic batching everywhere, including setTimeout and Promise handlers. Both updates are batched into one re-render.",
        reviewSlug: "rendering-tracing",
      },
      // React ─ custom-hooks (additional)
      {
        question: "What is logged on first render, then after clicking?",
        code: `function useToggle(init = false) {
  const [on, setOn] = useState(init);
  const toggle = useCallback(() => setOn(v => !v), []);
  return [on, toggle];
}
// Used as:
const [on, toggle] = useToggle();
console.log(on); // first render`,
        options: ["true", "false", "undefined", "TypeError"],
        correct: 1,
        explanation: "useToggle initializes with false. First render logs false. After toggle() is called, it flips to true.",
        reviewSlug: "custom-hooks",
      },
      // React ─ use-effect (additional)
      {
        question: "What happens if you forget to return a cleanup function from a subscription effect?",
        code: `useEffect(() => {
  const sub = store.subscribe(setData);
  // No return
}, [store]);`,
        options: [
          "React throws a warning on unmount",
          "The subscription leaks — it fires even after the component unmounts",
          "React auto-cleans subscriptions",
          "The effect only runs once regardless",
        ],
        correct: 1,
        explanation: "Without cleanup, the subscription continues to fire store.subscribe callbacks even after the component is gone, potentially causing setState-on-unmounted-component warnings.",
        reviewSlug: "use-effect",
      },
      // React ─ functional-state (additional)
      {
        question: "What is the issue with this pattern?",
        code: `function UserList({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers);
  // ...
}`,
        options: [
          "useState cannot accept an array",
          "If initialUsers changes, users won't update — initial state is only used once",
          "setUsers is not available outside the component",
          "This pattern causes infinite re-renders",
        ],
        correct: 1,
        explanation: "useState only uses its argument on the first render. If initialUsers prop changes later, the state remains unchanged. Use useEffect to sync, or a key to reset.",
        reviewSlug: "functional-state",
      },
      // React ─ render-effect-order (additional)
      {
        question: "When does a ref callback fire?",
        code: `function App() {
  return <div ref={node => console.log(node ? 'attached' : 'detached')} />;
}`,
        options: [
          "During render, before the DOM exists",
          "After React commits the DOM — 'attached' on mount, 'detached' on unmount",
          "Only on unmount with null",
          "Same as useLayoutEffect",
        ],
        correct: 1,
        explanation: "Ref callbacks are called with the DOM node after mount ('attached') and with null before unmount ('detached'), synchronously after DOM commit.",
        reviewSlug: "render-effect-order",
      },
      // React ─ context-providers (additional)
      {
        question: "What renders when useContext is called and the Provider's value hasn't changed?",
        options: [
          "The component always re-renders when any state anywhere changes",
          "The component skips re-rendering — context comparison uses Object.is",
          "The component re-renders only if other props changed",
          "React throws an optimization warning",
        ],
        correct: 1,
        explanation: "React uses Object.is to compare context values. If the value reference hasn't changed, consumers don't re-render due to context.",
        reviewSlug: "context-providers",
      },
    ],

    // ── VARIANT 4 ──────────────────────────────────────────────────────────
    [
      // JS ─ async-promises
      {
        question: "What is logged?",
        code: `async function getValue() {
  return 42;
}
const result = getValue();
console.log(typeof result);`,
        options: ["'number'", "'object'", "'undefined'", "42"],
        correct: 1,
        explanation: "Async functions always return a Promise. typeof Promise instance is 'object'.",
        reviewSlug: "async-promises",
      },
      {
        question: "What is logged?",
        code: `Promise.resolve(1)
  .then(x => { console.log(x); return x + 1; })
  .then(x => { console.log(x); });`,
        options: ["1 then 2", "2 then 1", "1 then 1", "2 then 2"],
        correct: 0,
        explanation: "Each .then receives the return value of the previous. First handler logs 1 and returns 2. Second handler logs 2.",
        reviewSlug: "async-promises",
      },
      // JS ─ classes
      {
        question: "What is logged?",
        code: `class Person {
  constructor(name) { this.name = name; }
}
const p = new Person('Alice');
console.log(p instanceof Person, p instanceof Object);`,
        options: ["true true", "true false", "false true", "false false"],
        correct: 0,
        explanation: "Every class instance is an instance of its class and of Object (all objects inherit from Object.prototype).",
        reviewSlug: "classes",
      },
      // JS ─ destructuring
      {
        question: "What is logged?",
        code: `const matrix = [[1,2],[3,4]];
const [[a, b], [c, d]] = matrix;
console.log(a + d);`,
        options: ["4", "5", "6", "TypeError"],
        correct: 1,
        explanation: "Nested array destructuring: a=1, b=2, c=3, d=4. a+d = 1+4 = 5.",
        reviewSlug: "destructuring",
      },
      // JS ─ error-handling
      {
        question: "What is logged?",
        code: `function test() {
  try {
    return 'try';
  } catch (e) {
    return 'catch';
  } finally {
    console.log('finally');
  }
}
console.log(test());`,
        options: [
          "'try'",
          "'finally' then 'try'",
          "'try' then 'finally'",
          "'finally'",
        ],
        correct: 1,
        explanation: "finally always runs, even with a return in try. It runs before the return value is delivered to the caller. Output: 'finally' then 'try'.",
        reviewSlug: "error-handling",
      },
      // JS ─ execution-flow
      {
        question: "What is logged?",
        code: `let a = 1;
const fn = () => a;
a = 2;
console.log(fn());`,
        options: ["1", "2", "undefined", "ReferenceError"],
        correct: 1,
        explanation: "Closures capture a reference to the variable, not its value. When fn() is called, a is 2.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is logged?",
        code: `function outer() {
  var count = 0;
  return function() { return ++count; };
}
const inc = outer();
console.log(inc(), inc(), inc());`,
        options: ["'1 2 3'", "'0 1 2'", "'3 3 3'", "ReferenceError"],
        correct: 0,
        explanation: "Each call to inc() increments the closed-over count variable. First call: 1, second: 2, third: 3.",
        reviewSlug: "execution-flow",
      },
      // JS ─ generators
      {
        question: "What does for...of do with a generator?",
        code: `function* range(start, end) {
  for (let i = start; i <= end; i++) yield i;
}
const result = [...range(1, 4)];
console.log(result);`,
        options: ["[1,2,3,4]", "[1,2,3]", "undefined", "TypeError"],
        correct: 0,
        explanation: "Spread and for...of consume a generator until done. range(1,4) yields 1,2,3,4 so the array is [1,2,3,4].",
        reviewSlug: "generators",
      },
      // JS ─ map-set
      {
        question: "What is logged?",
        code: `const map = new Map();
map.set('a', 1).set('b', 2).set('a', 3);
console.log(map.size, map.get('a'));`,
        options: ["3 3", "2 3", "2 1", "3 1"],
        correct: 1,
        explanation: "Setting 'a' again overwrites its value. Map has 2 unique keys ('a','b'). map.get('a') returns the latest value: 3.",
        reviewSlug: "map-set",
      },
      // JS ─ modules
      {
        question: "What is the difference between named and default exports?",
        options: [
          "Default exports can only be functions",
          "A module can have multiple named exports but only one default export",
          "Named exports cannot be re-exported",
          "Default exports are always tree-shaken",
        ],
        correct: 1,
        explanation: "ES modules allow any number of named exports but only one default export per file.",
        reviewSlug: "modules",
      },
      // JS ─ spread-rest
      {
        question: "What is logged?",
        code: `function first(a, b, ...rest) {
  console.log(rest.length);
}
first(1, 2, 3, 4, 5);`,
        options: ["5", "3", "2", "0"],
        correct: 1,
        explanation: "a=1, b=2 consume the first two arguments. rest collects [3,4,5], which has length 3.",
        reviewSlug: "spread-rest",
      },
      // JS ─ syntax-compilation
      {
        question: "What does the following transpile from?",
        code: `// Before Babel:
class Greeter {
  greet = () => 'hello';
}`,
        options: [
          "A regular method on the prototype",
          "A class field that creates an arrow function instance property",
          "A static method",
          "A getter",
        ],
        correct: 1,
        explanation: "Class field syntax with an arrow function creates an own property on each instance — not on the prototype. It correctly binds 'this'.",
        reviewSlug: "syntax-compilation",
      },
      // JS ─ tagged-templates
      {
        question: "What can a tag function return?",
        options: [
          "Only strings",
          "Only the original template string unchanged",
          "Any value — object, number, DOM node, etc.",
          "Only arrays of strings",
        ],
        correct: 2,
        explanation: "Tag functions are just regular functions — they can return any value. Libraries like styled-components return React components.",
        reviewSlug: "tagged-templates",
      },
      // JS ─ weakmap-weakset
      {
        question: "What is logged?",
        code: `const wm = new WeakMap();
const obj = {};
wm.set(obj, 42);
console.log(wm.has(obj), wm.get(obj));`,
        options: ["true 42", "false undefined", "true undefined", "false 42"],
        correct: 0,
        explanation: "obj is a valid WeakMap key. wm.has(obj) is true and wm.get(obj) returns 42.",
        reviewSlug: "weakmap-weakset",
      },
      // React ─ component-identity
      {
        question: "What preserves component state between renders?",
        options: [
          "Passing the same props object reference",
          "The component type being the same at the same tree position",
          "Using React.memo",
          "Keeping the component file name unchanged",
        ],
        correct: 1,
        explanation: "React identifies components by their type and position in the tree. Same type at same position → state preserved.",
        reviewSlug: "component-identity",
      },
      // React ─ rendering-tracing
      {
        question: "Does a React re-render always update the DOM?",
        options: [
          "Yes — every re-render writes to the DOM",
          "No — React diffs the virtual DOM and only applies actual changes",
          "Yes — but only the changed components update the DOM",
          "No — DOM updates are batched for 16ms",
        ],
        correct: 1,
        explanation: "React re-renders produce a new virtual DOM tree. Only differences from the previous tree are applied to the real DOM.",
        reviewSlug: "rendering-tracing",
      },
      // React ─ custom-hooks
      {
        question: "What is true about custom hook return values?",
        options: [
          "Custom hooks must return an array like useState",
          "Custom hooks must return an object",
          "Custom hooks can return anything — value, array, object, or nothing",
          "Custom hooks must return a cleanup function",
        ],
        correct: 2,
        explanation: "Custom hooks are just functions. They can return a single value, a tuple, an object, or nothing at all — whatever makes sense for the abstraction.",
        reviewSlug: "custom-hooks",
      },
      // React ─ event-handling
      {
        question: "What is logged when the inner div is clicked?",
        code: `function App() {
  return (
    <div onClick={() => console.log('outer')} onClickCapture={() => console.log('capture')}>
      <div onClick={() => console.log('inner')}>click me</div>
    </div>
  );
}`,
        options: [
          "'inner' → 'outer' → 'capture'",
          "'capture' → 'inner' → 'outer'",
          "'outer' → 'capture' → 'inner'",
          "'inner' → 'capture' → 'outer'",
        ],
        correct: 1,
        explanation: "Capture phase fires first (top-down), then bubble phase (bottom-up). So: 'capture' → 'inner' → 'outer'.",
        reviewSlug: "event-handling",
      },
      // React ─ use-callback
      {
        question: "When should you NOT bother with useCallback?",
        options: [
          "When the function is used as a dependency in another hook",
          "When passing the function to a React.memo child",
          "When the function is defined and used only within the same component",
          "When the function captures state variables",
        ],
        correct: 2,
        explanation: "If the function is only called inline within the same component and not passed down or used as an effect dependency, useCallback adds overhead with no benefit.",
        reviewSlug: "use-callback",
      },
      // React ─ error-boundaries
      {
        question: "Can a functional component be an Error Boundary?",
        options: [
          "Yes — with useErrorBoundary hook",
          "No — Error Boundaries must be class components",
          "Yes — with the error attribute on <Suspense>",
          "Yes — with try/catch in the render function",
        ],
        correct: 1,
        explanation: "As of React 18, Error Boundaries must be class components. They rely on static getDerivedStateFromError and componentDidCatch which have no functional equivalents yet.",
        reviewSlug: "error-boundaries",
      },
      // React ─ suspense
      {
        question: "What happens when the lazy component finishes loading?",
        code: `<Suspense fallback={<Loading />}>
  <LazyChart />
</Suspense>`,
        options: [
          "React re-renders the Suspense boundary with no fallback and shows LazyChart",
          "The page reloads to show LazyChart",
          "React throws a re-mount error",
          "Loading stays visible until manually hidden",
        ],
        correct: 0,
        explanation: "Once the lazy component's Promise resolves, React re-renders the Suspense boundary, removes the fallback, and shows LazyChart.",
        reviewSlug: "suspense",
      },
      // React ─ use-effect
      {
        question: "What is the difference between useEffect and useLayoutEffect?",
        options: [
          "useLayoutEffect runs before render; useEffect runs after",
          "useLayoutEffect is synchronous and runs after DOM mutations before paint; useEffect runs after paint",
          "useEffect is for side effects; useLayoutEffect is for state updates",
          "They are identical — useLayoutEffect is just an alias",
        ],
        correct: 1,
        explanation: "useLayoutEffect fires synchronously after DOM mutations but before the browser paints. useEffect fires after paint. useLayoutEffect is used for DOM measurements to avoid flicker.",
        reviewSlug: "use-effect",
      },
      // React ─ functional-state
      {
        question: "What is the state shape after this update?",
        code: `const [user, setUser] = useState({ name: 'Alice', age: 30 });
setUser(prev => ({ ...prev, age: 31 }));`,
        options: [
          "{ name: 'Alice', age: 31 }",
          "{ age: 31 }",
          "{ name: 'Alice', age: 30 }",
          "{ name: undefined, age: 31 }",
        ],
        correct: 0,
        explanation: "Spreading prev and overriding age produces a new object with name preserved and age updated to 31.",
        reviewSlug: "functional-state",
      },
      // React ─ key-remounting
      {
        question: "What is the effect of this pattern?",
        code: `function App() {
  const [step, setStep] = useState(0);
  return <WizardStep key={step} step={step} />;
}`,
        options: [
          "WizardStep accumulates state across steps",
          "WizardStep gets fresh state on every step change",
          "WizardStep never re-renders",
          "step prop is passed but ignored",
        ],
        correct: 1,
        explanation: "Using step as the key forces WizardStep to fully unmount and remount on each step change, giving it a clean state slate.",
        reviewSlug: "key-remounting",
      },
      // React ─ render-effect-order
      {
        question: "What is the order for a child component mounting inside a parent?",
        options: [
          "Parent render → Parent useEffect → Child render → Child useEffect",
          "Parent render → Child render → Child useEffect → Parent useEffect",
          "Child render → Parent render → Parent useEffect → Child useEffect",
          "Parent render → Child render → Parent useEffect → Child useEffect",
        ],
        correct: 1,
        explanation: "React renders the full tree first (parent then children), then commits, then fires effects bottom-up (child useEffect before parent useEffect).",
        reviewSlug: "render-effect-order",
      },
      // React ─ context-providers
      {
        question: "How do you avoid re-rendering all context consumers on every parent render?",
        code: `function App() {
  const [user, setUser] = useState(null);
  return <UserContext.Provider value={user}>...`,
        options: [
          "Wrap the Provider's value in useMemo",
          "Use React.memo on the Provider",
          "Pass children as a prop to the Provider",
          "Call useCallback on the Provider",
        ],
        correct: 0,
        explanation: "useMemo({ ...user }) or memoizing the value object prevents the context value reference from changing on every render, avoiding unnecessary consumer re-renders.",
        reviewSlug: "context-providers",
      },
      // JS ─ async-promises (additional)
      {
        question: "What is logged?",
        code: `Promise.resolve()
  .then(() => Promise.resolve('inner'))
  .then(v => console.log(v));`,
        options: ["Promise { 'inner' }", "'inner'", "undefined", "TypeError"],
        correct: 1,
        explanation: "Returning a Promise from .then() causes the outer chain to wait for it. When 'inner' resolves, the next .then() receives the resolved value: 'inner'.",
        reviewSlug: "async-promises",
      },
      // JS ─ classes (additional)
      {
        question: "What is logged?",
        code: `class MyClass {
  #secret = 42;
  getSecret() { return this.#secret; }
}
const obj = new MyClass();
console.log(obj.getSecret(), '#secret' in obj);`,
        options: ["42 true", "42 false", "undefined true", "TypeError"],
        correct: 1,
        explanation: "Private fields (#secret) are truly private — not accessible via property access. '#secret' in obj returns false because private fields are not enumerable properties.",
        reviewSlug: "classes",
      },
      // JS ─ destructuring (additional)
      {
        question: "What is logged?",
        code: `const key = 'name';
const { [key]: value } = { name: 'Alice' };
console.log(value);`,
        options: ["undefined", "'name'", "'Alice'", "SyntaxError"],
        correct: 2,
        explanation: "Computed property destructuring uses bracket notation to dynamically specify the key. [key] evaluates to 'name', so value = 'Alice'.",
        reviewSlug: "destructuring",
      },
      // JS ─ error-handling (additional)
      {
        question: "What is logged?",
        code: `Promise.reject(new Error('bad'))
  .then(v => console.log('then:', v))
  .catch(e => console.log('catch:', e.message));`,
        options: ["'then: bad'", "'catch: bad'", "both log", "nothing"],
        correct: 1,
        explanation: "The rejected Promise skips .then() (which is for fulfilled values) and goes to .catch(). 'catch: bad' is logged.",
        reviewSlug: "error-handling",
      },
      // JS ─ execution-flow (additional)
      {
        question: "What is logged?",
        code: `const result = (function() {
  return 'from IIFE';
})();
console.log(result);`,
        options: ["undefined", "the function reference", "'from IIFE'", "TypeError"],
        correct: 2,
        explanation: "An IIFE (Immediately Invoked Function Expression) is defined and called immediately. Its return value is assigned to result.",
        reviewSlug: "execution-flow",
      },
      // JS ─ generators (additional)
      {
        question: "What makes a custom object iterable?",
        code: `const range = {
  from: 1, to: 3,
  [Symbol.iterator]() {
    let cur = this.from;
    return { next: () => cur <= this.to ? { value: cur++, done: false } : { done: true } };
  }
};
console.log([...range]);`,
        options: ["[1,2,3]", "[1,2,3,4]", "TypeError", "undefined"],
        correct: 0,
        explanation: "Implementing [Symbol.iterator] makes an object iterable. Spread and for...of use this protocol. The range yields 1, 2, 3.",
        reviewSlug: "generators",
      },
      // JS ─ spread-rest (additional)
      {
        question: "What is the difference between spread and Object.assign for shallow copies?",
        code: `const a = { x: 1 };
const copy1 = { ...a };
const copy2 = Object.assign({}, a);`,
        options: [
          "Spread triggers setters; Object.assign doesn't",
          "Object.assign triggers setters; spread copies the raw value",
          "They are functionally identical for plain objects",
          "Spread is deep; Object.assign is shallow",
        ],
        correct: 1,
        explanation: "Object.assign uses [[Set]] which triggers setters on the target. Spread uses [[DefineOwnProperty]] which bypasses setters. For plain objects they behave the same.",
        reviewSlug: "spread-rest",
      },
      // React ─ component-identity (additional)
      {
        question: "What happens to component state when you wrap it in a React.Fragment?",
        code: `// Before: <Child />
// After: <><Child /></>`,
        options: [
          "State is reset — Fragment is a different component type",
          "State is preserved — Fragment doesn't affect the identity of its children",
          "State doubles because Fragment renders twice",
          "An error is thrown for changing the structure",
        ],
        correct: 1,
        explanation: "Fragment is transparent to React's reconciler. Wrapping a component in a Fragment doesn't change its identity or position in the tree.",
        reviewSlug: "component-identity",
      },
      // React ─ rendering-tracing (additional)
      {
        question: "What is the purpose of React.StrictMode's double-invocation of render functions?",
        options: [
          "To test performance under load",
          "To detect side effects in render that would cause bugs with concurrent features",
          "To ensure components are pure by running them twice in production",
          "To pre-warm the component cache",
        ],
        correct: 1,
        explanation: "Strict Mode double-invokes render (and state initializers, reducers) in development to surface impure renders — those that have side effects or depend on mutable state.",
        reviewSlug: "rendering-tracing",
      },
      // React ─ custom-hooks (additional)
      {
        question: "What is logged when dispatch is called with { type: 'increment' }?",
        code: `function useCounter(init = 0) {
  const [state, dispatch] = useReducer((s, a) => {
    if (a.type === 'increment') return s + 1;
    return s;
  }, init);
  return [state, dispatch];
}
const [count, dispatch] = useCounter(5);
// Initial: count = 5
dispatch({ type: 'increment' });
// After: count = ?`,
        options: ["5", "6", "0", "1"],
        correct: 1,
        explanation: "useReducer with { type: 'increment' } runs the reducer: 5 + 1 = 6. The hook encapsulates the reducer logic cleanly.",
        reviewSlug: "custom-hooks",
      },
      // React ─ event-handling (additional)
      {
        question: "What is logged when typing in the input?",
        code: `function App() {
  const [val, setVal] = useState('');
  return (
    <input
      value={val}
      onChange={e => setVal(e.target.value)}
    />
  );
}`,
        options: [
          "Nothing — controlled inputs don't fire onChange",
          "The new character typed on each keystroke",
          "The full current value on each keystroke",
          "undefined",
        ],
        correct: 2,
        explanation: "onChange fires on every keystroke. e.target.value is the full current value of the input, which setVal stores in state to keep the input controlled.",
        reviewSlug: "event-handling",
      },
      // React ─ suspense (additional)
      {
        question: "What happens when a component inside Suspense throws a regular (non-Promise) error?",
        options: [
          "Suspense catches it and shows the fallback",
          "The error propagates to the nearest Error Boundary, not Suspense",
          "React silently swallows the error",
          "The page reloads automatically",
        ],
        correct: 1,
        explanation: "Suspense only handles thrown Promises (pending state). Regular errors propagate to Error Boundaries. Suspense and Error Boundaries handle different things.",
        reviewSlug: "suspense",
      },
      // React ─ use-effect (additional)
      {
        question: "What does useEffect with no dependency array do?",
        code: `useEffect(() => {
  console.log('effect');
});`,
        options: [
          "Runs once on mount only",
          "Never runs",
          "Runs after every render",
          "Runs only when props change",
        ],
        correct: 2,
        explanation: "No dependency array means the effect runs after every render — both on mount and after every re-render.",
        reviewSlug: "use-effect",
      },
      // React ─ context-providers (additional)
      {
        question: "What is logged in Child when two Providers of the same Context are nested?",
        code: `const Ctx = createContext('default');
function App() {
  return (
    <Ctx.Provider value="outer">
      <Ctx.Provider value="inner">
        <Child />
      </Ctx.Provider>
    </Ctx.Provider>
  );
}
function Child() {
  const v = useContext(Ctx);
  console.log(v);
  return null;
}`,
        options: ["'default'", "'outer'", "'inner'", "both 'outer' and 'inner'"],
        correct: 2,
        explanation: "useContext reads from the nearest Provider up the tree. The inner Provider is closer to Child, so 'inner' wins.",
        reviewSlug: "context-providers",
      },
    ],

    // ── VARIANT 5 ──────────────────────────────────────────────────────────
    [
      // JS ─ async-promises
      {
        question: "What does Promise.any do?",
        code: `Promise.any([
  Promise.reject('a'),
  Promise.resolve('b'),
  Promise.resolve('c'),
]).then(v => console.log(v));`,
        options: ["'a'", "'b'", "'c'", "AggregateError"],
        correct: 1,
        explanation: "Promise.any resolves with the first fulfilled promise, ignoring rejections. 'b' settles first (resolves), so it wins.",
        reviewSlug: "async-promises",
      },
      {
        question: "What is logged?",
        code: `const delay = ms => new Promise(r => setTimeout(r, ms));
async function run() {
  await delay(0);
  console.log('after');
}
run();
console.log('sync');`,
        options: ["'after' then 'sync'", "'sync' then 'after'", "'after'", "'sync'"],
        correct: 1,
        explanation: "await suspends run() so 'sync' logs first. After the timeout microtask resolves, 'after' logs.",
        reviewSlug: "async-promises",
      },
      // JS ─ classes
      {
        question: "What is logged?",
        code: `class A {
  constructor() { this.type = 'A'; }
}
class B extends A {
  constructor() {
    super();
    this.type = 'B';
  }
}
const b = new B();
console.log(b.type);`,
        options: ["'A'", "'B'", "undefined", "TypeError"],
        correct: 1,
        explanation: "super() calls A's constructor setting type='A', then B's constructor sets type='B'. Final value: 'B'.",
        reviewSlug: "classes",
      },
      // JS ─ destructuring
      {
        question: "What is logged?",
        code: `const swap = ([a, b]) => [b, a];
const [x, y] = swap([1, 2]);
console.log(x, y);`,
        options: ["'1 2'", "'2 1'", "'undefined undefined'", "TypeError"],
        correct: 1,
        explanation: "swap destructures [1,2] as a=1, b=2 and returns [b,a] = [2,1]. Destructuring the result gives x=2, y=1.",
        reviewSlug: "destructuring",
      },
      // JS ─ error-handling
      {
        question: "What is logged?",
        code: `class AppError extends Error {
  constructor(msg, code) {
    super(msg);
    this.code = code;
  }
}
try {
  throw new AppError('Not found', 404);
} catch (e) {
  console.log(e.code, e instanceof Error);
}`,
        options: ["'404 true'", "'404 false'", "'undefined true'", "TypeError"],
        correct: 0,
        explanation: "AppError extends Error. e.code is 404 (custom property). e instanceof Error is true because AppError inherits from Error.",
        reviewSlug: "error-handling",
      },
      // JS ─ execution-flow
      {
        question: "What is logged?",
        code: `const obj = {
  value: 42,
  getValue: function() { return this.value; },
};
const fn = obj.getValue;
console.log(fn());`,
        options: ["42", "undefined", "null", "TypeError"],
        correct: 1,
        explanation: "fn is called without a receiver. In non-strict mode this is the global object; in strict mode it's undefined. Neither has a value property, so undefined.",
        reviewSlug: "execution-flow",
      },
      {
        question: "What is logged?",
        code: `const a = [];
const b = [];
console.log(a == b, a === b);`,
        options: ["'true true'", "'false false'", "'true false'", "'false true'"],
        correct: 1,
        explanation: "Arrays are reference types. Two different array literals are not the same reference. Both == and === return false.",
        reviewSlug: "execution-flow",
      },
      // JS ─ generators
      {
        question: "What is logged?",
        code: `function* gen() {
  yield 'a';
  yield 'b';
}
const [first] = gen();
console.log(first);`,
        options: ["'a'", "'b'", "undefined", "TypeError"],
        correct: 0,
        explanation: "Destructuring a generator consumes it via iteration. Only the first value is taken, so first = 'a'.",
        reviewSlug: "generators",
      },
      // JS ─ map-set
      {
        question: "What is the insertion-order behavior of Map?",
        options: [
          "Map sorts keys alphabetically",
          "Map preserves insertion order when iterated",
          "Map uses hash-order like objects",
          "Map iteration order is undefined",
        ],
        correct: 1,
        explanation: "Unlike plain objects (which may reorder integer-like keys), Map always iterates in insertion order.",
        reviewSlug: "map-set",
      },
      // JS ─ modules
      {
        question: "What does import() (dynamic import) return?",
        code: `const mod = import('./utils.js');
console.log(typeof mod);`,
        options: ["'object'", "'function'", "'undefined'", "It throws synchronously"],
        correct: 0,
        explanation: "Dynamic import() returns a Promise. typeof Promise is 'object'.",
        reviewSlug: "modules",
      },
      // JS ─ spread-rest
      {
        question: "What is logged?",
        code: `const original = { a: 1, b: { c: 2 } };
const copy = { ...original };
copy.b.c = 99;
console.log(original.b.c);`,
        options: ["2", "99", "undefined", "TypeError"],
        correct: 1,
        explanation: "Spread creates a shallow copy. copy.b is the same object reference as original.b. Mutating copy.b.c also mutates original.b.c.",
        reviewSlug: "spread-rest",
      },
      // JS ─ syntax-compilation
      {
        question: "What is the output?",
        code: `const obj = { a: 1 };
const val = obj?.b?.c ?? 'fallback';
console.log(val);`,
        options: ["undefined", "null", "'fallback'", "TypeError"],
        correct: 2,
        explanation: "obj.b is undefined, so obj?.b?.c short-circuits to undefined. ?? returns 'fallback' because undefined is nullish.",
        reviewSlug: "syntax-compilation",
      },
      // JS ─ tagged-templates
      {
        question: "What is logged?",
        code: `function noop(strings, ...vals) {
  return String.raw({ raw: strings }, ...vals);
}
console.log(noop\`Line1\\nLine2\`);`,
        options: ["'Line1↵Line2'", "'Line1\\\\nLine2'", "'Line1\\nLine2'", "TypeError"],
        correct: 2,
        explanation: "String.raw uses the raw strings, so \\n is kept as literal backslash-n, not a newline character.",
        reviewSlug: "tagged-templates",
      },
      // JS ─ weakmap-weakset
      {
        question: "Why can't you use primitives as WeakMap keys?",
        options: [
          "Primitives can't be passed to functions",
          "Primitives are immutable",
          "Primitives can't be garbage collected — they'd be held forever, defeating the purpose",
          "Primitives cause hash collisions in WeakMap",
        ],
        correct: 2,
        explanation: "WeakMap's design relies on GC detecting when no other reference to a key exists. Primitives are values, not heap-allocated references, so the GC model doesn't apply.",
        reviewSlug: "weakmap-weakset",
      },
      // React ─ component-identity
      {
        question: "What is the effect of nesting a component definition inside another?",
        code: `function Outer() {
  function Inner() { return <span>hi</span>; }
  return <Inner />;
}`,
        options: [
          "Inner is memoized automatically",
          "A new Inner function is created every render, causing React to remount Inner on every Outer render",
          "React hoists Inner to module scope",
          "Inner cannot access Outer's state",
        ],
        correct: 1,
        explanation: "Defining Inner inside Outer creates a brand-new function reference each render. React sees a different component type each time and remounts Inner.",
        reviewSlug: "component-identity",
      },
      // React ─ rendering-tracing
      {
        question: "What triggers a re-render in this component?",
        code: `function App() {
  const ref = useRef(0);
  return <button onClick={() => { ref.current++; }}>+</button>;
}`,
        options: [
          "ref.current++ triggers a re-render",
          "Nothing — ref mutations don't trigger re-renders",
          "The button onClick causes a re-render",
          "useRef automatically schedules a re-render on write",
        ],
        correct: 1,
        explanation: "useRef mutations are invisible to React's rendering system. Mutating ref.current never schedules a re-render.",
        reviewSlug: "rendering-tracing",
      },
      // React ─ custom-hooks
      {
        question: "What is logged on first render, then after the timeout?",
        code: `function useDelay(ms) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setReady(true), ms);
    return () => clearTimeout(id);
  }, [ms]);
  return ready;
}
// Used as: const r = useDelay(100); console.log(r);`,
        options: [
          "true then false",
          "false then true",
          "true throughout",
          "false throughout",
        ],
        correct: 1,
        explanation: "useState initializes to false. After 100ms, the effect fires setReady(true), triggering a re-render where ready is true.",
        reviewSlug: "custom-hooks",
      },
      // React ─ event-handling
      {
        question: "What is the correct way to pass an argument to an event handler?",
        code: `// You want to call deleteItem(id) on click`,
        options: [
          "<button onClick={deleteItem(id)}>",
          "<button onClick={() => deleteItem(id)}>",
          "<button onClick={deleteItem}>",
          "<button onClick={deleteItem.bind(id)}>",
        ],
        correct: 1,
        explanation: "onClick={deleteItem(id)} calls deleteItem immediately during render. Wrapping in an arrow function defers execution until the click event.",
        reviewSlug: "event-handling",
      },
      // React ─ use-callback
      {
        question: "What is the dependency array bug here?",
        code: `const [items, setItems] = useState([]);
const addItem = useCallback((item) => {
  setItems([...items, item]);
}, []);`,
        options: [
          "setItems should not be in the callback",
          "items is used inside the callback but missing from deps — stale closure on update",
          "useCallback cannot be used with arrays",
          "The spread operator is not supported in useCallback",
        ],
        correct: 1,
        explanation: "items is captured at first render (empty array). Without items in deps, addItem always spreads the initial empty array. Use setItems(prev => [...prev, item]) instead.",
        reviewSlug: "use-callback",
      },
      // React ─ error-boundaries
      {
        question: "When does getDerivedStateFromError run?",
        options: [
          "Before every render to check for potential errors",
          "During the commit phase after the DOM updates",
          "During rendering when a descendant throws",
          "In the useEffect phase after paint",
        ],
        correct: 2,
        explanation: "getDerivedStateFromError is called during rendering when a descendant throws. It returns new state so the boundary renders a fallback UI.",
        reviewSlug: "error-boundaries",
      },
      // React ─ suspense
      {
        question: "What is React.lazy used for?",
        options: [
          "Lazily computing state values",
          "Splitting a component into a separate bundle chunk that loads on demand",
          "Deferring DOM updates",
          "Lazy-initializing useRef values",
        ],
        correct: 1,
        explanation: "React.lazy(() => import('./Component')) enables code splitting. The component's bundle is loaded on demand when it's first rendered.",
        reviewSlug: "suspense",
      },
      // React ─ use-effect
      {
        question: "What happens if useEffect returns a non-function value?",
        code: `useEffect(() => {
  return 42;
}, []);`,
        options: [
          "React uses 42 as the cleanup timeout in ms",
          "React ignores it silently in production but warns in development",
          "React throws a TypeError",
          "42 is returned to the caller of useEffect",
        ],
        correct: 1,
        explanation: "React expects either a cleanup function or nothing. Returning a non-function (like 42) triggers a warning in development and is ignored — no cleanup runs.",
        reviewSlug: "use-effect",
      },
      // React ─ functional-state
      {
        question: "What is the final value of items?",
        code: `const [items, setItems] = useState([1, 2, 3]);
setItems(prev => [...prev, 4]);
setItems(prev => prev.filter(n => n % 2 === 0));`,
        options: [
          "[2, 4]",
          "[1, 2, 3, 4]",
          "[2]",
          "[1, 3]",
        ],
        correct: 0,
        explanation: "Updates queue: first adds 4 → [1,2,3,4]. Second filters evens → [2,4]. Functional updates chain correctly.",
        reviewSlug: "functional-state",
      },
      // React ─ key-remounting
      {
        question: "What is the correct key to use for a stable list of database records?",
        options: [
          "Array index",
          "Math.random()",
          "The record's unique database ID",
          "The record's creation timestamp",
        ],
        correct: 2,
        explanation: "Database IDs are stable unique identifiers. Array index causes issues when items reorder; random keys cause remounts on every render.",
        reviewSlug: "key-remounting",
      },
      // React ─ render-effect-order
      {
        question: "What is logged on mount?",
        code: `function Child() {
  useEffect(() => { console.log('child effect'); });
  return null;
}
function Parent() {
  useEffect(() => { console.log('parent effect'); });
  return <Child />;
}`,
        options: [
          "'parent effect' → 'child effect'",
          "'child effect' → 'parent effect'",
          "'child effect' only",
          "'parent effect' only",
        ],
        correct: 1,
        explanation: "useEffect fires bottom-up after the entire tree commits. Child's effect fires before Parent's effect.",
        reviewSlug: "render-effect-order",
      },
      // React ─ context-providers
      {
        question: "What happens if you call useContext outside of a Provider?",
        options: [
          "React throws an invariant violation",
          "The hook returns the default value passed to createContext",
          "The hook returns null always",
          "The hook returns undefined always",
        ],
        correct: 1,
        explanation: "If no matching Provider is found above in the tree, useContext returns whatever was passed as the default to createContext — it doesn't throw.",
        reviewSlug: "context-providers",
      },
      // JS ─ async-promises (additional)
      {
        question: "What is logged?",
        code: `async function* asyncRange(start, end) {
  for (let i = start; i <= end; i++) yield i;
}
(async () => {
  const results = [];
  for await (const val of asyncRange(1, 3)) results.push(val);
  console.log(results);
})();`,
        options: ["[1,2,3]", "[1,2]", "TypeError", "undefined"],
        correct: 0,
        explanation: "Async generators yield values asynchronously. for await...of consumes them in order. results becomes [1,2,3].",
        reviewSlug: "async-promises",
      },
      // JS ─ classes (additional)
      {
        question: "What is logged?",
        code: `class Animal {
  #sound;
  constructor(sound) { this.#sound = sound; }
  #makeSound() { return this.#sound; }
  speak() { return this.#makeSound(); }
}
console.log(new Animal('woof').speak());`,
        options: ["'woof'", "undefined", "TypeError", "null"],
        correct: 0,
        explanation: "Private methods (#makeSound) are accessible within the class. speak() calls this.#makeSound() which returns the private #sound field.",
        reviewSlug: "classes",
      },
      // JS ─ destructuring (additional)
      {
        question: "What is logged?",
        code: `function process({ id, ...options } = {}) {
  console.log(id, Object.keys(options).length);
}
process({ id: 1, theme: 'dark', lang: 'en' });`,
        options: ["'1 2'", "'1 3'", "'undefined 2'", "TypeError"],
        correct: 0,
        explanation: "id destructures to 1. options collects the remaining properties { theme, lang } — 2 keys.",
        reviewSlug: "destructuring",
      },
      // JS ─ error-handling (additional)
      {
        question: "What is logged?",
        code: `function withRetry(fn) {
  try {
    return fn();
  } catch {
    return fn();
  }
}
let attempts = 0;
withRetry(() => {
  attempts++;
  if (attempts < 2) throw new Error('retry');
  return 'ok';
});
console.log(attempts);`,
        options: ["1", "2", "3", "0"],
        correct: 1,
        explanation: "First call throws (attempts=1), catch retries (attempts=2), second call succeeds. attempts is 2.",
        reviewSlug: "error-handling",
      },
      // JS ─ execution-flow (additional)
      {
        question: "What is logged?",
        code: `const obj = { value: 10 };
const { value } = obj;
obj.value = 99;
console.log(value);`,
        options: ["99", "10", "undefined", "TypeError"],
        correct: 1,
        explanation: "Destructuring copies the value at the time of destructuring. value is 10. Mutating obj.value afterwards doesn't change the extracted variable.",
        reviewSlug: "execution-flow",
      },
      // JS ─ generators (additional)
      {
        question: "What is logged?",
        code: `const iterable = {
  [Symbol.iterator]: function* () {
    yield 'x';
    yield 'y';
  }
};
for (const v of iterable) console.log(v);`,
        options: ["'x' then 'y'", "'y' then 'x'", "TypeError", "nothing"],
        correct: 0,
        explanation: "An object with [Symbol.iterator] as a generator function is iterable. for...of calls next() on the generator, yielding 'x' then 'y'.",
        reviewSlug: "generators",
      },
      // JS ─ syntax-compilation (additional)
      {
        question: "What does Babel transform class fields to for environments without native support?",
        code: `class Counter {
  count = 0;
}`,
        options: [
          "Prototype assignment: Counter.prototype.count = 0",
          "Assignment inside the constructor: this.count = 0",
          "A static property",
          "Object.defineProperty on the prototype",
        ],
        correct: 1,
        explanation: "Babel compiles class fields to constructor assignments. count = 0 becomes this.count = 0 at the start of the constructor.",
        reviewSlug: "syntax-compilation",
      },
      // React ─ component-identity (additional)
      {
        question: "What happens to Child's state when Parent conditionally wraps it?",
        code: `// Before: <Child />
// After: <div><Child /></div>`,
        options: [
          "State is preserved — same component type",
          "State resets — Child moved to a different tree position",
          "State merges with new parent's state",
          "React throws a reconciliation error",
        ],
        correct: 1,
        explanation: "Wrapping Child in a div changes its position in the tree. React unmounts the old Child and mounts a new one, destroying state.",
        reviewSlug: "component-identity",
      },
      // React ─ rendering-tracing (additional)
      {
        question: "What is logged during the render of this component?",
        code: `function App() {
  const [n, setN] = useState(0);
  if (n === 0) setN(1);  // Update during render
  return <div>{n}</div>;
}`,
        options: [
          "0 is displayed",
          "1 is displayed after one re-render (React re-renders synchronously for in-render updates)",
          "Infinite re-render loop",
          "TypeError — cannot call setState during render",
        ],
        correct: 1,
        explanation: "React allows state updates during render (like getDerivedStateFromProps). It re-renders immediately: n becomes 1 and renders without infinite loops because the condition gates it.",
        reviewSlug: "rendering-tracing",
      },
      // React ─ custom-hooks (additional)
      {
        question: "What is the final count after two calls to increment?",
        code: `function useCounter() {
  const [count, setCount] = useState(0);
  const increment = () => setCount(c => c + 1);
  return { count, increment };
}
const { count, increment } = useCounter();
increment(); increment();`,
        options: ["0", "1", "2", "undefined"],
        correct: 2,
        explanation: "Each increment uses a functional updater, so they chain: 0→1→2. count after two calls is 2.",
        reviewSlug: "custom-hooks",
      },
      // React ─ event-handling (additional)
      {
        question: "What is the difference between onFocus and onFocusCapture?",
        options: [
          "onFocus bubbles; onFocusCapture fires in capture phase (top-down)",
          "onFocusCapture only fires for the focused element itself",
          "They are identical — focus events don't bubble",
          "onFocusCapture is deprecated",
        ],
        correct: 0,
        explanation: "React follows the DOM event model. onFocus fires during bubble phase. onFocusCapture fires first (capture phase), before it reaches the focused element.",
        reviewSlug: "event-handling",
      },
      // React ─ error-boundaries (additional)
      {
        question: "What does componentDidCatch receive?",
        options: [
          "Only the error object",
          "The error and an info object with componentStack",
          "The error and the previous render's output",
          "Only the component stack string",
        ],
        correct: 1,
        explanation: "componentDidCatch(error, info) receives the thrown error and an info object containing componentStack — a string trace of the component hierarchy where the error occurred.",
        reviewSlug: "error-boundaries",
      },
      // React ─ functional-state (additional)
      {
        question: "What is the final count after this sequence in React 18?",
        code: `// Inside an async function (not an event handler):
setCount(c => c + 1);
setCount(c => c + 1);
setCount(c => c + 1);`,
        options: [
          "1 — only the last update applies",
          "3 — all updates batched and applied sequentially",
          "2 — first two are batched, last is separate",
          "0 — async updates are deferred to next tick",
        ],
        correct: 1,
        explanation: "React 18 auto-batches all state updates, including those in async functions. All three functional updates queue and apply in order: 0→1→2→3.",
        reviewSlug: "functional-state",
      },
      // React ─ render-effect-order (additional)
      {
        question: "What is useInsertionEffect used for?",
        options: [
          "Inserting DOM nodes before the layout phase",
          "Injecting CSS styles into the DOM before any layout reads occur",
          "A synonym for useLayoutEffect",
          "Deferring renders to the next frame",
        ],
        correct: 1,
        explanation: "useInsertionEffect fires before useLayoutEffect, allowing CSS-in-JS libraries to inject styles before the browser performs layout reads — avoiding layout thrash.",
        reviewSlug: "render-effect-order",
      },
    ],
  ],
};
