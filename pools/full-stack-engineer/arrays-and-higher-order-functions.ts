import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "What Is a Higher-Order Function?";
const B = "map, filter and reduce";
const C = "find, some, every, includes and flatMap";
const D = "Sorting and Mutating Methods";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "full-stack-engineer",
  topicSlug: "arrays-and-higher-order-functions",
  idPrefix: "fs.arr",
  questions: [
    q(A, "What makes a function higher-order?", ["It's declared with the function keyword", "It takes or returns a function", "It's declared with async", "It uses this inside it"], 1, "map, filter and reduce are all higher-order."),
    q(A, "What arguments does map pass to its callback?", ["Only the element", "(element, index, array)", "(index, element)", "(accumulator, element)"], 1, "Most array methods use the same three."),
    q(A, "What does add10(5) return?", ["10", "15", "5", "A function"], 1, "makeAdder returns a function that remembers x.", `const makeAdder = (x) => (y) => x + y;
const add10 = makeAdder(10);
add10(5);`),
    q(A, "What is a callback?", ["The value a function returns", "A function passed in to call later", "A loop that repeats a call", "An event fired by the browser"], 1, "Array methods call it for each element."),
    q(A, "What does this log?", ["0 a, 1 b", "a 0, b 1", "a, b", "undefined"], 1, "forEach passes the element first, then the index.", `["a", "b"].forEach((x, i) => console.log(x, i));`),
    q(A, "Which statement about functions in JavaScript is true?", ["They can't be stored in variables", "They're first-class values, like any other", "They can only be declared at the top level", "They can be passed in, but never returned"], 1, "That's what makes higher-order functions possible."),
    q(A, "What does setTimeout(fn, 100) have in common with map?", ["Nothing at all", "Both take a callback", "Both return arrays", "Both run synchronously"], 1, "Both are higher-order."),
    q(A, "What does twice(x => x + 3)(1) return?", ["4", "7", "1", "NaN"], 1, "f(f(1)) = (1 + 3) + 3.", `const twice = (f) => (x) => f(f(x));`),

    q(B, "What does [1, 2, 3].map(n => n * 10) return?", ["[1, 2, 3]", "[10, 20, 30]", "60", "undefined"], 1, "map transforms each element."),
    q(B, "What does map return compared with the original array?", ["The same array, changed", "A new array of the same length", "A shorter array", "A single value"], 1, "The original isn't changed."),
    q(B, "What does [5, 12, 8, 20].filter(n => n > 10) return?", ["[5, 8]", "[12, 20]", "[true, false]", "2"], 1, "Keeps elements whose callback is truthy."),
    q(B, "What does [1, 2, 3, 4].reduce((sum, n) => sum + n, 0) return?", ["[1, 3, 6, 10]", "10", "0", "4"], 1, "The accumulator carries the running total."),
    q(B, "In reduce((acc, n) => ..., 0), what is the 0?", ["The starting index", "The accumulator's start", "The final return value", "A limit on iterations"], 1, "Always pass one."),
    q(B, "What does this return?", ["\"Book, Pen\"", "\"Book x2, Pen x5\"", "[\"Book\", \"Pen\"]", "\"Book x2, Pen x5, Bag x0\""], 1, "Filter out qty 0, format, join.", `const cart = [
  { name: "Book", qty: 2 },
  { name: "Pen",  qty: 5 },
  { name: "Bag",  qty: 0 },
];
cart.filter(i => i.qty > 0).map(i => \`\${i.name} x\${i.qty}\`).join(", ");`),
    q(B, "After const doubled = nums.map(n => n * 2);, what is nums?", ["Doubled", "Unchanged", "Empty", "undefined"], 1, "map is non-mutating."),
    q(B, "Which method would you use to turn users into an array of their emails?", ["filter", "map", "reduce", "find"], 1, "One output element per input element."),
    q(B, "What does [\"a\", \"b\", \"a\"].reduce((acc, x) => ({ ...acc, [x]: (acc[x] || 0) + 1 }), {}) return?", ["[2, 1]", "{ a: 2, b: 1 }", "3", "{ a: 1, b: 1 }"], 1, "reduce can build objects, e.g. counts."),
    q(B, "What does [1, 2, 3, 4].filter(n => n % 2).map(n => n * n) return?", ["[4, 16]", "[1, 9]", "[1, 4, 9, 16]", "[2, 4]"], 1, "Odd numbers are kept (n % 2 is 1, truthy), then squared."),
    q(B, "What does filter return when nothing matches?", ["undefined", "An empty array []", "null", "It throws"], 1, "Always an array."),
    q(B, "What does [3, 7, 2].reduce((max, n) => n > max ? n : max) return?", ["3", "7", "2", "12"], 1, "Without an initial value, the first element starts the accumulator."),

    q(C, "What does find return when no element matches?", ["null", "undefined", "-1", "[]"], 1, "findIndex returns -1 instead."),
    q(C, "What does users.find(u => u.admin) return?", ["An array of all admins", "The first admin object", "true, if any admin exists", "The admin's index"], 1, "Stops at the first match."),
    q(C, "What does [4, 9, 16].findIndex(n => n > 5) return?", ["9", "1", "2", "true"], 1, "The index of the first match."),
    q(C, "What does [1, 2, 3].some(n => n > 2) return?", ["false", "true", "3", "[3]"], 1, "At least one element matches."),
    q(C, "What does [1, 2, 3].every(n => n > 2) return?", ["true", "false", "[3]", "undefined"], 1, "Not all elements match."),
    q(C, "What does [].every(x => x > 100) return?", ["false", "true", "undefined", "It throws"], 1, "Vacuously true for an empty array."),
    q(C, "What does [].some(x => x > 0) return?", ["true", "false", "undefined", "It throws"], 1, "No element matches."),
    q(C, "What does [1, 2, 3].includes(\"2\") return?", ["true", "false", "1", "It throws"], 1, "includes uses strict equality, so \"2\" !== 2."),
    q(C, "What does [{ items: [\"a\", \"b\"] }, { items: [\"c\"] }].flatMap(o => o.items) return?", ["[[\"a\", \"b\"], [\"c\"]]", "[\"a\", \"b\", \"c\"]", "3", "[\"c\"]"], 1, "Maps, then flattens one level."),
    q(C, "What does [[1, 2], [3, [4]]].flat() return?", ["[1, 2, 3, 4]", "[1, 2, 3, [4]]", "[[1, 2], [3, [4]]]", "It throws"], 1, "flat() flattens one level by default."),
    q(C, "What does [NaN].includes(NaN) return?", ["false", "true", "undefined", "It throws"], 1, "includes handles NaN, unlike indexOf."),

    q(D, "What does [10, 9, 100, 1].sort() return?", ["[1, 9, 10, 100]", "[1, 10, 100, 9]", "[100, 10, 9, 1]", "Unchanged"], 1, "Default sort compares strings."),
    q(D, "How do you sort numbers ascending?", ["arr.sort()", "arr.sort((a, b) => a - b)", "arr.sort((a, b) => b - a)", "arr.order()"], 1, "A negative result puts a first."),
    q(D, "How do you sort numbers descending?", ["arr.sort((a, b) => a - b)", "arr.sort((a, b) => b - a)", "arr.reverse()", "arr.sort(-1)"], 1, "Swap the operands."),
    q(D, "Does sort() change the original array?", ["No", "Yes — it sorts in place", "Only for strings", "Only with a comparator"], 1, "It also returns the same array."),
    q(D, "Which method returns a sorted copy without mutating (ES2023)?", ["sort", "toSorted", "sorted", "orderBy"], 1, "Or copy first: [...arr].sort()."),
    q(D, "Which of these methods mutates the array?", ["map", "splice", "slice", "concat"], 1, "slice copies; splice changes the array."),
    q(D, "What does arr.splice(1, 2) do to [\"a\", \"b\", \"c\", \"d\"]?", ["Returns [\"b\", \"c\"] and leaves arr unchanged", "Removes \"b\" and \"c\" from arr and returns them", "Removes index 2 only", "Adds 2 at index 1"], 1, "splice(start, deleteCount)."),
    q(D, "What does [1, 2, 3, 4].slice(1, 3) return?", ["[1, 2, 3]", "[2, 3]", "[2, 3, 4]", "[3, 4]"], 1, "End index is exclusive."),
    q(D, "What do push and unshift return?", ["The added element", "The new length", "The array itself", "undefined"], 1, "A common surprise."),
    q(D, "How do you sort users by name alphabetically?", ["users.sort() — strings sort alphabetically by default", "users.sort((a, b) => a.name.localeCompare(b.name))", "users.sort((a, b) => a.name - b.name) on the names", "users.sort((a, b) => a.name > b.name) as a comparator"], 1, "Subtracting strings gives NaN."),

    q(E, "What does [1, 2, 3].map(n => { n * 2 }) return?", ["[2, 4, 6] — each item doubled", "[undefined, undefined, undefined]", "[1, 2, 3] — the originals unchanged", "A SyntaxError from the braces"], 1, "With braces you must write return."),
    q(E, "What does forEach return?", ["A new array", "undefined", "The original array", "The count"], 1, "Use map to build a new array."),
    q(E, "What does [].reduce((a, b) => a + b) do?", ["Returns 0", "Throws a TypeError", "Returns undefined", "Returns []"], 1, "No elements and no initial value."),
    q(E, "What does [\"1\", \"2\", \"3\"].map(parseInt) return?", ["[1, 2, 3]", "[1, NaN, NaN]", "[NaN, NaN, NaN]", "[\"1\", \"2\", \"3\"]"], 1, "map passes the index as parseInt's radix."),
    q(E, "Which correctly converts [\"1\", \"2\", \"3\"] to numbers?", ["map(parseInt)", "map(Number)", "map(String)", "map(isNaN)"], 1, "Number takes one argument."),
    q(E, "Why can't you break out of forEach early?", ["You can — break works there", "It visits every item; use for...of or some", "It's async, so break is ignored", "Calling break inside throws an error"], 1, "break is a syntax error inside the callback."),
    q(E, "A component calls items.sort() directly on a prop array. Why is that risky?", ["It's slow on large arrays", "sort mutates the parent's array", "sort returns undefined", "It isn't risky at all"], 1, "Copy first or use toSorted()."),
    q(E, "What is total?", ["34", "\"012220\"", "NaN", "\"34\""], 1, "The prices are strings, so + concatenates: \"0\" + \"12\" + \"2\" + \"20\" = \"012220\".", `const prices = ["12", "2", "20"];
const total = prices.reduce((sum, p) => sum + p, "0");`),
    q(E, "What does [1, 2, 3].indexOf(4) return?", ["undefined", "-1", "null", "false"], 1, "indexOf returns -1 when the value is missing."),
  ],
};
