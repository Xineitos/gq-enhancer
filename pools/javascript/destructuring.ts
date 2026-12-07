import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Array Destructuring";
const B = "Object Destructuring";
const C = "Nested Destructuring";
const D = "Function Parameter Destructuring";
const E = "Watch Out: Destructuring null or undefined Throws";

export const pool: TopicPool = {
  kind: "topic",
  subject: "javascript",
  topicSlug: "destructuring",
  idPrefix: "js.destr",
  questions: [
    q(A, "What does const [a, b] = [10, 20]; give a?", ["20", "10", "undefined", "[10, 20]"], 1, "Position-based."),
    q(A, "What does const [a, b] = [1]; give b?", ["1", "undefined", "null", "Error"], 1, "Missing positions are undefined."),
    q(A, "What does const [, second] = [\"x\", \"y\"]; give second?", ["\"x\"", "\"y\"", "undefined", "Error"], 1, "Skip with a comma."),
    q(A, "What does const [first, ...rest] = [1, 2, 3]; give rest?", ["3", "[2, 3]", "[1, 2]", "2"], 1, "Rest collects the remainder."),
    q(A, "What does const [x = 5] = []; give x?", ["undefined", "5", "null", "Error"], 1, "Default when undefined."),
    q(A, "What does const [x = 5] = [null]; give x?", ["5", "null", "undefined", "Error"], 1, "Defaults don't apply to null."),
    q(A, "How do you swap a and b?", ["a = b; b = a;", "[a, b] = [b, a];", "swap(a, b)", "{a, b} = {b, a}"], 1, "No temp variable."),
    q(A, "What does const [a, b] = \"hi\"; give b?", ["\"hi\"", "\"i\"", "undefined", "Error"], 1, "Strings are iterable."),
    q(A, "What does const [count, setCount] = useState(0) rely on?", ["Object destructuring", "Array destructuring of the returned pair", "Spread", "Rest"], 1, "Name them freely."),
    q(A, "Can you array-destructure a Map's entries in a loop?", ["No", "Yes — for (const [key, value] of map)", "Only Sets", "Only objects"], 1, "Entries are [k, v] pairs."),

    q(B, "What does const { name } = { name: \"Ana\", age: 30 }; give name?", ["undefined", "\"Ana\"", "30", "Error"], 1, "Matched by property name."),
    q(B, "What does const { email } = { name: \"Ana\" }; give email?", ["\"\"", "undefined", "null", "Error"], 1, "Missing property."),
    q(B, "What does const { name: fullName } = user; create?", ["name", "fullName holding user.name", "Both", "Error"], 1, "Rename."),
    q(B, "What does const { role = \"viewer\" } = {}; give role?", ["undefined", "\"viewer\"", "null", "Error"], 1, "Default value."),
    q(B, "What does const { role = \"viewer\" } = { role: \"\" }; give role?", ["\"viewer\"", "\"\"", "undefined", "null"], 1, "Only undefined triggers the default."),
    q(B, "What does const { id, ...others } = { id: 1, a: 2, b: 3 }; give others?", ["{ id: 1 }", "{ a: 2, b: 3 }", "[2, 3]", "Error"], 1, "Rest properties."),
    q(B, "What does const { name: n = \"Guest\" } = {}; give n?", ["undefined", "\"Guest\"", "name", "Error"], 1, "Rename plus default."),
    q(B, "Does object destructuring depend on property order?", ["Yes", "No — it matches by name", "Only for numbers", "Only with rest"], 1, "Arrays are positional."),
    q(B, "How do you destructure into existing variables?", ["{ a } = obj;", "({ a } = obj);", "let { a } = obj again", "Not possible"], 1, "Parentheses avoid a block parse."),
    q(B, "What does const { length } = \"hello\"; give length?", ["undefined", "5", "Error", "\"hello\""], 1, "Primitives are boxed for property access."),
    q(B, "How do you destructure a computed key?", ["Not possible", "const { [key]: value } = obj;", "const { key } = obj;", "const [key] = obj;"], 1, "Computed property names."),

    q(C, "What does const { address: { city } } = user; create?", ["address and city", "Only city", "Only address", "Error"], 1, "address isn't a variable here."),
    q(C, "What does const { a: { b } } = { a: { b: 2 } }; give b?", ["{ b: 2 }", "2", "undefined", "Error"], 1, "Nested pattern."),
    q(C, "What happens with const { address: { city } } = { };?", ["city is undefined", "TypeError — address is undefined", "city is null", "Nothing"], 1, "Nested destructuring of undefined throws."),
    q(C, "How do you guard nested destructuring when address may be missing?", ["You can't", "Provide a default: const { address: { city } = {} } = user;", "Use var", "Use rest"], 1, "Default the intermediate object."),
    q(C, "What does const [[x], y] = [[1], 2]; give x?", ["[1]", "1", "2", "Error"], 1, "Nested arrays."),
    q(C, "What does const { items: [first] } = { items: [\"a\", \"b\"] }; give first?", ["[\"a\"]", "\"a\"", "\"b\"", "Error"], 1, "Mix object and array patterns."),
    q(C, "What does const { data: { user: { name } } } = res; extract?", ["data", "res.data.user.name as name", "user", "Error always"], 1, "Deep extraction."),
    q(C, "Why can deep nested destructuring hurt readability?", ["It can't", "Long patterns are hard to read and throw if any level is missing", "It's slow", "It's invalid"], 1, "Keep it shallow."),
    q(C, "What does const { a: { b: renamed } } = { a: { b: 9 } }; give renamed?", ["undefined", "9", "{ b: 9 }", "Error"], 1, "Rename at a nested level."),

    q(D, "What does function greet({ name }) { return name; } return for greet({ name: \"Ana\" })?", ["undefined", "\"Ana\"", "{ name }", "Error"], 1, "Parameter destructuring."),
    q(D, "What does greet() throw for function greet({ name }) {}?", ["Nothing", "TypeError — can't destructure undefined", "ReferenceError", "SyntaxError"], 1, "No argument passed."),
    q(D, "How do you make greet() safe with no argument?", ["Use var", "function greet({ name } = {}) {}", "function greet(name) {}", "Use rest"], 1, "Default the whole parameter."),
    q(D, "What does function f({ size = 10 } = {}) {} give for f()?", ["undefined", "size = 10", "Error", "null"], 1, "Both defaults combine."),
    q(D, "Why are React props often destructured in the parameter list?", ["Required", "Clear documentation of what the component uses and shorter code", "Faster", "Security"], 1, "function Card({ title, body })."),
    q(D, "What does function sum([a, b]) { return a + b; } return for sum([2, 3])?", ["[2, 3]", "5", "NaN", "Error"], 1, "Array parameter destructuring."),
    q(D, "What's an advantage of an options object with destructuring over positional params?", ["None", "Arguments are named and order-independent, with easy defaults", "Faster", "Smaller"], 1, "fetchData({ page: 2, limit: 10 })."),
    q(D, "What does function f({ a, ...rest }) {} give rest for f({ a: 1, b: 2 })?", ["{ a: 1 }", "{ b: 2 }", "[2]", "Error"], 1, "Rest in parameters."),
    q(D, "What does arr.map(({ id }) => id) do?", ["Returns objects", "Returns an array of each object's id", "Errors", "Returns keys"], 1, "Destructuring in callbacks."),
    q(D, "What does Object.entries(obj).map(([k, v]) => k) return?", ["Values", "The object's keys", "Pairs", "Error"], 1, "Destructure entries."),

    q(E, "What does const { a } = null; do?", ["a is undefined", "Throws a TypeError", "a is null", "Nothing"], 1, "Can't destructure null."),
    q(E, "What does const { a } = undefined; do?", ["a is undefined", "Throws a TypeError", "Nothing", "a is null"], 1, "Can't destructure undefined."),
    q(E, "What does const [a] = null; do?", ["a is undefined", "Throws a TypeError (null is not iterable)", "a is null", "Nothing"], 1, "Arrays need an iterable."),
    q(E, "How do you safely destructure a possibly null response?", ["Ignore", "const { data } = res ?? {};", "const { data } = res!;", "Use var"], 1, "Fallback object."),
    q(E, "Does a default value protect against destructuring null?", ["Yes", "No — defaults apply only to undefined values, and null itself still throws", "Only for arrays", "Always"], 1, "Use ?? {}."),
    q(E, "An API sometimes returns user: null. Why does const { name } = res.user throw?", ["Bug", "You're destructuring null", "name is missing", "Typo"], 1, "Guard with ?? {}."),
    q(E, "What does const { a } = 0; do?", ["Throws", "a is undefined — numbers are boxed", "a is 0", "a is null"], 1, "Only null/undefined throw."),
    q(E, "What does const { length } = []; give?", ["undefined", "0", "Error", "null"], 1, "Arrays have length."),
    q(E, "Which is safest for optional props in a React component?", ["function C(props) { const { a } = props.x; }", "function C({ x = {} }) { const { a } = x; }", "function C({ x }) { const { a } = x; }", "None"], 1, "Default the nested object."),
    q(B, "What does const { a, a: alias } = { a: 1 }; give alias?", ["undefined", "1", "Error", "a"], 1, "You can destructure the same property twice."),
  ],
};
