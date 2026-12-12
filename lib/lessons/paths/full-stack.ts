import type { Lesson } from "../types";

// Full Stack Engineer — topics not already covered by the original JS/React lessons
// or by the Java Engineer path (those are linked in lib/paths/links.ts).
export const fullStackLessons: Lesson[] = [
  // ── JavaScript Core Concepts ────────────────────────────────────────────
  {
    slug: "arrays-and-higher-order-functions",
    title: "Arrays & Higher-Order Functions",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Almost every piece of data a full stack app touches arrives as an array — API responses, database rows, form fields. Higher-order array methods let you transform that data declaratively (you say what you want, not how to loop) in a few readable lines instead of hand-written loops. Use case 1: Turning an API response of users into a list of display names (map). Use case 2: Showing only in-stock products after a filter is applied (filter). Use case 3: Calculating a shopping cart total from its line items (reduce). The GQ asks you to predict the output of chained array methods and to spot the methods that mutate.",
      },
      {
        heading: "What Is a Higher-Order Function?",
        content:
          "A higher-order function either takes a function as an argument or returns one. Array methods like map and filter are higher-order: you pass a callback, and the method calls it for each element with (element, index, array).",
        code: `const nums = [1, 2, 3];
nums.forEach((n, i) => console.log(i, n));   // 0 1, 1 2, 2 3

const makeAdder = (x) => (y) => x + y;      // returns a function
const add10 = makeAdder(10);
console.log(add10(5));                       // 15`,
      },
      {
        heading: "map, filter and reduce",
        content:
          "map returns a new array of the same length with each element transformed. filter returns a new array containing only elements whose callback returns a truthy value. reduce walks the array carrying an accumulator and returns a single value — always pass an initial value, because without one reduce starts from the first element and throws a TypeError on an empty array. None of these change the original array.",
        code: `const cart = [
  { name: "Book", price: 12, qty: 2 },
  { name: "Pen",  price: 2,  qty: 5 },
  { name: "Bag",  price: 40, qty: 0 },
];

const names   = cart.map(item => item.name);              // ["Book", "Pen", "Bag"]
const inCart  = cart.filter(item => item.qty > 0);         // Book, Pen
const total   = cart.reduce((sum, item) => sum + item.price * item.qty, 0);  // 34

// Chaining
const summary = cart
  .filter(i => i.qty > 0)
  .map(i => \`\${i.name} x\${i.qty}\`)
  .join(", ");                                              // "Book x2, Pen x5"`,
      },
      {
        heading: "find, some, every, includes and flatMap",
        content:
          "find returns the first matching element (or undefined); findIndex returns its index (or -1). some returns true if at least one element matches; every returns true if all do (and true for an empty array). includes checks for a value with strict equality (so [1, 2].includes(\"2\") is false), except that it does find NaN. flatMap maps and then flattens one level.",
        code: `const users = [{ id: 1, admin: false }, { id: 2, admin: true }];

users.find(u => u.admin);          // { id: 2, admin: true }
users.find(u => u.id === 9);       // undefined
users.some(u => u.admin);          // true
users.every(u => u.admin);         // false
[].every(x => x > 100);            // true  (vacuously)
[1, 2, 3].includes(2);             // true

const orders = [{ items: ["a", "b"] }, { items: ["c"] }];
orders.flatMap(o => o.items);      // ["a", "b", "c"]`,
      },
      {
        heading: "Sorting and Mutating Methods",
        content:
          "sort() sorts in place — it reorders the original array, so any other code holding that array sees the new order — and, without a compare function, converts elements to strings — so numbers sort alphabetically. Pass (a, b) => a - b for numbers. Other mutating methods: push, pop, shift, unshift, splice and reverse. toSorted(), toReversed() and toSpliced() return new arrays without mutating (ES2023), or copy first with [...arr].",
        code: `const scores = [10, 9, 100, 1];
scores.sort();                        // [1, 10, 100, 9]   ← string order!
scores.sort((a, b) => a - b);         // [1, 9, 10, 100]

const original = [3, 1, 2];
const sorted = [...original].sort((a, b) => a - b);
console.log(original);                // [3, 1, 2] — untouched`,
      },
      {
        heading: "Common Traps",
        content:
          "forEach always returns undefined, so it can't be chained or used to build an array — use map. Forgetting to return inside a map callback with braces gives an array of undefined. reduce on an empty array with no initial value throws a TypeError. ['1', '2', '3'].map(parseInt) gives [1, NaN, NaN] because map passes the index as parseInt's radix argument: \"2\" is read in base 1 (invalid) and \"3\" in base 2 (where 3 isn't a digit).",
        code: `[1, 2, 3].map(n => { n * 2 });        // [undefined, undefined, undefined]
[1, 2, 3].map(n => n * 2);            // [2, 4, 6]

[].reduce((a, b) => a + b);           // TypeError: Reduce of empty array with no initial value
[].reduce((a, b) => a + b, 0);        // 0

["1", "2", "3"].map(parseInt);        // [1, NaN, NaN]
["1", "2", "3"].map(Number);          // [1, 2, 3]`,
      },
    ],
  },
  {
    slug: "type-conversion-and-syntax",
    title: "Type Conversion & Syntax",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "JavaScript converts types silently — instead of throwing an error on mixed types, it carries on and gives a wrong value — and most \"impossible\" bugs come from that: a price concatenated instead of added, a 0 treated as missing, a form value compared to a number. Use case 1: Adding two quantities read from input fields — they're strings, so \"2\" + \"3\" gives \"23\". Use case 2: Showing a discount only when one exists, where 0 is a valid discount but also falsy. Use case 3: Comparing an ID from a URL (a string) with an ID from the database (a number). The GQ is full of short snippets that test coercion and equality.",
      },
      {
        heading: "Types and typeof",
        content:
          "JavaScript has seven primitive types — string, number, bigint, boolean, undefined, symbol and null — plus objects (which include arrays and functions). typeof returns a string naming the type, with two famous quirks: typeof null is \"object\" (a historical bug, so a typeof x === \"object\" check also lets null through) and typeof a function is \"function\". Use Array.isArray to detect arrays, because typeof [] is just \"object\".",
        code: `typeof "hi";         // "string"
typeof 42;           // "number"
typeof NaN;          // "number"
typeof undefined;    // "undefined"
typeof null;         // "object"   ← quirk
typeof [];           // "object"
typeof (() => {});   // "function"
Array.isArray([]);   // true`,
      },
      {
        heading: "Implicit Coercion",
        content:
          "The + operator concatenates if either side is a string; otherwise it adds numbers. The other arithmetic operators (-, *, /, %) always convert to numbers. Unary + converts its operand to a number. Objects and arrays are converted to primitives first ([] becomes \"\", [1, 2] becomes \"1,2\").",
        code: `"5" + 3;       // "53"   (string wins)
"5" - 3;       // 2      (- converts to number)
"5" * "2";     // 10
+"42";         // 42
+"";           // 0
+"abc";        // NaN
1 + 2 + "3";   // "33"   (left to right: 3 then "33")
"1" + 2 + 3;   // "123"
[] + [];       // ""
[1, 2] + [3];  // "1,23"`,
      },
      {
        heading: "Equality: == vs ===",
        content:
          "=== (strict equality) compares type and value with no conversion — use it by default, so a comparison means exactly what it says. == (loose equality) converts types first, following rules that are hard to remember and that make surprising pairs equal, such as \"\" == 0 and 0 == false. One common, deliberate use of == is value == null, which matches both null and undefined. NaN is not equal to anything, including itself, so x === NaN is always false — use Number.isNaN() to test for it.",
        code: `1 === "1";            // false
1 == "1";             // true   (string converted to number)
0 == false;           // true
"" == 0;              // true
null == undefined;    // true
null === undefined;   // false
null == 0;            // false
NaN === NaN;          // false
Number.isNaN(NaN);    // true
Object.is(NaN, NaN);  // true`,
      },
      {
        heading: "Truthy and Falsy",
        content:
          "In a boolean context (if, &&, ||, !), every value is either truthy or falsy. The falsy values are exactly: false, 0, -0, 0n, \"\" (empty string), null, undefined and NaN. Everything else is truthy — including \"0\", \"false\", [] and {}. !! converts a value to its boolean.",
        code: `if ("0") console.log("runs");      // "0" is a non-empty string → truthy
if ([]) console.log("runs too");   // empty array is truthy
!!"";        // false
!!"text";    // true

const discount = 0;
discount || 10;     // 10  ← 0 is falsy, so the default wins (often a bug)
discount ?? 10;     // 0   ← ?? only falls back on null / undefined`,
      },
      {
        heading: "Explicit Conversion and Syntax Traps",
        content:
          "Convert deliberately with Number(), String(), Boolean() and parseInt()/parseFloat(). Number(\"12px\") is NaN while parseInt(\"12px\") is 12 (it parses until the first invalid character). Always pass a radix (the number base, usually 10) to parseInt — without one, text starting with \"0x\" is read as hexadecimal, so parseInt(\"0x10\") is 16. Automatic semicolon insertion (JavaScript adding a semicolon you left out at a line break) can bite: a return followed by a newline returns undefined, and the value on the next line is silently ignored.",
        code: `Number("42");        // 42
Number("12px");      // NaN
parseInt("12px", 10);// 12
parseFloat("3.5kg"); // 3.5
String(123);         // "123"
Boolean("");         // false

function getUser() {
  return              // ASI inserts a semicolon here
  { name: "Ana" };
}
getUser();           // undefined`,
      },
    ],
  },
  {
    slug: "execution-flow-and-regex",
    title: "Execution Flow & Regex",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Control flow decides which code runs, and regular expressions validate and extract text — together they power form validation, routing and data cleanup on both the front end and the back end. Use case 1: Validating that a sign-up email and phone number have the right format before sending them to the API. Use case 2: Looping through records and skipping or stopping on certain conditions. Use case 3: Extracting an order number like ORD-2026-00042 from a free-text support message. The GQ tests loop behaviour, short-circuit operators and what a regex matches or replaces.",
      },
      {
        heading: "Conditionals and switch",
        content:
          "if / else if / else runs the first truthy branch. The ternary condition ? a : b is an expression. switch compares with strict equality (===) and falls through to the next case unless you break or return.",
        code: `function shippingCost(country) {
  switch (country) {
    case "US":
    case "CA":
      return 5;          // US and CA share this case
    case "UK":
      return 8;
    default:
      return 15;
  }
}

const n = "1";
switch (n) {
  case 1: console.log("number"); break;   // not matched — "1" !== 1
  default: console.log("default");        // logs "default"
}`,
      },
      {
        heading: "Loops: for, for...of, for...in, while",
        content:
          "Use for...of to iterate values of arrays, strings, Maps and Sets. for...in iterates an object's enumerable keys (as strings) — don't use it for arrays, because you get the indexes as strings (\"0\", \"1\") rather than the values, plus any extra properties added to the array. while checks before each pass; do...while always runs at least once. break exits a loop, continue skips to the next iteration, and a label lets break/continue target an outer loop.",
        code: `const colors = ["red", "green"];
for (const c of colors) console.log(c);      // red, green  (values)
for (const k in colors) console.log(k);      // "0", "1"    (keys as strings)

const user = { name: "Ana", role: "admin" };
for (const key in user) console.log(key, user[key]);

for (let i = 0; i < 5; i++) {
  if (i === 1) continue;
  if (i === 3) break;
  console.log(i);                             // 0, 2
}`,
      },
      {
        heading: "Short-Circuit Evaluation, ?? and ?.",
        content:
          "&& returns the first falsy operand (or the last one); || returns the first truthy operand (or the last one); the right side isn't evaluated if the left decides the result. ?? returns the right side only when the left is null or undefined. Optional chaining ?. stops and returns undefined if a value along the path is null or undefined.",
        code: `const name = user && user.name;           // guard
const port = process.env.PORT || 3000;    // fallback for any falsy value
const count = response.count ?? 0;        // fallback only for null / undefined

const city = order?.customer?.address?.city;   // undefined instead of a TypeError
isAdmin && showAdminPanel();              // runs only if isAdmin is truthy`,
      },
      {
        heading: "Regular Expressions: Syntax",
        content:
          "Create a regex with a literal /pattern/flags or new RegExp(\"pattern\", \"flags\") (for dynamic patterns). Common pieces: \\d (digit), \\w (letter, digit or _), \\s (whitespace), . (any character), [abc] (a set), [^abc] (not in set), ^ and $ (start and end), quantifiers * (0+), + (1+), ? (0 or 1) and {2,4}. ( ) creates a capture group, (?<name>...) a named group. Flags: g (global — all matches), i (ignore case), m (multiline).",
        code: `const emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
emailRe.test("ana@example.com");    // true
emailRe.test("ana@example");        // false

const zip = /^\\d{5}$/;
zip.test("12345");                  // true
zip.test("1234");                   // false`,
      },
      {
        heading: "test, match, matchAll and replace",
        content:
          "regex.test(str) returns true/false. str.match(regex) returns the first match with its groups — or, with the g flag, an array of all matched strings (without groups). str.matchAll(regex) (requires g) returns every match with its groups. str.replace(regex, replacement) replaces the first match, or all matches with g; $1 or $<name> insert captured groups.",
        code: `const msg = "Refund ORD-2026-00042 and ORD-2026-00107 please";

msg.match(/ORD-(\\d{4})-(\\d+)/);       // ["ORD-2026-00042", "2026", "00042", ...]
msg.match(/ORD-\\d{4}-\\d+/g);          // ["ORD-2026-00042", "ORD-2026-00107"]

for (const m of msg.matchAll(/ORD-(?<year>\\d{4})-(?<num>\\d+)/g)) {
  console.log(m.groups.num);          // "00042", "00107"
}

"2026-12-07".replace(/(\\d+)-(\\d+)-(\\d+)/, "$3/$2/$1");   // "07/12/2026"
"a-b-c".replace(/-/g, "_");                               // "a_b_c"
"a-b-c".replace("-", "_");                                // "a_b-c"  (string: first only)`,
      },
      {
        heading: "Common Traps",
        content:
          "A regex with the g flag remembers lastIndex, so calling .test() repeatedly on the same regex alternates between true and false — valid input fails every other check. Forgetting ^ and $ makes a validation regex match a substring (/\\d{5}/ accepts \"abc12345xyz\"). In a string passed to new RegExp, backslashes must be doubled, because the string itself swallows a single one: \"\\d\" reaches the regex as just \"d\". for...in on an array iterates string keys and inherited properties — use for...of.",
        code: `const re = /a/g;
re.test("a");   // true   (lastIndex now 1)
re.test("a");   // false  (search starts at index 1)
re.test("a");   // true   (lastIndex reset to 0)

/\\d{5}/.test("abc12345xyz");     // true  — no anchors
/^\\d{5}$/.test("abc12345xyz");   // false`,
      },
    ],
  },

  // ── Advanced JavaScript ─────────────────────────────────────────────────
  {
    slug: "modern-es6-features",
    title: "Modern ES6+ Features",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Modern JavaScript — on the front end and in Node — is written with ES6+ features. They make code shorter and clearer, and every React component and Express handler you read will use them. Use case 1: Pulling fields out of an API response with destructuring instead of five lines of property access. Use case 2: Updating React state immutably with the spread operator ({ ...user, name }). Use case 3: Building messages and URLs with template literals instead of string concatenation. The GQ tests destructuring, spread/rest, arrow functions and template literals.",
      },
      {
        heading: "let, const and Arrow Functions",
        content:
          "let and const are block-scoped (unlike var). const prevents reassignment, but an object or array declared with const can still be modified. Arrow functions are a shorter function syntax; with a single expression they return it implicitly (wrap an object literal in parentheses). Arrow functions don't have their own this — they use the this of the surrounding scope — so they're great for callbacks but wrong as object methods that need this: inside such a method, this isn't the object, so this.count doesn't read the object's count.",
        code: `const list = [1, 2];
list.push(3);              // allowed — the array is mutable
// list = [];              // TypeError: assignment to constant variable

const double = n => n * 2;
const toUser = (name) => ({ name, active: true });   // parentheses for an object

const counter = {
  count: 0,
  incLater() {
    setTimeout(() => { this.count++; }, 100);   // arrow keeps counter's this
  },
};`,
      },
      {
        heading: "Template Literals",
        content:
          "Backtick strings can embed any expression with ${...} and span multiple lines without escape characters. Tagged templates pass the pieces to a function for custom processing.",
        code: `const user = { name: "Ana", items: 3 };
const msg = \`Hi \${user.name}, you have \${user.items} item\${user.items === 1 ? "" : "s"}\`;
// "Hi Ana, you have 3 items"

const url = \`/api/users/\${encodeURIComponent(user.name)}/orders?limit=\${10}\`;

const html = \`
  <li>\${user.name}</li>
\`;`,
      },
      {
        heading: "Destructuring",
        content:
          "Destructuring unpacks values from objects (by property name) and arrays (by position) into variables. You can rename (name: alias), set defaults (= value) used only when the value is undefined, nest patterns and collect the rest with ...rest. It works in function parameters too, which is how React props are usually read.",
        code: `const response = { id: 7, profile: { city: "Lisbon" }, tags: ["a", "b", "c"] };

const { id, profile: { city }, role = "user" } = response;   // nested + default
// id = 7, city = "Lisbon", role = "user"

const { id: userId } = response;                // rename → userId = 7
const [first, , third] = response.tags;         // skip an element → "a", "c"
const [head, ...rest] = response.tags;          // "a", ["b", "c"]

function Card({ title, subtitle = "" }) { ... } // destructured parameters`,
      },
      {
        heading: "Spread and Rest",
        content:
          "Spread (...) expands an array or object into individual elements or properties — for copying, merging and passing arguments. Rest (...) collects the remaining items into an array or object — in function parameters or destructuring. Later properties in an object spread override earlier ones. Spread makes shallow copies only: nested objects are still shared, so changing one through the copy also changes the original.",
        code: `const a = [1, 2], b = [3];
const merged = [...a, ...b];                  // [1, 2, 3]
Math.max(...merged);                          // 3

const user = { name: "Ana", role: "user" };
const updated = { ...user, role: "admin" };   // { name: "Ana", role: "admin" } — new object

function sum(...nums) {                        // rest parameter
  return nums.reduce((t, n) => t + n, 0);
}
sum(1, 2, 3);                                  // 6

const { role, ...withoutRole } = updated;      // object rest → { name: "Ana" }`,
      },
      {
        heading: "Other Useful Features and Common Traps",
        content:
          "Default parameters, shorthand properties ({ name } instead of { name: name }), computed keys ({ [key]: value }), optional chaining (?.) and nullish coalescing (??) round out everyday syntax. Traps: spread copies are shallow, so changing a nested object in the copy changes the original; defaults apply only to undefined, not null; arrow functions as object methods have the wrong this; and destructuring a property from undefined throws.",
        code: `const original = { name: "Ana", address: { city: "Lisbon" } };
const copy = { ...original };
copy.address.city = "Porto";
console.log(original.address.city);   // "Porto" — nested object was shared

function greet(name = "guest") { return name; }
greet(undefined);   // "guest"
greet(null);        // null — default not used

const { city } = undefined;           // TypeError: cannot destructure`,
      },
    ],
  },

  // ── React ───────────────────────────────────────────────────────────────
  {
    slug: "state-and-core-hooks",
    title: "State & Core Hooks",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Hooks are how modern React components remember data and interact with the outside world. useState drives everything interactive; useEffect handles data fetching, subscriptions and timers; useRef holds values that shouldn't trigger re-renders. Use case 1: A search box whose results update as the user types (useState). Use case 2: Loading a user's orders from the API when their profile page opens (useEffect). Use case 3: Focusing an input when a modal opens, or storing a timer ID (useRef). The GQ tests state updates, effect dependency arrays and cleanup.",
      },
      {
        heading: "useState",
        content:
          "useState returns the current value and a setter. Calling the setter schedules a re-render with the new value. State is a snapshot: inside one render, the variable keeps its value even after you call the setter. React batches multiple updates in the same event, so use the functional form setCount(c => c + 1) when the new value depends on the previous one.",
        code: `function Counter() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);      // count is still 0 in this render → ends at 1
  }

  function addThreeCorrectly() {
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);     // each uses the latest value → +3
  }

  return <button onClick={addThreeCorrectly}>{count}</button>;
}`,
      },
      {
        heading: "Updating Objects and Arrays Immutably",
        content:
          "Never mutate state directly — React compares references, so changing an object in place may not trigger a re-render and the screen keeps showing the old data. Create a new object or array with spread, map or filter instead.",
        code: `const [user, setUser] = useState({ name: "Ana", city: "Lisbon" });
setUser({ ...user, city: "Porto" });             // new object ✓
// user.city = "Porto"; setUser(user);           // same reference ✗ — may not re-render

const [items, setItems] = useState([]);
setItems(prev => [...prev, newItem]);            // add
setItems(prev => prev.filter(i => i.id !== id)); // remove`,
      },
      {
        heading: "useEffect and the Dependency Array",
        content:
          "useEffect runs a side effect after React has rendered and updated the screen. The dependency array controls when it re-runs: no array → after every render; [] → once after the first render (mount); [a, b] → after the first render and whenever a or b changes. Every value from the component that the effect uses should be listed — leave one out and the effect won't re-run when it changes, so it keeps working with the old value.",
        code: `useEffect(() => {
  document.title = \`\${count} items\`;
});                                  // every render

useEffect(() => {
  console.log("mounted");
}, []);                              // once

useEffect(() => {
  fetchOrders(userId);
}, [userId]);                        // when userId changes`,
      },
      {
        heading: "Cleanup and Data Fetching",
        content:
          "An effect can return a cleanup function, which runs before the effect re-runs and when the component unmounts — use it to clear timers, remove listeners and cancel requests. Without cleanup they keep running after the component is gone, and a new copy is added every time the effect re-runs. When fetching, guard against a slow earlier request finishing after a newer one (a race condition) by ignoring stale results or aborting the request.",
        code: `useEffect(() => {
  const id = setInterval(() => setSeconds(s => s + 1), 1000);
  return () => clearInterval(id);            // cleanup
}, []);

useEffect(() => {
  const controller = new AbortController();
  fetch(\`/api/users/\${userId}/orders\`, { signal: controller.signal })
    .then(res => res.json())
    .then(setOrders)
    .catch(err => { if (err.name !== "AbortError") setError(err); });
  return () => controller.abort();           // cancel if userId changes or we unmount
}, [userId]);`,
      },
      {
        heading: "useRef and the Rules of Hooks",
        content:
          "useRef returns a mutable object ({ current }) that survives re-renders; changing .current does not cause a re-render. Use it for DOM elements and for values like timer IDs. The rules of hooks: only call hooks at the top level of a component or custom hook — never inside loops, conditions or nested functions — so React can match each hook to its state by call order.",
        code: `function SearchBox() {
  const inputRef = useRef(null);
  useEffect(() => { inputRef.current.focus(); }, []);   // focus on mount
  return <input ref={inputRef} />;
}

// ✗ Breaks the rules: hook order changes between renders
if (isLoggedIn) {
  const [name, setName] = useState("");
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Setting state inside an effect that has no dependency array causes an infinite render loop. Leaving a used value out of the dependency array gives a stale closure — the effect keeps seeing an old value. Putting an object or function created during render in the dependency array makes the effect run every render, because it's a new reference each time. Reading state right after calling its setter still gives the old value.",
        code: `useEffect(() => {
  setCount(count + 1);    // ✗ no dependency array → render → effect → render → ...
});

function handleClick() {
  setCount(5);
  console.log(count);     // still the old value — state updates on the next render
}`,
      },
    ],
  },
  {
    slug: "error-boundaries-and-custom-hooks",
    title: "Error Boundaries & Custom Hooks",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Error boundaries keep one broken widget from crashing your whole app, and custom hooks let you write stateful logic once and reuse it everywhere. Use case 1: A dashboard where a failing chart shows \"Couldn't load this chart\" while the rest of the page keeps working. Use case 2: A useFetch hook that handles loading, error and data states for every API call in the app. Use case 3: A useLocalStorage hook that keeps a user's preferences in sync with the browser's storage. The GQ tests what error boundaries can and can't catch and how custom hooks share logic (not state).",
      },
      {
        heading: "What an Error Boundary Is",
        content:
          "An error boundary is a component that catches JavaScript errors thrown while rendering its child tree, shows a fallback UI instead, and lets you log the error. Without one, an error during rendering unmounts the entire React tree, leaving a blank page. Error boundaries must be class components (React has no hook equivalent of these two methods) that implement static getDerivedStateFromError (to show the fallback) and/or componentDidCatch (to log).",
        code: `class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };              // render the fallback next
  }

  componentDidCatch(error, info) {
    logToService(error, info.componentStack);  // side effects go here
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? <p>Something went wrong.</p>;
    return this.props.children;
  }
}`,
      },
      {
        heading: "Placing Error Boundaries",
        content:
          "Wrap independent sections of the UI — a sidebar, each dashboard widget, a route — so a failure stays contained. One boundary at the very top catches everything but replaces the whole app with the fallback; boundaries around every tiny component add repetitive code and can leave a half-broken screen dotted with small error messages. Many teams use the react-error-boundary package, which provides an ErrorBoundary component with a reset option.",
        code: `<Layout>
  <ErrorBoundary fallback={<p>Chart unavailable</p>}>
    <RevenueChart />
  </ErrorBoundary>
  <ErrorBoundary fallback={<p>Orders unavailable</p>}>
    <RecentOrders />
  </ErrorBoundary>
</Layout>`,
      },
      {
        heading: "What Error Boundaries Don't Catch",
        content:
          "They only catch errors during rendering, in lifecycle methods and in constructors of their children. They don't catch errors in event handlers (use try/catch there), in asynchronous code like setTimeout or fetch callbacks, during server-side rendering, or errors thrown by the boundary itself. Event handlers and async callbacks run outside React's rendering, so the boundary never sees their errors — an uncaught one only shows up in the browser console, and the user sees no message while the action quietly fails. To send an async error to a boundary, store it in state and throw it during render.",
        code: `function SaveButton() {
  const [error, setError] = useState(null);
  if (error) throw error;              // rethrow during render → boundary catches it

  async function handleClick() {
    try {
      await saveOrder();               // errors here are NOT caught by boundaries
    } catch (e) {
      setError(e);
    }
  }
  return <button onClick={handleClick}>Save</button>;
}`,
      },
      {
        heading: "Custom Hooks",
        content:
          "A custom hook is a function whose name starts with use and that calls other hooks. It extracts stateful logic so several components can reuse it. Each component that calls a custom hook gets its own independent state — hooks share logic, not data. Custom hooks follow the same rules of hooks.",
        code: `function useFetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    fetch(url)
      .then(res => { if (!res.ok) throw new Error(res.statusText); return res.json(); })
      .then(json => { if (!ignore) setData(json); })
      .catch(err => { if (!ignore) setError(err); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [url]);

  return { data, error, loading };
}

function Orders() {
  const { data, error, loading } = useFetch("/api/orders");
  if (loading) return <p>Loading…</p>;
  if (error) return <p>Failed: {error.message}</p>;
  return <OrderList orders={data} />;
}`,
      },
      {
        heading: "Another Example and Common Traps",
        content:
          "Custom hooks can wrap browser APIs too, like localStorage. Traps: naming a function without the use prefix means React's linter can't check the rules of hooks; expecting two components using the same custom hook to share state (they don't — use context or a store for shared state); calling a custom hook conditionally; and trying to catch event-handler errors with an error boundary.",
        code: `function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

const [theme, setTheme] = useLocalStorage("theme", "dark");`,
      },
    ],
  },
];
