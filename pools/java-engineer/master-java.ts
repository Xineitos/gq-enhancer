import type { MasterPool, MasterSeedQuestion, SeedQuestion } from "../types";

const m = (topic: string, section: string) =>
  (question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): MasterSeedQuestion =>
    ({ topic, section, question, options, correct, explanation, ...(code ? { code } : {}) });

const S = m("syntax-and-basic-operations", "Syntax and Basic Operations");
const F = m("control-flow-and-enums", "Control Flow and Enums");
const O = m("object-oriented-programming", "Object-Oriented Programming");
const I = m("interfaces-and-default-methods", "Interfaces and Default Methods");
const G = m("generics", "Generics");
const C = m("collections-and-streams", "Collections and Streams");
const T = m("multithreading", "Multithreading");

export const pool: MasterPool = {
  kind: "master",
  pathId: "java-engineer",
  domain: "java",
  idPrefix: "je.m.java",
  questions: [
    S("What is the value of x after int x = 7 / 2;?", ["3.5", "3", "4", "Compile error"], 1, "Integer division truncates toward zero."),
    S("What does 7 % 3 evaluate to?", ["2", "1", "0", "2.33"], 1, "% gives the remainder."),
    S("What is d after double d = 7 / 2;?", ["3.5", "3.0", "4.0", "Compile error"], 1, "7 / 2 is integer division (3) before widening to double."),
    S("What does this print?", ["a3", "a12", "3a", "Compile error"], 1, "Left to right: \"a\" + 1 is \"a1\", then + 2 gives \"a12\".", `System.out.println("a" + 1 + 2);`),
    S("What does this print?", ["12a", "3a", "a3", "Compile error"], 1, "1 + 2 is evaluated first as int addition.", `System.out.println(1 + 2 + "a");`),
    S("After int i = 5; int j = i++;, what is j?", ["6", "5", "4", "0"], 1, "Post-increment returns the old value."),
    S("After int i = 5; int j = ++i;, what is j?", ["5", "6", "7", "0"], 1, "Pre-increment returns the new value."),
    S("What is needed to assign a long to an int?", ["Nothing — it converts on its own", "An explicit cast, e.g. (int) value", "A wrapper class such as Integer", "It's impossible to assign at all"], 1, "Narrowing conversions need a cast and can lose data."),
    S("What happens if you read a local variable before assigning it?", ["It's 0", "Compile error", "It's null", "Runtime exception"], 1, "Locals have no default value."),
    S("What does == compare for two String objects?", ["Their characters, compared one by one", "Whether they're the same object", "Their lengths, and nothing else", "Their hash codes, and nothing else"], 1, "Use equals() to compare content."),
    S("Which method compares String content ignoring case?", ["compareTo", "equalsIgnoreCase", "==", "matches"], 1, "\"Java\".equalsIgnoreCase(\"JAVA\") is true."),
    S("What happens with final int x = 1; x = 2;?", ["x becomes 2", "Compile error", "Runtime error", "x stays 1 silently"], 1, "A final variable can be assigned only once."),
    S("What is the range of a byte?", ["0 to 255", "-128 to 127", "-32768 to 32767", "-255 to 255"], 1, "8-bit signed."),
    S("What does Integer.parseInt(\"12a\") do?", ["Returns 12, ignoring the a", "Throws NumberFormatException", "Returns 0 for bad input", "Returns null for bad input"], 1, "The whole string must be a valid integer."),
    S("What does this print?", ["JAVA", "java", "Java", "Compile error"], 1, "Strings are immutable; toUpperCase returns a new String that was discarded.", `String s = "java";
s.toUpperCase();
System.out.println(s);`),
    S("With var count = 10;, what type is count?", ["Object", "int", "Integer", "var"], 1, "var infers the type from the initializer at compile time."),
    S("What does (int) 9.99 evaluate to?", ["10", "9", "9.99", "Compile error"], 1, "Casting a double to int truncates."),
    S("What is the result of Integer.MAX_VALUE + 1?", ["An ArithmeticException is thrown", "Integer.MIN_VALUE (overflow wraps around)", "A long value holding the result", "0, after the overflow"], 1, "int arithmetic overflows silently."),

    F("How many times does this loop body run?", ["2", "3", "4", "Forever"], 1, "i takes the values 0, 1 and 2.", `for (int i = 0; i < 3; i++) { /* ... */ }`),
    F("How many times at minimum does a do-while body run?", ["0", "1", "2", "Depends on the condition"], 1, "The condition is checked after the body."),
    F("What does continue do inside a loop?", ["Exits the loop", "Skips to the next iteration", "Restarts the method", "Nothing"], 1, "The rest of the current iteration is skipped."),
    F("In a classic switch statement without break, what happens after a matching case runs?", ["The switch exits after the case", "It falls through into the next case", "A compile error for the missing break", "The default case is skipped"], 1, "break prevents fall-through."),
    F("Do arrow-style cases (case X ->) fall through?", ["Yes", "No", "Only with default", "Only for enums"], 1, "Arrow cases run only their own body."),
    F("What does an enum's values() method return?", ["A List of the enum's constants", "An array, in declaration order", "A Set of the enum's constants", "A Map from name to constant"], 1, "Day.values() is a Day[]."),
    F("What is the ordinal() of an enum's first constant?", ["1", "0", "-1", "Its name length"], 1, "Ordinals start at 0."),
    F("What does Day.valueOf(\"Mon\") do when the constant is MON?", ["Returns MON", "Throws IllegalArgumentException", "Returns null", "Returns the first constant"], 1, "valueOf is case-sensitive."),
    F("Can an enum declare fields and a constructor?", ["No — enums can't have any fields", "Yes; the constructor is implicitly private", "Only fields, but no constructors", "Only static methods, nothing else"], 1, "e.g. enum Planet { EARTH(5.97e24); ... }"),
    F("Is it safe to compare enum values with ==?", ["No — always use equals for enums", "Yes — each constant is a single instance", "Only inside a switch statement", "Only when comparing ordinals"], 1, "== is null-safe and fast for enums."),
    F("In a switch expression, what does yield do?", ["Pauses the current thread", "Returns a value from a case block", "Breaks out of an outer loop", "Throws an exception from the case"], 1, "Used when a case body is a block."),
    F("What is x after int x = 5 > 3 ? 10 : 20;?", ["5", "10", "20", "3"], 1, "The condition is true, so the first value is chosen."),
    F("What does break outer; do inside nested loops labelled outer:?", ["Exits the inner loop only", "Exits the loop labelled outer", "Skips one iteration", "Compile error"], 1, "Labelled break exits the named loop."),
    F("What does this print?", ["4", "10", "6", "15"], 1, "1 + 2 + 3 + 4 = 10.", `int sum = 0;
for (int i = 1; i <= 4; i++) sum += i;
System.out.println(sum);`),
    F("Why write if (user != null && user.isActive())?", ["It's only a style preference in Java", "&& short-circuits, skipping the null call", "It compiles faster than nested ifs", "Java requires the null check first"], 1, "This prevents a NullPointerException."),
    F("What does an enum's name() return?", ["Its ordinal position as a String", "The constant's name as declared", "The name of the enum class", "A lowercase version of the name"], 1, "Day.MON.name() is \"MON\"."),
    F("What does the enhanced for loop for (int n : nums) give you each iteration?", ["The index", "The next element's value", "A reference to the array", "An iterator"], 1, "No index is available."),
    F("What does this print?", ["WEEKEND", "WEEKDAY", "Nothing", "Compile error"], 1, "MON matches the first arrow case.", `Day d = Day.MON;
String t = switch (d) {
    case SAT, SUN -> "WEEKEND";
    default -> "WEEKDAY";
};
System.out.println(t);`),

    O("What is encapsulation?", ["Using many small classes in a package", "Keeping fields private, exposing behaviour via methods", "Inheriting fields and methods from a parent class", "Writing interfaces for every class"], 1, "It protects an object's internal state."),
    O("What is method overloading?", ["The same signature redefined in a subclass", "The same name with different parameter lists", "Calling the parent's version with super", "Making a method final so it can't change"], 1, "Resolved at compile time."),
    O("When is the overriding method chosen?", ["At compile time, from the variable type", "At runtime, from the object's actual type", "When the class is first loaded", "Never — the parent's always runs"], 1, "Dynamic dispatch."),
    O("Where must a call to super(...) appear in a constructor?", ["Anywhere", "As the first statement", "As the last statement", "Only in abstract classes"], 1, "The parent must be constructed first."),
    O("Can you create an instance of an abstract class with new?", ["Yes", "No", "Only if it has no abstract methods", "Only inside the same package"], 1, "Instantiate a concrete subclass instead."),
    O("With Animal a = new Dog(); a.speak();, whose speak() runs if Dog overrides it?", ["Animal's", "Dog's", "Both", "Neither"], 1, "The runtime type decides."),
    O("How many classes can a Java class directly extend?", ["Unlimited", "One", "Two", "None"], 1, "Single inheritance of classes."),
    O("Who can access a protected member?", ["Only the class", "Classes in the same package and subclasses", "Everyone", "Only subclasses in other packages"], 1, "protected = package + subclasses."),
    O("You add a constructor Order(String id). Does the class still get a default no-arg constructor?", ["Yes", "No", "Only if it's public", "Only for records"], 1, "The default is generated only when no constructor is written."),
    O("What breaks if you override equals() but not hashCode()?", ["Nothing — equals is enough", "Hash collections like HashSet and HashMap misbehave", "toString starts returning wrong values", "Only serialization of the objects breaks"], 1, "Equal objects must have equal hash codes."),
    O("What does marking a class final do?", ["Makes fields constant", "Prevents the class from being extended", "Makes it immutable automatically", "Prevents instances"], 1, "e.g. String is final."),
    O("What does marking a method final do?", ["Makes the method static", "Stops subclasses overriding it", "Makes the method run faster", "Stops anyone calling it"], 1, "Overloading is still allowed."),
    O("Which relationship does composition model?", ["is-a", "has-a", "extends", "implements"], 1, "A Car has an Engine."),
    O("Which class is the root of every Java class hierarchy?", ["Class", "Object", "Base", "Main"], 1, "Every class extends Object directly or indirectly."),
    O("What does if (a instanceof Dog d) give you?", ["A compile error for the extra name", "A d variable already cast to Dog in the if", "A new Dog object created from a", "A boolean variable named d"], 1, "Pattern matching for instanceof."),
    O("What does Object's default toString() output look like?", ["The field values", "ClassName@hexHashCode", "An empty string", "null"], 1, "Override toString for readable output."),
    O("Can a static method use this?", ["Yes", "No — there's no instance", "Only in constructors", "Only in final classes"], 1, "static belongs to the class, not an object."),
    O("A subclass overriding a public method declares it protected. What happens?", ["It works — narrowing is always allowed", "Compile error: can't reduce visibility", "It quietly becomes a private method", "An error is raised at runtime only"], 1, "Overrides can widen but not narrow access."),

    I("Without modifiers, what are an interface's abstract methods?", ["package-private", "public abstract", "protected", "private"], 1, "Interface methods are public by default."),
    I("Why were default methods added to interfaces?", ["To replace abstract classes entirely", "To add methods without breaking implementers", "To make interface method calls faster", "To allow instance fields in interfaces"], 1, "e.g. Collection.stream() was added this way."),
    I("A class implements A and B, which both define default void hello(). What must it do?", ["Nothing — Java picks A's version", "Override hello() to resolve the conflict", "Extend one of the interfaces instead", "Mark hello() static in the class"], 1, "Otherwise it's a compile error."),
    I("Inside that override, how do you call A's version?", ["super.hello()", "A.super.hello()", "A.hello()", "this.A.hello()"], 1, "Interface.super.method() picks a specific default."),
    I("How do you call a static method declared on an interface Validator?", ["new Validator().check()", "Validator.check()", "Through any implementing object", "super.check()"], 1, "Interface static methods aren't inherited."),
    I("What are fields declared in an interface?", ["Instance fields for each object", "public static final constants", "private variables for each object", "They aren't allowed in interfaces"], 1, "They must be initialised."),
    I("How many interfaces can a class implement?", ["One", "Any number", "Two", "None if it extends a class"], 1, "Separate them with commas."),
    I("What makes an interface a functional interface?", ["It has at least one default method", "It has exactly one abstract method", "It has no methods at all", "It's annotated with @Override"], 1, "Lambdas can implement it."),
    I("What does @FunctionalInterface do?", ["Makes the interface faster to call", "Compiler checks for one abstract method", "Generates a lambda implementation", "Nothing at all at compile time"], 1, "It's optional but documents intent."),
    I("What are private interface methods (Java 9+) for?", ["Hiding the interface's constants", "Sharing helper code between defaults", "Overriding methods from Object", "Making the interface itself private"], 1, "Implementers can't see them."),
    I("Which can hold per-instance state in fields?", ["An interface", "An abstract class", "Both", "Neither"], 1, "Interfaces can't have instance fields."),
    I("A class inherits hello() from its superclass and a default hello() from an interface. Which wins?", ["The interface's default method", "The superclass method — classes win", "A compile error for the clash", "Neither of them runs"], 1, "Class methods take priority over defaults."),
    I("How does one interface build on another?", ["implements", "extends", "inherits", "super"], 1, "interface Admin extends User { ... }"),
    I("What does this print?", ["Nothing", "hi", "Compile error", "run"], 1, "The lambda implements Runnable's run().", `Runnable r = () -> System.out.println("hi");
r.run();`),
    I("Can a default method read the implementing class's private fields?", ["Yes — defaults see every field", "No — it can only use interface methods", "Only by calling super", "Only if the fields are final"], 1, "Defaults work through the interface's API."),
    I("Is Comparator<T> a functional interface?", ["No — it declares more than one method", "Yes — compare is its one abstract method", "Only from Java 21 onwards", "Only when used with generic types"], 1, "Its other methods are default or static."),
    I("Which statement about this code is true?", ["It doesn't compile as written", "Square inherits describe(); must add area()", "Square must override describe() as well", "describe() is a static interface method"], 1, "Defaults are inherited; abstract methods must be implemented.", `interface Shape {
    double area();
    default String describe() {
        return "Area: " + area();
    }
}
class Square implements Shape { /* ... */ }`),
    I("What's a common reason to choose an interface over an abstract class?", ["To share constructor logic between classes", "A class must meet several unrelated contracts", "To hold mutable state for subclasses", "To use protected helper methods"], 1, "Multiple interfaces, single superclass."),

    G("What is the main benefit of List<String> over a raw List?", ["It runs faster than a raw List", "Compile-time type checks, with no casts", "It uses less memory than a raw List", "It's thread-safe, unlike a raw List"], 1, "Errors are caught at compile time."),
    G("What is type erasure?", ["Deleting types that aren't used", "Generic type info removed at runtime", "A memory leak caused by generics", "A compiler optimisation for loops"], 1, "List<String> and List<Integer> are both List at runtime."),
    G("Is List<int> valid Java?", ["Yes — primitives are allowed", "No — use the wrapper List<Integer>", "Only from Java 21 onwards", "Only for arrays of int"], 1, "Type arguments must be reference types."),
    G("What does <T extends Number> mean?", ["T must be exactly Number", "T must be Number or a subclass of it", "T must be a superclass of Number", "T can be anything"], 1, "An upper bound."),
    G("Can you add an Integer to a List<? extends Number>?", ["Yes", "No (only null)", "Only with a cast", "Only if empty"], 1, "The actual list might be List<Double>."),
    G("Can you add an Integer to a List<? super Integer>?", ["No", "Yes", "Only null", "Only with a cast"], 1, "The list holds Integer or a supertype of it."),
    G("What does PECS stand for?", ["Public Extends Class Super", "Producer Extends, Consumer Super", "Parameter Erasure Checks Safety", "Primitive Elements Cannot Subtype"], 1, "Read from extends, write to super."),
    G("Is List<Integer> a subtype of List<Number>?", ["Yes", "No", "Only at runtime", "Only for ArrayList"], 1, "Generics are invariant."),
    G("Which is the correct generic method declaration?", ["public static T first<T>(List<T> l)", "public static <T> T first(List<T> l)", "public static T<> first(List l)", "public <T> static T first(List<T> l)"], 1, "The type parameter goes before the return type."),
    G("What does the diamond in new ArrayList<>() do?", ["Makes it a raw ArrayList", "Lets the compiler infer the type arguments", "Creates an array instead of a list", "Nothing — it's purely decorative"], 1, "Saves repeating types."),
    G("Can you write new T() inside a generic class?", ["Yes", "No — T is erased at runtime", "Only for interfaces", "Only with final"], 1, "Pass a Supplier<T> or Class<T> instead."),
    G("What do you lose by using a raw List?", ["Nothing important at all in practice", "Type safety (unchecked warnings)", "The ability to iterate over it", "The ability to sort its elements"], 1, "Raw types exist only for old code."),
    G("What does <T extends Number & Comparable<T>> declare?", ["Two separate type parameters", "One T that must satisfy both bounds", "A union of Number or Comparable", "A compile error for the &"], 1, "Multiple bounds use &."),
    G("What does List<?> mean?", ["A list of Objects you can add anything to", "A list of some unknown type", "An empty list", "A raw list"], 1, "You can read elements as Object."),
    G("What is b.get()'s return type?", ["Object", "String", "T", "Box"], 1, "T is replaced by String for this Box.", `class Box<T> {
    private T value;
    T get() {
        return value;
    }
}
Box<String> b = new Box<>();`),
    G("Can a generic class declare static T cache;?", ["Yes — just like any other static field", "No — statics can't use the type parameter", "Only if the static field is final", "Only when declared inside an interface"], 1, "Static fields are shared across all type arguments."),
    G("Why can't you create new T[10]?", ["Arrays of T are deprecated in Java", "Erasure leaves the runtime blind to T", "Arrays can't hold any objects at all", "You can — it's allowed in Java 21"], 1, "Use a List<T> instead."),
    G("Which signature can sum a List<Integer> and a List<Double>?", ["double sum(List<Number> l)", "double sum(List<? extends Number> l)", "double sum(List<? super Number> l)", "double sum(List<Object> l)"], 1, "The wildcard accepts any list of Number subtypes."),

    C("Which list gives the fastest access by index?", ["LinkedList", "ArrayList", "Both equal", "Neither"], 1, "ArrayList is backed by an array."),
    C("What happens when you add a duplicate to a HashSet?", ["It's stored a second time", "add returns false; the set is unchanged", "An exception is thrown", "It replaces the original element"], 1, "Sets hold unique elements."),
    C("How does a TreeMap order its keys?", ["Insertion order", "Sorted order", "Random", "By hash code"], 1, "Natural order or a Comparator."),
    C("Which Map keeps insertion order?", ["HashMap", "LinkedHashMap", "TreeMap", "Hashtable"], 1, "It keeps a linked list of entries."),
    C("What does map.getOrDefault(\"x\", 0) return when \"x\" is missing?", ["null", "0", "An exception", "\"x\""], 1, "Avoids null checks."),
    C("What does this print?", ["4", "2", "1", "3"], 1, "2 and 4 are even.", `long n = List.of(1, 2, 3, 4).stream()
        .filter(x -> x % 2 == 0)
        .count();
System.out.println(n);`),
    C("What is the difference between map and flatMap?", ["There's no difference at all", "flatMap flattens each element's stream into one", "map is a terminal operation; flatMap isn't", "flatMap sorts the elements as it maps them"], 1, "Useful for lists of lists."),
    C("What runs if a stream has only intermediate operations and no terminal one?", ["Everything", "Nothing — streams are lazy", "Only filter", "Only the first element"], 1, "A terminal op like collect triggers processing."),
    C("What does Collectors.groupingBy(Order::getStatus) produce?", ["A List of the orders", "A Map from status to lists of orders", "A Set of the statuses", "A count of orders per status"], 1, "Group elements by a key."),
    C("What does List.of(1, 2).add(3) do?", ["Adds 3 to the end of the list", "Throws UnsupportedOperationException", "Returns false and keeps the list", "Creates a new list containing 3"], 1, "List.of returns an immutable list."),
    C("What happens if you call a terminal operation twice on the same stream?", ["It works", "IllegalStateException", "It returns empty", "It restarts"], 1, "A stream can be consumed only once."),
    C("Removing items from an ArrayList inside a for-each loop typically throws...", ["NullPointerException", "ConcurrentModificationException", "IndexOutOfBoundsException", "Nothing"], 1, "Use removeIf or an Iterator."),
    C("What does Stream.of(1, 2, 3).reduce(0, Integer::sum) return?", ["0", "6", "3", "123"], 1, "Starts from 0 and adds each element."),
    C("What does List.of(3, 1, 2).stream().sorted(Comparator.reverseOrder()).toList() return?", ["[1, 2, 3]", "[3, 2, 1]", "[3, 1, 2]", "[2, 1, 3]"], 1, "Descending order."),
    C("Which collection is best for a first-in, first-out queue?", ["TreeSet", "ArrayDeque", "HashMap", "Stack"], 1, "offer to add, poll to remove."),

    T("What does thread.start() do that thread.run() doesn't?", ["Nothing — they're the same", "Creates a new thread that runs run()", "Runs the task noticeably faster", "Stops the thread when it's done"], 1, "Calling run() directly runs on the current thread."),
    T("What happens if you call start() twice on the same Thread?", ["It runs the task twice", "IllegalThreadStateException", "The second call is ignored", "It causes a deadlock"], 1, "A thread can be started only once."),
    T("What does synchronized on a method guarantee?", ["The method runs faster than unsynchronized", "One thread at a time per lock", "No exceptions can escape the method", "It runs on a new thread on each call"], 1, "Mutual exclusion."),
    T("Why is count++ unsafe when shared between threads?", ["It's too slow for shared counters", "Read-modify-write, so updates get lost", "It throws when two threads collide", "It's always safe for int fields"], 1, "A race condition."),
    T("Which is a thread-safe counter without synchronized?", ["int", "AtomicInteger", "Integer", "volatile int with ++"], 1, "incrementAndGet is atomic."),
    T("What does volatile guarantee?", ["Atomic updates to the variable", "Visibility of writes to other threads", "Mutual exclusion between threads", "A higher priority for the thread"], 1, "It doesn't make ++ atomic."),
    T("Why use an ExecutorService rather than new Thread() for every task?", ["Java requires executors for tasks", "It reuses pooled threads and manages tasks", "All threads become daemon threads", "It disables exceptions in tasks"], 1, "Creating threads is costly."),
    T("What does future.get() do?", ["Returns immediately with null", "Blocks until the result is available", "Cancels the running task", "Starts the task if it's idle"], 1, "Use a timeout overload to avoid waiting forever."),
    T("What is a deadlock?", ["A thread that has crashed with an error", "Threads each forever awaiting the other's lock", "A thread that runs very slowly under load", "A loop that never ends on its own"], 1, "Acquire locks in a consistent order."),
    T("Does Thread.sleep() release locks the thread holds?", ["Yes", "No", "Only synchronized locks", "Only after 1 second"], 1, "wait() releases the monitor; sleep doesn't."),
    T("Where must wait() be called?", ["Anywhere in the code, in any method", "In a synchronized block on that object", "Only inside the main method of the app", "Only inside static methods of the class"], 1, "Otherwise IllegalMonitorStateException."),
    T("Which map is designed for concurrent access?", ["HashMap", "ConcurrentHashMap", "TreeMap", "LinkedHashMap"], 1, "Fine-grained locking for high concurrency."),
    T("What does t.join() do?", ["Merges the two threads into one thread", "Makes this thread wait for t to finish", "Starts thread t running in the background", "Interrupts thread t if it's sleeping"], 1, "Useful to wait for workers."),
    T("What does CompletableFuture.supplyAsync(() -> load()) return?", ["The loaded value itself, synchronously", "A future completing with load()'s result", "A Thread object that's running load()", "Nothing — supplyAsync returns void"], 1, "Chain with thenApply, thenAccept ..."),
    T("What does executor.shutdown() do?", ["Kills every running task at once", "Stops new tasks; submitted ones finish", "Restarts the pool's threads", "Nothing until awaitTermination"], 1, "shutdownNow tries to interrupt running tasks."),
  ],
};
