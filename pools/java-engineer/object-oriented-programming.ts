import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "object-oriented-programming",
  idPrefix: "je.oop",
  questions: ([
    // ── Classes, Objects and Constructors ──
    { section: "Classes, Objects and Constructors",
      question: "Why does the last line fail to compile?",
      code: `public class Account {
    private String owner;
    public Account(String owner) {
        this.owner = owner;
    }
}

Account a = new Account();`,
      options: ["owner is private to the Account class", "Writing a constructor removes the default one", "Account must be declared abstract", "Constructors can't take any parameters"], correct: 1,
      explanation: "Java only provides a default no-arg constructor when a class declares no constructors at all." },
    { section: "Classes, Objects and Constructors",
      question: "Where must a this(...) call appear inside a constructor?",
      options: ["Anywhere", "As the very first statement", "As the last statement", "Only inside an if"], correct: 1,
      explanation: "Calling another constructor with this(...) must be the first statement, so the object is initialised in a predictable order." },
    { section: "Classes, Objects and Constructors",
      question: "In a constructor, what does this.owner = owner do?",
      options: ["Compares the field with the parameter", "Assigns the parameter to the same-named field", "Creates a new object with that owner", "Calls another constructor in the class"], correct: 1,
      explanation: "this.owner refers to the object's field; owner on its own refers to the parameter that shadows it." },
    { section: "Classes, Objects and Constructors",
      question: "What return type does a constructor declare?",
      options: ["void, like other methods", "The class's own type", "None — no return type at all", "Object, the root type"], correct: 2,
      explanation: "Constructors have no return type at all. Adding void turns it into an ordinary method that happens to share the class name." },
    { section: "Classes, Objects and Constructors",
      question: "What is the balance of a after this code runs?",
      code: `public class Account {
    private double balance;
    public Account(String owner) {
        this(owner, 0.0);
    }
    public Account(String owner, double balance) {
        this.balance = balance;
    }
}

Account a = new Account("Ana");`,
      options: ["null", "0.0", "Compile error", "Undefined"], correct: 1,
      explanation: "The one-argument constructor delegates to the two-argument one with 0.0." },
    { section: "Classes, Objects and Constructors",
      question: "What does this print?",
      code: `class Item {
    int qty = 5;
    Item() {
        System.out.println(qty);
    }
}
new Item();`,
      options: ["0", "5", "null", "Compile error"], correct: 1,
      explanation: "Field initializers run before the constructor body (right after the super() call), so qty is already 5." },
    { section: "Classes, Objects and Constructors",
      question: "Can a constructor be declared private?",
      options: ["No — constructors must always be public", "Yes — e.g. for factory methods or singletons", "Only inside abstract classes", "Only inside interface definitions"], correct: 1,
      explanation: "A private constructor stops other classes calling new directly, which is common for singletons and static factory methods." },

    // ── Encapsulation ──
    { section: "Encapsulation",
      question: "What happens if another class tries to read account.balance when balance is private?",
      options: ["It returns 0", "It works through reflection automatically", "Compile error", "It returns null"], correct: 2,
      explanation: "private members are only accessible inside their own class. Other classes must use a public method like getBalance()." },
    { section: "Encapsulation",
      question: "Which list orders access modifiers from MOST to LEAST visible?",
      options: ["public, protected, package-private, private", "public, package-private, protected, private", "protected, public, private, package-private", "private, package-private, protected, public"], correct: 0,
      explanation: "public (everywhere) > protected (package + subclasses) > package-private/no modifier (package only) > private (class only)." },
    { section: "Encapsulation",
      question: "Who can access a protected member?",
      options: ["Only the class itself", "Classes in the same package, plus subclasses", "Every class", "Only subclasses in the same package"], correct: 1,
      explanation: "protected gives package-level access plus access from subclasses, even ones in other packages." },
    { section: "Encapsulation",
      question: "What is the main purpose of encapsulation?",
      options: ["Making the code run faster", "Hiding data so the object enforces its own rules", "Allowing multiple inheritance of classes", "Avoiding the need for constructors"], correct: 1,
      explanation: "Private fields plus validating methods mean no outside code can put the object into an invalid state." },
    { section: "Encapsulation",
      question: "What happens when this runs?",
      code: `public class Account {
    private double balance;
    public void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("Deposit must be positive");
        balance += amount;
    }
}

new Account().deposit(-50);`,
      options: ["balance becomes -50", "It throws IllegalArgumentException", "A compile error for the negative value", "Nothing happens to the balance"], correct: 1,
      explanation: "The class protects its own rule — deposits must be positive — which is exactly what encapsulation is for." },

    // ── Inheritance and super ──
    { section: "Inheritance and super",
      question: "How many classes can a Java class directly extend?",
      options: ["None", "One", "Two", "Any number"], correct: 1,
      explanation: "Java has single inheritance for classes. A class can, however, implement many interfaces." },
    { section: "Inheritance and super",
      question: "Where must a super(...) call go in a subclass constructor?",
      options: ["Anywhere in the constructor", "As the first statement", "As the last statement", "In a separate init() method"], correct: 1,
      explanation: "The parent part of the object is built first, so super(...) must be the first statement." },
    { section: "Inheritance and super",
      question: "Why does Dog fail to compile?",
      code: `class Animal {
    Animal(String name) { }
}

class Dog extends Animal {
    Dog() { }
}`,
      options: ["Dog must be declared abstract", "Dog() calls super(); Animal lacks a no-arg one", "Constructors can't have empty bodies", "Animal must be declared public"], correct: 1,
      explanation: "If you don't call super(...) yourself, Java inserts super(). Animal only has Animal(String), so that implicit call fails." },
    { section: "Inheritance and super",
      question: "What does this print?",
      code: `class A {
    A() {
        System.out.print("A");
    }
}
class B extends A {
    B() {
        System.out.print("B");
    }
}

new B();`,
      options: ["B", "BA", "AB", "A"], correct: 2,
      explanation: "B's constructor first calls super() (implicitly), so A's constructor runs before B's body." },
    { section: "Inheritance and super",
      question: "What does this print?",
      code: `class Animal {
    String sound() {
        return "...";
    }
}
class Dog extends Animal {
    @Override
    String sound() {
        return super.sound() + " Woof";
    }
}

System.out.println(new Dog().sound());`,
      options: ["Woof", "... Woof", "...", "Compile error"], correct: 1,
      explanation: "super.sound() calls the parent's version (\"...\"), and Dog appends \" Woof\"." },
    { section: "Inheritance and super",
      question: "Which class does every Java class ultimately extend?",
      options: ["java.lang.Class", "java.lang.Object", "java.lang.Base", "None"], correct: 1,
      explanation: "If no superclass is named, a class implicitly extends java.lang.Object." },
    { section: "Inheritance and super",
      question: "A Car has an Engine. Which relationship is this?",
      options: ["Inheritance (is-a)", "Composition (has-a)", "Polymorphism", "Overloading"], correct: 1,
      explanation: "\"Has-a\" relationships are modelled with composition — Car holds an Engine field — rather than inheritance." },

    // ── Polymorphism: Overriding vs Overloading ──
    { section: "Polymorphism: Overriding vs Overloading",
      question: "What does this print?",
      code: `class Animal {
    String sound() {
        return "...";
    }
}
class Dog extends Animal {
    @Override
    String sound() {
        return "Woof";
    }
}

Animal a = new Dog();
System.out.println(a.sound());`,
      options: ["...", "Woof", "Compile error", "null"], correct: 1,
      explanation: "The method that runs is chosen at runtime from the actual object type (Dog), not the declared type (Animal)." },
    { section: "Polymorphism: Overriding vs Overloading",
      question: "When is the overloaded method to call chosen?",
      options: ["At runtime, from the object type", "At compile time, from the argument types", "Randomly", "When the class is loaded"], correct: 1,
      explanation: "Overload resolution happens at compile time based on the declared types of the arguments." },
    { section: "Polymorphism: Overriding vs Overloading",
      question: "When is the overridden method to call chosen?",
      options: ["At compile time, from the variable type", "At runtime, from the actual object type", "When the JVM starts", "It depends on the access modifier"], correct: 1,
      explanation: "This is dynamic dispatch: the JVM looks at the real object at runtime and runs that class's version." },
    { section: "Polymorphism: Overriding vs Overloading",
      question: "What does p.print(5) print?",
      code: `class Printer {
    void print(int x)    {
        System.out.println("int");
    }
    void print(double x) {
        System.out.println("double");
    }
    void print(Object x) {
        System.out.println("object");
    }
}
Printer p = new Printer();
p.print(5);`,
      options: ["int", "double", "object", "Compile error: ambiguous"], correct: 0,
      explanation: "An exact match (int) is always preferred over widening (double) or boxing (Object)." },
    { section: "Polymorphism: Overriding vs Overloading",
      question: "What does p.print(5) print?",
      code: `class Printer {
    void print(long x)    {
        System.out.println("long");
    }
    void print(Integer x) {
        System.out.println("Integer");
    }
}
new Printer().print(5);`,
      options: ["long", "Integer", "Compile error: ambiguous", "Throws an exception"], correct: 0,
      explanation: "Overload resolution prefers widening (int → long) over boxing (int → Integer)." },
    { section: "Polymorphism: Overriding vs Overloading",
      question: "What does the @Override annotation do?",
      options: ["Makes the method run noticeably faster", "Has the compiler check it truly overrides", "Makes the overriding method final", "Hides the parent class's method"], correct: 1,
      explanation: "If the signature doesn't match a parent method (a typo, wrong parameters), @Override turns the mistake into a compile error." },
    { section: "Polymorphism: Overriding vs Overloading",
      question: "Does this compile?",
      code: `class Base {
    public void run() { }
}
class Child extends Base {
    protected void run() { }
}`,
      options: ["Yes", "No — an override can't reduce visibility", "Yes, but run() becomes private", "No — protected methods can't override"], correct: 1,
      explanation: "An overriding method must be at least as visible as the one it overrides. public can't become protected." },
    { section: "Polymorphism: Overriding vs Overloading",
      question: "Which override is allowed?",
      code: `class Animal { Animal create() { return new Animal(); } }`,
      options: ["Object create() in a subclass", "Dog create() in Dog extends Animal", "void create() in a subclass", "String create() in a subclass"], correct: 1,
      explanation: "Covariant return types are allowed: an override may return a subtype of the original return type. Unrelated or wider types are not." },
    { section: "Polymorphism: Overriding vs Overloading",
      question: "Why does this class fail to compile?",
      code: `class Calc {
    int total() { return 1; }
    double total() { return 1.0; }
}`,
      options: ["Methods can't return double", "Overloads can't differ only by return type", "total is a reserved word in Java", "Both methods need at least one parameter"], correct: 1,
      explanation: "Overloads must differ in their parameter lists. Two methods with the same name and parameters but different return types clash." },
    { section: "Polymorphism: Overriding vs Overloading",
      question: "A List<Shape> holds a Circle and a Square. What happens when you call shape.area() on each one in a loop?",
      options: ["Shape's area() runs for both", "Each object's own area() runs", "Compile error", "Only the first area() runs"], correct: 1,
      explanation: "Polymorphism means each element uses its own overridden area(), even though the list is typed as Shape." },
    { section: "Polymorphism: Overriding vs Overloading",
      question: "Class Parent has private void log(). Child declares its own private void log(). What is the relationship?",
      options: ["Child's log() overrides Parent's log()", "Separate — private methods aren't inherited", "A compile error for the duplicate", "Child's log() hides Parent's at runtime"], correct: 1,
      explanation: "Private methods aren't visible to subclasses, so they can't be overridden. Adding @Override here would be a compile error." },

    // ── Abstraction: Abstract Classes and Interfaces ──
    { section: "Abstraction: Abstract Classes and Interfaces",
      question: "What happens when you write new Shape() for an abstract class Shape?",
      options: ["Creates an empty Shape", "Compile error", "Throws InstantiationException at runtime", "Creates an anonymous subclass"], correct: 1,
      explanation: "Abstract classes can't be instantiated directly — you instantiate a concrete subclass instead." },
    { section: "Abstraction: Abstract Classes and Interfaces",
      question: "What does an abstract method look like?",
      options: ["A method with an empty body { }", "A method with no body, ending in ;", "A private method in a class", "A static method on an interface"], correct: 1,
      explanation: "abstract double area(); has no body. Concrete subclasses must provide one." },
    { section: "Abstraction: Abstract Classes and Interfaces",
      question: "A class declares one abstract method. What else must be true?",
      options: ["The class must be declared abstract", "The class must be final", "The class must be an interface", "Nothing else"], correct: 0,
      explanation: "A class with any abstract method must itself be declared abstract." },
    { section: "Abstraction: Abstract Classes and Interfaces",
      question: "Can an abstract class have a constructor?",
      options: ["No, never", "Yes — subclasses call it with super(...)", "Only a private one", "Only if it has no abstract methods"], correct: 1,
      explanation: "Abstract classes often have constructors to initialise shared fields; subclass constructors call them." },
    { section: "Abstraction: Abstract Classes and Interfaces",
      question: "Several subclasses need to share instance fields and constructor logic. What fits best?",
      options: ["An interface", "An abstract class", "An enum", "A static nested class"], correct: 1,
      explanation: "Interfaces can't hold instance state or constructors; an abstract class can." },
    { section: "Abstraction: Abstract Classes and Interfaces",
      question: "Can a class implement two interfaces?",
      options: ["No, only one", "Yes", "Only if they have no methods", "Only abstract classes can"], correct: 1,
      explanation: "A class can implement any number of interfaces (but extend only one class)." },

    // ── static, final and Hiding vs Overriding ──
    { section: "static, final and Hiding vs Overriding",
      question: "What does this print?",
      code: `class Counter {
    static int count = 0;
    Counter() {
        count++;
    }
}
new Counter();
new Counter();
new Counter();
System.out.println(Counter.count);`,
      options: ["1", "3", "0", "Compile error"], correct: 1,
      explanation: "A static field belongs to the class, so every constructor call increments the same shared counter." },
    { section: "static, final and Hiding vs Overriding",
      question: "Can a static method read an instance field directly?",
      options: ["Yes — static methods see every field", "No — there's no this in a static method", "Only private fields of the class", "Only fields declared final"], correct: 1,
      explanation: "Static methods aren't tied to any object, so they can't access instance fields without an object reference." },
    { section: "static, final and Hiding vs Overriding",
      question: "What does this print?",
      code: `class Parent {
    String name = "parent";
}
class Child extends Parent {
    String name = "child";
}

Parent p = new Child();
System.out.println(p.name);`,
      options: ["child", "parent", "null", "Compile error"], correct: 1,
      explanation: "Fields aren't polymorphic. Field access uses the declared type (Parent), so p.name is \"parent\"." },
    { section: "static, final and Hiding vs Overriding",
      question: "What does this print?",
      code: `class Parent {
    static String kind() {
        return "Parent";
    }
}
class Child extends Parent {
    static String kind() {
        return "Child";
    }
}

Parent p = new Child();
System.out.println(p.kind());`,
      options: ["Child", "Parent", "Compile error", "null"], correct: 1,
      explanation: "Static methods are hidden, not overridden. The call is resolved from the declared type, Parent." },
    { section: "static, final and Hiding vs Overriding",
      question: "What does marking a method final do?",
      options: ["It can't be called", "It can't be overridden", "It becomes static", "It can only be called once"], correct: 1,
      explanation: "A final method can't be overridden by subclasses." },
    { section: "static, final and Hiding vs Overriding",
      question: "What does marking a class final do?",
      options: ["Its fields become constants", "It can't be extended", "It can't be instantiated", "It becomes immutable automatically"], correct: 1,
      explanation: "A final class can't have subclasses. String is a well-known example." },

    // ── Common Traps ──
    { section: "Common Traps",
      question: "What does new Derived() print?",
      code: `class Base {
    Base() {
        show();
    }
    void show() {
        System.out.println("Base");
    }
}
class Derived extends Base {
    private String msg = "ready";
    @Override
    void show() {
        System.out.println(msg);
    }
}`,
      options: ["Base", "ready", "null", "Compile error"], correct: 2,
      explanation: "Base's constructor calls the overridden show() before Derived's field initializers have run, so msg is still null." },
    { section: "Common Traps",
      question: "A class overrides equals() but not hashCode(). What goes wrong?",
      options: ["Nothing goes wrong with collections", "Equal objects may land in different buckets", "The class won't compile without both", "equals() itself stops working"], correct: 1,
      explanation: "Hash-based collections use hashCode() first. Equal objects must return equal hash codes, or they won't be found." },
    { section: "Common Traps",
      question: "What does the default equals() inherited from Object compare?",
      options: ["Every field of the two objects", "Only the public fields of the objects", "References — whether both are the same object", "The output of toString() for each"], correct: 2,
      explanation: "Object.equals is reference equality (==). Override it if two different objects should count as equal." },
    { section: "Common Traps",
      question: "Dog extends Animal. What is the value of d instanceof Animal for a Dog d?",
      options: ["true", "false", "Compile error", "Depends on the fields"], correct: 0,
      explanation: "A Dog is an Animal, so instanceof returns true for the parent type too." },
    { section: "Common Traps",
      question: "What happens when this runs?",
      code: `Animal a = new Animal();
Dog d = (Dog) a;`,
      options: ["d is a Dog, as expected", "A compile error on the cast", "It throws ClassCastException", "d is null after the cast"], correct: 2,
      explanation: "The cast compiles (a could be a Dog), but the actual object is a plain Animal, so it fails at runtime." },
    { section: "Common Traps",
      question: "Which conversion needs an explicit cast?",
      options: ["Dog → Animal (upcasting)", "Animal → Dog (downcasting)", "Both", "Neither"], correct: 1,
      explanation: "Upcasting is always safe and implicit. Downcasting can fail, so you must write the cast explicitly." },
    { section: "Common Traps",
      question: "What does this code do (Java 16+)?",
      code: `if (animal instanceof Dog d) {
    d.fetch();
}`,
      options: ["It's a compile error before Java 21", "It checks the type and binds it to d, no cast needed", "It always calls fetch(), whatever the type", "It creates a new Dog from the object"], correct: 1,
      explanation: "Pattern matching for instanceof tests and casts in one step; d is only in scope where the check succeeded." },
    { section: "Common Traps",
      question: "What does the default toString() inherited from Object return?",
      options: ["The values of the object's fields", "The class name, then @ and a hex hash code", "An empty string", "null"], correct: 1,
      explanation: "Object.toString() returns something like Account@1b6d3586. Override it to show useful information." },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Classes, Objects and Constructors","question":"What does this print?","options":["3","13","10","0"],"correct":1,"explanation":"this(10) makes the no-arg constructor call the other constructor, so a starts at 10 and b at 3.","code":"class Counter {\n    int count;\n    Counter() {\n        this(10);\n    }\n    Counter(int start) {\n        count = start;\n    }\n}\n\nCounter a = new Counter();\nCounter b = new Counter(3);\nSystem.out.println(a.count + b.count);"},
    {"section":"Classes, Objects and Constructors","question":"What does this print?","options":["none","Ana","null","Compile error — duplicate name owner"],"correct":0,"explanation":"Without this., both sides of owner = owner refer to the parameter, so the field is never changed. Write this.owner = owner.","code":"class Account {\n    String owner = \"none\";\n    Account(String owner) {\n        owner = owner;\n    }\n}\n\nSystem.out.println(new Account(\"Ana\").owner);"},
    {"section":"Classes, Objects and Constructors","question":"What happens when this code is compiled and run?","options":["It prints Ana, and b gets a null name","Compile error — User has no no-arg constructor","It prints Ana, then null for the name of b","It throws NullPointerException at runtime"],"correct":1,"explanation":"Java only adds a default no-arg constructor when a class declares none. Writing User(String) removes it, so new User() doesn't compile.","code":"class User {\n    String name;\n    User(String name) {\n        this.name = name;\n    }\n}\n\nUser a = new User(\"Ana\");\nUser b = new User();\nSystem.out.println(a.name);"},
    {"section":"Classes, Objects and Constructors","question":"What does this print?","options":["ABC","A","CBA","BCA"],"correct":2,"explanation":"this(...) runs first in each constructor, so the innermost constructor's body finishes first, then each caller's remaining code runs on the way back out.","code":"class Pizza {\n    String size;\n    int slices;\n    Pizza() {\n        this(\"M\");\n        System.out.print(\"A\");\n    }\n    Pizza(String size) {\n        this(size, 8);\n        System.out.print(\"B\");\n    }\n    Pizza(String size, int slices) {\n        this.size = size;\n        this.slices = slices;\n        System.out.print(\"C\");\n    }\n}\n\nnew Pizza();\nSystem.out.println();"},
    {"section":"Encapsulation","question":"What gets printed, in order?","options":["must be positive, 40.0","must be positive, 50.0","50.0","must be positive, 0.0"],"correct":1,"explanation":"The class enforces its own rule: the invalid deposit throws before balance changes. balance is a double, so it prints 50.0.","code":"class Account {\n    private double balance;\n    double getBalance() {\n        return balance;\n    }\n    void deposit(double amt) {\n        if (amt <= 0) throw new IllegalArgumentException(\"must be positive\");\n        balance += amt;\n    }\n}\nAccount a = new Account();\na.deposit(50);\ntry {\n    a.deposit(-10);\n} catch (IllegalArgumentException e) {\n    System.out.println(e.getMessage());\n}\nSystem.out.println(a.getBalance());"},
    {"section":"Encapsulation","question":"What does this print?","options":["25.0","-300.0","0.0","25"],"correct":0,"explanation":"The setter rejects impossible values, so the second call changes nothing. A double prints with .0.","code":"class Temperature {\n    private double celsius;\n    void setCelsius(double c) {\n        if (c < -273.15) return;\n        celsius = c;\n    }\n    double getCelsius() {\n        return celsius;\n    }\n}\nTemperature t = new Temperature();\nt.setCelsius(25);\nt.setCelsius(-300);\nSystem.out.println(t.getCelsius());"},
    {"section":"Inheritance and super","question":"What does this print?","options":["CBA","C","BC","ABC"],"correct":3,"explanation":"Every constructor calls its parent's constructor first — explicitly with super() or implicitly — so the chain runs from the top class down.","code":"class A {\n    A() {\n        System.out.print(\"A\");\n    }\n}\nclass B extends A {\n    B() {\n        System.out.print(\"B\");\n    }\n}\nclass C extends B {\n    C() {\n        super();\n        System.out.print(\"C\");\n    }\n}\nnew C();\nSystem.out.println();"},
    {"section":"Inheritance and super","question":"What gets printed, in order?","options":["Report (PDF), Report","Report, Report","Report (PDF), Report (PDF)"," (PDF), Report"],"correct":0,"explanation":"super.header() calls the parent's version from inside the override. A plain Report object still uses its own method.","code":"class Report {\n    String header() {\n        return \"Report\";\n    }\n}\nclass PdfReport extends Report {\n    @Override\n    String header() {\n        return super.header() + \" (PDF)\";\n    }\n}\nReport r = new PdfReport();\nSystem.out.println(r.header());\nSystem.out.println(new Report().header());"},
    {"section":"Inheritance and super","question":"What happens when this code is compiled and run?","options":["It prints dog, then null for the name","It prints dog, then the empty string","Compile error — Dog must call super(name)","It throws NullPointerException after dog"],"correct":2,"explanation":"Dog() implicitly calls super(), but Animal has no no-arg constructor, so it won't compile. Dog must call super(...) explicitly.","code":"class Animal {\n    String name;\n    Animal(String name) {\n        this.name = name;\n    }\n}\nclass Dog extends Animal {\n    Dog() {\n        System.out.println(\"dog\");\n    }\n}\nSystem.out.println(new Dog().name);"},
    {"section":"Inheritance and super","question":"What does this print?","options":["24","6","8","4"],"correct":1,"explanation":"Bike inherits the protected field and sets it to 2. Both calls return ints, so + adds them: 2 + 4.","code":"class Vehicle {\n    protected int wheels = 4;\n    int describe() {\n        return wheels;\n    }\n}\nclass Bike extends Vehicle {\n    Bike() {\n        wheels = 2;\n    }\n}\nVehicle v = new Bike();\nSystem.out.println(v.describe() + new Vehicle().describe());"},
    {"section":"Polymorphism: Overriding vs Overloading","question":"What does this print?","options":["shape shape shape","circle shape square","circle circle square","shape circle shape"],"correct":1,"explanation":"Dynamic dispatch: the actual object's method runs, even though every element is declared as a Shape.","code":"class Shape {\n    String name() {\n        return \"shape\";\n    }\n}\nclass Circle extends Shape {\n    String name() {\n        return \"circle\";\n    }\n}\nclass Square extends Shape {\n    String name() {\n        return \"square\";\n    }\n}\n\nShape[] shapes = { new Circle(), new Shape(), new Square() };\nString out = \"\";\nfor (Shape s : shapes) out += s.name() + \" \";\nSystem.out.println(out.trim());"},
    {"section":"Polymorphism: Overriding vs Overloading","question":"What gets printed, in order?","options":["string, string","object, object","object, string","string, object"],"correct":2,"explanation":"Overloads are chosen at compile time from the declared argument type. x is declared Object, so print(Object) is picked even though it holds a String.","code":"class Printer {\n    String print(Object o) {\n        return \"object\";\n    }\n    String print(String s) {\n        return \"string\";\n    }\n}\nPrinter p = new Printer();\nObject x = \"hello\";\nSystem.out.println(p.print(x));\nSystem.out.println(p.print(\"hello\"));"},
    {"section":"Polymorphism: Overriding vs Overloading","question":"What does this print?","options":["Meow ...x2","... ...x2","Meow Meowx2","Meow Meow"],"correct":0,"explanation":"Cat overrides only the no-arg speak(), so that call runs Cat's version. speak(int) is a different overload that Cat inherits unchanged.","code":"class Animal {\n    String speak() {\n        return \"...\";\n    }\n    String speak(int times) {\n        return \"...x\" + times;\n    }\n}\nclass Cat extends Animal {\n    @Override\n    String speak() {\n        return \"Meow\";\n    }\n}\nAnimal a = new Cat();\nSystem.out.println(a.speak() + \" \" + a.speak(2));"},
    {"section":"Common Traps","question":"What does this print?","options":["Integer double","long double","double double","Integer Integer"],"correct":1,"explanation":"Overload resolution prefers widening over boxing, so 5 widens to long. A float widens to double.","code":"class Calc {\n    String take(long x) {\n        return \"long\";\n    }\n    String take(Integer x) {\n        return \"Integer\";\n    }\n    String take(double x) {\n        return \"double\";\n    }\n}\nCalc c = new Calc();\nSystem.out.println(c.take(5) + \" \" + c.take(5.0f));"},
    {"section":"Polymorphism: Overriding vs Overloading","question":"What does this print?","options":["double double object","int double int","int double object","int int object"],"correct":2,"explanation":"5 / 2 is int division (an int), 5 / 2.0 is a double, and a String only matches the Object overload.","code":"class Printer {\n    String print(int x) {\n        return \"int\";\n    }\n    String print(double x) {\n        return \"double\";\n    }\n    String print(Object x) {\n        return \"object\";\n    }\n}\nPrinter p = new Printer();\nSystem.out.println(p.print(5 / 2) + \" \" + p.print(5 / 2.0) + \" \" + p.print(\"5\"));"},
    {"section":"Polymorphism: Overriding vs Overloading","question":"What happens when this code is compiled and run?","options":["hi — greeet is just an extra method on Child","hey — @Override links greeet to greet","Compile error — greeet doesn't override anything","It compiles but throws when greet() runs"],"correct":2,"explanation":"@Override makes the compiler check that the method really overrides one in the parent. The typo is caught at compile time.","code":"class Base {\n    String greet() {\n        return \"hi\";\n    }\n}\nclass Child extends Base {\n    @Override\n    String greeet() {\n        return \"hey\";\n    }\n}\nSystem.out.println(new Child().greet());"},
    {"section":"Common Traps","question":"What happens when this code is compiled and run?","options":["Compile error — run() can't be less visible","fast","ok","fast — package access is still enough here"],"correct":0,"explanation":"An override can't reduce visibility: public in the parent can't become package-private in the child.","code":"class Service {\n    public String run() {\n        return \"ok\";\n    }\n}\nclass Fast extends Service {\n    @Override\n    String run() {\n        return \"fast\";\n    }\n}\nSystem.out.println(new Fast().run());"},
    {"section":"Abstraction: Abstract Classes and Interfaces","question":"What does this print?","options":["Area: 9","Area: 0.0","Area: 9.0","Compile error — Shape is abstract"],"correct":2,"explanation":"The abstract class's normal method calls area(), which runs Square's implementation. It returns a double, so 9.0.","code":"abstract class Shape {\n    abstract double area();\n    String describe() {\n        return \"Area: \" + area();\n    }\n}\nclass Square extends Shape {\n    double side;\n    Square(double side) {\n        this.side = side;\n    }\n    double area() {\n        return side * side;\n    }\n}\nSystem.out.println(new Square(3).describe());"},
    {"section":"Abstraction: Abstract Classes and Interfaces","question":"What happens when this code is compiled and run?","options":["It prints 0.0","It throws at runtime because area() has no body","It prints null","Compile error — Shape is abstract"],"correct":3,"explanation":"An abstract class can't be instantiated with new. Only concrete subclasses can.","code":"abstract class Shape {\n    abstract double area();\n}\nShape s = new Shape();\nSystem.out.println(s.area());"},
    {"section":"Abstraction: Abstract Classes and Interfaces","question":"What does this print?","options":["INV-1 120.5","INV-1 120","Compile error — a class can implement only one interface","120.5 INV-1"],"correct":0,"explanation":"A class can implement many interfaces (but extend only one class), and the same object can be used through either interface.","code":"interface Payable {\n    double amountDue();\n}\ninterface Printable {\n    String label();\n}\nclass Invoice implements Payable, Printable {\n    public double amountDue() {\n        return 120.5;\n    }\n    public String label() {\n        return \"INV-1\";\n    }\n}\nInvoice inv = new Invoice();\nPayable p = inv;\nPrintable q = inv;\nSystem.out.println(q.label() + \" \" + p.amountDue());"},
    {"section":"Abstraction: Abstract Classes and Interfaces","question":"What happens when this code is compiled and run?","options":["It prints ...","It prints I say null","Compile error — Fish doesn't implement sound()","It throws an error when sound() is called"],"correct":2,"explanation":"A concrete subclass must implement every abstract method. Overriding intro() doesn't remove the need for sound().","code":"abstract class Animal {\n    abstract String sound();\n    String intro() {\n        return \"I say \" + sound();\n    }\n}\nclass Fish extends Animal {\n    String intro() {\n        return \"...\";\n    }\n}\nSystem.out.println(new Fish().intro());"},
    {"section":"static, final and Hiding vs Overriding","question":"What does this print?","options":["1 1 1","3 3 3","1 3 3","1 3 1"],"correct":2,"explanation":"The static field is shared by every Ticket, so it counts all three. Each object keeps its own number.","code":"class Ticket {\n    static int issued = 0;\n    int number;\n    Ticket() {\n        issued++;\n        number = issued;\n    }\n}\nTicket a = new Ticket();\nTicket b = new Ticket();\nTicket c = new Ticket();\nSystem.out.println(a.number + \" \" + c.number + \" \" + Ticket.issued);"},
    {"section":"static, final and Hiding vs Overriding","question":"What does this print?","options":["child Child C","parent Parent C","parent Child C","child Parent C"],"correct":1,"explanation":"Fields and static methods use the declared type (Parent); only instance methods are overridden and chosen by the actual object.","code":"class Parent {\n    String name = \"parent\";\n    static String kind() {\n        return \"Parent\";\n    }\n    String who() {\n        return \"P\";\n    }\n}\nclass Child extends Parent {\n    String name = \"child\";\n    static String kind() {\n        return \"Child\";\n    }\n    String who() {\n        return \"C\";\n    }\n}\nParent p = new Child();\nSystem.out.println(p.name + \" \" + p.kind() + \" \" + p.who());"},
    {"section":"static, final and Hiding vs Overriding","question":"What does this print?","options":["BBA","ABA","BBB","AAA"],"correct":1,"explanation":"Static methods are hidden, not overridden, so the call follows the variable's declared type, not the object.","code":"class A {\n    static String id() {\n        return \"A\";\n    }\n}\nclass B extends A {\n    static String id() {\n        return \"B\";\n    }\n}\n\nA x = new B();\nB y = new B();\nSystem.out.println(x.id() + y.id() + A.id());"},
    {"section":"static, final and Hiding vs Overriding","question":"What happens when this code is compiled and run?","options":["child","base","Compile error — id() is final","child — final only applies to other packages"],"correct":2,"explanation":"A final method can't be overridden, so declaring id() in Child is a compile error.","code":"class Base {\n    final String id() {\n        return \"base\";\n    }\n}\nclass Child extends Base {\n    String id() {\n        return \"child\";\n    }\n}\nSystem.out.println(new Child().id());"},
    {"section":"static, final and Hiding vs Overriding","question":"What happens when this code is compiled and run?","options":["100","Compile error — Money is final","0","100 — final only locks the fields"],"correct":1,"explanation":"A final class can't be extended (String is a familiar example).","code":"final class Money {\n    int cents = 100;\n}\nclass Coin extends Money { }\nSystem.out.println(new Coin().cents);"},
    {"section":"Common Traps","question":"What does this print?","options":["qty=5","qty=0","base","qty=null"],"correct":1,"explanation":"The parent constructor runs before Item's fields are set, but the call already uses Item's override, so it sees the default 0.","code":"class Base {\n    Base() {\n        System.out.println(describe());\n    }\n    String describe() {\n        return \"base\";\n    }\n}\nclass Item extends Base {\n    private int qty = 5;\n    @Override\n    String describe() {\n        return \"qty=\" + qty;\n    }\n}\nnew Item();"},
    {"section":"Common Traps","question":"What does this print?","options":["true 1","true 2","false 2","false 1"],"correct":1,"explanation":"equals() was overridden but hashCode() wasn't, so equal points get different hash codes and the HashSet stores both.","code":"class Point {\n    int x, y;\n    Point(int x, int y) {\n        this.x = x;\n        this.y = y;\n    }\n    @Override\n    public boolean equals(Object o) {\n        Point p = (Point) o;\n        return p.x == x && p.y == y;\n    }\n}\nSet<Point> set = new HashSet<>();\nset.add(new Point(1, 2));\nset.add(new Point(1, 2));\nSystem.out.println(new Point(1, 2).equals(new Point(1, 2)) + \" \" + set.size());"},
    {"section":"Common Traps","question":"What does this print?","options":["Integer Integer","long long","long Integer","Integer long"],"correct":2,"explanation":"For the int literal, widening to long beats boxing to Integer. A value that's already an Integer matches log(Integer) exactly.","code":"class Logger {\n    String log(long x) {\n        return \"long\";\n    }\n    String log(Integer x) {\n        return \"Integer\";\n    }\n}\nLogger lg = new Logger();\nInteger boxed = 7;\nSystem.out.println(lg.log(7) + \" \" + lg.log(boxed));"},
    {"section":"Common Traps","question":"What gets printed, in order?","options":["init null, after prod","init prod, after prod","after prod","init null, after null"],"correct":0,"explanation":"Base() calls the overridden init() before Config's field initializer runs, so env is still null. Afterwards it's \"prod\".","code":"class Base {\n    Base() {\n        init();\n    }\n    void init() { }\n}\nclass Config extends Base {\n    String env = \"prod\";\n    @Override\n    void init() {\n        System.out.println(\"init \" + env);\n    }\n}\nConfig c = new Config();\nSystem.out.println(\"after \" + c.env);"},
    {"section":"Inheritance and super","question":"What does this print?","options":["A BA","CBA CBA","C B","CBA BA"],"correct":3,"explanation":"The actual object decides which who() runs, and each super.who() calls the next version up the chain.","code":"class A {\n    String who() {\n        return \"A\";\n    }\n}\nclass B extends A {\n    String who() {\n        return \"B\" + super.who();\n    }\n}\nclass C extends B {\n    String who() {\n        return \"C\" + super.who();\n    }\n}\n\nA x = new C();\nB y = new B();\nSystem.out.println(x.who() + \" \" + y.who());"},
    {"section":"Classes, Objects and Constructors","question":"What does this print?","options":["15","19","910","6"],"correct":1,"explanation":"Box(3) calls this(3, 3), giving an area of 9. The other box is 10, and adding two ints gives 19.","code":"class Box {\n    int width, height;\n    Box(int side) {\n        this(side, side);\n    }\n    Box(int width, int height) {\n        this.width = width;\n        this.height = height;\n    }\n    int area() {\n        return width * height;\n    }\n}\nSystem.out.println(new Box(3).area() + new Box(2, 5).area());"},
    {"section":"Polymorphism: Overriding vs Overloading","question":"A checkout service calls payment.process() on a Payment variable. Adding a new WalletPayment class needed no change to the service. Which idea made that possible?","options":["Polymorphism — the object's own process() runs at runtime","Encapsulation — the service can't see each payment's fields","Overloading — Java picks process() from the argument types","Static dispatch — the declared type decides the code that runs"],"correct":0,"explanation":"With overriding, the actual object's method runs (dynamic dispatch), so new types plug in without changing the caller."},
    {"section":"Polymorphism: Overriding vs Overloading","question":"Which statement about overloading and overriding is false?","options":["Overriding keeps the same signature in a subclass","Overloading uses the same name with different parameters","Overloaded methods are chosen at runtime from the object","@Override makes the compiler check the override exists"],"correct":2,"explanation":"Overloads are chosen at compile time from the argument types. Overrides are chosen at runtime from the object."},
    {"section":"Abstraction: Abstract Classes and Interfaces","question":"When should you choose an abstract class over an interface?","options":["When the subclasses share code and state","When unrelated classes need a common capability","When a class needs to use several of them at once","When none of the methods are going to have a body"],"correct":0,"explanation":"Abstract classes can hold shared fields and method bodies for related subclasses. Interfaces describe a capability that unrelated classes can share, and a class can implement many."},
    {"section":"static, final and Hiding vs Overriding","question":"Parent p = new Child(); and both classes declare a field called name. Which value does p.name give?","options":["Parent's — fields use the declared type","Child's — fields are chosen by the object","Whichever one was assigned last at runtime","Neither — redeclaring a field won't compile"],"correct":0,"explanation":"Fields aren't polymorphic. Only instance methods are chosen from the actual object at runtime."},
    {"section":"Common Traps","question":"A User class overrides equals() so two users with the same email are equal, yet a HashSet still keeps both. What's missing?","options":["A matching hashCode() override","A compareTo() method for sorting","Marking the email field as final","A call to super.equals() inside it"],"correct":0,"explanation":"HashSet and HashMap find objects by hashCode() first. If you override equals(), you must override hashCode() to match."},
    {"section":"Encapsulation","question":"Which access modifier lets subclasses use a field — even in another package — while keeping it hidden from unrelated classes there?","options":["protected","private","package-private (no modifier)","public"],"correct":0,"explanation":"protected means the same package plus subclasses. private is the same class only, package-private is the same package only, and public is everywhere."},
    {"section":"Inheritance and super","question":"Why must super(name) be the first line in Dog's constructor?","options":["The parent part of the object is built first, so it must come before anything else","super(...) may go anywhere in the constructor, as long as it runs only once","Java runs the parent constructor after the child's body has finished anyway","A constructor can't contain any other code besides the super(...) call"],"correct":0,"explanation":"A subclass constructor always starts by building its parent — with super(...) as its first statement, or an implicit super()."},
    {"section":"Polymorphism: Overriding vs Overloading","question":"What does this print?","options":["ppp","cwc","cww","Compile error — an interface can't be a List type"],"correct":1,"explanation":"Each element is declared as a Payment, but each object's own process() runs, so you get c, w, c.","code":"interface Payment {\n    String process();\n}\nclass Card implements Payment {\n    public String process() {\n        return \"card\";\n    }\n}\nclass Wallet implements Payment {\n    public String process() {\n        return \"wallet\";\n    }\n}\n\nList<Payment> payments = List.of(new Card(), new Wallet(), new Card());\nString log = \"\";\nfor (Payment p : payments) log += p.process().charAt(0);\nSystem.out.println(log);"},
  ] as SeedQuestion[]).map(retireAt([7,18,19,27,28,30,34,38,45,46,47,48,49,50,4])),
};
