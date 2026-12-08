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
    q(A, "What does record Person(string Name, int Age); create?", ["A struct", "A reference type with properties, value equality and a ToString", "An interface", "An enum"], 1, "Positional record."),
    q(A, "Two records with the same property values — are they equal with ==?", ["No", "Yes — records use value equality", "Only if same reference", "Only structs"], 1, "Generated equality."),
    q(A, "What does p with { Age = 31 } do?", ["Changes p", "Creates a copy of p with Age changed", "Throws", "Compares"], 1, "Non-destructive mutation."),
    q(A, "Are positional record properties mutable by default?", ["Yes", "No — they're init-only", "Only Age", "Only in structs"], 1, "Immutable by default."),
    q(A, "What does ToString() print for new Person(\"Ana\", 30)?", ["Person", "Person { Name = Ana, Age = 30 }", "Ana 30", "{}"], 1, "Generated ToString."),
    q(A, "What does record struct declare?", ["A reference type", "A value type with record features", "An interface", "Not valid"], 1, "C# 10."),
    q(A, "What does var (name, age) = person; rely on?", ["Reflection", "The generated Deconstruct method", "Tuples only", "Nothing"], 1, "Positional records."),
    q(A, "When are records a good fit?", ["EF entities with identity", "Immutable data like DTOs and value objects", "UI controls", "Services"], 1, "Data-centric types."),
    q(A, "Can records inherit from other records?", ["No", "Yes", "Only structs", "Only sealed"], 1, "Record inheritance is supported."),
    q(B, "Why use generics?", ["Faster compilation", "Type-safe reusable code without casts or boxing", "Smaller files", "Reflection"], 1, "List<T>, Repository<T>."),
    q(B, "What does where T : class require?", ["A struct", "A reference type", "A constructor", "Sealed"], 1, "Reference type constraint."),
    q(B, "What does where T : struct require?", ["Reference type", "A non-nullable value type", "Interface", "Class"], 1, "Value type constraint."),
    q(B, "What does where T : new() allow?", ["Inheritance", "Creating instances with new T()", "Null", "Static"], 1, "Parameterless constructor."),
    q(B, "What does where T : IComparable<T> allow?", ["Nothing", "Calling CompareTo on T values", "Inheritance", "Boxing"], 1, "Interface constraint."),
    q(B, "Which is a generic method?", ["void Print(object o)", "T Max<T>(T a, T b) where T : IComparable<T>", "int Max(int a, int b)", "void Print()"], 1, "Type parameter on the method."),
    q(B, "What does default(T) return for a reference type?", ["new T()", "null", "0", "Throws"], 1, "Default value."),
    q(B, "What does covariance (out T) on IEnumerable<out T> allow?", ["Nothing", "Using IEnumerable<string> as IEnumerable<object>", "Writing to the list", "Boxing"], 1, "Safe for outputs."),
    q(B, "Why don't generic collections box value types?", ["They do", "The runtime creates specialised code for each value type", "They use object", "They copy"], 1, "Reified generics."),
    q(B, "Can you combine constraints like where T : class, IEntity, new()?", ["No", "Yes", "Only two", "Only interfaces"], 1, "new() goes last."),
    q(C, "What does == compare for two class instances by default?", ["Values", "References", "Hash codes", "Types"], 1, "Reference equality."),
    q(C, "What does ReferenceEquals(a, b) check?", ["Values", "Whether both refer to the same object", "Types", "Hash codes"], 1, "Always reference."),
    q(C, "How do you give a class value equality?", ["Nothing", "Override Equals and GetHashCode (or implement IEquatable<T>), or use a record", "Use ==", "Use struct"], 1, "Custom equality."),
    q(C, "What does IEquatable<T> add?", ["Sorting", "A strongly typed Equals(T) that avoids boxing for structs", "Hashing", "Cloning"], 1, "Typed equality."),
    q(C, "What does the default Equals do for structs?", ["Reference equality", "Compares fields (possibly via reflection, which is slow)", "Always false", "Throws"], 1, "Implement IEquatable for speed."),
    q(C, "Overriding Equals on a class without overloading == means what?", ["== uses Equals", "== still compares references", "Compile error", "Both change"], 1, "Overload operators too if needed."),
    q(C, "Are two strings with the same text equal with ==?", ["No", "Yes — string overloads ==", "Only literals", "Only interned"], 1, "Value semantics."),
    q(C, "What does EqualityComparer<T>.Default do?", ["Throws", "Uses IEquatable<T> if implemented, otherwise Equals", "Compares references", "Sorts"], 1, "Used by collections."),
    q(C, "What does a.Equals(null) return for a non-null object?", ["true", "false", "Throws", "null"], 1, "Never equal to null."),
    q(D, "Why must equal objects have equal hash codes?", ["Style", "Hash-based collections look items up by hash first", "Speed only", "Required by ToString"], 1, "Dictionary/HashSet contract."),
    q(D, "What breaks if you override Equals but not GetHashCode?", ["Nothing", "Dictionary and HashSet lookups can fail for equal objects", "Sorting", "Serialization"], 1, "Contract violation."),
    q(D, "Which is a good GetHashCode implementation?", ["return 1;", "return HashCode.Combine(Name, Age);", "return Random.Shared.Next();", "return base.GetHashCode();"], 1, "Combine the fields used in Equals."),
    q(D, "Why is return 1; a poor GetHashCode?", ["Invalid", "Correct but every item collides, so lookups are slow", "Throws", "It's fine"], 1, "All in one bucket."),
    q(D, "Why shouldn't hash codes use mutable fields?", ["Style", "Changing the field after adding to a HashSet makes the item unfindable", "Speed", "Thread safety only"], 1, "Keys must be stable."),
    q(D, "Do records generate GetHashCode?", ["No", "Yes — consistent with their value equality", "Only structs", "Only sealed"], 1, "Generated."),
    q(D, "Can two unequal objects share a hash code?", ["No", "Yes — collisions are allowed", "Only strings", "Only ints"], 1, "Equal → same hash, not the reverse."),
    q(D, "What does HashSet<Person>.Contains rely on?", ["ToString", "GetHashCode, then Equals", "== only", "CompareTo"], 1, "Hash then equality."),
    q(E, "Two Customer instances with the same Id aren't treated as duplicates in a HashSet. Why?", ["Bug", "Equals and GetHashCode aren't overridden, so reference equality is used", "HashSet is broken", "Ids are strings"], 1, "Override or use a record."),
    q(E, "A record has a List<string> property. Two records with lists of the same items — equal?", ["Yes", "No — the lists are compared by reference", "Only if sorted", "Always"], 1, "Value equality is shallow."),
    q(E, "Does with copy a list property deeply?", ["Yes", "No — the new record shares the same list", "It's cleared", "Error"], 1, "Shallow copy."),
    q(E, "Is a record a good EF Core entity?", ["Always", "Usually not — entities have identity and change; value equality confuses tracking", "Required", "Only structs"], 1, "Prefer classes for entities."),
    q(E, "Does List<object> list = new List<string>(); compile?", ["Yes", "No — List<T> is invariant", "Only with var", "Only in .NET 8"], 1, "Use IEnumerable<object>."),
    q(E, "Why not use ArrayList in modern code?", ["It's fine", "No type safety, and value types are boxed", "Removed", "Slower to write"], 1, "Use List<T>."),
    q(E, "A dictionary key's property changes after insertion. Effect?", ["Nothing", "The entry may become unreachable", "It updates", "Throws"], 1, "Keep keys immutable."),
    q(E, "An Equals(object) override skips null and type checks. Risk?", ["Nothing", "Exceptions or wrong results when compared with null or other types", "Speed", "Boxing"], 1, "Handle null and type."),
    q(E, "What does sealing a record help with?", ["Nothing", "Prevents inheritance surprises in equality", "Required", "Speed only"], 1, "Records include an EqualityContract."),
    q(E, "Does where T : struct allow int??", ["Yes", "No — Nullable<T> isn't allowed", "Only int?", "Always"], 1, "Non-nullable value types."),
    q(E, "How do you make a Dictionary<string, int> case-insensitive?", ["Default", "new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase)", "ToLower everywhere", "Not possible"], 1, "Pass a comparer."),
    q(E, "What's printed?", ["True", "False", "Error", "null"], 0, "Records compare values.", `record Point(int X, int Y);
Console.WriteLine(new Point(1, 2) == new Point(1, 2));`),
    q(E, "What's printed?", ["True", "False", "Error", "null"], 1, "Classes compare references by default.", `class Point { public int X; }
Console.WriteLine(new Point { X = 1 } == new Point { X = 1 });`),
    q(E, "What does IComparable<T> provide compared with IEquatable<T>?", ["Same", "Ordering (CompareTo) rather than equality", "Hashing", "Cloning"], 1, "Sorting vs equality."),
  ],
};
