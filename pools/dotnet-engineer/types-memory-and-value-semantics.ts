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
    q(A, "What does assigning one class variable to another do?", ["Copies all of the object's fields", "Copies the reference — both point to one object", "Creates a new object with the same values", "Throws unless the class is cloneable"], 1, "Reference semantics."),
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
    q(B, "Where are local value-type variables typically stored?", ["Always on the heap, just like objects", "Usually the stack (an implementation detail)", "On disk, inside the system page file", "In the registry, under each process"], 1, "Usually the stack."),
    q(B, "Where are class instances allocated?", ["Stack", "Managed heap", "CPU cache only", "Static memory"], 1, "new allocates on the heap."),
    q(B, "Where does a value-type field inside a class live?", ["On the stack", "On the heap, inside the object", "In a separate allocation", "Nowhere"], 1, "Stored inline in the object."),
    q(B, "Who frees heap memory in .NET?", ["The developer with delete", "The garbage collector", "The OS immediately", "Nobody"], 1, "Automatic memory management."),
    q(B, "Why can many short-lived allocations hurt performance?", ["They can't — allocation is free", "They add garbage-collection work", "They use up the stack quickly", "They lock threads while allocating"], 1, "GC pressure."),
    q(B, "What's the most accurate statement about value types and the stack?", ["Value types always live on the stack", "It depends: locals often stack, fields heap", "Value types never use any memory at all", "Value types live only in the GC's heap"], 1, "Common interview nuance."),
    q(B, "What is a GC generation?", ["A version of the .NET runtime", "An age bucket (0, 1, 2) for short-lived objects", "A thread that the GC runs on", "A type of heap used for large objects"], 1, "Generational GC."),
    q(C, "How do you declare a struct?", ["class Point {}", "struct Point {}", "record Point;", "value Point {}"], 1, "struct keyword."),
    q(C, "What happens when you pass a struct to a method by value?", ["The method gets a reference", "The method gets a copy", "It's always boxed", "Error"], 1, "Copied."),
    q(C, "What does this print?", ["5", "1", "0", "Error"], 1, "Move received a copy of pt.", `struct Point { public int X; }
void Move(Point p) { p.X = 5; }
var pt = new Point { X = 1 };
Move(pt);
Console.WriteLine(pt.X);`),
    q(C, "How can a method modify the caller's struct?", ["It can't", "Pass it with ref", "Use static", "Use var"], 1, "ref passes by reference."),
    q(C, "When is a struct a good choice?", ["Large objects that change often", "Small immutable values, like money", "Objects that need a stable identity", "Inheritance hierarchies of shapes"], 1, "Keep structs small and immutable."),
    q(C, "Can a struct inherit from another struct?", ["Yes — exactly like classes can", "No — only interfaces, not inheritance", "Only abstract structs can inherit", "Only from C# 12 onwards, with sealed"], 1, "Sealed by nature."),
    q(C, "What does readonly struct guarantee?", ["Nothing beyond a normal struct", "All fields are read-only (immutable)", "It can't be copied anywhere", "It always lives on the heap"], 1, "Immutability."),
    q(C, "Why are mutable structs risky?", ["They're slower than classes", "Changes can apply to a copy instead", "They can't be passed to methods", "They leak memory over time"], 1, "Surprising copy behaviour."),
    q(D, "What is boxing?", ["Casting an int to a long", "Wrapping a value type in a heap object", "Compressing data in memory", "Sealing a class against inheritance"], 1, "Value → object."),
    q(D, "What is unboxing?", ["Creating a new object on the heap", "Getting the value back out of the box", "Deleting an object from memory", "Casting one class to another class"], 1, "object → value type."),
    q(D, "Which line boxes?", ["int x = 5;", "object o = 5;", "long y = 5;", "var z = 5;"], 1, "Assigning to object boxes."),
    q(D, "What does this throw?", ["Nothing", "InvalidCastException", "NullReferenceException", "OverflowException"], 1, "Unboxing must use the exact type.", `object o = 5;
long l = (long)o;`),
    q(D, "Why avoid boxing in hot code paths?", ["It's illegal in performance code", "It allocates and adds GC pressure", "It changes the values being boxed", "It makes the code asynchronous"], 1, "Performance cost."),
    q(D, "Which collection avoids boxing ints?", ["ArrayList", "List<int>", "Hashtable", "object[]"], 1, "Generics avoid boxing."),
    q(D, "Does converting a struct to an interface type box it?", ["No", "Yes", "Only for IDisposable", "Only in Debug"], 1, "Interface conversion boxes."),
    q(E, "Is string a value type or a reference type?", ["A value type, like int", "A reference type that acts like a value", "Neither a value nor a reference type", "A struct with special rules"], 1, "Immutable reference type."),
    q(E, "What does s.ToUpper() do to s?", ["It changes s to upper case", "Returns a new string; s is unchanged", "It throws for lower-case input", "It returns void and changes s"], 1, "Strings are immutable."),
    q(E, "What does == compare for two strings in C#?", ["Their references, like other classes", "Their contents (the operator is overloaded)", "Their lengths only", "Their hash codes only"], 1, "Value comparison."),
    q(E, "Why use StringBuilder in a loop?", ["C# requires it for string loops", "Avoids a new string per concatenation", "It makes string code thread-safe", "It formats the output automatically"], 1, "Immutable strings allocate."),
    q(E, "What is string interning?", ["Encrypting string literals", "Reusing one instance per literal", "Trimming whitespace from strings", "Encoding strings as UTF-8"], 1, "Literal pooling."),
    q(E, "What does string.IsNullOrWhiteSpace(\"  \") return?", ["false", "true", "null", "Error"], 1, "Whitespace-only counts."),
    q(E, "What does string.Equals(a, b, StringComparison.OrdinalIgnoreCase) do?", ["Compares the two references only", "Compares ignoring case, using ordinal rules", "Sorts the strings alphabetically", "Hashes both strings and compares them"], 1, "Explicit comparison."),
    q(E, "What's the default value of a string field?", ["\"\"", "null", "\" \"", "Undefined"], 1, "It's a reference type."),
    q(F, "A method changes a struct parameter but the caller sees no change. Why?", ["A bug in how C# passes structs", "The struct was copied", "The GC moved the struct", "Another thread reset it"], 1, "Pass by ref or return the new value."),
    q(F, "list[0].X = 5; fails to compile when list is List<Point> of a struct. Why?", ["It's a syntax error in C#", "The indexer returns a copy, so it'd be lost", "Point is sealed, so it can't be changed", "X is private on the Point struct"], 1, "Copy semantics."),
    q(F, "Two Person class instances with the same Name — is p1 == p2 true by default?", ["Yes — equal names mean equal objects", "No — classes compare references by default", "Only for records, not classes", "Only in Release builds"], 1, "Reference equality."),
    q(F, "Why might a Dictionary<object, int> with int keys be slow?", ["It isn't", "Every int key is boxed", "Dictionaries are slow", "ints can't be keys"], 1, "Use Dictionary<int, int>."),
    q(F, "What's wrong with s += item in a loop over 100,000 items?", ["Nothing — the compiler optimises it", "Each += makes a new string; use StringBuilder", "It's a syntax error inside loops", "It overflows the string's capacity"], 1, "Repeated allocations."),
    q(F, "A 100-byte struct is passed around a lot. Concern?", ["None — structs are cheap to pass", "Copy cost each time; use a class or in/ref", "It's boxed every time it's passed", "It causes extra GC collections"], 1, "Keep structs small."),
    q(F, "Is a null check needed for an int parameter?", ["Yes — ints can be null too", "No — int can't be null (int? can)", "Only in async methods", "Only in Release builds"], 1, "Value types are non-nullable."),
    q(F, "Unboxing a null object to int throws what?", ["Nothing", "NullReferenceException", "InvalidCastException", "ArgumentException"], 1, "No value to unbox."),
    q(F, "Why prefer readonly structs for small values?", ["It's only a style preference", "No accidental mutation; fewer copies", "C# requires readonly for small structs", "They're collected faster by the GC"], 1, "Safer and faster."),
    q(F, "Which statement about records and structs is true?", ["They're the same thing with two names", "record class: reference; record struct: value", "Records are always value types in C#", "Structs are always records in modern C#"], 1, "Both forms exist."),
    q(F, "Does reassigning a string parameter inside a method change the caller's variable?", ["Yes — strings are passed by reference", "No — only the local reference changes", "Only when the parameter is const", "Only for static methods"], 1, "Use ref to reassign the caller's variable."),
  ],
};
