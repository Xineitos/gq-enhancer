import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Records";
const B = "Generics and Constraints";
const C = "Reference Equality vs Value Equality";
const D = "Why GetHashCode Matters";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "records-generics-and-equality",
  idPrefix: "net.rec",
  questions: [
    q(A, "What does record Person(string Name, int Age); create?", ["A struct with public fields and no methods", "A reference type with properties and value equality", "An interface that Person classes implement", "An enum with Name and Age values"], 1, "Positional record."),
    q(A, "Two records with the same property values — are they equal with ==?", ["No — == compares references for records", "Yes — records use value equality", "Only if they're the same reference", "Only if they're record structs"], 1, "Generated equality."),
    q(A, "What does p with { Age = 31 } do?", ["Changes Age on p itself", "Creates a copy of p with Age changed", "Throws, since records are immutable", "Compares p with a new Age value"], 1, "Non-destructive mutation."),
    q(A, "Are positional record properties mutable by default?", ["Yes", "No — they're init-only", "Only Age", "Only in structs"], 1, "Immutable by default."),
    q(A, "What does ToString() print for new Person(\"Ana\", 30)?", ["Person, with no property values shown", "Person { Name = Ana, Age = 30 }", "Ana 30, separated by a space", "Person(Ana, 30), like the constructor"], 1, "Generated ToString."),
    q(A, "What does record struct declare?", ["A reference type with record features", "A value type with record features", "An interface with record features", "It isn't valid C# syntax"], 1, "C# 10."),
    q(A, "What does var (name, age) = person; rely on?", ["Reflection over the record's fields", "The generated Deconstruct method", "Tuples only, not records", "Nothing — it always works"], 1, "Positional records."),
    q(A, "When are records a good fit?", ["EF entities that have a stable identity", "Immutable data like DTOs and value objects", "UI controls with state that keeps changing", "Services that are registered in DI"], 1, "Data-centric types."),
    q(A, "Can records inherit from other records?", ["No", "Yes", "Only structs", "Only sealed"], 1, "Record inheritance is supported."),
    q(B, "Why use generics?", ["Faster compilation of large projects", "Type-safe reusable code without casts", "Smaller compiled files on disk", "Easier use of reflection"], 1, "List<T>, Repository<T>."),
    q(B, "What does where T : class require?", ["A struct", "A reference type", "A constructor", "Sealed"], 1, "Reference type constraint."),
    q(B, "What does where T : struct require?", ["A reference type", "A non-nullable value type", "An interface type", "A class type"], 1, "Value type constraint."),
    q(B, "What does where T : new() allow?", ["Inheriting from T", "Creating instances with new T()", "Assigning null to T", "Calling static members on T"], 1, "Parameterless constructor."),
    q(B, "What does where T : IComparable<T> allow?", ["Nothing beyond object methods", "Calling CompareTo on T values", "Inheriting from T", "Boxing T values"], 1, "Interface constraint."),
    q(B, "Which is a generic method?", ["void Print(object value) { }", "T Max<T>(T a, T b) where T : IComparable<T>", "int Max(int a, int b) => a > b ? a : b;", "void Print<int>(int value) { }"], 1, "Type parameter on the method."),
    q(B, "What does default(T) return for a reference type?", ["new T()", "null", "0", "Throws"], 1, "Default value."),
    q(B, "What does covariance (out T) on IEnumerable<out T> allow?", ["Nothing beyond normal assignment", "Using IEnumerable<string> as IEnumerable<object>", "Adding objects to an IEnumerable<string>", "Boxing strings into objects"], 1, "Safe for outputs."),
    q(B, "Why don't generic collections box value types?", ["They do box them, like ArrayList", "Runtime-specialised code per value type", "They store everything as object", "They copy values into a buffer"], 1, "Reified generics."),
    q(B, "Can you combine constraints like where T : class, IEntity, new()?", ["No", "Yes", "Only two", "Only interfaces"], 1, "new() goes last."),
    q(C, "What does == compare for two class instances by default?", ["Values", "References", "Hash codes", "Types"], 1, "Reference equality."),
    q(C, "What does ReferenceEquals(a, b) check?", ["Whether their values are equal", "Whether both refer to the same object", "Whether they're the same type", "Whether their hash codes match"], 1, "Always reference."),
    q(C, "How do you give a class value equality?", ["Nothing — classes compare values already", "Override Equals and GetHashCode, or use a record", "Overload == and nothing else", "Change it into a struct"], 1, "Custom equality."),
    q(C, "What does IEquatable<T> add?", ["Sorting of T values in collections", "A typed Equals(T) that avoids boxing", "Hashing of T values in dictionaries", "Cloning of T values on assignment"], 1, "Typed equality."),
    q(C, "What does the default Equals do for structs?", ["Reference equality, the same as classes", "Compares fields, maybe via slow reflection", "Always returns false for two structs", "Throws NotSupportedException"], 1, "Implement IEquatable for speed."),
    q(C, "Overriding Equals on a class without overloading == means what?", ["== now calls Equals as well", "== still compares references", "It's a compile error", "Both change to value equality"], 1, "Overload operators too if needed."),
    q(C, "Are two strings with the same text equal with ==?", ["No — == compares references", "Yes — string overloads ==", "Only for string literals", "Only for interned strings"], 1, "Value semantics."),
    q(C, "What does EqualityComparer<T>.Default do?", ["Throws if T doesn't override Equals", "Uses IEquatable<T> if present, else Equals", "Compares references only, for every type", "Sorts the values before comparing them"], 1, "Used by collections."),
    q(C, "What does a.Equals(null) return for a non-null object?", ["true", "false", "Throws", "null"], 1, "Never equal to null."),
    q(D, "Why must equal objects have equal hash codes?", ["It's only a style preference in .NET", "Hash collections find items by hash first", "It only makes lookups a little faster", "ToString requires matching hash codes"], 1, "Dictionary/HashSet contract."),
    q(D, "What breaks if you override Equals but not GetHashCode?", ["Nothing — overriding Equals is enough", "Dictionary and HashSet lookups can fail", "Sorting the objects stops working", "Serializing the objects stops working"], 1, "Contract violation."),
    q(D, "Which is a good GetHashCode implementation?", ["return 1;", "return HashCode.Combine(Name, Age);", "return Random.Shared.Next();", "return base.GetHashCode();"], 1, "Combine the fields used in Equals."),
    q(D, "Why is return 1; a poor GetHashCode?", ["It's an invalid hash code for any type", "It's correct, but everything collides", "It throws when used as a Dictionary key", "It's fine — it's what the default does"], 1, "All in one bucket."),
    q(D, "Why shouldn't hash codes use mutable fields?", ["It's only a style preference", "Changing the field loses it in a set", "It makes hashing slower", "It only matters for thread safety"], 1, "Keys must be stable."),
    q(D, "Do records generate GetHashCode?", ["No — you must always write one yourself", "Yes — consistent with value equality", "Only record structs get one generated", "Only sealed records get one generated"], 1, "Generated."),
    q(D, "Can two unequal objects share a hash code?", ["No — hash codes must be unique", "Yes — collisions are allowed", "Only for strings", "Only for ints"], 1, "Equal → same hash, not the reverse."),
    q(D, "What does HashSet<Person>.Contains rely on?", ["ToString on each element", "GetHashCode, then Equals", "== on each element", "CompareTo on each element"], 1, "Hash then equality."),
    q(E, "Two Customer instances with the same Id aren't treated as duplicates in a HashSet. Why?", ["A bug in how HashSet looks up its items", "No Equals/GetHashCode override, so it's by reference", "HashSet is broken for classes that have ids", "The Ids are strings, which never compare equal"], 1, "Override or use a record."),
    q(E, "A record has a List<string> property. Two records with lists of the same items — equal?", ["Yes — lists with equal items are equal", "No — the lists are compared by reference", "Only if both lists are sorted", "Always, since records compare deeply"], 1, "Value equality is shallow."),
    q(E, "Does with copy a list property deeply?", ["Yes — with clones every property deeply", "No — the new record shares the same list", "The list is cleared in the copy", "It's a compile error for lists"], 1, "Shallow copy."),
    q(E, "Is a record a good EF Core entity?", ["Always — records are the ideal entity type", "Usually not; entities have identity and change", "EF Core requires records for every entity", "Only record structs work with EF Core"], 1, "Prefer classes for entities."),
    q(E, "Does List<object> list = new List<string>(); compile?", ["Yes — List<T> is covariant", "No — List<T> is invariant", "Only when declared with var", "Only from .NET 8 onwards"], 1, "Use IEnumerable<object>."),
    q(E, "Why not use ArrayList in modern code?", ["It's fine for most modern code", "No type safety, and value types are boxed", "It was removed from .NET", "It's slower to write than List<T>"], 1, "Use List<T>."),
    q(E, "A dictionary key's property changes after insertion. Effect?", ["Nothing — the dictionary updates", "The entry may become unreachable", "The key's hash updates automatically", "It throws an exception"], 1, "Keep keys immutable."),
    q(E, "An Equals(object) override skips null and type checks. Risk?", ["Nothing — the base Equals handles it", "Exceptions or wrong results for null/other types", "It's only slower when comparing objects", "It boxes every value that's compared"], 1, "Handle null and type."),
    q(E, "What does sealing a record help with?", ["Nothing beyond preventing new types", "Prevents inheritance surprises in equality", "Records must be sealed to compile", "It only makes them faster"], 1, "Records include an EqualityContract."),
    q(E, "Does where T : struct allow int??", ["Yes — int? is a value type", "No — Nullable<T> isn't allowed", "Only int?, no other nullables", "Always, for any nullable"], 1, "Non-nullable value types."),
    q(E, "How do you make a Dictionary<string, int> case-insensitive?", ["It's case-insensitive by default", "Pass StringComparer.OrdinalIgnoreCase to the ctor", "Call ToLower on every key before each lookup", "It isn't possible with the built-in Dictionary"], 1, "Pass a comparer."),
    q(E, "What's printed?", ["True", "False", "Error", "null"], 0, "Records compare values.", `record Point(int X, int Y);
Console.WriteLine(new Point(1, 2) == new Point(1, 2));`),
    q(E, "What's printed?", ["True", "False", "Error", "null"], 1, "Classes compare references by default.", `class Point { public int X; }
Console.WriteLine(new Point { X = 1 } == new Point { X = 1 });`),
    q(E, "What does IComparable<T> provide compared with IEquatable<T>?", ["The same thing as IEquatable<T> does", "Ordering (CompareTo), not equality", "Hashing rather than equality checks", "Cloning rather than equality checks"], 1, "Sorting vs equality."),
  ],
};
