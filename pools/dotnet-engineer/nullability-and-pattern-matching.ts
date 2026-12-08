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
    q(A, "What does int? mean?", ["An optional parameter", "A nullable int (Nullable<int>) that can hold null", "A pointer", "An unsigned int"], 1, "A value type that can be null."),
    q(A, "How do you check whether an int? has a value?", ["x != 0", "x.HasValue (or x != null)", "x.IsSet", "x.Exists"], 1, "HasValue."),
    q(A, "What happens when you read .Value on a null int??", ["Returns 0", "Throws InvalidOperationException", "Returns null", "Returns -1"], 1, "Check HasValue first."),
    q(A, "What does x.GetValueOrDefault() return when x is null?", ["null", "0 (the default)", "Throws", "-1"], 1, "Safe access."),
    q(A, "What is Nullable<T>?", ["A class", "A struct wrapping a value type with a HasValue flag", "An interface", "An attribute"], 1, "int? is shorthand."),
    q(A, "What does int? a = null; int b = a ?? 5; give b?", ["null", "5", "0", "Error"], 1, "Null-coalescing."),
    q(A, "Can you assign an int? directly to an int?", ["Yes", "No — you need a cast, .Value or ??", "Only if not null", "Always with var"], 1, "Explicit conversion."),
    q(A, "What does (int?)null + 3 evaluate to?", ["3", "null", "0", "Throws"], 1, "Lifted operators propagate null."),
    q(B, "What does enabling nullable reference types do?", ["Makes references nullable at runtime", "Adds compiler warnings when nulls may be dereferenced or assigned to non-nullable references", "Removes null", "Changes performance"], 1, "Static analysis only."),
    q(B, "With nullable enabled, what does string? mean?", ["A nullable struct", "A reference that may be null", "A required string", "A string pointer"], 1, "Intended to allow null."),
    q(B, "With nullable enabled, assigning null to string name gives what?", ["Compile error always", "A warning", "Runtime exception", "Nothing"], 1, "Warnings, not errors (unless configured)."),
    q(B, "What does the null-forgiving operator name! do?", ["Throws if null", "Tells the compiler to suppress the null warning", "Converts at runtime", "Negates"], 1, "Use sparingly."),
    q(B, "Do nullable reference types change runtime behaviour?", ["Yes", "No — they're compile-time annotations", "Only in Release", "Only for strings"], 1, "Metadata and warnings."),
    q(B, "What does the required modifier on a property do (C# 11)?", ["Validates input", "Forces callers to set it in an object initializer", "Makes it nullable", "Makes it static"], 1, "Compile-time enforcement."),
    q(B, "Why enable nullable reference types in a project?", ["Speed", "Catch potential NullReferenceExceptions at compile time", "Required by .NET", "Smaller binaries"], 1, "Safer code."),
    q(B, "What does [NotNullWhen(true)] on an out parameter tell the compiler?", ["Nothing", "When the method returns true, the out value isn't null", "Always null", "Throws"], 1, "Flow-analysis attribute."),
    q(C, "What does a ?? b return?", ["a always", "a if it's not null, otherwise b", "b always", "a && b"], 1, "Null-coalescing."),
    q(C, "What does user?.Address?.City return when Address is null?", ["Throws", "null", "\"\"", "Default"], 1, "Null-conditional."),
    q(C, "What does x ??= new List<int>() do?", ["Always assigns", "Assigns only if x is null", "Compares", "Throws"], 1, "Null-coalescing assignment."),
    q(C, "What does list?[0] do when list is null?", ["Throws", "Returns null", "Returns default", "Returns 0"], 1, "Null-conditional index."),
    q(C, "What type is user?.Age when Age is an int?", ["int", "int?", "object", "string"], 1, "Null-conditional lifts to nullable."),
    q(C, "What does handler?.Invoke(this, e) protect against?", ["Exceptions", "Calling a null event handler", "Threading", "Boxing"], 1, "Safe event raising."),
    q(C, "What does name ?? throw new ArgumentNullException(nameof(name)) do?", ["Always throws", "Throws only if name is null", "Returns null", "Compile error"], 1, "Throw expressions."),
    q(C, "What does ArgumentNullException.ThrowIfNull(arg) do?", ["Logs", "Throws if arg is null", "Returns default", "Nothing"], 1, "Guard helper."),
    q(D, "What does if (obj is string s) do?", ["Casts and throws on failure", "Tests the type and, if it matches, assigns it to s", "Compares values", "Converts"], 1, "Type pattern."),
    q(D, "What does x is null check?", ["Calls overloaded ==", "Whether x is null, without calling an overloaded ==", "Type only", "Default value"], 1, "Safe null check."),
    q(D, "What does x is not null check?", ["Type", "That x isn't null", "That x is empty", "Default"], 1, "Negated pattern."),
    q(D, "What does n is > 0 and < 10 check?", ["Syntax error", "n is between 1 and 9", "n is 0 or 10", "n is positive"], 1, "Relational and logical patterns."),
    q(D, "What does order is { Status: \"Paid\" } check?", ["Type only", "That order isn't null and its Status is \"Paid\"", "Object equality", "Nothing"], 1, "Property pattern."),
    q(D, "What's the advantage of is over as plus a null check?", ["Faster always", "Combines the type test and assignment in one step", "Structs only", "None"], 1, "Cleaner code."),
    q(D, "What does obj as string return when obj isn't a string?", ["Throws", "null", "\"\"", "obj"], 1, "No exception."),
    q(D, "What does arr is [1, .., 9] check (C# 11)?", ["Contains 1 and 9", "Starts with 1 and ends with 9", "Has 9 items", "Error"], 1, "List patterns."),
    q(E, "What does a switch expression return?", ["Nothing", "A value from the first matching arm", "A bool", "A list"], 1, "Expression form."),
    q(E, "What does this return for score = 85?", ["\"A\"", "\"B\"", "\"C\"", "\"F\""], 1, "First matching arm.", `var grade = score switch
{
    >= 90 => "A",
    >= 80 => "B",
    >= 70 => "C",
    _ => "F"
};`),
    q(E, "What does _ mean in a switch expression?", ["Error", "The discard — matches anything", "Null only", "Default value"], 1, "Catch-all."),
    q(E, "What happens if no arm matches and there's no _?", ["Returns null", "Throws SwitchExpressionException (and the compiler warns)", "Returns default", "Compiles silently"], 1, "Be exhaustive."),
    q(E, "Can switch expressions use type patterns?", ["No", "Yes — e.g. shape switch { Circle c => ..., Square s => ... }", "Only enums", "Only strings"], 1, "Type patterns."),
    q(E, "What is a tuple pattern?", ["A list", "Switching on several values at once, e.g. (a, b) switch { (0, 0) => ... }", "A type", "A loop"], 1, "Multiple inputs."),
    q(E, "What does when add to a switch arm?", ["Nothing", "An extra condition that must be true", "Fallthrough", "Default"], 1, "Case guards."),
    q(E, "Why might the compiler warn about a switch expression over an enum?", ["Never", "Not every enum value is handled", "Enums can't be switched", "Performance"], 1, "Exhaustiveness."),
    q(F, "Why does calling .Length on a maybe-null string still compile with nullable enabled?", ["Bug", "Nullable reference types warn but don't stop compilation", "It's safe", "Length handles null"], 1, "Treat warnings seriously."),
    q(F, "What's wrong with sprinkling ! everywhere to silence warnings?", ["Nothing", "It hides real null bugs that crash at runtime", "It's slow", "It's invalid"], 1, "Fix the cause."),
    q(F, "if (x == null) can misbehave when == is overloaded. Safer?", ["x.Equals(null)", "x is null", "x === null", "!x"], 1, "Patterns ignore overloads."),
    q(F, "Reading .Value on an int? without checking risks what?", ["Nothing", "InvalidOperationException when null", "Returns 0", "Boxing"], 1, "Check HasValue or use ??."),
    q(F, "A switch expression on a string has no _ arm. What happens for an unknown value?", ["Returns null", "Throws at runtime", "Returns \"\"", "Returns default"], 1, "Add a discard arm."),
    q(F, "Why put the most specific switch arms first?", ["Style", "Arms are checked in order; a general arm first hides later ones", "Required syntax", "Performance only"], 1, "Order matters."),
    q(F, "Does ?. stop the rest of the chain when it hits null?", ["No", "Yes — the whole expression becomes null", "Only for methods", "Only once"], 1, "Short-circuits."),
    q(F, "What does string? name = null; int len = name?.Length ?? 0; give?", ["null", "0", "Throws", "-1"], 1, "Combine ?. and ??."),
    q(F, "A method returns string? and callers use it without checks. What catches this?", ["Nothing", "Nullable reference type warnings", "Unit tests only", "Boxing"], 1, "Compiler flow analysis."),
    q(F, "Is int? the same as Nullable<int>?", ["No", "Yes — shorthand syntax", "Only in C# 8", "Only for fields"], 1, "Same type."),
  ],
};
