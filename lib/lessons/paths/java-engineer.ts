import type { Lesson } from "../types";

// Java Engineer path — real lessons. Slugs match the topic slugs in lib/paths/data.ts.
export const javaEngineerLessons: Lesson[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // Java Fundamentals
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "syntax-and-basic-operations",
    title: "Syntax and Basic Operations",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Every line of Java you write sits on top of its type system and operators. If you misjudge how an int divides, how a byte overflows, or how a String compares, the code still compiles — it just gives the wrong answer, quietly. Use case 1: Calculating an order total or a discount percentage — integer division silently drops the decimals unless you know to use double or BigDecimal. Use case 2: Counting records in a batch job that processes millions of rows — an int can overflow past 2.1 billion and turn negative without any error. Use case 3: Comparing a username or status code from a request — using == instead of .equals() on Strings works in testing (where both sides are often the same literal, so the same object) and then fails in production, where the value read from the request is a separate String object, so a correct password or status is rejected. The GQ tests these exact rules with short code snippets, so you need to be able to predict the output by reading the code.",
      },
      {
        heading: "Primitive Types",
        content:
          "Java has 8 primitive types that hold raw values directly (not objects). Whole numbers: byte (8-bit), short (16-bit), int (32-bit, the default for literals like 42) and long (64-bit, written with an L suffix). Decimals: float (32-bit, needs an f suffix) and double (64-bit, the default for literals like 3.14). Plus char (a single 16-bit Unicode character in single quotes) and boolean (true/false only — Java will not treat 0 or 1 as a boolean). Fields get default values (0, 0.0, false, '\\u0000'); local variables do not — using one before assigning it is a compile error.",
        code: `int count = 42;            // default whole-number type
long population = 8_000_000_000L; // needs L — too big for int
double price = 19.99;      // default decimal type
float ratio = 0.5f;        // needs f, otherwise it's a double
char grade = 'A';          // single quotes = char
boolean active = true;     // only true / false

int x;
// System.out.println(x);  // compile error: x might not be initialized`,
      },
      {
        heading: "Variables: var, final and Scope",
        content:
          "A variable is declared with a type and a name. Since Java 10, var lets the compiler infer the type of a local variable from its initializer — the type is still fixed at compile time, Java does not become dynamically typed. final means the variable can be assigned only once. For a reference type, final locks the reference, not the object: a final List can still have items added. A variable only exists inside the block ({ }) where it was declared.",
        code: `var name = "Ana";      // inferred as String
// name = 5;           // compile error: name is a String

final int max = 10;
// max = 20;           // compile error: cannot assign a final variable

final List<String> items = new ArrayList<>();
items.add("ok");       // allowed — the list itself is mutable
// items = new ArrayList<>(); // compile error — the reference is final`,
      },
      {
        heading: "Arithmetic and Integer Division",
        content:
          "When both operands are integers, / does integer division and drops the remainder (it truncates toward zero, it does not round). % gives the remainder, and its sign follows the left operand. If either operand is a double, the whole expression is done in floating point. Dividing an int by zero throws ArithmeticException; dividing a double by zero gives Infinity or NaN instead.",
        code: `System.out.println(7 / 2);     // 3   (not 3.5)
System.out.println(7 / 2.0);   // 3.5 (one side is a double)
System.out.println(-7 / 2);    // -3  (truncates toward zero)
System.out.println(7 % 3);     // 1
System.out.println(-7 % 3);    // -1  (sign of the left operand)

System.out.println(5.0 / 0);   // Infinity
System.out.println(5 / 0);     // throws ArithmeticException`,
      },
      {
        heading: "Increment, Decrement and Compound Assignment",
        content:
          "x++ (postfix) uses the current value in the expression and then adds 1. ++x (prefix) adds 1 first and then uses the new value. Compound operators like += and *= include a hidden cast back to the variable's type, so they compile in places where the long form would not. The catch: that cast can overflow without any error — a byte holding 120 becomes -126 after += 10.",
        code: `int a = 5;
int b = a++;   // b = 5, a = 6
int c = ++a;   // a = 7, c = 7

byte small = 10;
// small = small + 5;  // compile error: small + 5 is an int
small += 5;            // compiles — same as small = (byte)(small + 5)

byte big = 120;
big += 10;             // no error, but 130 doesn't fit in a byte
System.out.println(big); // -126`,
      },
      {
        heading: "Type Conversion, Casting and Overflow",
        content:
          "Widening conversions (byte → short → int → long → float → double) happen automatically because no information is lost. Narrowing conversions need an explicit cast and can lose data: casting a double to an int truncates the decimals, and casting a large int to a byte keeps only the low 8 bits, so (byte) 300 is 44 — a different number, with no error. Arithmetic on byte, short and char is always promoted to int first. Integer overflow does not throw — the value wraps around, because Java does plain fixed-size binary arithmetic and never checks the result (Math.addExact does check, and throws instead).",
        code: `int i = 100;
long l = i;            // widening: automatic
double d = 9.99;
int n = (int) d;       // narrowing: n = 9 (truncated, not rounded)

byte b1 = 10, b2 = 20;
int sum = b1 + b2;     // byte + byte is promoted to int

int big = Integer.MAX_VALUE;   // 2147483647
System.out.println(big + 1);   // -2147483648 (wraps around)

char ch = 'A';
System.out.println(ch + 1);        // 66  (char promoted to int)
System.out.println((char)(ch + 1)); // B`,
      },
      {
        heading: "Strings: Immutability, == vs equals, and Concatenation",
        content:
          "String is a class, not a primitive, and String objects are immutable — methods like toUpperCase() return a new String and leave the original unchanged. == compares references (is it the same object?), while .equals() compares the characters. String literals are pooled, so two identical literals may be the same object, which is why == sometimes appears to work. + is evaluated left to right: numbers are added until a String appears, then everything after it is concatenated.",
        code: `String s = "java";
s.toUpperCase();
System.out.println(s);          // java (unchanged)
s = s.toUpperCase();            // reassign to keep the result

String a = "hi";
String b = "hi";
String c = new String("hi");
System.out.println(a == b);       // true  (same pooled literal)
System.out.println(a == c);       // false (different object)
System.out.println(a.equals(c));  // true  (same characters)

System.out.println(1 + 2 + "3");  // 33   (1+2 first, then "3")
System.out.println("1" + 2 + 3);  // 123  (String first, all concatenation)`,
      },
      {
        heading: "Common Traps",
        content:
          "Floating-point values are binary approximations, so 0.1 + 0.2 is not exactly 0.3 — use BigDecimal for money, because those tiny errors add up across many calculations and make totals and == checks come out a cent wrong. Wrapper objects (Integer, Long) are cached only from -128 to 127 (Java reuses one object for each small value), so == between two Integers works for small numbers and fails for larger ones; always use .equals(). Unboxing a null wrapper throws NullPointerException, because there is no number inside to take out. Math.round returns a long for a double argument, so int r = Math.round(2.5); does not compile without a cast.",
        code: `System.out.println(0.1 + 0.2);          // 0.30000000000000004
System.out.println(0.1 + 0.2 == 0.3);   // false

Integer x = 127, y = 127;
System.out.println(x == y);             // true  (cached)
Integer p = 128, q = 128;
System.out.println(p == q);             // false (different objects)
System.out.println(p.equals(q));        // true

Integer missing = null;
// int value = missing;                 // throws NullPointerException`,
      },
    ],
  },

  {
    slug: "control-flow-and-enums",
    title: "Control Flow and Enums",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Control flow decides which code runs and how many times; enums give a fixed set of named values the compiler can check. Together they make up the decision-making logic in almost every service. Use case 1: Routing an order through its lifecycle (PENDING → PAID → SHIPPED → DELIVERED) — an enum with a switch keeps every state handled and stops invalid states like \"shiped\" from ever existing. Use case 2: Retrying a failing API call up to three times — a loop with break and continue controls exactly when to stop. Use case 3: Mapping an HTTP status or user role to behaviour — a switch expression returns the right result for each case without a chain of if/else statements. The GQ likes to test switch fall-through, loop counts and enum methods because they look simple but are easy to misread.",
      },
      {
        heading: "if / else and the Ternary Operator",
        content:
          "if conditions must be a boolean — Java will not accept an int like if (1). else if chains are checked top to bottom and only the first matching branch runs. The ternary operator condition ? a : b is an expression that returns one of two values, which makes it handy for simple assignments.",
        code: `int score = 82;
String grade;
if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";       // first true branch wins
} else {
    grade = "C";
}

String label = score >= 50 ? "pass" : "fail";`,
      },
      {
        heading: "Classic switch and Fall-Through",
        content:
          "The classic switch statement uses case labels with a colon. Without a break, execution falls through into the next case — it keeps running the following cases' code until it hits a break or the end. default runs when no case matches. switch works on int-compatible types (byte, short, char, int), their wrappers, String and enums — not on long, double or boolean (switch (id) on a long is a compile error: \"selector type long is not allowed\"). Since Java 21, switch can also match an object by its type with patterns (case Long l ->), but the primitive long, double and boolean still can't be switched on.",
        code: `int day = 2;
switch (day) {
    case 1:
        System.out.println("Mon");
    case 2:
        System.out.println("Tue");   // starts here
    case 3:
        System.out.println("Wed");   // falls through — also prints
        break;
    default:
        System.out.println("Other");
}
// Output: Tue, Wed`,
      },
      {
        heading: "Switch Expressions (Arrow Syntax)",
        content:
          "Since Java 14, switch can be written with -> arrows. Arrow cases never fall through, several labels can share a case (case 6, 7 ->), and the switch can be used as an expression that returns a value. If a case needs several statements, use a block with yield to return the value. A switch expression must be exhaustive — every possible value must be handled, usually with default — because it has to produce a value whatever the input; an unhandled value would leave the variable with nothing, so the compiler refuses.",
        code: `int day = 6;
String type = switch (day) {
    case 1, 2, 3, 4, 5 -> "Weekday";
    case 6, 7 -> "Weekend";
    default -> "Invalid";
};

int bonus = switch (type) {
    case "Weekend" -> {
        int base = 50;
        yield base * 2;    // yield returns a value from a block
    }
    default -> 0;
};`,
      },
      {
        heading: "Loops, break, continue and Labels",
        content:
          "for loops suit a known number of iterations; the enhanced for (for (String s : list)) walks every element of an array or collection. while checks its condition before each pass, so it may run zero times; do-while checks after, so it always runs at least once. break exits the nearest loop; continue skips to the next iteration. A label lets break or continue target an outer loop.",
        code: `for (int i = 0; i < 5; i++) {
    if (i == 1) continue;   // skip 1
    if (i == 3) break;      // stop at 3
    System.out.print(i);    // prints 02
}

int n = 10;
do {
    System.out.println("runs once"); // condition is false but body still runs
} while (n < 5);

outer:
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) continue outer;   // jump to the next i
        System.out.print(i + "" + j + " ");
    }
}
// Output: 00 10 20`,
      },
      {
        heading: "Enums",
        content:
          "An enum is a type with a fixed set of constants. Each constant is a single instance, so comparing with == is safe. Every enum gets built-in methods: values() returns all constants in declaration order, valueOf(\"NAME\") converts a String to a constant (and throws IllegalArgumentException if it doesn't match exactly), name() returns the constant's name and ordinal() returns its zero-based position.",
        code: `enum Status { PENDING, PAID, SHIPPED }

Status s = Status.PAID;
System.out.println(s.name());       // PAID
System.out.println(s.ordinal());    // 1
System.out.println(s == Status.PAID); // true

for (Status st : Status.values()) {
    System.out.print(st + " ");     // PENDING PAID SHIPPED
}

Status parsed = Status.valueOf("SHIPPED");  // ok
// Status.valueOf("shipped");      // IllegalArgumentException (case-sensitive)`,
      },
      {
        heading: "Enums with Fields, Constructors and Methods",
        content:
          "Enums can have fields, a constructor and methods, which lets each constant carry its own data. The constructor is always private (you cannot call new on an enum), so the set of constants can never grow at runtime. In a switch on an enum, case labels usually use the bare constant name (case PAID); before Java 21 the qualified case Status.PAID was a compile error, and since Java 21 it is also allowed. EnumMap and EnumSet are collections keyed by enum constants; they are faster and smaller than HashMap and HashSet because each constant's ordinal works as a ready-made array index.",
        code: `enum Plan {
    FREE(0), PRO(15), TEAM(40);

    private final int price;

    Plan(int price) {                  // implicitly private
        this.price = price;
    }

    int getPrice() {
        return price;
    }
}

System.out.println(Plan.PRO.getPrice());     // 15

String describe(Plan p) {
    return switch (p) {
        case FREE -> "No cost";               // bare constant name
        case PRO, TEAM -> "$" + p.getPrice() + "/month";
    };   // exhaustive — every constant handled, so no default needed
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Forgetting break in a classic switch is the most common bug — the GQ often asks what prints when a case falls through. Off-by-one loop bounds (<= vs <) change the iteration count. ordinal() is based on declaration order, so reordering an enum changes every ordinal — never store ordinals in a database: after a reorder, every saved row silently reads back as a different status. Store name() instead. Switching on a null enum or String throws NullPointerException; since Java 21 an arrow switch can handle it with a case null label.",
        code: `for (int i = 0; i <= 3; i++) {    // runs 4 times (0,1,2,3)
}
for (int i = 0; i < 3; i++) {     // runs 3 times (0,1,2)
}

Status unknown = null;
// switch (unknown) { ... }        // throws NullPointerException

String label = switch (unknown) {  // Java 21+
    case null -> "no status";        // handles null instead of throwing
    default -> unknown.name();
};`,
      },
    ],
  },

  {
    slug: "object-oriented-programming",
    title: "Object-Oriented Programming",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Java is built around objects, and the four OOP principles — encapsulation, inheritance, polymorphism and abstraction — decide how maintainable a codebase is as it grows. Use case 1: A payment service that supports cards, bank transfers and wallets — each payment type implements a shared interface, so adding a new one doesn't touch the checkout code (polymorphism). Use case 2: A User class that hides its password hash behind private fields and only exposes safe methods (encapsulation), so no other class can corrupt it. Use case 3: A base Report class with shared formatting logic that PdfReport and CsvReport extend (inheritance), each overriding only the part that differs. The GQ tests whether you can predict which method runs at runtime, which is the core of polymorphism.",
      },
      {
        heading: "Classes, Objects and Constructors",
        content:
          "A class is a blueprint; an object is an instance created with new. A constructor has the same name as the class and no return type. If you write no constructor, Java provides a no-argument default one — but as soon as you write any constructor, the default disappears. this refers to the current object and is often used to tell a field apart from a parameter with the same name. this(...) calls another constructor in the same class.",
        code: `public class Account {
    private String owner;
    private double balance;

    public Account(String owner) {
        this(owner, 0.0);            // calls the other constructor
    }

    public Account(String owner, double balance) {
        this.owner = owner;          // this.owner = the field
        this.balance = balance;
    }
}

Account a = new Account("Ana");
// new Account();  // compile error — no no-arg constructor exists anymore`,
      },
      {
        heading: "Encapsulation",
        content:
          "Encapsulation means keeping an object's data private and exposing behaviour through methods, so the object can protect its own rules. Fields are usually private, with public methods that validate changes. Access modifiers control visibility: private (same class only), no modifier / package-private (same package), protected (same package plus subclasses), public (everywhere).",
        code: `public class Account {
    private double balance;           // nobody outside can set this directly

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Deposit must be positive");
        }
        balance += amount;            // the class enforces its own rules
    }
}`,
      },
      {
        heading: "Inheritance and super",
        content:
          "A class extends one parent class (Java has single inheritance for classes) and inherits its non-private members. A subclass constructor always calls a parent constructor first — either explicitly with super(...), or implicitly with super() if you leave it out. Traditionally super(...) must be the very first statement; Java 25's flexible constructor bodies relax this so simple checks that don't touch this may come before it. If the parent has no no-arg constructor, the subclass must call super(...) explicitly or it won't compile. super.method() calls the parent's version of an overridden method.",
        code: `class Animal {
    protected String name;

    Animal(String name) {
        this.name = name;
    }

    String sound() {
        return "...";
    }
}

class Dog extends Animal {
    Dog(String name) {
        super(name);                  // first statement (Java 25 allows simple checks before it)
    }

    @Override
    String sound() {
        return super.sound() + " Woof";   // parent version + extra
    }
}

System.out.println(new Dog("Rex").sound());  // ... Woof`,
      },
      {
        heading: "Polymorphism: Overriding vs Overloading",
        content:
          "Overriding is when a subclass provides its own version of an inherited method with the same signature. Which version runs is decided at runtime by the actual object type, not the variable's declared type — this is dynamic dispatch. Overloading is several methods with the same name but different parameter lists in the same class; which one runs is decided at compile time from the argument types. @Override asks the compiler to check you really are overriding something — without it, a typo in the name or parameters quietly creates a new method, and the parent's version keeps running.",
        code: `Animal a = new Dog("Rex");       // declared Animal, actual Dog
System.out.println(a.sound());    // ... Woof  — Dog's version runs

class Printer {
    void print(int x) {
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
p.print(5);       // int     (picked at compile time)
p.print(5.0);     // double
p.print("hi");    // object`,
      },
      {
        heading: "Abstraction: Abstract Classes and Interfaces",
        content:
          "An abstract class cannot be instantiated and can mix abstract methods (no body, must be implemented by subclasses) with normal methods and state. An interface defines a contract of methods a class promises to provide; a class can implement many interfaces but extend only one class. Use an abstract class when subclasses share code and state; use an interface to define a capability that unrelated classes can share.",
        code: `abstract class Shape {
    abstract double area();                 // subclasses must implement

    String describe() {
        return "Area: " + area();
    }
}

class Circle extends Shape {
    private final double r;

    Circle(double r) {
        this.r = r;
    }

    @Override
    double area() {
        return Math.PI * r * r;
    }
}

interface Payable {
    double amountDue();
}

// Shape s = new Shape();   // compile error — abstract
Shape s = new Circle(2);     // fine`,
      },
      {
        heading: "static, final and Hiding vs Overriding",
        content:
          "static members belong to the class, not to any object, so all instances share them. Static methods are not overridden — a subclass static method with the same signature hides the parent's, and which one runs depends on the declared type, not the object. Fields are also not polymorphic: accessing a field uses the declared type. A final method cannot be overridden and a final class cannot be extended (String is final, so no subclass can sneak in a mutable or misbehaving String).",
        code: `class Parent {
    String name = "parent";

    static String kind() {
        return "Parent";
    }
}

class Child extends Parent {
    String name = "child";

    static String kind() {
        return "Child";
    }
}

Parent p = new Child();
System.out.println(p.name);     // parent (fields use the declared type)
System.out.println(p.kind());   // Parent (static methods are hidden, not overridden)`,
      },
      {
        heading: "Common Traps",
        content:
          "Calling an overridable method from a parent constructor runs the child's version before the child's fields are initialized, so it sees default values (null, 0) — and calling a method on that null field throws NullPointerException. If you override equals() you must also override hashCode(): HashMap and HashSet use the hash code to pick where to look, so two equal objects with different hash codes are filed in different places — contains() returns false for an equal copy and a HashSet keeps duplicates. A subclass cannot reduce the visibility of an overridden method (public in the parent cannot become private), because code holding a parent-type variable must still be able to call it. Overloading resolution prefers widening over boxing, so print(5) picks print(long) before print(Integer).",
        code: `class Base {
    Base() {
        show();                      // calls the overridden version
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
}

new Derived();   // prints null — msg isn't set yet when Base() runs`,
      },
    ],
  },
];
