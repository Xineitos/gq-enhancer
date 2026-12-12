import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Defining and Implementing an Interface";
const B = "Default Methods";
const C = "Static and Private Interface Methods";
const D = "The Diamond Problem: Conflicting Defaults";
const E = "Functional Interfaces and Lambdas";
const F = "Interface vs Abstract Class";
const G = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "interfaces-and-default-methods",
  idPrefix: "je.iface",
  questions: [
    q(A, "Interface methods declared without a body are implicitly...", ["private and final", "public and abstract", "protected and static", "package-private"], 1, "Interface methods without a body are public abstract by default."),
    q(A, "Fields declared in an interface are implicitly...", ["private", "public static final", "protected", "instance variables"], 1, "Interface fields are constants: public, static and final."),
    q(A, "A concrete class implements an interface but doesn't implement one of its abstract methods. What happens?", ["It compiles; the method just returns null", "Compile error unless the class is abstract", "An AbstractMethodError at runtime", "The interface supplies an empty body"], 1, "A concrete class must implement every abstract method it inherits."),
    q(A, "How many interfaces can one class implement?", ["One", "Two", "Any number", "None if it extends a class"], 2, "Java allows a class to implement many interfaces."),
    q(A, "Can an interface extend more than one interface?", ["No", "Yes, e.g. interface C extends A, B", "Only with default methods", "Only if they're functional"], 1, "Interfaces can extend multiple interfaces."),
    q(A, "Which keyword does a class use to adopt an interface?", ["extends", "implements", "inherits", "uses"], 1, "Classes implement interfaces; interfaces extend other interfaces."),
    q(A, "Which keyword does an interface use to inherit from another interface?", ["implements", "extends", "super", "inherits"], 1, "An interface extends another interface."),
    q(A, "What happens with new Shape() when Shape is an interface?", ["It creates an empty Shape object", "Compile error — interfaces can't be instantiated", "A runtime InstantiationException", "It calls an implicit default constructor"], 1, "You instantiate implementations, or an anonymous class / lambda — never the interface itself."),
    q(A, "What happens when this compiles?", ["It prints 3, since PI is reassigned", "Compile error: PI is final", "A runtime error when PI changes", "PI quietly becomes 3.0"], 1, "Interface fields are final constants, so they can't be reassigned.", `interface Shape {
    double PI = 3.14;
}
Shape.PI = 3;`),
    q(A, "Can an interface declare a constructor?", ["Yes", "No", "Only a private one", "Only in Java 17+"], 1, "Interfaces have no constructors — they hold no instance state to initialise."),

    q(B, "What does the default keyword mean on an interface method?", ["The method is abstract and has no body", "The method has a body implementers inherit", "The method is static on the interface", "The method is package-private"], 1, "A default method provides an implementation inside the interface."),
    q(B, "What was the main reason default methods were added to Java?", ["Faster dispatch of every interface call", "Adding methods without breaking implementers", "Multiple inheritance of fields and state", "Replacing abstract classes entirely"], 1, "Default methods let library interfaces evolve (e.g. forEach on Iterable) without breaking every implementer."),
    q(B, "Which Java version introduced default methods?", ["Java 5", "Java 7", "Java 8", "Java 11"], 2, "Default and static interface methods arrived in Java 8."),
    q(B, "Can an implementing class override a default method?", ["No, defaults are final", "Yes", "Only if the interface allows it", "Only static ones"], 1, "Implementing classes inherit the default but can override it."),
    q(B, "What does this print?", ["Hello, null", "Hello, Ana", "Compile error", "Ana"], 1, "English inherits greet(), which calls its own name().", `interface Greeter {
    String name();
    default String greet() {
        return "Hello, " + name();
    }
}
class English implements Greeter {
    public String name() {
        return "Ana";
    }
}
System.out.println(new English().greet());`),
    q(B, "What does this print?", ["Hello, Dr. Smith", "Good day, Dr. Smith", "Compile error", "Good day, null"], 1, "Formal overrides the default greet().", `interface Greeter {
    String name();
    default String greet() {
        return "Hello, " + name();
    }
}
class Formal implements Greeter {
    public String name() {
        return "Dr. Smith";
    }
    @Override
    public String greet() {
        return "Good day, " + name();
    }
}
System.out.println(new Formal().greet());`),
    q(B, "Can a default method call an abstract method declared in the same interface?", ["No — defaults can only call static methods", "Yes — the implementing class provides it", "Only if the abstract method is static", "Only if the abstract method is private"], 1, "This is the template-method style: the default relies on methods implementers supply."),
    q(B, "What access modifier does a default method have?", ["private", "protected", "public (implicitly)", "package-private"], 2, "All non-private interface methods are public."),
    q(B, "Can a default method be declared final?", ["Yes", "No — compile error", "Only in sealed interfaces", "Only if it's static"], 1, "Defaults exist to be overridable, so final isn't allowed."),

    q(C, "How do you call a static method declared in an interface?", ["On any implementing object", "InterfaceName.method()", "ImplementingClass.method()", "super.method()"], 1, "Static interface methods are called through the interface name."),
    q(C, "Are static interface methods inherited by implementing classes?", ["Yes", "No", "Only public ones", "Only in Java 9+"], 1, "Unlike static methods of superclasses, static interface methods aren't inherited."),
    q(C, "Validator has a static method notEmpty(). What happens with this code?", ["It works like any other instance method call", "Compile error — call it on the interface type", "It returns null, since static calls are ignored", "A runtime exception is thrown for the call"], 1, "You must write Validator.notEmpty().", `Validator v = s -> true;
Validator other = v.notEmpty();`),
    q(C, "Which Java version allowed private methods in interfaces?", ["Java 8", "Java 9", "Java 11", "Java 17"], 1, "Private interface methods came in Java 9."),
    q(C, "What are private interface methods mainly used for?", ["Hiding the interface's constants", "Sharing helper code between defaults, unexposed", "Defining constructors for implementers", "Making the interface sealed"], 1, "They remove duplication inside an interface while staying hidden from implementers."),
    q(C, "Can an implementing class call the interface's private method?", ["Yes", "No", "Only via super", "Only if it's static"], 1, "Private interface methods are only visible inside the interface."),

    q(D, "A class implements interfaces A and B, and both provide default String hello(). What happens if the class doesn't override hello()?", ["A's version is used", "B's version is used", "Compile error", "Runtime exception"], 2, "Conflicting defaults must be resolved by overriding the method."),
    q(D, "Inside an override, how do you call interface A's default hello()?", ["super.hello()", "A.hello()", "A.super.hello()", "this.A.hello()"], 2, "InterfaceName.super.method() picks a specific interface's default."),
    q(D, "What does new C().hello() print?", ["A", "B", "AB", "Compile error"], 2, "C's override combines both defaults.", `interface A {
    default String hello() {
        return "A";
    }
}
interface B {
    default String hello() {
        return "B";
    }
}
class C implements A, B {
    public String hello() {
        return A.super.hello() + B.super.hello();
    }
}`),
    q(D, "Base has a method hello(), and interface A has default hello(). Which runs for class X extends Base implements A?", ["A's default method, since it's more specific", "Base's method — class methods win over defaults", "A compile error for the conflict", "Both of them, one after the other"], 1, "A method inherited from a class always takes priority over an interface default."),
    q(D, "B extends A, and both define default hello(). A class implements both A and B without overriding. Which hello() is used?", ["A's default, as the original", "B's — the more specific interface wins", "A compile error for the conflict", "Neither — the class must override"], 1, "When one interface overrides the other's default, the more specific one is chosen."),
    q(D, "Interface A declares abstract void run(); interface B has default void run() {}. A class implements A and B. What's required?", ["Nothing — B's default is used", "The class must implement run() itself", "Nothing — A wins", "It can't implement both"], 1, "When an abstract and a default method clash, the class must provide its own implementation."),

    q(E, "What makes an interface a functional interface?", ["It has only default methods", "It has exactly one abstract method", "It has no methods", "It's annotated @Functional"], 1, "Exactly one abstract method — that's what a lambda implements."),
    q(E, "Do default methods count toward a functional interface's single abstract method?", ["Yes", "No", "Only public ones", "Only overridden ones"], 1, "Only abstract methods count; defaults and statics don't."),
    q(E, "What does @FunctionalInterface do?", ["Makes every call to the interface faster", "Compile error unless exactly one abstract method", "It's required before any lambda can be used", "Makes every method in the interface static"], 1, "It's a safety check, not a requirement."),
    q(E, "Is @FunctionalInterface required to use a lambda with an interface?", ["Yes", "No", "Only for generic interfaces", "Only in Java 8"], 1, "Any interface with one abstract method works with lambdas."),
    q(E, "What does this print?", ["23", "5", "Compile error", "6"], 1, "The lambda implements apply(a, b) as a + b.", `@FunctionalInterface
interface Calculator {
    int apply(int a, int b);
}
Calculator add = (a, b) -> a + b;
System.out.println(add.apply(2, 3));`),
    q(E, "Which method does Predicate<T> declare?", ["apply", "test", "accept", "get"], 1, "Predicate.test(T) returns a boolean."),
    q(E, "Which method does Function<T, R> declare?", ["apply", "test", "run", "call"], 0, "Function.apply(T) returns R."),
    q(E, "Which functional interface takes no arguments and returns a value?", ["Consumer<T>", "Supplier<T>", "Predicate<T>", "Runnable"], 1, "Supplier.get() takes nothing and returns T."),
    q(E, "What does this print?", ["java", "4", "Compile error", "1"], 1, "String::length is a method reference implementing apply.", `Function<String, Integer> length = String::length;
System.out.println(length.apply("java"));`),
    q(E, "Comparator declares compare() and also equals(Object). Why is it still a functional interface?", ["Because equals is a default method", "Public Object methods don't count as abstract", "It isn't actually a functional interface", "The annotation overrides the usual rule"], 1, "Abstract methods that match Object's public methods (equals, hashCode, toString) are ignored."),

    q(F, "A class can extend ___ abstract class(es) but implement ___ interface(s).", ["many / one", "one / many", "one / one", "many / many"], 1, "Single inheritance for classes, multiple for interfaces."),
    q(F, "Several subclasses must share instance fields and constructor logic. Best choice?", ["Interface", "Abstract class", "Enum", "Record"], 1, "Only abstract classes can hold instance state and constructors."),
    q(F, "Unrelated classes (Invoice, Employee, Product) all need to be comparable. Best choice?", ["An abstract class all three extend", "An interface such as Comparable", "A shared superclass with a compare field", "An enum listing the comparable types"], 1, "Interfaces describe capabilities that unrelated classes can share."),

    q(G, "Does this compile?", ["Yes, it compiles without any problems", "No — speak() must be public", "Yes, but speak() becomes private", "No — Quiet must be declared abstract"], 1, "An implementation can't have weaker access than the interface method.", `interface Speaker {
    void speak();
}
class Quiet implements Speaker {
    void speak() { }
}`),
    q(G, "Can an interface method be declared protected?", ["Yes", "No", "Only default methods", "Only static methods"], 1, "Interface methods can be public or (since Java 9) private — never protected."),
    q(G, "Two interfaces both declare abstract void save(). A class implements both. What's needed?", ["Two separate save() methods in the class", "One save() implementation satisfies both", "A compile error for the clash", "The class must be declared abstract"], 1, "Identical abstract signatures are satisfied by a single implementation."),
    q(G, "Interface A declares int value(); interface B declares String value(). Can one class implement both?", ["Yes", "No — the return types clash", "Yes, with two value() methods", "Only with generics"], 1, "Same signature with incompatible return types can't be implemented together."),
    q(G, "What happens if you assign a lambda to an interface with two abstract methods?", ["The lambda implements the first one", "Compile error", "Runtime error", "It implements both"], 1, "Lambdas only work with functional interfaces."),
    q(G, "Is this valid Java?", ["Yes — an anonymous class implementing Runnable", "No — interfaces can't be instantiated", "Only with a lambda", "Only in a static method"], 0, "Anonymous classes can implement an interface inline.", `Runnable r = new Runnable() {
    public void run() {
        System.out.println("go");
    }
};`),
  ],
};
