import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Nullable Value Types";
const B = "Nullable Reference Types";
const C = "The Null Operators";
const D = "Pattern Matching with is";
const E = "Switch Expressions";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "nullability-and-pattern-matching",
  idPrefix: "net.null",
  questions: [
    q(A, "What does int? mean?", ["An optional parameter with a default of 0", "A nullable int (Nullable<int>) that can be null", "A pointer to an int in unmanaged memory", "An unsigned int that can't be negative"], 1, "A value type that can be null."),
    q(A, "How do you check whether an int? has a value?", ["x != 0, since null becomes zero", "x.HasValue (or x != null)", "x.IsSet, set when assigned", "x.Exists, set after a value"], 1, "HasValue."),
    q(A, "What happens when you read .Value on a null int??", ["It returns 0 for a null value", "It throws InvalidOperationException", "It returns null as an int", "It returns -1 as a sentinel"], 1, "Check HasValue first."),
    q(A, "What does x.GetValueOrDefault() return when x is null?", ["null, since x has no value", "0 (the default)", "It throws an exception", "-1, as a sentinel"], 1, "Safe access."),
    q(A, "What is Nullable<T>?", ["A class that wraps a reference type", "A struct wrapping a value type plus a HasValue flag", "An interface that value types can implement", "An attribute that marks types as nullable"], 1, "int? is shorthand."),
    q(A, "What does int? a = null; int b = a ?? 5; give b?", ["null", "5", "0", "Error"], 1, "Null-coalescing."),
    q(A, "Can you assign an int? directly to an int?", ["Yes — the compiler converts it automatically", "No — you need a cast, .Value or ??", "Only when the value isn't null", "Always, when declared with var"], 1, "Explicit conversion."),
    q(A, "What does (int?)null + 3 evaluate to?", ["3", "null", "0", "Throws"], 1, "Lifted operators propagate null."),
    q(B, "What does enabling nullable reference types do?", ["Makes every reference nullable at runtime", "Adds warnings where nulls may be dereferenced or misassigned", "Removes null from the language for reference types", "Changes how objects are allocated for performance"], 1, "Static analysis only."),
    q(B, "With nullable enabled, what does string? mean?", ["A nullable struct wrapping a string", "A reference that may be null", "A string that must always be set", "A pointer to a string in memory"], 1, "Intended to allow null."),
    q(B, "With nullable enabled, assigning null to string name gives what?", ["Compile error always", "A warning", "Runtime exception", "Nothing"], 1, "Warnings, not errors (unless configured)."),
    q(B, "What does the null-forgiving operator name! do?", ["Throws immediately if the value is null", "Tells the compiler to suppress the null warning", "Converts the value to non-null at runtime", "Negates a boolean value"], 1, "Use sparingly."),
    q(B, "Do nullable reference types change runtime behaviour?", ["Yes — nulls are blocked at runtime", "No — they're compile-time annotations", "Only in Release builds", "Only for string types"], 1, "Metadata and warnings."),
    q(B, "What does the required modifier on a property do (C# 11)?", ["Validates the value when it's assigned", "Forces callers to set it in an object initializer", "Makes the property nullable by default", "Makes the property static for the class"], 1, "Compile-time enforcement."),
    q(B, "Why enable nullable reference types in a project?", ["Nullable projects compile faster", "Catch likely NullReferenceExceptions at compile time", ".NET requires it for every new project", "It makes the binaries noticeably smaller"], 1, "Safer code."),
    q(B, "What does [NotNullWhen(true)] on an out parameter tell the compiler?", ["Nothing — it's only documentation", "On true, the out value isn't null", "The out value is always null when true", "The method throws when it returns false"], 1, "Flow-analysis attribute."),
    q(C, "What does a ?? b return?", ["a, every time, even if null", "a if it's not null, otherwise b", "b, every time, whatever a is", "a && b, as a boolean"], 1, "Null-coalescing."),
    q(C, "What does user?.Address?.City return when Address is null?", ["Throws", "null", "\"\"", "Default"], 1, "Null-conditional."),
    q(C, "What does x ??= new List<int>() do?", ["Always assigns a new list to x", "Assigns only if x is null", "Compares x with a new list", "Throws if x is already set"], 1, "Null-coalescing assignment."),
    q(C, "What does list?[0] do when list is null?", ["Throws", "Returns null", "Returns default", "Returns 0"], 1, "Null-conditional index."),
    q(C, "What type is user?.Age when Age is an int?", ["int", "int?", "object", "string"], 1, "Null-conditional lifts to nullable."),
    q(C, "What does handler?.Invoke(this, e) protect against?", ["Exceptions thrown by the handlers", "Calling a null event handler", "Threading issues between handlers", "Boxing of the event arguments"], 1, "Safe event raising."),
    q(C, "What does name ?? throw new ArgumentNullException(nameof(name)) do?", ["Always throws, whatever name is", "Throws only if name is null", "Returns null when name is null", "It's a compile error in C#"], 1, "Throw expressions."),
    q(C, "What does ArgumentNullException.ThrowIfNull(arg) do?", ["Logs", "Throws if arg is null", "Returns default", "Nothing"], 1, "Guard helper."),
    q(D, "What does if (obj is string s) do?", ["Casts obj and throws on failure", "Tests the type and, if it matches, assigns it to s", "Compares obj's value with an empty string", "Converts obj into a string"], 1, "Type pattern."),
    q(D, "What does x is null check?", ["Whether x equals null via overloaded ==", "Whether x is null, skipping overloaded ==", "Only whether x's type is nullable", "Whether x has its default value"], 1, "Safe null check."),
    q(D, "What does x is not null check?", ["Type", "That x isn't null", "That x is empty", "Default"], 1, "Negated pattern."),
    q(D, "What does n is > 0 and < 10 check?", ["Syntax error", "n is between 1 and 9", "n is 0 or 10", "n is positive"], 1, "Relational and logical patterns."),
    q(D, "What does order is { Status: \"Paid\" } check?", ["Only that order is a specific type", "That order isn't null and its Status is \"Paid\"", "That order equals a new object with that status", "Nothing — it's always true"], 1, "Property pattern."),
    q(D, "What's the advantage of is over as plus a null check?", ["It's faster than as in every single case", "Type test and assignment in one step", "It only works for structs, not classes", "There's no real advantage over as"], 1, "Cleaner code."),
    q(D, "What does obj as string return when obj isn't a string?", ["Throws", "null", "\"\"", "obj"], 1, "No exception."),
    q(D, "What does arr is [1, .., 9] check (C# 11)?", ["It contains 1 and 9 somewhere", "It starts with 1 and ends with 9", "It has exactly 9 items", "It's a compile error"], 1, "List patterns."),
    q(E, "What does a switch expression return?", ["Nothing — it only runs statements", "A value from the first matching arm", "A bool saying whether any arm matched", "A list of every matching arm's value"], 1, "Expression form."),
    q(E, "What does this return for score = 85?", ["\"A\"", "\"B\"", "\"C\"", "\"F\""], 1, "First matching arm.", `var grade = score switch
{
    >= 90 => "A",
    >= 80 => "B",
    >= 70 => "C",
    _ => "F"
};`),
    q(E, "What does _ mean in a switch expression?", ["A compile error in a switch", "The discard — it matches anything", "It matches null values only", "It returns the default value"], 1, "Catch-all."),
    q(E, "What happens if no arm matches and there's no _?", ["It returns null for reference types", "It throws SwitchExpressionException", "It returns default(T) silently", "It compiles and runs silently"], 1, "Be exhaustive."),
    q(E, "Can switch expressions use type patterns?", ["No — only constant patterns are allowed", "Yes — e.g. Circle c => ..., Square s => ...", "Only for enum values", "Only for string values"], 1, "Type patterns."),
    q(E, "What is a tuple pattern?", ["A list pattern over a tuple's items", "Switching on several values at once, e.g. (a, b)", "A type pattern that matches tuple types", "A loop that iterates over tuple values"], 1, "Multiple inputs."),
    q(E, "What does when add to a switch arm?", ["Nothing — it's only a comment", "An extra condition that must be true", "Fallthrough to the next arm", "A default value for the arm"], 1, "Case guards."),
    q(E, "Why might the compiler warn about a switch expression over an enum?", ["Never", "Not every enum value is handled", "Enums can't be switched", "Performance"], 1, "Exhaustiveness."),
    q(F, "Why does calling .Length on a maybe-null string still compile with nullable enabled?", ["It's a compiler bug", "Nullable warnings don't stop compilation", "It's safe, since strings are never null", "Length returns 0 when the string is null"], 1, "Treat warnings seriously."),
    q(F, "What's wrong with sprinkling ! everywhere to silence warnings?", ["Nothing — ! is the recommended fix", "It hides real null bugs that crash later", "It makes the code run more slowly", "It's invalid syntax in most places"], 1, "Fix the cause."),
    q(F, "if (x == null) can misbehave when == is overloaded. Safer?", ["x.Equals(null)", "x is null", "x === null", "!x"], 1, "Patterns ignore overloads."),
    q(F, "Reading .Value on an int? without checking risks what?", ["Nothing — it returns 0 when null", "InvalidOperationException when null", "It returns the type's default value", "It boxes the value"], 1, "Check HasValue or use ??."),
    q(F, "A switch expression on a string has no _ arm. What happens for an unknown value?", ["Returns null", "Throws at runtime", "Returns \"\"", "Returns default"], 1, "Add a discard arm."),
    q(F, "Why put the most specific switch arms first?", ["It's only a style preference", "Arms match in order; a general one hides later ones", "The syntax requires specific arms to come first", "It only affects performance, not results"], 1, "Order matters."),
    q(F, "Does ?. stop the rest of the chain when it hits null?", ["No — it only skips one member call", "Yes — the whole expression becomes null", "Only for method calls, not properties", "Only once per expression"], 1, "Short-circuits."),
    q(F, "What does string? name = null; int len = name?.Length ?? 0; give?", ["null", "0", "Throws", "-1"], 1, "Combine ?. and ??."),
    q(F, "A method returns string? and callers use it without checks. What catches this?", ["Nothing catches it before runtime", "Nullable reference type warnings", "Only unit tests can catch it", "Boxing checks at runtime"], 1, "Compiler flow analysis."),
    q(F, "Is int? the same as Nullable<int>?", ["No", "Yes — shorthand syntax", "Only in C# 8", "Only for fields"], 1, "Same type."),
  ],
};
