import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "let, const and Arrow Functions";
const B = "Template Literals";
const C = "Destructuring";
const D = "Spread and Rest";
const E = "Other Useful Features and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "full-stack-engineer",
  topicSlug: "modern-es6-features",
  idPrefix: "fs.es6",
  questions: [
    q(A, "What happens with const x = 1; x = 2;?", ["x quietly becomes 2", "TypeError: constant assignment", "Nothing — it's ignored", "x becomes undefined"], 1, "const bindings can't be reassigned."),
    q(A, "Can you push to an array declared with const?", ["No — const freezes the array's contents", "Yes — it blocks rebinding, not mutation", "Only once, right after it's declared", "Only when the file is in strict mode"], 1, "Use Object.freeze to prevent mutation."),
    q(A, "What scope do let and const have?", ["Function scope", "Block scope", "Global scope", "Module scope only"], 1, "Limited to the nearest { }."),
    q(A, "What happens if you use a let variable before its declaration in the same block?", ["It's undefined until assigned", "ReferenceError (TDZ)", "It's null until assigned", "It's hoisted with its value"], 1, "var would give undefined."),
    q(A, "What does const square = n => n * n; return for square(4)?", ["8", "16", "undefined", "A function"], 1, "Concise body returns automatically."),
    q(A, "How do you return an object literal from a concise arrow function?", ["() => { id: 1 }", "() => ({ id: 1 })", "() => return { id: 1 }", "() => [id: 1]"], 1, "Wrap it in parentheses."),
    q(A, "How does this behave inside an arrow function?", ["It's always the global object", "Taken from the outer scope", "It's the arrow function itself", "It's always undefined"], 1, "Arrows don't have their own this."),
    q(A, "Why is an arrow function a poor choice for an object method that uses this?", ["Too slow", "this won't refer to the object", "Arrows can't be properties", "It's fine"], 1, "Use method shorthand instead."),
    q(A, "Do arrow functions have their own arguments object?", ["Yes, like regular functions", "No — use rest params", "Only when they're named", "Only inside classes"], 1, "(...args) => args."),
    q(A, "Can an arrow function be used with new?", ["Yes", "No — it throws a TypeError", "Only without parameters", "Only in classes"], 1, "Arrows aren't constructors."),

    q(B, "What does `Total: ${2 + 3}` evaluate to?", ["\"Total: ${2 + 3}\"", "\"Total: 5\"", "\"Total: 23\"", "It throws"], 1, "Expressions inside ${} are evaluated."),
    q(B, "Which character delimits template literals?", ["Single quote", "Backtick `", "Double quote", "Slash"], 1, "Only backticks interpolate."),
    q(B, "What does 'Hi ${name}' (single quotes) produce?", ["\"Hi\" followed by the name", "The literal text Hi ${name}", "It throws a SyntaxError", "Hi undefined"], 1, "Normal strings don't interpolate."),
    q(B, "Can a template literal span multiple lines?", ["No — use \\n instead", "Yes — newlines are kept", "Only with \\n escapes", "Only in Node.js"], 1, "Handy for HTML or SQL snippets."),
    q(B, "What does `${user?.name ?? \"Guest\"}` give when user is null?", ["\"null\"", "\"Guest\"", "\"undefined\"", "It throws"], 1, "Any expression works inside ${}."),
    q(B, "What is a tagged template?", ["A string styled with CSS", "A function given the template's parts", "A comment inside a template", "A regex built from a template"], 1, "Used by libraries like styled-components."),
    q(B, "What does `${[1, 2, 3]}` produce?", ["\"[1, 2, 3]\"", "\"1,2,3\"", "\"123\"", "It throws"], 1, "Arrays convert with join(',')."),
    q(B, "What does `${{ a: 1 }}` produce?", ["\"{ a: 1 }\"", "\"[object Object]\"", "\"a: 1\"", "It throws"], 1, "Use JSON.stringify to show objects."),

    q(C, "What does const { name, age } = user; do?", ["Copies the whole user object", "Makes name and age from user's props", "Deletes name and age from user", "Renames user to name and age"], 1, "Object destructuring."),
    q(C, "What does const [first, second] = [\"a\", \"b\", \"c\"]; give second?", ["\"a\"", "\"b\"", "\"c\"", "undefined"], 1, "Array destructuring is positional."),
    q(C, "What does const { name: fullName } = user; create?", ["A variable called name", "fullName = user.name", "Both name and fullName", "Neither — it's invalid"], 1, "Rename while destructuring."),
    q(C, "What does const { role = \"viewer\" } = {}; give role?", ["undefined", "\"viewer\"", "null", "It throws"], 1, "Defaults apply when the value is undefined."),
    q(C, "What does const { role = \"viewer\" } = { role: null }; give role?", ["\"viewer\"", "null", "undefined", "It throws"], 1, "Defaults don't apply to null."),
    q(C, "How do you skip the first array element when destructuring?", ["const [_, b] = arr only", "const [, b] = arr", "const [skip b] = arr", "You can't"], 1, "A leading comma skips it."),
    q(C, "How do you swap a and b with destructuring?", ["[a, b] = [b, a]", "a, b = b, a", "swap(a, b)", "{a, b} = {b, a}"], 0, "No temp variable needed."),
    q(C, "What does const { address: { city } } = user; extract?", ["address", "user.address.city as city", "Both address and city", "Nothing"], 1, "Nested destructuring."),
    q(C, "What does function greet({ name }) { ... } expect as its argument?", ["A plain string", "An object with a name", "An array of names", "No arguments"], 1, "Parameter destructuring, common in React props."),
    q(C, "What does const { a } = null; do?", ["a is undefined", "Throws a TypeError", "a is null", "Nothing"], 1, "You can't destructure null or undefined."),

    q(D, "What does [...[1, 2], ...[3]] produce?", ["[[1, 2], [3]]", "[1, 2, 3]", "[1, 2]", "It throws"], 1, "Spread expands elements."),
    q(D, "What does { ...a, ...b } do when both have key x?", ["a's x is kept", "b's x wins", "It throws", "Both are merged"], 1, "Order matters."),
    q(D, "What does const copy = { ...user }; create?", ["A deep copy", "A shallow copy", "A reference to user", "An array of entries"], 1, "Use structuredClone for deep copies."),
    q(D, "What does function sum(...nums) { } give nums?", ["The first argument", "An array of all arguments", "An arguments object", "undefined"], 1, "Rest parameters gather the rest."),
    q(D, "What does const [head, ...tail] = [1, 2, 3]; give tail?", ["3", "[2, 3]", "[1, 2]", "2"], 1, "Rest in destructuring."),
    q(D, "What does const { password, ...safe } = user; give safe?", ["Only the password", "user minus password", "An empty object", "A TypeError"], 1, "A common way to omit fields."),
    q(D, "What does Math.max(...[4, 9, 2]) return?", ["NaN", "9", "[9]", "4"], 1, "Spread passes elements as separate arguments."),
    q(D, "Where must a rest parameter appear?", ["First", "Last", "Anywhere", "Only alone"], 1, "function f(a, ...rest)."),
    q(D, "What does [...\"hi\"] produce?", ["[\"hi\"]", "[\"h\", \"i\"]", "\"hi\"", "It throws"], 1, "Strings are iterable."),
    q(D, "How do you add an item to state immutably?", ["items.push(x)", "[...items, x]", "items[items.length] = x", "items.concat = x"], 1, "A new array."),

    q(E, "What does const obj = { name, age }; mean when name and age are variables?", ["A syntax error", "Short for { name: name, age: age }", "An array of the two values", "A destructuring assignment"], 1, "Property shorthand."),
    q(E, "What does const key = \"role\"; const o = { [key]: \"admin\" }; create?", ["{ key: \"admin\" }", "{ role: \"admin\" }", "{ \"[key]\": \"admin\" }", "It throws"], 1, "Computed property names."),
    q(E, "What does function greet(name = \"Guest\") {} do when called with no argument?", ["name is undefined", "name is \"Guest\"", "It throws", "name is null"], 1, "Default parameters."),
    q(E, "What do import and export do?", ["Load files over HTTP only", "Share values between ES modules", "Copy files", "Define classes"], 1, "export default or named exports."),
    q(E, "How many default exports can a module have?", ["Unlimited", "One", "Two", "None"], 1, "Plus any number of named exports."),
    q(E, "What does Object.entries({ a: 1, b: 2 }) return?", ["[\"a\", \"b\"]", "[[\"a\", 1], [\"b\", 2]]", "[1, 2]", "[{ a: 1 }, { b: 2 }]"], 1, "Key/value pairs."),
    q(E, "What does new Set([1, 1, 2]).size return?", ["3", "2", "1", "0"], 1, "Sets hold unique values."),
    q(E, "What is the common trap with { ...state } when state has nested objects?", ["It's too slow for big state", "Nested objects stay shared", "It deletes undefined keys", "It sorts the keys"], 1, "Spread each level you change."),
    q(E, "What does class syntax give you in ES6?", ["A brand-new object model", "Cleaner syntax over prototypes", "Private memory for each object", "Multiple inheritance"], 1, "Still prototypes underneath."),
    q(E, "What does Array.from({ length: 3 }, (_, i) => i * 2) return?", ["[0, 1, 2]", "[0, 2, 4]", "[2, 4, 6]", "[undefined x3]"], 1, "Creates and maps in one step."),
    q(E, "What does Object.freeze(config) prevent?", ["Reading any of config", "Top-level adds, removes, changes", "Deep changes at every level", "Nothing in strict mode"], 1, "Freeze is shallow."),
    q(E, "What does const [a = 1] = [undefined]; give a?", ["undefined", "1", "null", "It throws"], 1, "Defaults apply to undefined."),
  ],
};
