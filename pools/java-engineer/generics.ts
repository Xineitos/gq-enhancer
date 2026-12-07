import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Generic Classes";
const B = "Generic Methods";
const C = "Bounded Type Parameters";
const D = "Wildcards and PECS";
const E = "Type Erasure";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "generics",
  idPrefix: "je.generics",
  questions: [
    q(A, "What happens on the last line?", ["Stores 42 as an Object", "Compile error: int cannot be converted to String", "Runtime ClassCastException", "Stores \"42\""], 1, "Box<String> only accepts Strings — generics catch the mistake at compile time.", `class Box<T> { private T value; void set(T v) { value = v; } }
Box<String> b = new Box<>();
b.set(42);`),
    q(A, "What is the main benefit of generics?", ["Faster bytecode", "Compile-time type safety without casting", "Smaller objects", "Multiple inheritance"], 1, "Type errors are caught by the compiler and casts disappear."),
    q(A, "Why does Box<int> fail to compile?", ["int is too small", "Type arguments must be reference types — use Integer", "Box must be final", "Generics don't support numbers"], 1, "Primitives can't be type arguments; autoboxing lets Box<Integer> hold ints."),
    q(A, "What does the diamond operator <> in new Box<>() do?", ["Makes the box empty", "Lets the compiler infer the type argument", "Creates a raw type", "Makes it immutable"], 1, "The type is inferred from the variable's declared type."),
    q(A, "By convention, what does the type parameter name E usually stand for?", ["Exception", "Element", "Entity", "Enum"], 1, "E = element (collections), K/V = key/value, T = type."),
    q(A, "What is the type of p.getValue()?", ["Object", "String", "Integer", "int"], 2, "Pair<String, Integer> makes V = Integer.", `class Pair<K, V> {
    private final K key; private final V value;
    Pair(K key, V value) { this.key = key; this.value = value; }
    V getValue() { return value; }
}
Pair<String, Integer> p = new Pair<>("a", 1);`),
    q(A, "UserRepo implements Repository<User, Long>. What are T and ID?", ["T = Long, ID = User", "T = User, ID = Long", "Both Object", "They're inferred at runtime"], 1, "Type arguments map to parameters in order.", `interface Repository<T, ID> { T findById(ID id); }`),
    q(A, "Can you nest generic types, e.g. Map<String, List<Integer>>?", ["No", "Yes", "Only two levels", "Only with raw types"], 1, "Type arguments can themselves be parameterized types."),

    q(B, "Where is a generic method's type parameter declared?", ["After the method name", "Before the return type", "In the class header only", "After the parameter list"], 1, "e.g. static <T> T first(List<T> list)."),
    q(B, "What is T inferred as here?", ["Object", "String", "List", "It doesn't compile"], 1, "The arguments are a List<String> and a String.", `static <T> T firstOrDefault(List<T> list, T fallback) {
    return list.isEmpty() ? fallback : list.get(0);
}
var name = firstOrDefault(List.of("Ana"), "none");`),
    q(B, "Is Util.<String>first(list) valid syntax?", ["No", "Yes — explicitly supplying the type argument", "Only for static fields", "Only in Java 21"], 1, "You can pass a type argument explicitly, though inference usually makes it unnecessary."),
    q(B, "Can a non-generic class contain a generic method?", ["No", "Yes", "Only static ones", "Only private ones"], 1, "Generic methods declare their own type parameters, independent of the class."),

    q(C, "What does <T extends Comparable<T>> let you do inside the method?", ["Create new T()", "Call compareTo on values of type T", "Use T as a primitive", "Nothing extra"], 1, "The bound tells the compiler T has compareTo."),
    q(C, "What does this print?", ["3", "4", "9", "Compile error"], 2, "max returns the largest by compareTo.", `static <T extends Comparable<T>> T max(List<T> items) {
    T best = items.get(0);
    for (T item : items) if (item.compareTo(best) > 0) best = item;
    return best;
}
System.out.println(max(List.of(3, 9, 4)));`),
    q(C, "Which keyword is used for an interface bound on a type parameter?", ["implements", "extends", "super", "with"], 1, "Bounds always use extends, for classes and interfaces."),
    q(C, "How are multiple bounds written?", ["<T extends Number, Comparable<T>>", "<T extends Number & Comparable<T>>", "<T implements Number & Comparable<T>>", "<T : Number | Comparable<T>>"], 1, "Use &, with any class bound first."),
    q(C, "What happens when calling sum(List.of(\"a\", \"b\"))?", ["Returns 0", "Compile error — String is not a Number", "Runtime exception", "Returns \"ab\""], 1, "The bound restricts T to Number and its subtypes.", `static <T extends Number> double sum(List<T> nums) { ... }`),
    q(C, "Person implements Comparable<Person>. Which method must it provide?", ["compare(Person a, Person b)", "compareTo(Person other)", "equals(Person other)", "sort()"], 1, "Comparable<T> declares int compareTo(T other)."),

    q(D, "Does this compile?", ["Yes", "No — List<Integer> is not a List<Number>", "Yes, with a warning", "Only at runtime"], 1, "Generics are invariant even though Integer is a Number.", `List<Integer> ints = new ArrayList<>();
List<Number> nums = ints;`),
    q(D, "What happens when this runs?", ["Stores 1.5", "Throws ArrayStoreException", "Compile error", "Converts 1.5 to 1"], 1, "Arrays are covariant, so the assignment compiles, but storing a Double in an Integer[] fails at runtime.", `Number[] nums = new Integer[3];
nums[0] = 1.5;`),
    q(D, "Can you add an Integer to a List<? extends Number>?", ["Yes", "No (only null)", "Only with a cast", "Only if it's empty"], 1, "The list could be a List<Double>, so the compiler blocks additions."),
    q(D, "What type do you get when reading from a List<? extends Number>?", ["Object", "Number", "Integer", "?"], 1, "Every element is at least a Number."),
    q(D, "Can you add an Integer to a List<? super Integer>?", ["Yes", "No", "Only null", "Only with a cast"], 0, "The list holds Integer or a supertype, so an Integer always fits."),
    q(D, "What type does get(0) return on a List<? super Integer>?", ["Integer", "Number", "Object", "?"], 2, "The element type is unknown beyond 'some supertype of Integer', so only Object is guaranteed."),
    q(D, "What does PECS stand for?", ["Public Extends, Class Super", "Producer Extends, Consumer Super", "Primitive Extends, Collection Super", "Parameter Extends, Caller Super"], 1, "Read from producers with extends; write to consumers with super."),
    q(D, "Which parameter type accepts a list of ANY element type just to print its size?", ["List<Object>", "List<?>", "List<T> with no method type parameter", "List"], 1, "List<?> means 'a list of some unknown type'."),
    q(D, "How does Collections.copy(dest, src) declare its parameters?", ["List<T> dest, List<T> src", "List<? super T> dest, List<? extends T> src", "List<?> dest, List<?> src", "List<Object> dest, List<Object> src"], 1, "dest consumes (super), src produces (extends)."),
    q(D, "What does total(List.of(1.5, 2.5)) return?", ["Compile error", "4.0", "4", "Runtime exception"], 1, "List<Double> matches List<? extends Number>.", `static double total(List<? extends Number> nums) {
    double t = 0;
    for (Number n : nums) t += n.doubleValue();
    return t;
}`),
    q(D, "Does nums.add(null) compile here?", ["No", "Yes — null fits any reference type", "Only with a cast", "Only at runtime"], 1, "null is the one value you can add to a List<? extends X>.", `List<? extends Number> nums = new ArrayList<Integer>();
nums.add(null);`),
    q(D, "When should you use a type parameter <T> rather than a wildcard ??", ["Never", "When you need to refer to the type, e.g. return it or tie two parameters together", "Only for arrays", "Only in interfaces"], 1, "Wildcards are for 'any type' you never name again; T is for relating types."),
    q(D, "Why can't you call list.set(i, list.get(j)) on a List<?>?", ["Lists are immutable", "The compiler can't confirm the element type, so only null can be written", "set isn't defined", "It needs a lock"], 1, "A helper method with <T> 'captures' the type to make this work."),

    q(E, "What is type erasure?", ["Deleting unused types", "Removing generic type information after compilation", "Garbage collecting generics", "Converting generics to arrays"], 1, "Generics are checked at compile time and erased in the bytecode."),
    q(E, "What does this print?", ["false", "true", "Compile error", "It varies"], 1, "Both are just ArrayList at runtime.", `List<String> a = new ArrayList<>();
List<Integer> b = new ArrayList<>();
System.out.println(a.getClass() == b.getClass());`),
    q(E, "Why does new T() fail to compile inside a generic class?", ["T might be abstract", "T is erased, so the runtime doesn't know which class to construct", "Constructors can't be generic", "T must be final"], 1, "Erasure means there's no T class available at runtime."),
    q(E, "Does obj instanceof List<String> compile when obj is an Object?", ["Yes", "No — the type argument can't be checked at runtime", "Only with a cast", "Yes, with a warning"], 1, "Use instanceof List<?> instead."),
    q(E, "Why can't you write new T[10]?", ["Arrays can't hold objects", "Arrays need a concrete element type at runtime, which erasure removes", "T must be primitive", "It's allowed"], 1, "Generic array creation is illegal because of erasure."),
    q(E, "Why can't a class have both print(List<String>) and print(List<Integer>)?", ["Overloading is banned", "Both erase to print(List), so they clash", "List is final", "It's allowed"], 1, "Methods with the same erasure can't coexist."),
    q(E, "What does an unbounded type parameter T erase to?", ["Integer", "Object", "void", "T"], 1, "Without a bound, T becomes Object."),
    q(E, "What does <T extends Number> erase to?", ["Object", "Number", "Integer", "Comparable"], 1, "T erases to its first bound."),

    q(F, "Why does a static T field in Box<T> fail to compile?", ["Static fields can't be objects", "There's one static field shared by every Box<T>, so it can't depend on T", "T must be final", "It's allowed"], 1, "Static members can't use the class's type parameter."),
    q(F, "What happens with List list = new ArrayList();?", ["Compile error", "Compiles with a raw-type warning", "Runtime error", "Creates a List<Object> safely"], 1, "Raw types still compile but switch off type checking."),
    q(F, "What happens when this runs?", ["Prints 42", "Throws ClassCastException on the last line", "Compile error", "Prints null"], 1, "The raw list let an Integer in; reading it as a String fails at runtime.", `List raw = new ArrayList();
raw.add("text");
raw.add(42);
List<String> strings = raw;
String s = strings.get(1);`),
    q(F, "Can you pass a List<String> to a method that takes List<Object>?", ["Yes", "No — use List<?> instead", "Only with autoboxing", "Only for immutable lists"], 1, "Invariance means List<String> is not a List<Object>."),
    q(F, "Can a generic class extend a non-generic class?", ["No", "Yes", "Only abstract ones", "Only Object"], 1, "e.g. class Box<T> extends Container is fine."),
    q(F, "What is the type of o.get()?", ["Object", "String", "Optional", "?"], 1, "Optional<String> returns String from get().", `Optional<String> o = Optional.of("x");`),
    q(F, "What usually causes an 'unchecked' compiler warning?", ["Using final", "Raw types or casts to generic types", "Missing @Override", "Static imports"], 1, "The compiler can't verify those conversions are type-safe."),
    q(F, "What is @SafeVarargs related to?", ["Thread safety", "Suppressing heap-pollution warnings for generic varargs methods", "Null safety", "Checked exceptions"], 1, "Generic varargs create arrays of erased types, which can cause heap pollution."),
    q(F, "In list.add(5) on a List<Integer>, what happens to 5?", ["Stays an int", "It's autoboxed to an Integer", "Compile error", "Converted to a String"], 1, "Autoboxing wraps the primitive automatically."),
    q(F, "Can a generic interface be implemented by a generic class, e.g. class Store<T> implements Repository<T, Long>?", ["No", "Yes", "Only with raw types", "Only if T is Long"], 1, "Type parameters can be passed through to implemented interfaces."),
    q(F, "What does List<? extends Number> nums = List.of(1, 2.5); nums.get(1) return as a static type?", ["Double", "Number", "Object", "Integer"], 1, "Reads from a ? extends Number list are typed as Number."),
  ],
};
