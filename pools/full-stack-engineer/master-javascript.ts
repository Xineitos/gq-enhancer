import type { MasterPool, MasterSeedQuestion, SeedQuestion } from "../types";

const m = (topic: string, section: string, subject?: string) =>
  (question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): MasterSeedQuestion =>
    ({ topic, section, question, options, correct, explanation, ...(subject ? { subject } : {}), ...(code ? { code } : {}) });

const AR = m("arrays-and-higher-order-functions", "Arrays & Higher-Order Functions");
const TY = m("type-conversion-and-syntax", "Type Conversion & Syntax");
const FL = m("execution-flow-and-regex", "Execution Flow & Regex");
const AS = m("async-promises", "Async & Promises", "javascript");
const CL = m("syntax-compilation", "Closures & Scope", "javascript");
const ES = m("modern-es6-features", "Modern ES6+ Features");

export const pool: MasterPool = {
  kind: "master",
  pathId: "full-stack-engineer",
  domain: "javascript",
  idPrefix: "fs.m.js",
  questions: [
    AR("What does [2, 4, 6].map((n, i) => n * i) return?", ["[2, 4, 6]", "[0, 4, 12]", "[0, 2, 4]", "[2, 8, 18]"], 1, "The second callback argument is the index."),
    AR("What does [\"a\", \"bb\", \"ccc\"].filter(s => s.length > 1).length return?", ["1", "2", "3", "0"], 1, "\"bb\" and \"ccc\" pass."),
    AR("What does [1, 2, 3].reduce((acc, n) => acc * n, 1) return?", ["6", "0", "1", "123"], 0, "1 × 1 × 2 × 3."),
    AR("What does [{ id: 1 }, { id: 2 }].map(o => o.id) return?", ["[{ id: 1 }, { id: 2 }]", "[1, 2]", "3", "[\"id\", \"id\"]"], 1, "Pluck one property."),
    AR("Which method stops as soon as it finds a matching element?", ["filter", "find", "map", "forEach"], 1, "some, every and findIndex also stop early."),
    AR("What does [3, 5, 8].some(n => n % 2 === 0) return?", ["false", "true", "8", "[8]"], 1, "8 is even."),
    AR("What does [3, 5, 8].every(n => n > 2) return?", ["false", "true", "[3, 5, 8]", "3"], 1, "All are greater than 2."),
    AR("What does [5, 1, 10].sort() return?", ["[1, 5, 10]", "[1, 10, 5]", "[10, 5, 1]", "[5, 1, 10]"], 1, "Default sort compares as strings."),
    AR("What does const out = [1, 2].forEach(n => n * 2); leave in out?", ["[2, 4]", "undefined", "[1, 2]", "2"], 1, "forEach returns undefined."),
    AR("What does [[1], [2, 3]].flatMap(a => a) return?", ["[[1], [2, 3]]", "[1, 2, 3]", "[1, [2, 3]]", "3"], 1, "Flattens one level."),
    AR("What does [\"x\", \"y\"].indexOf(\"z\") return?", ["undefined", "-1", "null", "2"], 1, "Missing values give -1."),
    AR("What does [1, 2, 3].includes(3) return?", ["false", "true", "2", "3"], 1, "Strict equality check."),
    AR("What does the original array look like after const s = [...nums].sort((a, b) => a - b); with nums = [3, 1, 2]?", ["[1, 2, 3]", "[3, 1, 2]", "[]", "[3, 2, 1]"], 1, "The spread made a copy."),
    AR("What does [1, 2, 3, 4].findLast(n => n % 2 === 1) return?", ["1", "3", "4", "undefined"], 1, "Searches from the end."),
    AR("What does [\"10\", \"10\", \"10\"].map(parseInt) return?", ["[10, 10, 10]", "[10, NaN, 2]", "[NaN, NaN, NaN]", "[10, 0, 2]"], 1, "parseInt(\"10\", 0) is 10, radix 1 is NaN, radix 2 is 2."),
    AR("What does this return?", ["30", "\"102030\"", "60", "NaN"], 2, "Sum the prices: 10 + 20 + 30.", `[{ p: 10 }, { p: 20 }, { p: 30 }].reduce((sum, o) => sum + o.p, 0);`),
    AR("What does Array.isArray(\"abc\") return?", ["true", "false", "3", "It throws"], 1, "Strings aren't arrays."),
    AR("Which method returns a new array with one element replaced (ES2023), without mutating?", ["splice", "with", "fill", "copyWithin"], 1, "arr.with(1, \"x\")."),
    AR("What does [1, 2, 3].slice(-2) return?", ["[1, 2]", "[2, 3]", "[3]", "[1]"], 1, "Negative indexes count from the end."),
    AR("What does [\"b\", \"a\"].reverse() do to the original array?", ["Nothing — it returns a copy", "Reverses it in place", "Empties the array", "Sorts it alphabetically"], 1, "reverse mutates; toReversed copies."),
    AR("What does a function that takes another function as an argument count as?", ["A closure over its scope", "A higher-order function", "A constructor function", "A generator function"], 1, "map, filter and setTimeout are examples."),

    TY("What does typeof \"5\" return?", ["\"number\"", "\"string\"", "\"object\"", "\"5\""], 1, "Quoted values are strings."),
    TY("What does typeof undefined return?", ["\"null\"", "\"undefined\"", "\"object\"", "It throws"], 1, "Its own type."),
    TY("What does \"10\" / 2 evaluate to?", ["\"5\"", "5", "NaN", "\"102\""], 1, "/ converts to numbers."),
    TY("What does \"3\" + 4 + 5 evaluate to?", ["12", "\"345\"", "\"39\"", "NaN"], 1, "String concatenation from left to right."),
    TY("What does 3 + 4 + \"5\" evaluate to?", ["\"345\"", "\"75\"", "12", "NaN"], 1, "7 first, then \"75\"."),
    TY("What does false == 0 evaluate to?", ["false", "true", "It throws", "NaN"], 1, "false coerces to 0."),
    TY("What does false === 0 evaluate to?", ["true", "false", "It throws", "NaN"], 1, "Different types."),
    TY("What does undefined == null evaluate to?", ["false", "true", "It throws", "undefined"], 1, "Special case of ==."),
    TY("What does [] == false evaluate to?", ["false", "true", "It throws", "undefined"], 1, "[] becomes \"\" then 0; false becomes 0."),
    TY("Which value is truthy?", ["0", "\"\"", "\" \"", "NaN"], 2, "A space is a non-empty string."),
    TY("What does Number(\"3.5\") return?", ["3", "3.5", "\"3.5\"", "NaN"], 1, "Converts the whole string."),
    TY("What does parseInt(\"3.9\") return?", ["4", "3", "3.9", "NaN"], 1, "parseInt stops at the dot."),
    TY("What does Number(null) return?", ["NaN", "0", "null", "It throws"], 1, "null → 0."),
    TY("What does Number(undefined) return?", ["0", "NaN", "undefined", "It throws"], 1, "undefined → NaN."),
    TY("What does String(123) + 1 evaluate to?", ["124", "\"1231\"", "NaN", "\"124\""], 1, "Explicit conversion then concatenation."),
    TY("What does !!0 evaluate to?", ["true", "false", "0", "NaN"], 1, "0 is falsy."),
    TY("What does Object.is(NaN, NaN) return?", ["false", "true", "It throws", "undefined"], 1, "Unlike ===."),
    TY("What does typeof typeof 1 return?", ["\"number\"", "\"string\"", "\"undefined\"", "It throws"], 1, "typeof always returns a string."),
    TY("What does \"b\" + \"a\" + +\"a\" + \"a\" evaluate to?", ["\"baaa\"", "\"baNaNa\"", "NaN", "It throws"], 1, "+\"a\" is NaN, which is then concatenated."),
    TY("Which comparison should you prefer by default?", ["==", "===", "Either", "Object.is always"], 1, "No hidden coercion."),
    TY("What does JSON.parse(\"5\") return?", ["\"5\"", "5", "It throws", "undefined"], 1, "Valid JSON number."),

    FL("What does this log?", ["A", "B", "A B", "nothing"], 2, "No break after case \"a\", so it falls through.", `switch ("a") {
  case "a": console.log("A");
  case "b": console.log("B");
}`),
    FL("What does for (const ch of \"hi\") iterate over?", ["Indexes", "Each character: h, i", "The whole string once", "Nothing"], 1, "Strings are iterable."),
    FL("What does for (const k in { a: 1, b: 2 }) give k?", ["1, 2", "\"a\", \"b\"", "[a, 1]", "Nothing"], 1, "Keys."),
    FL("What does user?.getName?.() return when user exists but has no getName?", ["It throws", "undefined", "null", "\"\""], 1, "Optional call."),
    FL("What does null ?? 0 ?? 5 return?", ["null", "0", "5", "undefined"], 1, "0 isn't null or undefined."),
    FL("What does /^[A-Z]/.test(\"apple\") return?", ["true", "false", "\"a\"", "null"], 1, "Must start with an uppercase letter."),
    FL("What does \"a-b-c\".split(\"-\") return?", ["\"abc\"", "[\"a\", \"b\", \"c\"]", "[\"a-b-c\"]", "3"], 1, "split by a string."),
    FL("What does \"cat bat\".replace(/at/g, \"og\") return?", ["\"cog bat\"", "\"cog bog\"", "\"cat bat\"", "\"og og\""], 1, "Global replace."),
    FL("What does /\\s/ match?", ["The literal letter s", "Any whitespace character", "Any string of characters", "Any symbol character"], 1, "Spaces, tabs, newlines."),
    FL("What does ? mean after a token, e.g. /colou?r/?", ["One or more of the token", "Optional (zero or one)", "Any single character", "The end of the input"], 1, "Matches color and colour."),
    FL("What does \"2026-12-07\".match(/(\\d+)-(\\d+)/)[2] return?", ["\"2026\"", "\"12\"", "\"07\"", "\"2026-12\""], 1, "Index 0 is the whole match; 1 and 2 are groups."),
    FL("What does /[^0-9]/ match?", ["Any single digit from 0 to 9", "Any character that isn't a digit", "The start of a number in the text", "Nothing — the pattern is invalid"], 1, "^ inside brackets negates."),
    FL("What does while (i < 3) i++; leave i as if it starts at 0?", ["2", "3", "4", "0"], 1, "Stops when i reaches 3."),
    FL("What does break do inside a for...of?", ["Skips one item", "Exits the loop", "Throws", "Nothing"], 1, "Works in for, for...of, while."),
    FL("What does \"Hello\".match(/l/g) return?", ["\"l\"", "[\"l\", \"l\"]", "2", "null"], 1, "All matches."),
    FL("What does flag m change in a regex?", ["Allows multiple groups", "^ and $ match per line", "Makes matching minimal", "Ignores letter case"], 1, "Multiline mode."),
    FL("What does this log?", ["small", "medium", "large", "nothing"], 1, "First true condition wins.", `const n = 50;
if (n < 10) console.log("small");
else if (n < 100) console.log("medium");
else console.log("large");`),
    FL("What does const { groups } = \"id=42\".match(/id=(?<num>\\d+)/); give groups.num?", ["42", "\"42\"", "undefined", "\"id\""], 1, "Named capture groups are strings."),

    AS("What does an async function return when it throws?", ["undefined", "A rejected promise", "It crashes the app", "null"], 1, "Catch it with try/catch or .catch."),
    AS("What does this log?", ["2 1", "1 2", "1", "2"], 1, "Synchronous log first, then the microtask.", `Promise.resolve().then(() => console.log(2));
console.log(1);`),
    AS("What does this log?", ["3 2 1", "1 3 2", "2 1 3", "1 2 3"], 1, "Sync, then microtask, then timer.", `setTimeout(() => console.log(2));
Promise.resolve().then(() => console.log(3));
console.log(1);`),
    AS("What does Promise.all([Promise.resolve(1), 2]) resolve with?", ["1", "[1, 2]", "2", "It rejects"], 1, "Plain values are treated as resolved."),
    AS("What does Promise.race([slow, fast]) resolve with?", ["slow's value", "fast's value", "Both", "Nothing"], 1, "First to settle wins."),
    AS("Which combinator never rejects?", ["Promise.all", "Promise.allSettled", "Promise.race", "Promise.any"], 1, "Reports each outcome."),
    AS("What does await Promise.reject(\"x\") do inside try { } catch (e) { }?", ["It returns \"x\" as the value", "It jumps to catch with e = \"x\"", "Nothing — the rejection is ignored", "It crashes the whole program"], 1, "Rejections become throws."),
    AS("What's the problem with await a(); await b(); when they're independent?", ["None — they already run in parallel", "They run one after another, not in parallel", "b runs first, then a runs", "They throw an error when combined"], 1, "Use Promise.all."),
    AS("What does fetch return?", ["The parsed JSON body", "A promise of a Response", "The body as a string", "The HTTP status code"], 1, "Then call res.json()."),
    AS("A fetch returns status 500. What does the promise do?", ["It rejects with the error", "Fulfils with res.ok === false", "It throws synchronously", "It retries automatically"], 1, "Check res.ok."),
    AS("What does .then(() => { return 5; }).then(x => x) give x?", ["undefined", "5", "A promise", "null"], 1, "Returned values pass down the chain."),
    AS("What does .finally(() => 99) pass to the next then?", ["99, which is the finally callback's value", "The original value, unchanged", "undefined, since finally clears it", "null, since finally resets the chain"], 1, "finally passes the result through."),
    AS("What does async function f() { return 1; } f() evaluate to?", ["1", "Promise { 1 }", "undefined", "It throws"], 1, "Always a promise."),
    AS("Inside an async function, what pauses at await?", ["The whole page", "Only that function", "All functions", "The event loop"], 1, "Other code keeps running."),
    AS("What does Promise.any([Promise.reject(1), Promise.resolve(2)]) resolve with?", ["1", "2", "[1, 2]", "It rejects"], 1, "First fulfilled."),
    AS("What happens to code written after an unhandled promise rejection in another callback?", ["It stops running for good after that", "It keeps running; the rejection is reported", "The page reloads itself to recover", "It's skipped until the next event-loop tick"], 1, "But always handle rejections."),
    AS("What does this log?", ["a b c", "a c b", "c a b", "b a c"], 1, "Code after await runs in a microtask.", `async function run() {
  console.log("a");
  await null;
  console.log("b");
}
run();
console.log("c");`),
    AS("Which keyword makes a function return a promise automatically?", ["await", "async", "yield", "defer"], 1, "async function."),
    AS("How do you add a timeout to a fetch?", ["fetch(url, 5000) as a second arg", "An AbortController / AbortSignal.timeout()", "Wrap the fetch call in setTimeout", "It isn't possible with fetch"], 1, "The request aborts."),
    AS("What does new Promise(r => r(1)).then(v => v + 1) resolve to?", ["1", "2", "undefined", "NaN"], 1, "1 + 1."),
    AS("What is the event loop's job?", ["Making loops and iterations run faster", "Running queued callbacks when the stack is empty", "Rendering DOM changes to the screen each frame", "Collecting garbage between each pair of tasks"], 1, "Microtasks drain before the next task."),

    CL("What does this log?", ["1", "2", "undefined", "ReferenceError"], 1, "var in the block reassigns the function-scoped x.", `function f() {
  var x = 1;
  { var x = 2; }
  console.log(x);
}
f();`),
    CL("What does this log?", ["undefined", "ReferenceError", "10", "null"], 0, "var hoisting: declared, not yet assigned.", `console.log(v);
var v = 10;`),
    CL("What does this do?", ["Logs undefined", "Throws ReferenceError", "Logs 10", "Logs null"], 1, "const is in the temporal dead zone.", `console.log(c);
const c = 10;`),
    CL("What does sayHi() do if declared later as function sayHi() { return \"hi\"; }?", ["It throws a ReferenceError", "It returns \"hi\" — declarations are hoisted", "It returns undefined until defined", "It returns null until defined"], 1, "Whole function is hoisted."),
    CL("What does this log?", ["0 0", "1 2", "1 1", "2 2"], 1, "The closure keeps incrementing the same n.", `const make = () => { let n = 0; return () => ++n; };
const inc = make();
console.log(inc(), inc());`),
    CL("What does this log?", ["1 1", "1 2", "2 2", "0 0"], 0, "Two separate closures, each with its own n.", `const make = () => { let n = 0; return () => ++n; };
console.log(make()(), make()());`),
    CL("Which declaration allows reassignment but is block-scoped?", ["var", "let", "const", "function"], 1, "let."),
    CL("What does this log?", ["3 3 3", "0 1 2", "1 2 3", "undefined"], 0, "var is shared; timers run after the loop.", `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);`),
    CL("What is the scope chain?", ["A list of nested loops", "Nested scopes searched from inner to outer", "The call stack of current functions", "The prototype chain of an object"], 1, "Closures rely on it."),
    CL("What does an IIFE do?", ["Imports a file into the current scope", "Runs a function now, in a private scope", "Declares a class with a private scope", "Defines a module's default export"], 1, "(function () { ... })();"),
    CL("Inside a regular function called as obj.fn(), what is this?", ["window", "obj", "undefined", "fn"], 1, "Determined by the call site."),
    CL("What does an arrow function use for this?", ["The object it's called on", "this from where it was defined", "Always undefined", "The global object always"], 1, "Lexical this."),
    CL("What does \"\" || \"x\" return, and \"\" ?? \"x\"?", ["\"x\", \"x\"", "\"x\", \"\"", "\"\", \"x\"", "\"\", \"\""], 1, "|| checks falsy, ?? checks null/undefined."),
    CL("What does null?.length return?", ["0", "undefined", "It throws", "null"], 1, "?. short-circuits."),
    CL("What does 1 && 0 && 2 return?", ["2", "0", "1", "false"], 1, "First falsy value."),
    CL("What does 0 || null || \"z\" return?", ["0", "\"z\"", "null", "true"], 1, "First truthy value."),
    CL("What does let total = 0; total ||= 10; give?", ["0", "10", "undefined", "NaN"], 1, "0 is falsy, so 10 is assigned."),
    CL("What does let total = 0; total ??= 10; give?", ["10", "0", "undefined", "null"], 1, "0 is not null/undefined."),
    CL("Why does a closure in a React handler sometimes show an old value?", ["A bug in React's event system", "It captured that render's variable", "Garbage collection reset the value", "Strict Mode replays old handlers"], 1, "A stale closure."),
    CL("Can an inner function read a variable declared in an outer function?", ["No", "Yes", "Only if global", "Only with this"], 1, "Lexical scoping."),
    CL("Can an outer function read a variable declared inside an inner function?", ["Yes", "No", "Only with var", "Only after return"], 1, "Scope only looks outward."),

    ES("What does const [a, , b] = [1, 2, 3]; give b?", ["2", "3", "undefined", "1"], 1, "The comma skips 2."),
    ES("What does const { x = 5 } = { x: undefined }; give x?", ["undefined", "5", "null", "It throws"], 1, "Defaults apply to undefined."),
    ES("What does { ...{ a: 1 }, a: 2 } produce?", ["{ a: 1 }", "{ a: 2 }", "{ a: [1, 2] }", "It throws"], 1, "Later keys win."),
    ES("What does Math.min(...[]) return?", ["0", "Infinity", "undefined", "It throws"], 1, "Math.min() with no args is Infinity."),
    ES("What does `${1 + 1} items` produce?", ["\"1 + 1 items\"", "\"2 items\"", "\"11 items\"", "It throws"], 1, "Evaluated inside ${}."),
    ES("What does ((a, b = 2) => a + b)(1) return?", ["1", "3", "NaN", "undefined"], 1, "Default parameter b = 2."),
    ES("What does const f = (...args) => args.length; f(1, 2, 3) return?", ["1", "3", "[1, 2, 3]", "0"], 1, "Rest gathers all arguments."),
    ES("What does const { a, ...rest } = { a: 1, b: 2, c: 3 }; give rest?", ["{ a: 1 }", "{ b: 2, c: 3 }", "[2, 3]", "{}"], 1, "Remaining properties."),
    ES("What does const x = 1; const obj = { x }; create?", ["{ \"x\": \"x\" }", "{ x: 1 }", "[1]", "It throws"], 1, "Shorthand property."),
    ES("What does Object.fromEntries([[\"a\", 1]]) return?", ["[[\"a\", 1]]", "{ a: 1 }", "\"a1\"", "It throws"], 1, "The reverse of Object.entries."),
    ES("Can a const object have its properties changed?", ["No — const freezes the object", "Yes — const only blocks rebinding", "Only number properties", "Only if declared with let"], 1, "Use Object.freeze to lock it."),
    ES("What does new Map([[\"k\", 1]]).get(\"k\") return?", ["undefined", "1", "\"k\"", "It throws"], 1, "Map keys can be any value."),
    ES("What does [...new Set(\"aab\")].join(\"\") return?", ["\"aab\"", "\"ab\"", "\"a\"", "\"ba\""], 1, "Set removes duplicates, keeping order."),
    ES("Which syntax creates a named export?", ["export default function f() {}", "export function f() {}", "module.exports = f", "import f"], 1, "Imported with { f }."),
    ES("What does const { a: { b } } = { a: { b: 7 } }; give b?", ["{ b: 7 }", "7", "undefined", "It throws"], 1, "Nested destructuring."),
    ES("What does Array.of(3) return compared with Array(3)?", ["The same thing: [3]", "[3] vs an empty length-3 array", "[3, 3, 3] vs [3]", "It throws a RangeError"], 1, "Array(3) creates empty slots."),
    ES("What does class A { #secret = 1; } give you?", ["A public instance field", "A private, class-only field", "A static class field", "A syntax error"], 1, "# fields are truly private."),
    ES("What does \"abc\".at(-1) return?", ["\"a\"", "\"c\"", "undefined", "It throws"], 1, "at() supports negative indexes."),
  ],
};
