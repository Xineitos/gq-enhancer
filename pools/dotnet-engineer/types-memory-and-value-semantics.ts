import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Value Types vs Reference Types";
const B = "Stack, Heap and Where Things Live";
const C = "Structs and Copy Semantics";
const D = "Boxing and Unboxing";
const E = "Strings: Immutable Reference Types";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "types-memory-and-value-semantics",
  idPrefix: "net.types",
  questions: [
    q(A, "Which of these is a value type in C#?", ["string", "int", "object", "List<int>"], 1, "int is a struct (System.Int32)."),
    q(A, "Which of these is a reference type?", ["DateTime", "bool", "class Customer", "decimal"], 2, "Classes are reference types."),
    q(A, "What does assigning one value-type variable to another do?", ["Shares one object", "Copies the value", "Creates a reference", "Throws"], 1, "Value types copy."),
    q(A, "What does assigning one class variable to another do?", ["Copies all fields", "Copies the reference — both point to the same object", "Creates a new object", "Throws"], 1, "Reference semantics."),
    q(A, "What does this print?", ["1", "2", "0", "Error"], 0, "b is a copy; changing it doesn't affect a.", `int a = 1;
int b = a;
b = 2;
Console.WriteLine(a);`),
    q(A, "What does this print?", ["Ana", "Ben", "null", "Error"], 1, "Both variables point to the same object.", `var p1 = new Person { Name = "Ana" };
var p2 = p1;
p2.Name = "Ben";
Console.WriteLine(p1.Name);`),
    q(A, "What is the default value of an int field?", ["null", "0", "-1", "Undefined"], 1, "Value types default to zero."),
    q(A, "What is the default value of a class-typed field?", ["An empty object", "null", "0", "Undefined"], 1, "References default to null."),
    q(A, "Is an enum a value type or a reference type?", ["Reference", "Value", "Neither", "Both"], 1, "Enums are value types."),
    q(B, "Where are local value-type variables typically stored?", ["Always the heap", "Usually the stack (an implementation detail)", "Disk", "Registry"], 1, "Usually the stack."),
    q(B, "Where are class instances allocated?", ["Stack", "Managed heap", "CPU cache only", "Static memory"], 1, "new allocates on the heap."),
    q(B, "Where does a value-type field inside a class live?", ["On the stack", "On the heap, inside the object", "In a separate allocation", "Nowhere"], 1, "Stored inline in the object."),
    q(B, "Who frees heap memory in .NET?", ["The developer with delete", "The garbage collector", "The OS immediately", "Nobody"], 1, "Automatic memory management."),
    q(B, "Why can many short-lived allocations hurt performance?", ["They can't", "They add garbage-collection work", "They use the stack", "They lock threads"], 1, "GC pressure."),
    q(B, "What's the most accurate statement about value types and the stack?", ["Value types always live on the stack", "It depends on context — locals often on the stack, fields on the heap", "They never use memory", "They live in the GC only"], 1, "Common interview nuance."),
    q(B, "What is a GC generation?", ["A .NET version", "An age bucket (0, 1, 2) the GC uses to collect short-lived objects quickly", "A thread", "A heap type"], 1, "Generational GC."),
    q(C, "How do you declare a struct?", ["class Point {}", "struct Point {}", "record Point;", "value Point {}"], 1, "struct keyword."),
    q(C, "What happens when you pass a struct to a method by value?", ["The method gets a reference", "The method gets a copy", "It's always boxed", "Error"], 1, "Copied."),
    q(C, "What does this print?", ["5", "1", "0", "Error"], 1, "Move received a copy of pt.", `struct Point { public int X; }
void Move(Point p) { p.X = 5; }
var pt = new Point { X = 1 };
Move(pt);
Console.WriteLine(pt.X);`),
    q(C, "How can a method modify the caller's struct?", ["It can't", "Pass it with ref", "Use static", "Use var"], 1, "ref passes by reference."),
    q(C, "When is a struct a good choice?", ["Large mutable objects", "Small, immutable values like coordinates or money", "Objects with identity", "Inheritance hierarchies"], 1, "Keep structs small and immutable."),
    q(C, "Can a struct inherit from another struct?", ["Yes", "No — structs can implement interfaces but not inherit", "Only abstract structs", "Only in C# 12"], 1, "Sealed by nature."),
    q(C, "What does readonly struct guarantee?", ["Nothing", "All fields are read-only, so the struct is immutable", "It can't be copied", "It lives on the heap"], 1, "Immutability."),
    q(C, "Why are mutable structs risky?", ["They're slow", "Changes can apply to a copy, not the original", "They can't be passed", "They leak memory"], 1, "Surprising copy behaviour."),
    q(D, "What is boxing?", ["Casting int to long", "Wrapping a value type in an object on the heap", "Compressing data", "Sealing a class"], 1, "Value → object."),
    q(D, "What is unboxing?", ["Creating an object", "Extracting the value type from a boxed object", "Deleting an object", "Casting a class"], 1, "object → value type."),
    q(D, "Which line boxes?", ["int x = 5;", "object o = 5;", "long y = 5;", "var z = 5;"], 1, "Assigning to object boxes."),
    q(D, "What does this throw?", ["Nothing", "InvalidCastException", "NullReferenceException", "OverflowException"], 1, "Unboxing must use the exact type.", `object o = 5;
long l = (long)o;`),
    q(D, "Why avoid boxing in hot code paths?", ["It's illegal", "It allocates on the heap and adds GC pressure", "It changes values", "It's async"], 1, "Performance cost."),
    q(D, "Which collection avoids boxing ints?", ["ArrayList", "List<int>", "Hashtable", "object[]"], 1, "Generics avoid boxing."),
    q(D, "Does converting a struct to an interface type box it?", ["No", "Yes", "Only for IDisposable", "Only in Debug"], 1, "Interface conversion boxes."),
    q(E, "Is string a value type or a reference type?", ["Value", "Reference — but it behaves like a value because it's immutable", "Neither", "Struct"], 1, "Immutable reference type."),
    q(E, "What does s.ToUpper() do to s?", ["Changes s", "Returns a new string; s is unchanged", "Throws", "Returns void"], 1, "Strings are immutable."),
    q(E, "What does == compare for two strings in C#?", ["References", "Their contents (operator is overloaded)", "Lengths", "Hash codes"], 1, "Value comparison."),
    q(E, "Why use StringBuilder in a loop?", ["Required", "Avoids creating a new string on every concatenation", "Thread safety", "Formatting"], 1, "Immutable strings allocate."),
    q(E, "What is string interning?", ["Encryption", "Reusing one instance for identical string literals", "Trimming", "Encoding"], 1, "Literal pooling."),
    q(E, "What does string.IsNullOrWhiteSpace(\"  \") return?", ["false", "true", "null", "Error"], 1, "Whitespace-only counts."),
    q(E, "What does string.Equals(a, b, StringComparison.OrdinalIgnoreCase) do?", ["Compares references", "Compares ignoring case using ordinal rules", "Sorts", "Hashes"], 1, "Explicit comparison."),
    q(E, "What's the default value of a string field?", ["\"\"", "null", "\" \"", "Undefined"], 1, "It's a reference type."),
    q(F, "A method changes a struct parameter but the caller sees no change. Why?", ["Bug", "The struct was copied", "GC", "Threading"], 1, "Pass by ref or return the new value."),
    q(F, "list[0].X = 5; fails to compile when list is List<Point> of a struct. Why?", ["Syntax", "The indexer returns a copy, so the change would be lost", "Point is sealed", "X is private"], 1, "Copy semantics."),
    q(F, "Two Person class instances with the same Name — is p1 == p2 true by default?", ["Yes", "No — classes compare references unless overridden", "Only for records", "Only in Release"], 1, "Reference equality."),
    q(F, "Why might a Dictionary<object, int> with int keys be slow?", ["It isn't", "Every int key is boxed", "Dictionaries are slow", "ints can't be keys"], 1, "Use Dictionary<int, int>."),
    q(F, "What's wrong with s += item in a loop over 100,000 items?", ["Nothing", "It creates a new string each time — use StringBuilder", "Syntax", "Overflow"], 1, "Repeated allocations."),
    q(F, "A 100-byte struct is passed around a lot. Concern?", ["None", "Copying cost on every pass — consider a class or in/ref", "Boxing always", "GC"], 1, "Keep structs small."),
    q(F, "Is a null check needed for an int parameter?", ["Yes", "No — int can't be null (int? can)", "Only in async", "Only in Release"], 1, "Value types are non-nullable."),
    q(F, "Unboxing a null object to int throws what?", ["Nothing", "NullReferenceException", "InvalidCastException", "ArgumentException"], 1, "No value to unbox."),
    q(F, "Why prefer readonly structs for small values?", ["Style", "No accidental mutation of copies, and fewer defensive copies", "Required", "Faster GC"], 1, "Safer and faster."),
    q(F, "Which statement about records and structs is true?", ["Same thing", "record class is a reference type; record struct is a value type", "Records are always structs", "Structs are always records"], 1, "Both forms exist."),
    q(F, "Does reassigning a string parameter inside a method change the caller's variable?", ["Yes", "No — only the local copy of the reference changes", "Only with const", "Only static"], 1, "Use ref to reassign the caller's variable."),
  ],
};
