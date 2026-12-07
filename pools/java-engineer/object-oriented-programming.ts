import type { TopicPool } from "../types";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "object-oriented-programming",
  idPrefix: "je.oop",
  questions: [
    // ── Classes, Objects and Constructors ──
    { section: "Classes, Objects and Constructors", difficulty: "medium",
      question: "Why does the last line fail to compile?",
      code: `public class Account {
    private String owner;
    public Account(String owner) { this.owner = owner; }
}

Account a = new Account();`,
      options: ["owner is private", "Writing any constructor removes the default no-argument constructor", "Account must be abstract", "Constructors can't take parameters"], correct: 1,
      explanation: "Java only provides a default no-arg constructor when a class declares no constructors at all." },
    { section: "Classes, Objects and Constructors", difficulty: "medium",
      question: "Where must a this(...) call appear inside a constructor?",
      options: ["Anywhere", "As the very first statement", "As the last statement", "Only inside an if"], correct: 1,
      explanation: "Calling another constructor with this(...) must be the first statement, so the object is initialised in a predictable order." },
    { section: "Classes, Objects and Constructors", difficulty: "easy",
      question: "In a constructor, what does this.owner = owner do?",
      options: ["Compares the field and parameter", "Assigns the parameter value to the field with the same name", "Creates a new object", "Calls another constructor"], correct: 1,
      explanation: "this.owner refers to the object's field; owner on its own refers to the parameter that shadows it." },
    { section: "Classes, Objects and Constructors", difficulty: "easy",
      question: "What return type does a constructor declare?",
      options: ["void", "The class type", "None — constructors have no return type", "Object"], correct: 2,
      explanation: "Constructors have no return type at all. Adding void turns it into an ordinary method that happens to share the class name." },
    { section: "Classes, Objects and Constructors", difficulty: "easy",
      question: "What is the balance of a after this code runs?",
      code: `public class Account {
    private double balance;
    public Account(String owner) { this(owner, 0.0); }
    public Account(String owner, double balance) { this.balance = balance; }
}

Account a = new Account("Ana");`,
      options: ["null", "0.0", "Compile error", "Undefined"], correct: 1,
      explanation: "The one-argument constructor delegates to the two-argument one with 0.0." },
    { section: "Classes, Objects and Constructors", difficulty: "medium",
      question: "What does this print?",
      code: `class Item {
    int qty = 5;
    Item() { System.out.println(qty); }
}
new Item();`,
      options: ["0", "5", "null", "Compile error"], correct: 1,
      explanation: "Field initializers run before the constructor body (right after the super() call), so qty is already 5." },
    { section: "Classes, Objects and Constructors", difficulty: "medium",
      question: "Can a constructor be declared private?",
      options: ["No, constructors must be public", "Yes — e.g. to force creation through a factory method or a singleton", "Only in abstract classes", "Only in interfaces"], correct: 1,
      explanation: "A private constructor stops other classes calling new directly, which is common for singletons and static factory methods." },

    // ── Encapsulation ──
    { section: "Encapsulation", difficulty: "easy",
      question: "What happens if another class tries to read account.balance when balance is private?",
      options: ["It returns 0", "It works through reflection automatically", "Compile error", "It returns null"], correct: 2,
      explanation: "private members are only accessible inside their own class. Other classes must use a public method like getBalance()." },
    { section: "Encapsulation", difficulty: "medium",
      question: "Which list orders access modifiers from MOST to LEAST visible?",
      options: ["public, protected, package-private, private", "public, package-private, protected, private", "protected, public, private, package-private", "private, package-private, protected, public"], correct: 0,
      explanation: "public (everywhere) > protected (package + subclasses) > package-private/no modifier (package only) > private (class only)." },
    { section: "Encapsulation", difficulty: "medium",
      question: "Who can access a protected member?",
      options: ["Only the class itself", "Classes in the same package, plus subclasses", "Every class", "Only subclasses in the same package"], correct: 1,
      explanation: "protected gives package-level access plus access from subclasses, even ones in other packages." },
    { section: "Encapsulation", difficulty: "easy",
      question: "What is the main purpose of encapsulation?",
      options: ["Making code run faster", "Hiding an object's data and letting it enforce its own rules through methods", "Allowing multiple inheritance", "Avoiding constructors"], correct: 1,
      explanation: "Private fields plus validating methods mean no outside code can put the object into an invalid state." },
    { section: "Encapsulation", difficulty: "medium",
      question: "What happens when this runs?",
      code: `public class Account {
    private double balance;
    public void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Deposit must be positive");
        balance += amount;
    }
}

new Account().deposit(-50);`,
      options: ["balance becomes -50", "Throws IllegalArgumentException", "Compile error", "Nothing happens"], correct: 1,
      explanation: "The class protects its own rule — deposits must be positive — which is exactly what encapsulation is for." },

    // ── Inheritance and super ──
    { section: "Inheritance and super", difficulty: "easy",
      question: "How many classes can a Java class directly extend?",
      options: ["None", "One", "Two", "Any number"], correct: 1,
      explanation: "Java has single inheritance for classes. A class can, however, implement many interfaces." },
    { section: "Inheritance and super", difficulty: "easy",
      question: "Where must a super(...) call go in a subclass constructor?",
      options: ["Anywhere in the constructor", "As the first statement", "As the last statement", "In a separate init() method"], correct: 1,
      explanation: "The parent part of the object is built first, so super(...) must be the first statement." },
    { section: "Inheritance and super", difficulty: "hard",
      question: "Why does Dog fail to compile?",
      code: `class Animal {
    Animal(String name) { }
}

class Dog extends Animal {
    Dog() { }
}`,
      options: ["Dog must be abstract", "Dog() implicitly calls super(), but Animal has no no-arg constructor", "Constructors can't be empty", "Animal must be public"], correct: 1,
      explanation: "If you don't call super(...) yourself, Java inserts super(). Animal only has Animal(String), so that implicit call fails." },
    { section: "Inheritance and super", difficulty: "medium",
      question: "What does this print?",
      code: `class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }

new B();`,
      options: ["B", "BA", "AB", "A"], correct: 2,
      explanation: "B's constructor first calls super() (implicitly), so A's constructor runs before B's body." },
    { section: "Inheritance and super", difficulty: "medium",
      question: "What does this print?",
      code: `class Animal { String sound() { return "..."; } }
class Dog extends Animal {
    @Override String sound() { return super.sound() + " Woof"; }
}

System.out.println(new Dog().sound());`,
      options: ["Woof", "... Woof", "...", "Compile error"], correct: 1,
      explanation: "super.sound() calls the parent's version (\"...\"), and Dog appends \" Woof\"." },
    { section: "Inheritance and super", difficulty: "easy",
      question: "Which class does every Java class ultimately extend?",
      options: ["java.lang.Class", "java.lang.Object", "java.lang.Base", "None"], correct: 1,
      explanation: "If no superclass is named, a class implicitly extends java.lang.Object." },
    { section: "Inheritance and super", difficulty: "medium",
      question: "A Car has an Engine. Which relationship is this?",
      options: ["Inheritance (is-a)", "Composition (has-a)", "Polymorphism", "Overloading"], correct: 1,
      explanation: "\"Has-a\" relationships are modelled with composition — Car holds an Engine field — rather than inheritance." },

    // ── Polymorphism: Overriding vs Overloading ──
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "easy",
      question: "What does this print?",
      code: `class Animal { String sound() { return "..."; } }
class Dog extends Animal { @Override String sound() { return "Woof"; } }

Animal a = new Dog();
System.out.println(a.sound());`,
      options: ["...", "Woof", "Compile error", "null"], correct: 1,
      explanation: "The method that runs is chosen at runtime from the actual object type (Dog), not the declared type (Animal)." },
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "medium",
      question: "When is the overloaded method to call chosen?",
      options: ["At runtime, from the object type", "At compile time, from the argument types", "Randomly", "When the class is loaded"], correct: 1,
      explanation: "Overload resolution happens at compile time based on the declared types of the arguments." },
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "medium",
      question: "When is the overridden method to call chosen?",
      options: ["At compile time, from the variable type", "At runtime, from the actual object type", "When the JVM starts", "It depends on the access modifier"], correct: 1,
      explanation: "This is dynamic dispatch: the JVM looks at the real object at runtime and runs that class's version." },
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "easy",
      question: "What does p.print(5) print?",
      code: `class Printer {
    void print(int x)    { System.out.println("int"); }
    void print(double x) { System.out.println("double"); }
    void print(Object x) { System.out.println("object"); }
}
Printer p = new Printer();
p.print(5);`,
      options: ["int", "double", "object", "Compile error: ambiguous"], correct: 0,
      explanation: "An exact match (int) is always preferred over widening (double) or boxing (Object)." },
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "hard",
      question: "What does p.print(5) print?",
      code: `class Printer {
    void print(long x)    { System.out.println("long"); }
    void print(Integer x) { System.out.println("Integer"); }
}
new Printer().print(5);`,
      options: ["long", "Integer", "Compile error: ambiguous", "Throws an exception"], correct: 0,
      explanation: "Overload resolution prefers widening (int → long) over boxing (int → Integer)." },
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "easy",
      question: "What does the @Override annotation do?",
      options: ["Makes the method run faster", "Asks the compiler to check the method really overrides a parent method", "Makes the method final", "Hides the parent method"], correct: 1,
      explanation: "If the signature doesn't match a parent method (a typo, wrong parameters), @Override turns the mistake into a compile error." },
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "medium",
      question: "Does this compile?",
      code: `class Base { public void run() { } }
class Child extends Base { protected void run() { } }`,
      options: ["Yes", "No — an override can't reduce visibility", "Yes, but run() becomes private", "No — protected methods can't override"], correct: 1,
      explanation: "An overriding method must be at least as visible as the one it overrides. public can't become protected." },
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "hard",
      question: "Which override is allowed?",
      code: `class Animal { Animal create() { return new Animal(); } }`,
      options: ["Object create() in a subclass", "Dog create() in Dog extends Animal", "void create() in a subclass", "String create() in a subclass"], correct: 1,
      explanation: "Covariant return types are allowed: an override may return a subtype of the original return type. Unrelated or wider types are not." },
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "medium",
      question: "Why does this class fail to compile?",
      code: `class Calc {
    int total() { return 1; }
    double total() { return 1.0; }
}`,
      options: ["Methods can't return double", "Overloads can't differ only by return type", "total is a reserved word", "Both methods need parameters"], correct: 1,
      explanation: "Overloads must differ in their parameter lists. Two methods with the same name and parameters but different return types clash." },
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "easy",
      question: "A List<Shape> holds a Circle and a Square. What happens when you call shape.area() on each one in a loop?",
      options: ["Shape's area() runs for both", "Each object's own area() runs", "Compile error", "Only the first area() runs"], correct: 1,
      explanation: "Polymorphism means each element uses its own overridden area(), even though the list is typed as Shape." },
    { section: "Polymorphism: Overriding vs Overloading", difficulty: "hard",
      question: "Class Parent has private void log(). Child declares its own private void log(). What is the relationship?",
      options: ["Child overrides Parent's log()", "Child's log() is a separate method — private methods aren't inherited, so nothing is overridden", "Compile error", "Child's log() hides Parent's log() at runtime"], correct: 1,
      explanation: "Private methods aren't visible to subclasses, so they can't be overridden. Adding @Override here would be a compile error." },

    // ── Abstraction: Abstract Classes and Interfaces ──
    { section: "Abstraction: Abstract Classes and Interfaces", difficulty: "easy",
      question: "What happens when you write new Shape() for an abstract class Shape?",
      options: ["Creates an empty Shape", "Compile error", "Throws InstantiationException at runtime", "Creates an anonymous subclass"], correct: 1,
      explanation: "Abstract classes can't be instantiated directly — you instantiate a concrete subclass instead." },
    { section: "Abstraction: Abstract Classes and Interfaces", difficulty: "easy",
      question: "What does an abstract method look like?",
      options: ["A method with an empty body { }", "A method with no body, ending in a semicolon", "A private method", "A static method"], correct: 1,
      explanation: "abstract double area(); has no body. Concrete subclasses must provide one." },
    { section: "Abstraction: Abstract Classes and Interfaces", difficulty: "medium",
      question: "A class declares one abstract method. What else must be true?",
      options: ["The class must be declared abstract", "The class must be final", "The class must be an interface", "Nothing else"], correct: 0,
      explanation: "A class with any abstract method must itself be declared abstract." },
    { section: "Abstraction: Abstract Classes and Interfaces", difficulty: "medium",
      question: "Can an abstract class have a constructor?",
      options: ["No, never", "Yes — subclasses call it with super(...)", "Only a private one", "Only if it has no abstract methods"], correct: 1,
      explanation: "Abstract classes often have constructors to initialise shared fields; subclass constructors call them." },
    { section: "Abstraction: Abstract Classes and Interfaces", difficulty: "medium",
      question: "Several subclasses need to share instance fields and constructor logic. What fits best?",
      options: ["An interface", "An abstract class", "An enum", "A static nested class"], correct: 1,
      explanation: "Interfaces can't hold instance state or constructors; an abstract class can." },
    { section: "Abstraction: Abstract Classes and Interfaces", difficulty: "easy",
      question: "Can a class implement two interfaces?",
      options: ["No, only one", "Yes", "Only if they have no methods", "Only abstract classes can"], correct: 1,
      explanation: "A class can implement any number of interfaces (but extend only one class)." },

    // ── static, final and Hiding vs Overriding ──
    { section: "static, final and Hiding vs Overriding", difficulty: "medium",
      question: "What does this print?",
      code: `class Counter {
    static int count = 0;
    Counter() { count++; }
}
new Counter(); new Counter(); new Counter();
System.out.println(Counter.count);`,
      options: ["1", "3", "0", "Compile error"], correct: 1,
      explanation: "A static field belongs to the class, so every constructor call increments the same shared counter." },
    { section: "static, final and Hiding vs Overriding", difficulty: "medium",
      question: "Can a static method read an instance field directly?",
      options: ["Yes, always", "No — there's no this inside a static method", "Only private fields", "Only final fields"], correct: 1,
      explanation: "Static methods aren't tied to any object, so they can't access instance fields without an object reference." },
    { section: "static, final and Hiding vs Overriding", difficulty: "hard",
      question: "What does this print?",
      code: `class Parent { String name = "parent"; }
class Child extends Parent { String name = "child"; }

Parent p = new Child();
System.out.println(p.name);`,
      options: ["child", "parent", "null", "Compile error"], correct: 1,
      explanation: "Fields aren't polymorphic. Field access uses the declared type (Parent), so p.name is \"parent\"." },
    { section: "static, final and Hiding vs Overriding", difficulty: "hard",
      question: "What does this print?",
      code: `class Parent { static String kind() { return "Parent"; } }
class Child extends Parent { static String kind() { return "Child"; } }

Parent p = new Child();
System.out.println(p.kind());`,
      options: ["Child", "Parent", "Compile error", "null"], correct: 1,
      explanation: "Static methods are hidden, not overridden. The call is resolved from the declared type, Parent." },
    { section: "static, final and Hiding vs Overriding", difficulty: "easy",
      question: "What does marking a method final do?",
      options: ["It can't be called", "It can't be overridden", "It becomes static", "It can only be called once"], correct: 1,
      explanation: "A final method can't be overridden by subclasses." },
    { section: "static, final and Hiding vs Overriding", difficulty: "easy",
      question: "What does marking a class final do?",
      options: ["Its fields become constants", "It can't be extended", "It can't be instantiated", "It becomes immutable automatically"], correct: 1,
      explanation: "A final class can't have subclasses. String is a well-known example." },

    // ── Common Traps ──
    { section: "Common Traps", difficulty: "hard",
      question: "What does new Derived() print?",
      code: `class Base {
    Base() { show(); }
    void show() { System.out.println("Base"); }
}
class Derived extends Base {
    private String msg = "ready";
    @Override void show() { System.out.println(msg); }
}`,
      options: ["Base", "ready", "null", "Compile error"], correct: 2,
      explanation: "Base's constructor calls the overridden show() before Derived's field initializers have run, so msg is still null." },
    { section: "Common Traps", difficulty: "medium",
      question: "A class overrides equals() but not hashCode(). What goes wrong?",
      options: ["Nothing", "Equal objects can end up in different HashMap/HashSet buckets, so lookups fail", "The class won't compile", "equals() stops working"], correct: 1,
      explanation: "Hash-based collections use hashCode() first. Equal objects must return equal hash codes, or they won't be found." },
    { section: "Common Traps", difficulty: "medium",
      question: "What does the default equals() inherited from Object compare?",
      options: ["Every field", "Only public fields", "References — whether both are the same object", "The toString() output"], correct: 2,
      explanation: "Object.equals is reference equality (==). Override it if two different objects should count as equal." },
    { section: "Common Traps", difficulty: "easy",
      question: "Dog extends Animal. What is the value of d instanceof Animal for a Dog d?",
      options: ["true", "false", "Compile error", "Depends on the fields"], correct: 0,
      explanation: "A Dog is an Animal, so instanceof returns true for the parent type too." },
    { section: "Common Traps", difficulty: "medium",
      question: "What happens when this runs?",
      code: `Animal a = new Animal();
Dog d = (Dog) a;`,
      options: ["d is a Dog", "Compile error", "Throws ClassCastException", "d is null"], correct: 2,
      explanation: "The cast compiles (a could be a Dog), but the actual object is a plain Animal, so it fails at runtime." },
    { section: "Common Traps", difficulty: "easy",
      question: "Which conversion needs an explicit cast?",
      options: ["Dog → Animal (upcasting)", "Animal → Dog (downcasting)", "Both", "Neither"], correct: 1,
      explanation: "Upcasting is always safe and implicit. Downcasting can fail, so you must write the cast explicitly." },
    { section: "Common Traps", difficulty: "medium",
      question: "What does this code do (Java 16+)?",
      code: `if (animal instanceof Dog d) {
    d.fetch();
}`,
      options: ["Compile error", "Checks the type and, if it's a Dog, binds it to d so it can be used without a cast", "Always calls fetch()", "Creates a new Dog"], correct: 1,
      explanation: "Pattern matching for instanceof tests and casts in one step; d is only in scope where the check succeeded." },
    { section: "Common Traps", difficulty: "medium",
      question: "What does the default toString() inherited from Object return?",
      options: ["The object's field values", "The class name followed by @ and a hex hash code", "An empty string", "null"], correct: 1,
      explanation: "Object.toString() returns something like Account@1b6d3586. Override it to show useful information." },
  ],
};
