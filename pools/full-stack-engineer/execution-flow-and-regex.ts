import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Conditionals and switch";
const B = "Loops: for, for...of, for...in, while";
const C = "Short-Circuit Evaluation, ?? and ?.";
const D = "Regular Expressions: Syntax";
const E = "test, match, matchAll and replace";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "full-stack-engineer",
  topicSlug: "execution-flow-and-regex",
  idPrefix: "fs.flow",
  questions: [
    q(A, "What does this log?", ["one", "one two", "two", "nothing"], 1, "Without break, case 1 falls through into case 2.", `switch (1) {
  case 1: console.log("one");
  case 2: console.log("two");
}`),
    q(A, "How does switch compare the value to each case?", ["With loose equality (==)", "With strict equality (===)", "With Object.is, like React", "By comparing types only"], 1, "switch (\"1\") won't match case 1."),
    q(A, "What does this log?", ["number", "default", "nothing", "string"], 1, "\"1\" !== 1, so the default branch runs.", `switch ("1") {
  case 1: console.log("number"); break;
  default: console.log("default");
}`),
    q(A, "What does const label = age >= 18 ? \"adult\" : \"minor\"; give when age is 20?", ["\"minor\"", "\"adult\"", "true", "20"], 1, "The ternary picks the first value when true."),
    q(A, "When does an else if branch run?", ["Always, right after the if branch runs", "When all earlier ones fail and its own passes", "Only if the first if condition was true", "Never, when a final else is also present"], 1, "First match wins."),
    q(A, "What is a guard clause?", ["A try/catch around risky code", "An early return for an edge case", "The default branch of a switch", "A label used to break loops"], 1, "Reduces nesting."),
    q(A, "What does if (\"0\") { ... } do?", ["Skips the block — \"0\" is 0", "Runs it — \"0\" is truthy", "Throws a TypeError", "Depends on strict mode"], 1, "Only the empty string is a falsy string."),

    q(B, "What does for...of iterate over in an array?", ["Indexes", "Values", "Keys as strings", "Properties"], 1, "for (const x of arr) gives each element."),
    q(B, "What does for...in iterate over?", ["The array's values", "Enumerable keys, as strings", "Only own numeric indexes", "Symbol-keyed properties"], 1, "Meant for object keys."),
    q(B, "What does this log?", ["a string, b string", "0 number, 1 number", "0 string, 1 string", "undefined"], 2, "for...in gives the array's keys, and keys are strings.", `for (const k in ["a", "b"]) console.log(k, typeof k);`),
    q(B, "How do you loop over an object's key/value pairs?", ["for (const x of obj) directly", "for (const [k, v] of Object.entries(obj))", "obj.forEach((v, k) => ...) on the object", "for (const v in obj) to get the values"], 1, "Plain objects aren't iterable with for...of."),
    q(B, "What happens with for (const x of { a: 1 })?", ["It logs 1", "TypeError: not iterable", "It logs \"a\"", "Nothing happens"], 1, "Use Object.keys/values/entries."),
    q(B, "What does this log?", ["0 1 2", "3 3 3", "undefined x3", "1 2 3"], 0, "let creates a new binding each iteration.", `for (let i = 0; i < 3; i++) setTimeout(() => console.log(i));`),
    q(B, "What does this log?", ["0 1 2", "3 3 3", "undefined x3", "1 2 3"], 1, "var is shared across iterations; callbacks run after the loop.", `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));`),
    q(B, "What does continue do in a for loop?", ["Exits the loop", "Skips to the next pass", "Restarts from 0", "Nothing at all"], 1, "break exits instead."),
    q(B, "When does a do...while body run at least once?", ["Never", "Always", "Only if true", "Only in strict mode"], 1, "The condition is checked after the body."),

    q(C, "What does user && user.name return when user is null?", ["undefined", "null", "It throws", "\"\""], 1, "&& returns the first falsy operand."),
    q(C, "What does \"\" || \"guest\" return?", ["\"\"", "\"guest\"", "true", "undefined"], 1, "|| falls back on any falsy value."),
    q(C, "What does 0 ?? 10 return?", ["10", "0", "null", "undefined"], 1, "?? only falls back on null or undefined."),
    q(C, "What does 0 || 10 return?", ["0", "10", "true", "null"], 1, "0 is falsy."),
    q(C, "What does user?.address?.city return when address is undefined?", ["It throws", "undefined", "null", "\"\""], 1, "?. short-circuits safely."),
    q(C, "What does obj.method?.() do when method doesn't exist?", ["Throws a TypeError", "Returns undefined, no call", "Calls a no-op default", "Returns null"], 1, "Optional call."),
    q(C, "What does isLoggedIn && renderMenu() do when isLoggedIn is false?", ["Calls renderMenu", "Doesn't call renderMenu", "Throws", "Calls it twice"], 1, "Short-circuit evaluation."),
    q(C, "Which is the best default for a page size where 0 is a valid choice?", ["size || 20", "size ?? 20", "size && 20", "!size"], 1, "|| would replace 0 with 20."),
    q(C, "What does let count; count ??= 5; leave count as?", ["undefined", "5", "null", "0"], 1, "??= assigns only when null or undefined."),

    q(D, "What does ^ mean at the start of a regex?", ["Not, inside a class", "Start of string (or line)", "Any single character", "Repeat the previous token"], 1, "$ is the end."),
    q(D, "What does \\d match?", ["Any letter", "Any digit 0–9", "Whitespace", "A dot"], 1, "\\D is the opposite."),
    q(D, "What does \\w match?", ["Whitespace", "Letters, digits and underscore", "Only letters", "Words separated by spaces"], 1, "Word characters."),
    q(D, "What does + mean after a token?", ["Zero or more", "One or more", "Exactly one", "Optional"], 1, "* is zero or more, ? is optional."),
    q(D, "What does /^\\d{3}-\\d{4}$/ match?", ["Any run of digits anywhere in the text", "Exactly 3 digits, a dash, 4 digits — only", "Either 3 or 4 digits with a dash between", "A 3-4 digit phone number anywhere in it"], 1, "Anchored at both ends."),
    q(D, "What does the i flag do?", ["Inverts the match", "Case-insensitive matching", "Integer mode", "Ignores whitespace"], 1, "/hello/i matches HELLO."),
    q(D, "What does the g flag do?", ["Groups the matches", "Finds every match", "Greedy mode only", "Global variables"], 1, "Used with match, replace, matchAll."),
    q(D, "What does [aeiou] match?", ["The text aeiou", "Any single vowel", "Any letter", "Nothing"], 1, "A character class."),
    q(D, "How do you match a literal dot?", [".", "\\.", "[dot]", "\\d"], 1, "An unescaped . matches any character."),
    q(D, "What do parentheses ( ) do in a regex?", ["Comments", "Create a capturing group", "Make it optional", "Anchor"], 1, "Captured text is available in the match result."),

    q(E, "What does /cat/.test(\"concatenate\") return?", ["false", "true", "\"cat\"", "3"], 1, "test returns a boolean."),
    q(E, "What does \"a1b22c333\".match(/\\d+/g) return?", ["[\"1\"]", "[\"1\", \"22\", \"333\"]", "\"122333\"", "[\"1\", \"2\", \"2\"]"], 1, "With g, match returns all matched strings."),
    q(E, "What does \"abc\".match(/\\d/) return?", ["[]", "null", "undefined", "false"], 1, "No match gives null."),
    q(E, "What does \"2026-12-07\".replace(/-/g, \"/\") return?", ["\"2026/12-07\"", "\"2026/12/07\"", "\"20261207\"", "Unchanged"], 1, "g replaces every dash."),
    q(E, "What does \"2026-12-07\".replace(\"-\", \"/\") return?", ["\"2026/12/07\"", "\"2026/12-07\"", "Unchanged", "It throws"], 1, "A string pattern replaces only the first occurrence."),
    q(E, "What does \"Ana Lopez\".replace(/(\\w+) (\\w+)/, \"$2, $1\") return?", ["\"Ana Lopez\"", "\"Lopez, Ana\"", "\"$2, $1\"", "\"Lopez Ana\""], 1, "$1 and $2 refer to the captured groups."),
    q(E, "What does matchAll require?", ["Nothing", "A regex with the g flag", "A string pattern", "The i flag"], 1, "It returns an iterator of match objects with groups."),
    q(E, "What does \"a,b;c\".split(/[,;]/) return?", ["[\"a,b;c\"]", "[\"a\", \"b\", \"c\"]", "[\"a\", \"b;c\"]", "It throws"], 1, "split accepts a regex."),
    q(E, "What does replaceAll(\"a\", \"o\") do on \"banana\"?", ["\"bonana\"", "\"bonono\"", "\"banana\"", "It throws"], 1, "replaceAll replaces every occurrence."),

    q(F, "Why can calling test() repeatedly on a /g regex give alternating results?", ["It's a bug in the JavaScript engine", "The regex keeps lastIndex between calls", "test() ignores the g flag entirely", "Regex matching runs asynchronously"], 1, "Avoid g with test, or reset lastIndex."),
    q(F, "Why doesn't /1.5/ only match \"1.5\"?", ["It does — the dot is literal there", ". matches any char, so \"125\" matches too", "Digits aren't allowed in a regex literal", "It needs the g flag to be exact"], 1, "Escape it: /1\\.5/."),
    q(F, "A form validator uses /\\d{5}/ for ZIP codes and accepts \"abc123456\". Why?", ["\\d is the wrong character class for digits", "No ^ and $ anchors — 5 digits match anywhere", "It needs the i flag to compare strictly", "It's correct — that's a valid ZIP code"], 1, "Anchor validation patterns."),
    q(F, "What is the risk of using for...in on an array?", ["None — it's the same as for...of", "Keys are strings; extra props may appear", "It loops forever on arrays", "It skips the first element"], 1, "Use for...of or array methods."),
    q(F, "Why does a switch on a number fail to match when the value came from an input field?", ["switch is broken for numbers", "Input values are strings; switch uses ===", "Numbers can't be used as cases", "It only works with a default case"], 1, "Convert with Number() first."),
    q(F, "What does user.profile.name throw when profile is undefined?", ["Nothing — it returns undefined", "TypeError: can't read properties of undefined", "ReferenceError: profile is not defined", "SyntaxError: unexpected token"], 1, "Use user.profile?.name."),
  ],
};
