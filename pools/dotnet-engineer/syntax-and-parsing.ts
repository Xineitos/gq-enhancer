import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Strings Are Immutable";
const B = "Core String Methods";
const C = "Parsing Numbers, Dates and JSON";
const D = "Template Literals";
const E = "Syntax Rules: Declarations, Semicolons and Strict Mode";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "syntax-and-parsing",
  idPrefix: "net.parse",
  questions: [
    q(A, "What does s.toUpperCase() do to s?", ["It changes s to upper case in place", "Returns a new string; s is unchanged", "It throws for non-letter characters", "It returns undefined and changes s"], 1, "Strings are immutable."),
    q(A, "What does this log?", ["Hi", "hi", "HI", "undefined"], 1, "The result wasn't assigned.", `let s = "hi";
s.toUpperCase();
console.log(s);`),
    q(A, "What does s[0] = \"X\" do to s = \"cat\"?", ["It makes s equal to \"Xat\"", "Nothing (or a TypeError in strict mode)", "It always throws a TypeError", "It deletes the first character"], 1, "Characters can't be assigned."),
    q(A, "How do you 'change' a string?", ["Mutate it in place with an index", "Build a new string and reassign it", "Use push to add characters to it", "Use splice to replace characters"], 1, "Reassign."),
    q(A, "What does \"abc\".length return?", ["2", "3", "4", "undefined"], 1, "Number of UTF-16 code units."),
    q(A, "What does \"abc\"[1] return?", ["\"a\"", "\"b\"", "\"c\"", "undefined"], 1, "Zero-based indexing."),
    q(A, "What does \"abc\".at(-1) return?", ["\"a\"", "\"c\"", "undefined", "Error"], 1, "Negative index from the end."),
    q(B, "What does \"a,b,c\".split(\",\") return?", ["\"abc\"", "[\"a\", \"b\", \"c\"]", "[\"a,b,c\"]", "3"], 1, "Split by separator."),
    q(B, "What does [\"a\", \"b\"].join(\"-\") return?", ["\"ab\"", "\"a-b\"", "[\"a-b\"]", "Error"], 1, "Join with separator."),
    q(B, "What does \"  hi  \".trim() return?", ["\"  hi  \"", "\"hi\"", "\"hi  \"", "\"  hi\""], 1, "Removes outer whitespace."),
    q(B, "What does \"Hello\".includes(\"ell\") return?", ["false", "true", "1", "\"ell\""], 1, "Substring check."),
    q(B, "What does \"Hello\".indexOf(\"z\") return?", ["0", "-1", "undefined", "null"], 1, "Not found."),
    q(B, "What does \"report.pdf\".endsWith(\".pdf\") return?", ["false", "true", "4", "Error"], 1, "Suffix check."),
    q(B, "What does \"abcdef\".slice(1, 3) return?", ["\"abc\"", "\"bc\"", "\"bcd\"", "\"cd\""], 1, "End index is exclusive."),
    q(B, "What does \"5\".padStart(3, \"0\") return?", ["\"5\"", "\"005\"", "\"500\"", "\"0005\""], 1, "Pads to length 3."),
    q(B, "What does \"a-b-c\".replaceAll(\"-\", \"/\") return?", ["\"a/b-c\"", "\"a/b/c\"", "\"abc\"", "Error"], 1, "Replaces every match."),
    q(B, "What does \"ab\".repeat(3) return?", ["\"ab3\"", "\"ababab\"", "[\"ab\", \"ab\", \"ab\"]", "Error"], 1, "Repeats."),
    q(C, "What does parseInt(\"42px\") return?", ["NaN", "42", "\"42\"", "0"], 1, "Reads leading digits."),
    q(C, "What does Number(\"42px\") return?", ["42", "NaN", "\"42\"", "0"], 1, "Whole string must be numeric."),
    q(C, "What does parseFloat(\"3.14abc\") return?", ["NaN", "3.14", "3", "\"3.14\""], 1, "Leading number."),
    q(C, "Why pass a radix: parseInt(\"08\", 10)?", ["It's only a style preference", "Makes the base explicit and avoids surprises", "parseInt requires a radix every time", "It makes parsing noticeably faster"], 1, "Be explicit."),
    q(C, "What does Number(\"\") return?", ["NaN", "0", "undefined", "Error"], 1, "Empty string → 0."),
    q(C, "How do you check a parse failed?", ["x === NaN", "Number.isNaN(x)", "x == null", "typeof x"], 1, "NaN isn't equal to itself."),
    q(C, "What does JSON.parse('{\"a\":1}') return?", ["The string '{\"a\":1}' unchanged", "An object { a: 1 }", "An array containing { a: 1 }", "A SyntaxError, as keys are quoted"], 1, "Parses JSON text."),
    q(C, "What does JSON.parse(\"{a:1}\") do?", ["It returns the object { a: 1 }", "It throws — keys must be double-quoted", "It returns null for unquoted keys", "It returns the input as a string"], 1, "Strict JSON."),
    q(C, "What does JSON.stringify({ a: 1, b: undefined }) return?", ["'{\"a\":1,\"b\":undefined}'", "'{\"a\":1}'", "'{\"a\":1,\"b\":null}'", "Error"], 1, "undefined is skipped."),
    q(C, "What does new Date(\"2026-12-08\") parse the date as?", ["Local midnight, in every case", "UTC midnight (date-only ISO strings are UTC)", "An Invalid Date, since there's no time", "Noon local time, to avoid DST issues"], 1, "Time-zone surprises."),
    q(C, "How do you safely parse JSON from an API that may be invalid?", ["Hope that it's valid and continue", "Wrap JSON.parse in try/catch", "Use eval instead of JSON.parse", "Use parseInt on the response"], 1, "Handle SyntaxError."),
    q(C, "What does Date.parse(\"not a date\") return?", ["0", "NaN", "null", "Throws"], 1, "Invalid date."),
    q(D, "What does `Total: ${2 * 3}` produce?", ["\"Total: ${2 * 3}\"", "\"Total: 6\"", "\"Total: 23\"", "Error"], 1, "Interpolation."),
    q(D, "Which character delimits template literals?", ["'", "`", "\"", "/"], 1, "Backticks."),
    q(D, "Do template literals keep line breaks?", ["No", "Yes", "Only with \\n", "Only in Node"], 1, "Multi-line strings."),
    q(D, "What does `${[1, 2]}` produce?", ["\"[1, 2]\"", "\"1,2\"", "\"12\"", "Error"], 1, "Array toString."),
    q(D, "What does 'Hi ${name}' (single quotes) produce?", ["Hi followed by the value of name", "The literal text Hi ${name}", "A SyntaxError for the braces", "Hi undefined, as name isn't read"], 1, "Only backticks interpolate."),
    q(D, "What is a tagged template?", ["Text with CSS styles applied", "A function called with the template's parts and values", "A comment written inside a template", "A regular expression built from a template"], 1, "e.g. sql`...`."),
    q(E, "What does \"use strict\" change?", ["Nothing beyond a style hint", "Silent errors throw; sloppy syntax is blocked", "Makes every script run faster, always", "Enables TypeScript type checking in JavaScript"], 1, "Safer semantics."),
    q(E, "Are ES modules and class bodies strict by default?", ["No", "Yes", "Only modules", "Only classes"], 1, "Always strict."),
    q(E, "In strict mode, what happens when you assign to an undeclared variable?", ["Creates a global", "ReferenceError", "Nothing", "undefined"], 1, "No accidental globals."),
    q(E, "What does automatic semicolon insertion do to `return` followed by a newline and an object?", ["Returns the object", "Returns undefined", "Throws", "Returns null"], 1, "A semicolon is inserted after return."),
    q(E, "Which declarations are block-scoped?", ["var", "let and const", "function only", "None"], 1, "var is function-scoped."),
    q(E, "What does const prevent?", ["Mutation of objects", "Reassigning the binding", "Reading", "Hoisting"], 1, "Objects can still change."),
    q(E, "What does // do in JavaScript?", ["Division of two numbers", "Starts a single-line comment", "Starts a regular expression", "Integer division of two numbers"], 1, "Comments."),
    q(F, "What does \"5\" + 3 return?", ["8", "\"53\"", "NaN", "Error"], 1, "String concatenation."),
    q(F, "What does \"5\" - 3 return?", ["\"53\"", "2", "NaN", "Error"], 1, "Numeric conversion."),
    q(F, "Why does \"10\" < \"9\" return true?", ["A bug in string comparison", "Strings compare char by char", "Numbers compare in an odd way", "It doesn't — it returns false"], 1, "Convert to numbers first."),
    q(F, "What does [\"1\", \"2\", \"3\"].map(parseInt) return?", ["[1, 2, 3]", "[1, NaN, NaN]", "[NaN, NaN, NaN]", "Error"], 1, "Index passed as radix."),
    q(F, "What's wrong with comparing user input === 5?", ["Nothing — === converts the types", "Inputs are strings, so \"5\" === 5 is false", "It's a syntax error for input values", "It's slower than using =="], 1, "Parse first."),
    q(F, "Why is toFixed(2) a trap for calculations?", ["It isn't — it returns a number", "It returns a string, not a number", "It always rounds the wrong way", "It throws for most values"], 1, "Format at the end."),
    q(F, "What does 0.1 + 0.2 === 0.3 return?", ["true", "false", "Error", "NaN"], 1, "Floating-point rounding."),
    q(F, "What does String(null) return?", ["\"\"", "\"null\"", "null", "Error"], 1, "Explicit conversion."),
  ],
};
