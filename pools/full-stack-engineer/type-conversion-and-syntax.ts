import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Types and typeof";
const B = "Implicit Coercion";
const C = "Equality: == vs ===";
const D = "Truthy and Falsy";
const E = "Explicit Conversion and Syntax Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "full-stack-engineer",
  topicSlug: "type-conversion-and-syntax",
  idPrefix: "fs.type",
  questions: [
    q(A, "What does typeof null return?", ["\"null\"", "\"object\"", "\"undefined\"", "\"number\""], 1, "A long-standing quirk of JavaScript."),
    q(A, "What does typeof [] return?", ["\"array\"", "\"object\"", "\"list\"", "\"undefined\""], 1, "Use Array.isArray to detect arrays."),
    q(A, "What does typeof function () {} return?", ["\"object\"", "\"function\"", "\"method\"", "\"undefined\""], 1, "Functions get their own typeof result."),
    q(A, "What does typeof NaN return?", ["\"NaN\"", "\"number\"", "\"undefined\"", "\"object\""], 1, "NaN is a numeric value meaning 'not a valid number'."),
    q(A, "What does typeof undeclaredVariable return?", ["It throws", "\"undefined\"", "\"null\"", "\"object\""], 1, "typeof is safe on undeclared names."),
    q(A, "How many primitive types does JavaScript have?", ["5", "7", "3", "10"], 1, "string, number, bigint, boolean, undefined, symbol, null."),
    q(A, "Which reliably checks for an array?", ["typeof x === \"array\"", "Array.isArray(x)", "x instanceof Object", "x.length > 0"], 1, "Works across frames too."),
    q(A, "What does typeof 10n return?", ["\"number\"", "\"bigint\"", "\"object\"", "\"long\""], 1, "BigInt literals end in n."),
    q(A, "Are primitives passed by value or by reference?", ["By reference", "By value — a copy", "Depends on size", "They're never passed"], 1, "Objects pass a reference."),
    q(A, "What does typeof Symbol(\"id\") return?", ["\"string\"", "\"symbol\"", "\"object\"", "\"id\""], 1, "Symbols are unique primitives."),

    q(B, "What does \"5\" + 3 evaluate to?", ["8", "\"53\"", "NaN", "It throws"], 1, "+ with a string concatenates."),
    q(B, "What does \"5\" - 3 evaluate to?", ["\"53\"", "2", "NaN", "\"2\""], 1, "- converts both to numbers."),
    q(B, "What does \"5\" * \"2\" evaluate to?", ["\"52\"", "10", "NaN", "\"10\""], 1, "* converts strings to numbers."),
    q(B, "What does true + 1 evaluate to?", ["\"true1\"", "2", "NaN", "1"], 1, "true becomes 1."),
    q(B, "What does [] + [] evaluate to?", ["[] (an empty array)", "\"\" (empty string)", "0", "NaN"], 1, "Both convert to empty strings."),
    q(B, "What does \"abc\" * 2 evaluate to?", ["\"abcabc\"", "NaN", "0", "It throws"], 1, "\"abc\" can't become a number."),
    q(B, "What does null + 1 evaluate to?", ["NaN", "1", "\"null1\"", "null"], 1, "null converts to 0."),
    q(B, "What does undefined + 1 evaluate to?", ["1", "NaN", "\"undefined1\"", "0"], 1, "undefined converts to NaN."),
    q(B, "What does 1 + 2 + \"3\" evaluate to?", ["\"123\"", "\"33\"", "6", "\"6\""], 1, "Left to right: 3, then \"33\"."),
    q(B, "What does +\"42\" evaluate to?", ["\"42\"", "42", "NaN", "It throws"], 1, "Unary + converts to a number."),

    q(C, "What does 0 == \"\" evaluate to?", ["false", "true", "It throws", "undefined"], 1, "== coerces \"\" to 0."),
    q(C, "What does 0 === \"\" evaluate to?", ["true", "false", "It throws", "undefined"], 1, "=== never coerces; the types differ."),
    q(C, "What does null == undefined evaluate to?", ["false", "true", "It throws", "NaN"], 1, "They're loosely equal only to each other."),
    q(C, "What does null === undefined evaluate to?", ["true", "false", "It throws", "NaN"], 1, "Different types."),
    q(C, "What does NaN === NaN evaluate to?", ["true", "false", "It throws", "undefined"], 1, "NaN isn't equal to anything, including itself."),
    q(C, "Which correctly checks for NaN?", ["x === NaN", "Number.isNaN(x)", "x == NaN", "typeof x === \"NaN\""], 1, "Or Object.is(x, NaN)."),
    q(C, "What does [1, 2] === [1, 2] evaluate to?", ["true", "false", "It throws", "undefined"], 1, "Two different array objects."),
    q(C, "What does \"1\" == 1 evaluate to?", ["false", "true", "It throws", "NaN"], 1, "The string is coerced to a number."),
    q(C, "Which equality operator should you use by default?", ["==", "===", "=", "Either"], 1, "Avoids surprising coercion."),
    q(C, "What does null == 0 evaluate to?", ["true", "false", "It throws", "NaN"], 1, "null is only loosely equal to undefined."),

    q(D, "Which value is falsy?", ["\"0\"", "0", "[]", "{}"], 1, "The string \"0\" is truthy."),
    q(D, "Is an empty array [] truthy or falsy?", ["Falsy", "Truthy", "Neither", "It throws"], 1, "All objects are truthy."),
    q(D, "Is the string \"false\" truthy or falsy?", ["Falsy", "Truthy", "Neither", "Depends"], 1, "Any non-empty string is truthy."),
    q(D, "Which list contains only falsy values?", ["0, \"\", null, undefined, NaN, false", "0, \"0\", null, undefined, NaN, false", "[], {}, \"\", 0, null, undefined", "false, \"false\", 0, -0, null, NaN"], 0, "Plus -0 and 0n."),
    q(D, "What does !!\"hello\" evaluate to?", ["\"hello\"", "true", "false", "1"], 1, "!! converts to a boolean."),
    q(D, "What does Boolean(0) evaluate to?", ["true", "false", "0", "NaN"], 1, "0 is falsy."),
    q(D, "if (items.length) — when does the block run?", ["Always", "When non-empty", "When empty", "Never"], 1, "0 is falsy."),
    q(D, "Why can if (count) be a bug when count may legitimately be 0?", ["It isn't — 0 is a truthy number", "A valid 0 is treated as missing", "It throws when count is zero", "count is coerced into a string"], 1, "Check count !== undefined or use ??."),

    q(E, "What does Number(\"\") return?", ["NaN", "0", "undefined", "It throws"], 1, "Empty strings convert to 0."),
    q(E, "What does Number(\"12px\") return?", ["12", "NaN", "\"12\"", "0"], 1, "The whole string must be numeric."),
    q(E, "What does parseInt(\"12px\") return?", ["NaN", "12", "\"12\"", "0"], 1, "parseInt reads leading digits."),
    q(E, "What does parseFloat(\"3.14abc\") return?", ["NaN", "3.14", "3", "\"3.14\""], 1, "Reads the leading number."),
    q(E, "What does String(null) return?", ["\"\"", "\"null\"", "null", "It throws"], 1, "Explicit conversion to string."),
    q(E, "What does (123.456).toFixed(1) return?", ["123.5", "\"123.5\"", "123.4", "\"123.4\""], 1, "toFixed returns a string, rounded."),
    q(E, "What does this function return?", ["{ ok: true }", "undefined", "It throws", "true"], 1, "Automatic semicolon insertion ends the return on its own line.", `function status() {
  return
  { ok: true };
}`),
    q(E, "What's the difference between let and const?", ["None — they're interchangeable", "const can't be rebound; let can", "let is function-scoped, like var", "const is faster to read from"], 1, "const objects can still be mutated."),
    q(E, "What does Number(true) return?", ["\"true\"", "1", "NaN", "0"], 1, "true → 1, false → 0."),
    q(E, "What does 0.1 + 0.2 === 0.3 evaluate to?", ["true", "false", "It throws", "NaN"], 1, "Floating-point rounding gives 0.30000000000000004."),
    q(E, "What does String([1, 2, 3]) return?", ["\"[1, 2, 3]\"", "\"1,2,3\"", "\"123\"", "It throws"], 1, "Arrays join with commas."),
    q(E, "What does JSON.stringify({ a: undefined, b: 1 }) return?", ["'{\"a\":undefined,\"b\":1}'", "'{\"b\":1}'", "'{\"a\":null,\"b\":1}'", "It throws"], 1, "undefined properties are skipped."),
  ],
};
