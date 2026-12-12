import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Generated from existing master pools of the linked topics (plus new questions for sdet's own topics).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sdet",
  "domain": "java",
  "idPrefix": "sdet.m.java",
  "questions": ([
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is the value of x after int x = 7 / 2;?",
      "options": [
        "3.5",
        "3",
        "4",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Integer division truncates toward zero.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does 7 % 3 evaluate to?",
      "options": [
        "2",
        "1",
        "0",
        "2.33"
      ],
      "correct": 1,
      "explanation": "% gives the remainder.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is d after double d = 7 / 2;?",
      "options": [
        "3.5",
        "3.0",
        "4.0",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "7 / 2 is integer division (3) before widening to double.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does this print?",
      "options": [
        "a3",
        "a12",
        "3a",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Left to right: \"a\" + 1 is \"a1\", then + 2 gives \"a12\".",
      "code": "System.out.println(\"a\" + 1 + 2);",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does this print?",
      "options": [
        "12a",
        "3a",
        "a3",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "1 + 2 is evaluated first as int addition.",
      "code": "System.out.println(1 + 2 + \"a\");",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "After int i = 5; int j = i++;, what is j?",
      "options": [
        "6",
        "5",
        "4",
        "0"
      ],
      "correct": 1,
      "explanation": "Post-increment returns the old value.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "After int i = 5; int j = ++i;, what is j?",
      "options": [
        "5",
        "6",
        "7",
        "0"
      ],
      "correct": 1,
      "explanation": "Pre-increment returns the new value.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is needed to assign a long to an int?",
      "options": ["Nothing — it converts on its own", "An explicit cast, e.g. (int) value", "A wrapper class such as Integer", "It's impossible to assign at all"],
      "correct": 1,
      "explanation": "Narrowing conversions need a cast and can lose data.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What happens if you read a local variable before assigning it?",
      "options": [
        "It's 0",
        "Compile error",
        "It's null",
        "Runtime exception"
      ],
      "correct": 1,
      "explanation": "Locals have no default value.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does == compare for two String objects?",
      "options": ["Their characters, compared one by one", "Whether they're the same object", "Their lengths, and nothing else", "Their hash codes, and nothing else"],
      "correct": 1,
      "explanation": "Use equals() to compare content.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Which method compares String content ignoring case?",
      "options": [
        "compareTo",
        "equalsIgnoreCase",
        "==",
        "matches"
      ],
      "correct": 1,
      "explanation": "\"Java\".equalsIgnoreCase(\"JAVA\") is true.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What happens with final int x = 1; x = 2;?",
      "options": [
        "x becomes 2",
        "Compile error",
        "Runtime error",
        "x stays 1 silently"
      ],
      "correct": 1,
      "explanation": "A final variable can be assigned only once.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is the range of a byte?",
      "options": [
        "0 to 255",
        "-128 to 127",
        "-32768 to 32767",
        "-255 to 255"
      ],
      "correct": 1,
      "explanation": "8-bit signed.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does Integer.parseInt(\"12a\") do?",
      "options": ["Returns 12, ignoring the a", "Throws NumberFormatException", "Returns 0 for bad input", "Returns null for bad input"],
      "correct": 1,
      "explanation": "The whole string must be a valid integer.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does this print?",
      "options": [
        "JAVA",
        "java",
        "Java",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Strings are immutable; toUpperCase returns a new String that was discarded.",
      "code": "String s = \"java\";\ns.toUpperCase();\nSystem.out.println(s);",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "How many times does this loop body run?",
      "options": [
        "2",
        "3",
        "4",
        "Forever"
      ],
      "correct": 1,
      "explanation": "i takes the values 0, 1 and 2.",
      "code": "for (int i = 0; i < 3; i++) { /* ... */ }",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "How many times at minimum does a do-while body run?",
      "options": [
        "0",
        "1",
        "2",
        "Depends on the condition"
      ],
      "correct": 1,
      "explanation": "The condition is checked after the body.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "What does continue do inside a loop?",
      "options": [
        "Exits the loop",
        "Skips to the next iteration",
        "Restarts the method",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "The rest of the current iteration is skipped.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "In a classic switch statement without break, what happens after a matching case runs?",
      "options": ["The switch exits after the case", "It falls through into the next case", "A compile error for the missing break", "The default case is skipped"],
      "correct": 1,
      "explanation": "break prevents fall-through.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "Do arrow-style cases (case X ->) fall through?",
      "options": [
        "Yes",
        "No",
        "Only with default",
        "Only for enums"
      ],
      "correct": 1,
      "explanation": "Arrow cases run only their own body.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "What does an enum's values() method return?",
      "options": ["A List of the enum's constants", "An array, in declaration order", "A Set of the enum's constants", "A Map from name to constant"],
      "correct": 1,
      "explanation": "Day.values() is a Day[].",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "What is the ordinal() of an enum's first constant?",
      "options": [
        "1",
        "0",
        "-1",
        "Its name length"
      ],
      "correct": 1,
      "explanation": "Ordinals start at 0.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "What does Day.valueOf(\"Mon\") do when the constant is MON?",
      "options": [
        "Returns MON",
        "Throws IllegalArgumentException",
        "Returns null",
        "Returns the first constant"
      ],
      "correct": 1,
      "explanation": "valueOf is case-sensitive.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "Can an enum declare fields and a constructor?",
      "options": ["No — enums can't have any fields", "Yes; the constructor is implicitly private", "Only fields, but no constructors", "Only static methods, nothing else"],
      "correct": 1,
      "explanation": "e.g. enum Planet { EARTH(5.97e24); ... }",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "Is it safe to compare enum values with ==?",
      "options": ["No — always use equals for enums", "Yes — each constant is a single instance", "Only inside a switch statement", "Only when comparing ordinals"],
      "correct": 1,
      "explanation": "== is null-safe and fast for enums.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "In a switch expression, what does yield do?",
      "options": ["Pauses the current thread", "Returns a value from a case block", "Breaks out of an outer loop", "Throws an exception from the case"],
      "correct": 1,
      "explanation": "Used when a case body is a block.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "What is x after int x = 5 > 3 ? 10 : 20;?",
      "options": [
        "5",
        "10",
        "20",
        "3"
      ],
      "correct": 1,
      "explanation": "The condition is true, so the first value is chosen.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "What does break outer; do inside nested loops labelled outer:?",
      "options": [
        "Exits the inner loop only",
        "Exits the loop labelled outer",
        "Skips one iteration",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Labelled break exits the named loop.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "What does this print?",
      "options": [
        "4",
        "10",
        "6",
        "15"
      ],
      "correct": 1,
      "explanation": "1 + 2 + 3 + 4 = 10.",
      "code": "int sum = 0;\nfor (int i = 1; i <= 4; i++) sum += i;\nSystem.out.println(sum);",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "Why write if (user != null && user.isActive())?",
      "options": ["It's only a style preference in Java", "&& short-circuits, skipping the null call", "It compiles faster than nested ifs", "Java requires the null check first"],
      "correct": 1,
      "explanation": "This prevents a NullPointerException.",
      "subject": "java-engineer"
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "A class declares Account(String id) only. Which compiles?",
      "options": [
        "new Account()",
        "new Account(\"A1\")",
        "Account.new()",
        "new Account(null, null)"
      ],
      "correct": 1,
      "explanation": "Only the declared constructor exists."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "Which is a valid constructor for class Report?",
      "options": [
        "void Report() {}",
        "public Report() {}",
        "public static Report() {}",
        "Report void() {}"
      ],
      "correct": 1,
      "explanation": "No return type."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "What must be the first statement when a constructor calls a sibling constructor?",
      "options": [
        "super()",
        "this(...)",
        "return",
        "init()"
      ],
      "correct": 1,
      "explanation": "Chaining rule."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "Default value of a double instance field?",
      "options": [
        "null",
        "0.0",
        "NaN",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Numeric default."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "Subclass constructor without super(...) compiles only if?",
      "options": ["Always — Java inserts whichever call fits", "The parent has an accessible no-arg constructor", "The parent class is declared as final", "The child class is declared as abstract"],
      "correct": 1,
      "explanation": "Implicit super()."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "What does this print?",
      "options": [
        "BA",
        "AB",
        "A",
        "B"
      ],
      "correct": 1,
      "explanation": "Parent first.",
      "code": "class A {\n    A() {\n        System.out.print(\"A\");\n    }\n}\nclass B extends A {\n    B() {\n        System.out.print(\"B\");\n    }\n}\nnew B();"
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "Static blocks run?",
      "options": ["Once for each object created", "Once, when the class loads", "Never, unless called directly", "On every method call"],
      "correct": 1,
      "explanation": "Class init."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "A private constructor prevents?",
      "options": ["Inheritance from the class, and nothing else", "Creating instances from outside the class", "Declaring static methods in the class", "Declaring instance fields in the class"],
      "correct": 1,
      "explanation": "Controlled creation."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "A final field must be assigned?",
      "options": ["Never — final fields are optional", "Exactly once by the end of construction", "In every method that uses it", "Only in a static block"],
      "correct": 1,
      "explanation": "Definite assignment."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "Are constructors inherited by subclasses?",
      "options": [
        "Yes",
        "No",
        "Only public",
        "Only protected"
      ],
      "correct": 1,
      "explanation": "Not inherited."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "Why give Page Objects a constructor taking WebDriver?",
      "options": ["Java requires it for every page class you write", "Each page gets the driver it needs to drive the browser", "It makes navigation between pages noticeably faster", "So pages can be accessed statically from any test"],
      "correct": 1,
      "explanation": "Dependency."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "Two constructors (int a) and (int b) in one class?",
      "options": ["They're overloaded correctly", "Compile error — duplicate signature", "It works; the second one wins", "A runtime error when called"],
      "correct": 1,
      "explanation": "Same types."
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "Without modifiers, what are an interface's abstract methods?",
      "options": [
        "package-private",
        "public abstract",
        "protected",
        "private"
      ],
      "correct": 1,
      "explanation": "Interface methods are public by default.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "Why were default methods added to interfaces?",
      "options": ["To replace abstract classes entirely", "To add methods without breaking implementers", "To make interface method calls faster", "To allow instance fields in interfaces"],
      "correct": 1,
      "explanation": "e.g. Collection.stream() was added this way.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "A class implements A and B, which both define default void hello(). What must it do?",
      "options": ["Nothing — Java picks A's version", "Override hello() to resolve the conflict", "Extend one of the interfaces instead", "Mark hello() static in the class"],
      "correct": 1,
      "explanation": "Otherwise it's a compile error.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "Inside that override, how do you call A's version?",
      "options": [
        "super.hello()",
        "A.super.hello()",
        "A.hello()",
        "this.A.hello()"
      ],
      "correct": 1,
      "explanation": "Interface.super.method() picks a specific default.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "How do you call a static method declared on an interface Validator?",
      "options": [
        "new Validator().check()",
        "Validator.check()",
        "Through any implementing object",
        "super.check()"
      ],
      "correct": 1,
      "explanation": "Interface static methods aren't inherited.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "What are fields declared in an interface?",
      "options": ["Instance fields for each object", "public static final constants", "private variables for each object", "They aren't allowed in interfaces"],
      "correct": 1,
      "explanation": "They must be initialised.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "How many interfaces can a class implement?",
      "options": [
        "One",
        "Any number",
        "Two",
        "None if it extends a class"
      ],
      "correct": 1,
      "explanation": "Separate them with commas.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "What makes an interface a functional interface?",
      "options": ["It has at least one default method", "It has exactly one abstract method", "It has no methods at all", "It's annotated with @Override"],
      "correct": 1,
      "explanation": "Lambdas can implement it.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "What does @FunctionalInterface do?",
      "options": ["Makes the interface faster to call", "Compiler checks for one abstract method", "Generates a lambda implementation", "Nothing at all at compile time"],
      "correct": 1,
      "explanation": "It's optional but documents intent.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "What are private interface methods (Java 9+) for?",
      "options": ["Hiding the interface's constants", "Sharing helper code between defaults", "Overriding methods from Object", "Making the interface itself private"],
      "correct": 1,
      "explanation": "Implementers can't see them.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "Which can hold per-instance state in fields?",
      "options": [
        "An interface",
        "An abstract class",
        "Both",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Interfaces can't have instance fields.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "A class inherits hello() from its superclass and a default hello() from an interface. Which wins?",
      "options": ["The interface's default method", "The superclass method — classes win", "A compile error for the clash", "Neither of them runs"],
      "correct": 1,
      "explanation": "Class methods take priority over defaults.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "How does one interface build on another?",
      "options": [
        "implements",
        "extends",
        "inherits",
        "super"
      ],
      "correct": 1,
      "explanation": "interface Admin extends User { ... }",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "What does this print?",
      "options": [
        "Nothing",
        "hi",
        "Compile error",
        "run"
      ],
      "correct": 1,
      "explanation": "The lambda implements Runnable's run().",
      "code": "Runnable r = () -> System.out.println(\"hi\");\nr.run();",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "Can a default method read the implementing class's private fields?",
      "options": ["Yes — defaults see every field", "No — it can only use interface methods", "Only by calling super", "Only if the fields are final"],
      "correct": 1,
      "explanation": "Defaults work through the interface's API.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What is encapsulation?",
      "options": ["Using many small classes in a package", "Keeping fields private, exposing behaviour via methods", "Inheriting fields and methods from a parent class", "Writing interfaces for every class"],
      "correct": 1,
      "explanation": "It protects an object's internal state.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What is method overloading?",
      "options": ["The same signature redefined in a subclass", "The same name with different parameter lists", "Calling the parent's version with super", "Making a method final so it can't change"],
      "correct": 1,
      "explanation": "Resolved at compile time.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "When is the overriding method chosen?",
      "options": ["At compile time, from the variable type", "At runtime, from the object's actual type", "When the class is first loaded", "Never — the parent's always runs"],
      "correct": 1,
      "explanation": "Dynamic dispatch.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Where must a call to super(...) appear in a constructor?",
      "options": [
        "Anywhere",
        "As the first statement",
        "As the last statement",
        "Only in abstract classes"
      ],
      "correct": 1,
      "explanation": "The parent must be constructed first.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Can you create an instance of an abstract class with new?",
      "options": [
        "Yes",
        "No",
        "Only if it has no abstract methods",
        "Only inside the same package"
      ],
      "correct": 1,
      "explanation": "Instantiate a concrete subclass instead.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "With Animal a = new Dog(); a.speak();, whose speak() runs if Dog overrides it?",
      "options": [
        "Animal's",
        "Dog's",
        "Both",
        "Neither"
      ],
      "correct": 1,
      "explanation": "The runtime type decides.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "How many classes can a Java class directly extend?",
      "options": [
        "Unlimited",
        "One",
        "Two",
        "None"
      ],
      "correct": 1,
      "explanation": "Single inheritance of classes.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Who can access a protected member?",
      "options": [
        "Only the class",
        "Classes in the same package and subclasses",
        "Everyone",
        "Only subclasses in other packages"
      ],
      "correct": 1,
      "explanation": "protected = package + subclasses.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "You add a constructor Order(String id). Does the class still get a default no-arg constructor?",
      "options": [
        "Yes",
        "No",
        "Only if it's public",
        "Only for records"
      ],
      "correct": 1,
      "explanation": "The default is generated only when no constructor is written.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What breaks if you override equals() but not hashCode()?",
      "options": ["Nothing — equals is enough", "Hash collections like HashSet and HashMap misbehave", "toString starts returning wrong values", "Only serialization of the objects breaks"],
      "correct": 1,
      "explanation": "Equal objects must have equal hash codes.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What does marking a class final do?",
      "options": [
        "Makes fields constant",
        "Prevents the class from being extended",
        "Makes it immutable automatically",
        "Prevents instances"
      ],
      "correct": 1,
      "explanation": "e.g. String is final.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What does marking a method final do?",
      "options": ["Makes the method static", "Stops subclasses overriding it", "Makes the method run faster", "Stops anyone calling it"],
      "correct": 1,
      "explanation": "Overloading is still allowed.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What is the main benefit of List<String> over a raw List?",
      "options": ["It runs faster than a raw List", "Compile-time type checks, with no casts", "It uses less memory than a raw List", "It's thread-safe, unlike a raw List"],
      "correct": 1,
      "explanation": "Errors are caught at compile time.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What is type erasure?",
      "options": ["Deleting types that aren't used", "Generic type info removed at runtime", "A memory leak caused by generics", "A compiler optimisation for loops"],
      "correct": 1,
      "explanation": "List<String> and List<Integer> are both List at runtime.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "Is List<int> valid Java?",
      "options": ["Yes — primitives are allowed", "No — use the wrapper List<Integer>", "Only from Java 21 onwards", "Only for arrays of int"],
      "correct": 1,
      "explanation": "Type arguments must be reference types.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What does <T extends Number> mean?",
      "options": [
        "T must be exactly Number",
        "T must be Number or a subclass of it",
        "T must be a superclass of Number",
        "T can be anything"
      ],
      "correct": 1,
      "explanation": "An upper bound.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "Can you add an Integer to a List<? extends Number>?",
      "options": [
        "Yes",
        "No (only null)",
        "Only with a cast",
        "Only if empty"
      ],
      "correct": 1,
      "explanation": "The actual list might be List<Double>.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "Can you add an Integer to a List<? super Integer>?",
      "options": [
        "No",
        "Yes",
        "Only null",
        "Only with a cast"
      ],
      "correct": 1,
      "explanation": "The list holds Integer or a supertype of it.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What does PECS stand for?",
      "options": [
        "Public Extends Class Super",
        "Producer Extends, Consumer Super",
        "Parameter Erasure Checks Safety",
        "Primitive Elements Cannot Subtype"
      ],
      "correct": 1,
      "explanation": "Read from extends, write to super.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "Is List<Integer> a subtype of List<Number>?",
      "options": [
        "Yes",
        "No",
        "Only at runtime",
        "Only for ArrayList"
      ],
      "correct": 1,
      "explanation": "Generics are invariant.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "Which is the correct generic method declaration?",
      "options": [
        "public static T first<T>(List<T> l)",
        "public static <T> T first(List<T> l)",
        "public static T<> first(List l)",
        "public <T> static T first(List<T> l)"
      ],
      "correct": 1,
      "explanation": "The type parameter goes before the return type.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What does the diamond in new ArrayList<>() do?",
      "options": ["Makes it a raw ArrayList", "Lets the compiler infer the type arguments", "Creates an array instead of a list", "Nothing — it's purely decorative"],
      "correct": 1,
      "explanation": "Saves repeating types.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "Can you write new T() inside a generic class?",
      "options": [
        "Yes",
        "No — T is erased at runtime",
        "Only for interfaces",
        "Only with final"
      ],
      "correct": 1,
      "explanation": "Pass a Supplier<T> or Class<T> instead.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What do you lose by using a raw List?",
      "options": ["Nothing important at all in practice", "Type safety (unchecked warnings)", "The ability to iterate over it", "The ability to sort its elements"],
      "correct": 1,
      "explanation": "Raw types exist only for old code.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What does <T extends Number & Comparable<T>> declare?",
      "options": ["Two separate type parameters", "One T that must satisfy both bounds", "A union of Number or Comparable", "A compile error for the &"],
      "correct": 1,
      "explanation": "Multiple bounds use &.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What does List<?> mean?",
      "options": [
        "A list of Objects you can add anything to",
        "A list of some unknown type",
        "An empty list",
        "A raw list"
      ],
      "correct": 1,
      "explanation": "You can read elements as Object.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What is b.get()'s return type?",
      "options": [
        "Object",
        "String",
        "T",
        "Box"
      ],
      "correct": 1,
      "explanation": "T is replaced by String for this Box.",
      "code": "class Box<T> {\n    private T value;\n    T get() {\n        return value;\n    }\n}\nBox<String> b = new Box<>();",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "Which list gives the fastest access by index?",
      "options": [
        "LinkedList",
        "ArrayList",
        "Both equal",
        "Neither"
      ],
      "correct": 1,
      "explanation": "ArrayList is backed by an array.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What happens when you add a duplicate to a HashSet?",
      "options": ["It's stored a second time", "add returns false; the set is unchanged", "An exception is thrown", "It replaces the original element"],
      "correct": 1,
      "explanation": "Sets hold unique elements.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "How does a TreeMap order its keys?",
      "options": [
        "Insertion order",
        "Sorted order",
        "Random",
        "By hash code"
      ],
      "correct": 1,
      "explanation": "Natural order or a Comparator.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "Which Map keeps insertion order?",
      "options": [
        "HashMap",
        "LinkedHashMap",
        "TreeMap",
        "Hashtable"
      ],
      "correct": 1,
      "explanation": "It keeps a linked list of entries.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does map.getOrDefault(\"x\", 0) return when \"x\" is missing?",
      "options": [
        "null",
        "0",
        "An exception",
        "\"x\""
      ],
      "correct": 1,
      "explanation": "Avoids null checks.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does this print?",
      "options": [
        "4",
        "2",
        "1",
        "3"
      ],
      "correct": 1,
      "explanation": "2 and 4 are even.",
      "code": "long n = List.of(1, 2, 3, 4).stream()\n        .filter(x -> x % 2 == 0)\n        .count();\nSystem.out.println(n);",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What is the difference between map and flatMap?",
      "options": ["There's no difference at all", "flatMap flattens each element's stream into one", "map is a terminal operation; flatMap isn't", "flatMap sorts the elements as it maps them"],
      "correct": 1,
      "explanation": "Useful for lists of lists.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What runs if a stream has only intermediate operations and no terminal one?",
      "options": [
        "Everything",
        "Nothing — streams are lazy",
        "Only filter",
        "Only the first element"
      ],
      "correct": 1,
      "explanation": "A terminal op like collect triggers processing.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does Collectors.groupingBy(Order::getStatus) produce?",
      "options": ["A List of the orders", "A Map from status to lists of orders", "A Set of the statuses", "A count of orders per status"],
      "correct": 1,
      "explanation": "Group elements by a key.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does List.of(1, 2).add(3) do?",
      "options": ["Adds 3 to the end of the list", "Throws UnsupportedOperationException", "Returns false and keeps the list", "Creates a new list containing 3"],
      "correct": 1,
      "explanation": "List.of returns an immutable list.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What happens if you call a terminal operation twice on the same stream?",
      "options": [
        "It works",
        "IllegalStateException",
        "It returns empty",
        "It restarts"
      ],
      "correct": 1,
      "explanation": "A stream can be consumed only once.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "Removing items from an ArrayList inside a for-each loop typically throws...",
      "options": [
        "NullPointerException",
        "ConcurrentModificationException",
        "IndexOutOfBoundsException",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Use removeIf or an Iterator.",
      "subject": "java-engineer"
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "Which is lazy?",
      "options": [
        "count()",
        "map()",
        "collect()",
        "forEach()"
      ],
      "correct": 1,
      "explanation": "Intermediate."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "Which ends a pipeline?",
      "options": [
        "filter",
        "collect",
        "map",
        "sorted"
      ],
      "correct": 1,
      "explanation": "Terminal."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "Reusing a consumed stream throws?",
      "options": [
        "NullPointerException",
        "IllegalStateException",
        "Nothing",
        "IOException"
      ],
      "correct": 1,
      "explanation": "Single use."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "What does this return?",
      "options": [
        "[2, 4]",
        "[1, 3]",
        "[1, 2, 3, 4]",
        "[]"
      ],
      "correct": 1,
      "explanation": "Odd numbers kept.",
      "code": "List.of(1, 2, 3, 4).stream().filter(n -> n % 2 != 0).toList()"
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "groupingBy(..., counting()) returns?",
      "options": [
        "List",
        "Map<K, Long>",
        "Set",
        "Long"
      ],
      "correct": 1,
      "explanation": "Counts."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "partitioningBy returns keys of type?",
      "options": [
        "String",
        "Boolean",
        "Integer",
        "Object"
      ],
      "correct": 1,
      "explanation": "true/false."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "findFirst() returns?",
      "options": [
        "T or null",
        "Optional<T>",
        "List<T>",
        "boolean"
      ],
      "correct": 1,
      "explanation": "Optional."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "Flatten List<List<String>>?",
      "options": ["map(List::stream)", "flatMap(List::stream)", "filter(List::isEmpty)", "peek(List::stream)"],
      "correct": 1,
      "explanation": "flatMap."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "toMap with duplicate keys and no merge function?",
      "options": ["It keeps the last value", "IllegalStateException", "It keeps the first value", "It ignores the duplicates"],
      "correct": 1,
      "explanation": "Provide merge."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "IntStream.range(0, 3).sum()?",
      "options": [
        "6",
        "3",
        "0",
        "2"
      ],
      "correct": 1,
      "explanation": "0+1+2."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "allMatch on an empty stream?",
      "options": [
        "false",
        "true",
        "Exception",
        "null"
      ],
      "correct": 1,
      "explanation": "Vacuous truth."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "Which is safest when an Optional may be empty?",
      "options": [
        "get()",
        "orElse(default)",
        "toString()",
        "hashCode()"
      ],
      "correct": 1,
      "explanation": "Avoid NoSuchElementException."
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "What does thread.start() do that thread.run() doesn't?",
      "options": ["Nothing — they're the same", "Creates a new thread that runs run()", "Runs the task noticeably faster", "Stops the thread when it's done"],
      "correct": 1,
      "explanation": "Calling run() directly runs on the current thread.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "What happens if you call start() twice on the same Thread?",
      "options": ["It runs the task twice", "IllegalThreadStateException", "The second call is ignored", "It causes a deadlock"],
      "correct": 1,
      "explanation": "A thread can be started only once.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "What does synchronized on a method guarantee?",
      "options": ["The method runs faster than unsynchronized", "One thread at a time per lock", "No exceptions can escape the method", "It runs on a new thread on each call"],
      "correct": 1,
      "explanation": "Mutual exclusion.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "Why is count++ unsafe when shared between threads?",
      "options": ["It's too slow for shared counters", "Read-modify-write, so updates get lost", "It throws when two threads collide", "It's always safe for int fields"],
      "correct": 1,
      "explanation": "A race condition.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "Which is a thread-safe counter without synchronized?",
      "options": [
        "int",
        "AtomicInteger",
        "Integer",
        "volatile int with ++"
      ],
      "correct": 1,
      "explanation": "incrementAndGet is atomic.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "What does volatile guarantee?",
      "options": ["Atomic updates to the variable", "Visibility of writes to other threads", "Mutual exclusion between threads", "A higher priority for the thread"],
      "correct": 1,
      "explanation": "It doesn't make ++ atomic.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "Why use an ExecutorService rather than new Thread() for every task?",
      "options": ["Java requires executors for tasks", "It reuses pooled threads and manages tasks", "All threads become daemon threads", "It disables exceptions in tasks"],
      "correct": 1,
      "explanation": "Creating threads is costly.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "What does future.get() do?",
      "options": ["Returns immediately with null", "Blocks until the result is available", "Cancels the running task", "Starts the task if it's idle"],
      "correct": 1,
      "explanation": "Use a timeout overload to avoid waiting forever.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "What is a deadlock?",
      "options": ["A thread that has crashed with an error", "Threads each forever awaiting the other's lock", "A thread that runs very slowly under load", "A loop that never ends on its own"],
      "correct": 1,
      "explanation": "Acquire locks in a consistent order.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "Does Thread.sleep() release locks the thread holds?",
      "options": [
        "Yes",
        "No",
        "Only synchronized locks",
        "Only after 1 second"
      ],
      "correct": 1,
      "explanation": "wait() releases the monitor; sleep doesn't.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "Where must wait() be called?",
      "options": ["Anywhere in the code, in any method", "In a synchronized block on that object", "Only inside the main method of the app", "Only inside static methods of the class"],
      "correct": 1,
      "explanation": "Otherwise IllegalMonitorStateException.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "Which map is designed for concurrent access?",
      "options": [
        "HashMap",
        "ConcurrentHashMap",
        "TreeMap",
        "LinkedHashMap"
      ],
      "correct": 1,
      "explanation": "Fine-grained locking for high concurrency.",
      "subject": "java-engineer"
    },

    // 2026-12-12: replacement set.
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["3 2 3.0 3.4 -2","3 2 3.4 3.4 -2","3 2 3.0 3.4 3","4 2 3.0 3.4 -2"],"correct":0,"explanation":"17 / 5 is integer division (3) even when stored in a double, so perPage is 3.0. The cast makes the second division floating point, and % takes the sign of the left operand.","code":"int totalItems = 17;\nint pageSize = 5;\nint fullPages = totalItems / pageSize;\nint leftover = totalItems % pageSize;\ndouble perPage = totalItems / pageSize;\ndouble exact = totalItems / (double) pageSize;\nint balance = -17;\nSystem.out.println(fullPages + \" \" + leftover + \" \" + perPage + \" \" + exact + \" \" + balance % pageSize);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["130 10000 -2147483648 2147483648","-126 10000 2147483648 2147483648","-126 10000 -2147483648 2147483648","Compile error: level += 10 needs a cast"],"correct":2,"explanation":"+= hides a cast back to byte, so 130 wraps to -126. The int overflows silently to MIN_VALUE, while the long has room for the extra 1.","code":"byte level = 120;\nlevel += 10;\nshort s = 10;\ns *= 1000;\nint big = Integer.MAX_VALUE;\nbig += 1;\nlong safe = Integer.MAX_VALUE;\nsafe += 1;\nSystem.out.println(level + \" \" + s + \" \" + big + \" \" + safe);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["true true true ORDER order","true false true ORDER order","true false true ORDER order-1","true false false ORDER order"],"correct":1,"explanation":"a and b are the same pooled literal; d points at the new String object, so == is false but equals is true. concat returns a new String that is thrown away, so a is unchanged.","code":"String a = \"order\";\nString b = \"order\";\nString c = new String(\"order\");\nString d = c;\nc = c.toUpperCase();\na.concat(\"-1\");\nd.toLowerCase();\nSystem.out.println((a == b) + \" \" + (a == d) + \" \" + a.equals(d) + \" \" + c + \" \" + a);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["3x3 x3 A1 66 C!","12x12 x3 A1 66 C!","3x12 x3 66 66 C!","3x12 x3 A1 66 C!"],"correct":3,"explanation":"+ runs left to right: numbers add until a String appears, then everything after is concatenated. Once \"\" comes first, the char is concatenated; assigned to an int, the char is promoted to 66.","code":"int a = 1;\nint b = 2;\nchar c = 'A';\nString s1 = a + b + \"x\" + a + b;\nString s2 = \"x\" + (a + b);\nString s3 = \"\" + c + 1;\nint s4 = c + 1;\nString s5 = (char) (c + 2) + \"!\";\nSystem.out.println(s1 + \" \" + s2 + \" \" + s3 + \" \" + s4 + \" \" + s5);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["true true true true true","true false true false false","true false true true false","false false true false false"],"correct":2,"explanation":"Integer and Long objects are cached only from -128 to 127, so == happens to work for 100 and 127 but not for 1000 or 128. equals compares the values.","code":"Integer small1 = 100;\nInteger small2 = 100;\nInteger big1 = 1000;\nInteger big2 = 1000;\nLong id1 = 127L;\nLong id2 = 127L;\nLong id3 = 128L;\nLong id4 = 128L;\nSystem.out.println((small1 == small2) + \" \" + (big1 == big2) + \" \" + big1.equals(big2) + \" \" + (id1 == id2) + \" \" + (id3 == id4));"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["false Infinity 2 3","true Infinity 2 3","false Infinity 3 3","false NaN 2 3"],"correct":0,"explanation":"0.1 + 0.2 isn't exactly 0.3 in binary floating point. A double divided by zero gives Infinity, a cast to int truncates, and Math.round rounds.","code":"double a = 0.1;\ndouble b = 0.2;\ndouble sum = a + b;\nboolean same = sum == 0.3;\ndouble ratio = 5.0 / 0;\nint truncated = (int) 2.99;\nlong rounded = Math.round(2.7);\nSystem.out.println(same + \" \" + ratio + \" \" + truncated + \" \" + rounded);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this runs?","options":["It throws ArithmeticException before printing anything","It prints 3.0 Infinity 6.0 and then 0","It prints 3.0 NaN 6.0 and then Infinity","It throws ArithmeticException after printing 3.0 Infinity 6.0"],"correct":3,"explanation":"In the loop one side is a double, so 12 / 0.0 is Infinity. The later int division by zero throws ArithmeticException.","code":"int[] counts = {4, 0, 2};\nint total = 12;\nString out = \"\";\nfor (int c : counts) {\n    double share = total / (double) c;\n    out += share + \" \";\n}\nSystem.out.println(out);\nint per = total / counts[1];\nSystem.out.println(per);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["[new] 1","[new, hot, sale] 2","[new, sale] 2","Compile error: tags is final"],"correct":1,"explanation":"final locks the reference, not the list, so adding is allowed. copy refers to the same list object, so all three adds land in it.","code":"final List<String> tags = new ArrayList<>();\ntags.add(\"new\");\nfinal int limit = 2;\nvar copy = tags;\ncopy.add(\"hot\");\ntags.add(\"sale\");\nint shown = Math.min(tags.size(), limit);\nSystem.out.println(tags + \" \" + shown);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this code is compiled and run?","options":["Compile error: stock + incoming is an int","It prints items: 51","It prints items: 61","Compile error: stock += incoming needs a cast"],"correct":0,"explanation":"byte + byte is promoted to int, so assigning it to a byte needs a cast. The compound += and ++ compile because they include a hidden cast.","code":"byte stock = 10;\nbyte incoming = 20;\nstock += incoming;\nstock++;\nvar label = \"items\";\nbyte total = stock + incoming;\nString report = label + \": \" + total;\nSystem.out.println(report);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["4 5 9 5 3 6","3 5 8 5 3 6","3 5 8 4 3 6","3 5 8 5 4 8"],"correct":1,"explanation":"Postfix uses the old value and then changes the variable; prefix changes it first. retries goes 3 → 4 → 5 → 4 → 3, then doubles to 6.","code":"int retries = 3;\nint first = retries++;\nint second = ++retries;\nint sum = first + second;\nint last = retries--;\nint after = --retries;\nretries *= 2;\nSystem.out.println(first + \" \" + second + \" \" + sum + \" \" + last + \" \" + after + \" \" + retries);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this runs?","options":["It prints 4 null 4","It prints 4 0 4","It throws NullPointerException before printing anything","It throws NullPointerException after printing 4 null"],"correct":3,"explanation":"A missing key gives null, which prints fine. Unboxing that null into an int for the += throws NullPointerException.","code":"Map<String, Integer> stock = new HashMap<>();\nstock.put(\"pen\", 4);\nInteger pens = stock.get(\"pen\");\nInteger cups = stock.get(\"cup\");\nSystem.out.print(pens + \" \" + cups + \" \");\nint total = pens;\ntotal += cups;\nSystem.out.println(total);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"A discount is computed as double discount = price * (discountPct / 100); with int discountPct = 15. Why is the discount always 0?","options":["price is a double, so the multiplication truncates","The parentheses make Java round 0.15 down to 0","discountPct / 100 is integer division, which gives 0","A double can't hold the result of an int expression"],"correct":2,"explanation":"Both operands of / are ints, so 15 / 100 truncates to 0 before the multiplication. Write discountPct / 100.0 instead."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"A batch job counts processed rows in an int, and after about 2.1 billion rows the count turns negative. What's the right fix?","options":["Declare the counter as a long instead of an int","Catch the ArithmeticException thrown on overflow","Cast the counter to int again after each increment","Switch to a short, which wraps around more slowly"],"correct":0,"explanation":"int overflow never throws; it wraps silently past 2,147,483,647. A long has room for far larger counts."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"Which statement about Java variables is false?","options":["A float literal needs an f suffix, such as 0.5f","Adding two byte values gives a result of type int","Casting 9.99 to int gives 9, not 10","A local int variable starts at 0 if you don't assign it"],"correct":3,"explanation":"Only fields get default values. Reading an unassigned local variable is a compile error."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"Code compares a request's status with status == \"ACTIVE\". It passes unit tests that use literals but fails in production. Why?","options":["== ignores case, so \"active\" and \"ACTIVE\" clash in production","== compares references; the request's String is a different object","Strings read from requests are mutable, so their content changes","== only works for Strings shorter than a fixed pooled length"],"correct":1,"explanation":"Identical literals are pooled, so == happens to be true in tests. A String built at runtime is a separate object; use equals()."},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What does this print?","options":["WR","W","WR-","DWR"],"correct":0,"explanation":"Execution starts at the matching case and falls through the next case until break. ADMIN's code above it never runs.","code":"String role = \"EDITOR\";\nString perms = \"\";\nswitch (role) {\n    case \"ADMIN\":\n        perms += \"D\";\n    case \"EDITOR\":\n        perms += \"W\";\n    case \"VIEWER\":\n        perms += \"R\";\n        break;\n    default:\n        perms += \"-\";\n}\nSystem.out.println(perms);"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What does this print?","options":["client-missing 3","client 0","client-missing 0","client 3"],"correct":2,"explanation":"404 / 100 is 4, so the block case runs and yields \"client-missing\". Arrow cases never fall through, and that kind matches neither listed label, so retry comes from default.","code":"int code = 404;\nString kind = switch (code / 100) {\n    case 2 -> \"ok\";\n    case 4 -> {\n        String base = \"client\";\n        yield code == 404 ? base + \"-missing\" : base;\n    }\n    case 5 -> \"server\";\n    default -> \"other\";\n};\nint retry = switch (kind) {\n    case \"server\", \"other\" -> 3;\n    default -> 0;\n};\nSystem.out.println(kind + \" \" + retry);"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What does this print?","options":["21 31 32","21 31","21","12 21 31"],"correct":1,"explanation":"For i = 1 the first check jumps straight to the next i. For i = 2 only j = 1 is added. For i = 3, j = 1 is added, then 3 + 2 == 5 leaves both loops.","code":"String out = \"\";\nouter:\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (j == i) {\n            continue outer;\n        }\n        if (i + j == 5) {\n            break outer;\n        }\n        out += i + \"\" + j + \" \";\n    }\n}\nSystem.out.println(out.trim());"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What does this print?","options":["PUBLISHED 3 DRAFT PUBLISHED","REVIEW 1 REVIEW ARCHIVED","PUBLISHED 2 DRAFT PUBLISHED","PUBLISHED 2 REVIEW ARCHIVED"],"correct":2,"explanation":"ordinal() is zero-based in declaration order, so REVIEW is 1 and the next constant is PUBLISHED (2). DRAFT (0) and PUBLISHED (2) have even ordinals.","code":"enum Stage {\n    DRAFT, REVIEW, PUBLISHED, ARCHIVED\n}\nStage s = Stage.valueOf(\"REVIEW\");\nStage next = Stage.values()[s.ordinal() + 1];\nString out = next.name() + \" \" + next.ordinal();\nfor (Stage st : Stage.values()) {\n    if (st.ordinal() % 2 == 0) {\n        out += \" \" + st;\n    }\n}\nSystem.out.println(out);"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What happens when this runs?","options":["It throws IllegalArgumentException after printing 1 2","It prints 1 2 1 3","It prints 1 2 3","It throws NullPointerException after printing 1 2"],"correct":0,"explanation":"valueOf is case-sensitive. \"paid\" matches no constant, so it throws IllegalArgumentException on the third input.","code":"enum Status {\n    PENDING, PAID, SHIPPED\n}\nString[] inputs = {\"PAID\", \"SHIPPED\", \"paid\"};\nint count = 0;\nfor (String in : inputs) {\n    Status st = Status.valueOf(in);\n    System.out.print(st.ordinal() + \" \");\n    count++;\n}\nSystem.out.println(count);"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What does this print?","options":["110","55","81","111"],"correct":3,"explanation":"Each constant carries its own price. FREE adds 1, PRO adds 30 and TEAM adds 80. The switch covers every constant, so no default is needed.","code":"enum Plan {\n    FREE(0), PRO(15), TEAM(40);\n    private final int price;\n    Plan(int price) {\n        this.price = price;\n    }\n    int getPrice() {\n        return price;\n    }\n}\nint total = 0;\nfor (Plan p : Plan.values()) {\n    total += switch (p) {\n        case FREE -> 1;\n        case PRO, TEAM -> p.getPrice() * 2;\n    };\n}\nSystem.out.println(total);"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What happens when this runs?","options":["It prints alpha other other","It throws NullPointerException and prints nothing","It prints alpha other","It throws NullPointerException after printing alpha other"],"correct":1,"explanation":"Switching on a null String throws NullPointerException; default doesn't catch null. The println comes after the loop, so nothing is printed.","code":"String[] codes = {\"A\", \"B\", null};\nString out = \"\";\nfor (String c : codes) {\n    switch (c) {\n        case \"A\":\n            out += \"alpha \";\n            break;\n        default:\n            out += \"other \";\n    }\n}\nSystem.out.println(out);"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What does this print?","options":["Co Co Ce Fe","Ao Co Ce Fe","Co Co Ce Fo","Ce Ce Co Fo"],"correct":0,"explanation":"else-if chains stop at the first true branch. s >= 70 is checked first, so 95 never reaches the s >= 90 branch. The ternary adds e for even scores.","code":"int[] scores = {95, 85, 72, 40};\nString out = \"\";\nfor (int s : scores) {\n    String grade;\n    if (s >= 70) {\n        grade = \"C\";\n    } else if (s >= 90) {\n        grade = \"A\";\n    } else {\n        grade = \"F\";\n    }\n    out += grade + (s % 2 == 0 ? \"e\" : \"o\") + \" \";\n}\nSystem.out.println(out.trim());"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What does this print?","options":["12 5","8 4","8 5","20 6"],"correct":2,"explanation":"i takes 0, 2, 4, 6, 8. passes counts each start of the body (5). 4 is skipped by continue and 8 triggers break before it's added, so sum is 0 + 2 + 6.","code":"int sum = 0;\nint passes = 0;\nfor (int i = 0; i <= 10; i += 2) {\n    passes++;\n    if (i == 4) {\n        continue;\n    }\n    if (i > 7) {\n        break;\n    }\n    sum += i;\n}\nSystem.out.println(sum + \" \" + passes);"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What does this print?","options":["GYRG false","GYRG true","GRYG true","GYR true"],"correct":1,"explanation":"The loop logs G, Y, R, G and moves on after each one, so after four passes current is YELLOW again. Enum constants are single instances, so == is safe.","code":"enum Light {\n    RED, YELLOW, GREEN\n}\nLight current = Light.GREEN;\nString log = \"\";\nfor (int i = 0; i < 4; i++) {\n    log += current.name().charAt(0);\n    current = switch (current) {\n        case RED -> Light.GREEN;\n        case GREEN -> Light.YELLOW;\n        case YELLOW -> Light.RED;\n    };\n}\nSystem.out.println(log + \" \" + (current == Light.YELLOW));"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What happens when this code is compiled and run?","options":["It prints Weekday and then work","It prints Weekday and then rest","It throws an exception, since 3 has no break","Compile error: not every int value is handled"],"correct":3,"explanation":"A switch expression must be exhaustive. An int has far more values than 1 to 7, so it needs a default case.","code":"int day = 3;\nString type = switch (day) {\n    case 1, 2, 3, 4, 5 -> \"Weekday\";\n    case 6, 7 -> \"Weekend\";\n};\nString note = type.equals(\"Weekday\") ? \"work\" : \"rest\";\nSystem.out.println(type);\nSystem.out.println(note);"},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"A table stores Status.ordinal(). Later someone inserts ON_HOLD between PENDING and PAID in the enum. What happens to existing rows?","options":["Nothing, because ordinals are fixed when first saved","Every row fails to load with IllegalArgumentException","Rows saved as PAID (1) are now read back as ON_HOLD","The enum won't compile until the old ordinals are listed"],"correct":2,"explanation":"ordinal() is the position in declaration order, so inserting a constant shifts every later ordinal. Store name() instead."},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"Which statement about switch expressions is false?","options":["yield returns a value from a case written as a block","Several labels can share one case, as in case 6, 7 ->","The switch must handle every possible value of the selector","Arrow cases fall through to the next case unless you add break"],"correct":3,"explanation":"Arrow cases never fall through. Fall-through is a feature of the classic colon-style switch."},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"A client retries an API call: it must always try once, then repeat while the call fails and fewer than 3 attempts were made. Which loop fits best?","options":["A while loop, since it checks the condition before each pass","A do-while loop, since it checks the condition after the body","An enhanced for loop over a list holding three attempts","A for loop with continue after the first successful call"],"correct":1,"explanation":"do-while always runs its body once and then decides whether to repeat, which matches \"try once, then retry while needed\"."},
    {"topic":"control-flow-and-enums","subject":"java-engineer","section":"Control Flow & Enums","question":"What happens when this code is compiled and run with Java 21?","options":["It prints paid none 2","It prints paid 0 2","It throws NullPointerException and prints nothing","Compile error: the case must be written as PAID"],"correct":0,"explanation":"Since Java 21 a switch can handle null with case null instead of throwing, and the qualified case Status.PAID is allowed. SHIPPED reaches default, and its ordinal is 2.","code":"enum Status {\n    PENDING, PAID, SHIPPED\n}\nStatus[] batch = {Status.PAID, null, Status.SHIPPED};\nString out = \"\";\nfor (Status s : batch) {\n    out += switch (s) {\n        case null -> \"none \";\n        case Status.PAID -> \"paid \";\n        default -> s.ordinal() + \" \";\n    };\n}\nSystem.out.println(out.trim());"},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"What does this print?","options":["S B I C B I C","S I B C I B C","S B I C S B I C","B S I C B I C"],"correct":0,"explanation":"The static block runs once, when the class is first loaded. For each object the superclass constructor runs first, then the instance block, then the rest of the constructor body.","code":"class BasePage {\n    BasePage() {\n        System.out.print(\"B \");\n    }\n}\nclass LoginPage extends BasePage {\n    static {\n        System.out.print(\"S \");\n    }\n    {\n        System.out.print(\"I \");\n    }\n    LoginPage() {\n        System.out.print(\"C \");\n    }\n}\nnew LoginPage();\nnew LoginPage();"},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"What does this print?","options":["012 STUDENT 2 ADMIN","210 STUDENT 2 ADMIN","210 guest@qa.io 2 ADMIN","210 STUDENT 210 ADMIN"],"correct":1,"explanation":"this(...) runs the other constructor first, so the innermost body finishes first: 2, then 1, then 0. The two-argument call skips the chain entirely.","code":"class User {\n    String trace = \"\";\n    String role;\n    User() {\n        this(\"guest@qa.io\");\n        trace += \"0\";\n    }\n    User(String email) {\n        this(email, \"STUDENT\");\n        trace += \"1\";\n    }\n    User(String email, String role) {\n        this.role = role;\n        trace += \"2\";\n    }\n}\nUser a = new User();\nUser b = new User(\"ana@qa.io\", \"ADMIN\");\nSystem.out.println(a.trace + \" \" + a.role + \" \" + b.trace + \" \" + b.role);"},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"What does this print?","options":["/search 30 true","null 30 true","null 0 false","Compile error: a constructor can't be void"],"correct":2,"explanation":"With a return type, SearchPage() is just a method, not a constructor. new uses the compiler's default constructor, so the fields keep their defaults.","code":"class SearchPage {\n    String url;\n    int timeout;\n    boolean ready;\n    public void SearchPage() {\n        url = \"/search\";\n        timeout = 30;\n        ready = true;\n    }\n}\nSearchPage page = new SearchPage();\nSystem.out.println(page.url + \" \" + page.timeout + \" \" + page.ready);"},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"What does this print?","options":["1 2 3 3","1 2 11 2","1 2 3 10","1 2 11 11"],"correct":3,"explanation":"created is static, so there is one copy shared by every Driver. Setting it through a changes it for all objects, and the next constructor continues from 10.","code":"class Driver {\n    static int created = 0;\n    int id;\n    String name;\n    Driver(String name) {\n        created++;\n        id = created;\n        this.name = name;\n    }\n}\nDriver a = new Driver(\"chrome\");\nDriver b = new Driver(\"firefox\");\na.created = 10;\nDriver c = new Driver(\"edge\");\nSystem.out.println(a.id + \" \" + b.id + \" \" + c.id + \" \" + b.created);"},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"What happens when this code is compiled and run?","options":["It prints https://qa.local x2","It prints https://qa.local x0","Compile error: retries isn't set in every constructor","Compile error: a final field needs a value where declared"],"correct":2,"explanation":"A final field must be assigned exactly once by the end of every constructor. The one-argument constructor never sets retries, so the class doesn't compile.","code":"class ApiClient {\n    private final String baseUrl;\n    private final int retries;\n    ApiClient(String baseUrl) {\n        this.baseUrl = baseUrl;\n    }\n    ApiClient(String baseUrl, int retries) {\n        this.baseUrl = baseUrl;\n        this.retries = retries;\n    }\n    String info() {\n        return baseUrl + \" x\" + retries;\n    }\n}\nSystem.out.println(new ApiClient(\"https://qa.local\", 2).info());"},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"What happens when this code is compiled and run?","options":["It prints admin STUDENT","It prints admin null","It throws NullPointerException after printing admin","Compile error: Admin() has no User() to call"],"correct":3,"explanation":"Admin() implicitly starts with super(), but User only has User(String). Because User declares a constructor, no default one exists, so Admin must call super(email) itself.","code":"class User {\n    private String email;\n    private String role = \"STUDENT\";\n    User(String email) {\n        this.email = email;\n    }\n    String role() {\n        return role;\n    }\n}\nclass Admin extends User {\n    Admin() {\n        System.out.print(\"admin \");\n    }\n}\nSystem.out.println(new Admin().role());"},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"What does this print?","options":["chrome@20","null@20","chrome@1","null@1"],"correct":1,"explanation":"Inside the constructor the parameters hide the fields, so driver = driver and waitSeconds = 1 only change parameters. Only the line using this. sets a field.","code":"class LoginPage {\n    private String driver;\n    private int waitSeconds = 5;\n    LoginPage(String driver, int waitSeconds) {\n        driver = driver;\n        this.waitSeconds = waitSeconds * 2;\n        waitSeconds = 1;\n    }\n    String open() {\n        return driver + \"@\" + waitSeconds;\n    }\n}\nSystem.out.println(new LoginPage(\"chrome\", 10).open());"},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"What does this print?","options":["base>/cartnull0 3","base!0>/cart 3","base>/cart!0 3","base>/cart!3 3"],"correct":2,"explanation":"The superclass constructor runs first, then CartPage's field initialisers (suffix is set), then the rest of its body. items is still 0 when it's appended.","code":"class BasePage {\n    protected String trace = \"base\";\n    BasePage(String url) {\n        trace += \">\" + url;\n    }\n}\nclass CartPage extends BasePage {\n    private String suffix = \"!\";\n    private int items;\n    CartPage() {\n        super(\"/cart\");\n        trace += suffix + items;\n        items = 3;\n    }\n    int items() {\n        return items;\n    }\n}\nCartPage page = new CartPage();\nSystem.out.println(page.trace + \" \" + page.items());"},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"A test framework creates step classes by reflection through their no-arg constructor. After someone adds StepData(String env), every test fails. What's the right fix?","options":["Also declare StepData() explicitly, for example calling this(\"qa\")","Give the new constructor's env parameter a default value of \"qa\"","Call super() as the first line of the StepData(String env) body","Mark StepData abstract so the default constructor comes back"],"correct":0,"explanation":"Writing any constructor stops the compiler from adding the default one, so the no-arg constructor has to be written by hand. Java has no default parameter values."},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"Which statement about constructors is false?","options":["this(...) must be the first statement in a constructor","A subclass inherits its parent's constructors, like methods","A constructor declares no return type, not even void","Without an explicit super(...), the compiler inserts super()"],"correct":1,"explanation":"Constructors are not inherited. A subclass must declare its own and call a parent constructor first, explicitly or implicitly."},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"User has three constructors, and each one sets role = \"STUDENT\" itself. The default changes to \"GUEST\" and one constructor is missed. Which design keeps the default in one place?","options":["Have the shorter constructors call this(...) on the full one","Make role a public field that each test overwrites after new","Add a fourth constructor that only sets role to \"GUEST\"","Make role static so that every constructor shares one value"],"correct":0,"explanation":"Chaining with this(...) puts each default in exactly one constructor, so changing it is a one-line edit."},
    {"topic":"classes-and-constructors","section":"Classes and Constructors","question":"TestConfig has a static block that reads a properties file. A suite creates 50 TestConfig objects. How often is the file read?","options":["50 times, once at the start of every constructor call","Once, when the class is first loaded, before the first object","Once, when the last TestConfig object is created","50 times, after each constructor body has finished"],"correct":1,"explanation":"Static fields and static blocks run once, when the class is first loaded. Each new object only runs the instance initialisers and constructor."},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What does this print?","options":["GOOD DAY, DR. LEE!","HELLO, DR. LEE!","Good day, Dr. Lee!","GOOD DAY, Dr. Lee!"],"correct":0,"explanation":"shout() is inherited, but its call to greet() runs Formal's override. The whole greeting is then upper-cased.","code":"interface Greeter {\n    String name();\n    default String greet() {\n        return \"Hello, \" + name();\n    }\n    default String shout() {\n        return greet().toUpperCase() + \"!\";\n    }\n}\nclass Formal implements Greeter {\n    public String name() {\n        return \"Dr. Lee\";\n    }\n    @Override\n    public String greet() {\n        return \"Good day, \" + name();\n    }\n}\nSystem.out.println(new Formal().shout());"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What does this print?","options":["log+audit","log","audit+log","Compile error: tag() is ambiguous"],"correct":2,"explanation":"The class resolves the conflict by overriding tag(). InterfaceName.super.tag() calls each interface's version in the order written.","code":"interface Logger {\n    default String tag() {\n        return \"log\";\n    }\n}\ninterface Auditor {\n    default String tag() {\n        return \"audit\";\n    }\n}\nclass Service implements Logger, Auditor {\n    @Override\n    public String tag() {\n        return Auditor.super.tag() + \"+\" + Logger.super.tag();\n    }\n}\nSystem.out.println(new Service().tag());"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What happens when this code is compiled and run?","options":["It prints wifi, as Wifi is listed first after implements","Compile error: Router must override connect()","It prints cable, as the last interface listed wins","It throws an exception when connect() is called"],"correct":1,"explanation":"Two interfaces give the same default method, so the class won't compile until it overrides connect() itself.","code":"interface Wifi {\n    default String connect() {\n        return \"wifi\";\n    }\n}\ninterface Cable {\n    default String connect() {\n        return \"cable\";\n    }\n}\nclass Router implements Wifi, Cable {\n    public String name() {\n        return \"router\";\n    }\n}\nSystem.out.println(new Router().connect());"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What does this print?","options":["interface interface","interface base","Compile error: name() is inherited twice","base base"],"correct":3,"explanation":"A method from a class, including a superclass, always wins over an interface default, whatever the variable's declared type.","code":"interface Named {\n    default String name() {\n        return \"interface\";\n    }\n}\nclass Base {\n    public String name() {\n        return \"base\";\n    }\n}\nclass Item extends Base implements Named {\n}\nNamed n = new Item();\nSystem.out.println(n.name() + \" \" + new Item().name());"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What does this print?","options":["...","...woof","woof","Compile error: sound() conflicts"],"correct":2,"explanation":"When one interface extends another, the more specific one's default wins, so there's no conflict to resolve.","code":"interface Animal {\n    default String sound() {\n        return \"...\";\n    }\n}\ninterface Dog extends Animal {\n    @Override\n    default String sound() {\n        return \"woof\";\n    }\n}\nclass Puppy implements Animal, Dog {\n}\nAnimal a = new Puppy();\nSystem.out.println(a.sound());"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What does this print?","options":["9 6 3","15 6 3","9 4 3","9 6 5"],"correct":0,"explanation":"MAX is an implicitly static final constant, visible in the implementing class. clamp is called on the interface name: 5 becomes 3, and 2 stays 2.","code":"interface Limits {\n    int MAX = 3;\n    static int clamp(int v) {\n        return Math.min(v, MAX);\n    }\n}\nclass Upload implements Limits {\n    int size(int requested) {\n        return Limits.clamp(requested) * MAX;\n    }\n}\nUpload u = new Upload();\nSystem.out.println(u.size(5) + \" \" + u.size(2) + \" \" + Limits.MAX);"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What happens when this code is compiled and run?","options":["It prints false, from the notEmpty() lambda","It prints true, as EmailValidator overrides it","It throws NullPointerException at isValid","Compile error: notEmpty() isn't inherited"],"correct":3,"explanation":"Static interface methods belong to the interface and aren't inherited, so they must be called as Validator.notEmpty().","code":"interface Validator {\n    boolean isValid(String s);\n    static Validator notEmpty() {\n        return s -> s != null && !s.isEmpty();\n    }\n}\nclass EmailValidator implements Validator {\n    @Override\n    public boolean isValid(String s) {\n        return s.contains(\"@\");\n    }\n}\nValidator v = EmailValidator.notEmpty();\nSystem.out.println(v.isValid(\"\"));"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What does this print?","options":["false true false","false false true","true false true","false true true"],"correct":1,"explanation":"check means \"not empty and not shorter than 4\". Only \"abcd\" passes both. Rule is still a functional interface, since default methods don't count.","code":"interface Rule {\n    boolean test(String s);\n    default Rule and(Rule other) {\n        return s -> test(s) && other.test(s);\n    }\n    default Rule negate() {\n        return s -> !test(s);\n    }\n}\nRule notEmpty = s -> !s.isEmpty();\nRule shortText = s -> s.length() < 4;\nRule check = notEmpty.and(shortText.negate());\nString out = \"\";\nfor (String s : List.of(\"\", \"abc\", \"abcd\")) {\n    out += check.test(s) + \" \";\n}\nSystem.out.println(out.trim());"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What does this print?","options":["8 none abab","8 java abab","4 none abab","8 none ab2"],"correct":0,"explanation":"\"java\" has length 4, which doubles to 8. 4 > 4 is false, so the Supplier's value is used. The BiFunction repeats \"ab\" twice.","code":"Function<String, Integer> length = String::length;\nFunction<Integer, Integer> doubled = n -> n * 2;\nPredicate<String> isLong = s -> length.apply(s) > 4;\nSupplier<String> fallback = () -> \"none\";\nBiFunction<String, Integer, String> repeat = (s, n) -> s.repeat(n);\nString word = \"java\";\nString result = isLong.test(word) ? word : fallback.get();\nSystem.out.println(doubled.apply(length.apply(word)) + \" \" + result + \" \" + repeat.apply(\"ab\", 2));"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What does this print?","options":["$<30> <40>","<$3> <4>","<$30> <40>","<$30> 40"],"correct":2,"explanation":"The lambda implements the single abstract method raw(). Both defaults share the private wrap() helper around raw's result.","code":"interface Formatter {\n    String raw(int v);\n    default String money(int v) {\n        return wrap(\"$\" + raw(v));\n    }\n    default String plain(int v) {\n        return wrap(raw(v));\n    }\n    private String wrap(String s) {\n        return \"<\" + s + \">\";\n    }\n}\nFormatter f = v -> String.valueOf(v * 10);\nSystem.out.println(f.money(3) + \" \" + f.plain(4));"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What does this print?","options":["519 2","24 2","24 0","5 19 2"],"correct":1,"explanation":"mix is max plus 10, so r2 is 19. The ints are added (24) before the String appears. Each then(1) adds 1 to the result, giving 2.","code":"@FunctionalInterface\ninterface Calculator {\n    int apply(int a, int b);\n    default Calculator then(int extra) {\n        return (a, b) -> apply(a, b) + extra;\n    }\n}\nCalculator add = (a, b) -> a + b;\nCalculator max = Math::max;\nCalculator mix = max.then(10);\nint r1 = add.apply(2, 3);\nint r2 = mix.apply(4, 9);\nSystem.out.println(r1 + r2 + \" \" + add.then(1).then(1).apply(0, 0));"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"What does this print?","options":["45.0 40.0","40.0 40.0","45.0 45.0","40.0 45.0"],"correct":3,"explanation":"andThen applies this discount first, then next. Halving then subtracting 10 gives 40.0; subtracting 10 then halving gives 45.0.","code":"interface Discount {\n    double apply(double price);\n    default Discount andThen(Discount next) {\n        return p -> next.apply(apply(p));\n    }\n}\nclass Percent implements Discount {\n    private final double pct;\n    Percent(double pct) {\n        this.pct = pct;\n    }\n    @Override\n    public double apply(double price) {\n        return price * (1 - pct);\n    }\n}\nDiscount minus10 = p -> p - 10;\nDiscount combo = new Percent(0.5).andThen(minus10);\nSystem.out.println(combo.apply(100) + \" \" + minus10.andThen(new Percent(0.5)).apply(100));"},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"Which statement about interfaces is false?","options":["An interface can declare instance fields, one copy per object","Interface fields are implicitly public static final","A class can implement several interfaces at once","An interface can extend other interfaces"],"correct":0,"explanation":"Interfaces can't have instance fields or constructors. Any field they declare is a constant."},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"Invoice, Employee and Product are unrelated classes that all need a \"can be exported\" capability. What fits best?","options":["An abstract Exportable class that each class extends","A final Exportable class that each class extends","A static export() method copied into every class","An Exportable interface that each class implements"],"correct":3,"explanation":"A capability shared by unrelated classes is an interface. A class can implement many interfaces but extend only one class."},
    {"topic":"interfaces-and-default-methods","subject":"java-engineer","section":"Interfaces and Default Methods","question":"Which of these can be implemented with a lambda?","options":["An interface with two abstract methods","An interface with one abstract method and two defaults","An abstract class with one abstract method","An interface with only default methods"],"correct":1,"explanation":"A lambda needs a functional interface: exactly one abstract method. Default and static methods don't count."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["sales-null-0 sales-EU-2024","report sales-EU-2024","sales-EU-2024 sales-EU-2024","sales-null-0 sales-null-0"],"correct":0,"explanation":"Report() calls the overridden title() before SalesReport's fields are initialized, so it sees null and 0. By the second call the fields are set.","code":"class Report {\n    Report() {\n        System.out.print(title() + \" \");\n    }\n    String title() {\n        return \"report\";\n    }\n}\nclass SalesReport extends Report {\n    private String region = \"EU\";\n    private int year = 2024;\n    @Override\n    String title() {\n        return \"sales-\" + region + \"-\" + year;\n    }\n}\nSalesReport r = new SalesReport();\nSystem.out.println(r.title());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["Integer Integer Object Object","long Integer Object long","long Integer Object Object","long long Object Object"],"correct":2,"explanation":"Overloads are picked at compile time, and widening int to long beats boxing to Integer. A double can't be narrowed to long without a cast, so 5.0 is boxed and goes to Object.","code":"class Printer {\n    String print(long x) {\n        return \"long\";\n    }\n    String print(Integer x) {\n        return \"Integer\";\n    }\n    String print(Object x) {\n        return \"Object\";\n    }\n}\nPrinter p = new Printer();\nint n = 5;\nInteger boxed = 5;\nSystem.out.println(p.print(n) + \" \" + p.print(boxed) + \" \" + p.print(\"5\") + \" \" + p.print(5.0));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["truck truck T:truck T","vehicle truck V:vehicle T","vehicle truck T:truck T","vehicle truck V:truck T"],"correct":1,"explanation":"Fields and static methods aren't overridden. v.type uses the declared type, and inside Vehicle's describe() both category() and type refer to Vehicle's members.","code":"class Vehicle {\n    String type = \"vehicle\";\n    static String category() {\n        return \"V\";\n    }\n    String describe() {\n        return category() + \":\" + type;\n    }\n}\nclass Truck extends Vehicle {\n    String type = \"truck\";\n    static String category() {\n        return \"T\";\n    }\n}\nVehicle v = new Truck();\nTruck t = new Truck();\nSystem.out.println(v.type + \" \" + t.type + \" \" + t.describe() + \" \" + Truck.category());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["true 2 false","true 1 true","false 2 false","true 1 false"],"correct":0,"explanation":"equals is overridden but hashCode isn't, so equal objects get different hash codes. The HashSet stores both copies and can't find a third equal one.","code":"class Sku {\n    final String code;\n    Sku(String code) {\n        this.code = code;\n    }\n    @Override\n    public boolean equals(Object o) {\n        return o instanceof Sku && ((Sku) o).code.equals(code);\n    }\n}\nSet<Sku> set = new HashSet<>();\nset.add(new Sku(\"A1\"));\nset.add(new Sku(\"A1\"));\nboolean same = new Sku(\"A1\").equals(new Sku(\"A1\"));\nSystem.out.println(same + \" \" + set.size() + \" \" + set.contains(new Sku(\"A1\")));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["PDF[base] [base]","[pdf+base] [base]","PDF[pdf+base] [pdf+base]","PDF[pdf+base] [base]"],"correct":3,"explanation":"super.header() runs Report's version, but its call to body() still dispatches on the real object, a PdfReport. A plain Report uses its own methods.","code":"class Report {\n    String header() {\n        return \"[\" + body() + \"]\";\n    }\n    String body() {\n        return \"base\";\n    }\n}\nclass PdfReport extends Report {\n    @Override\n    String body() {\n        return \"pdf+\" + super.body();\n    }\n    @Override\n    String header() {\n        return \"PDF\" + super.header();\n    }\n}\nReport r = new PdfReport();\nSystem.out.println(r.header() + \" \" + new Report().header());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["15.0 15.0","15.0 14.0","10.5 9.5","15 14"],"correct":1,"explanation":"charge() calls the fee() implemented in Card for both objects. Wallet's override runs for the second element and subtracts 1 from the parent's result.","code":"abstract class Payment {\n    abstract double fee(double amount);\n    double charge(double amount) {\n        return amount + fee(amount);\n    }\n}\nclass Card extends Payment {\n    @Override\n    double fee(double amount) {\n        return amount * 0.5;\n    }\n}\nclass Wallet extends Card {\n    @Override\n    double charge(double amount) {\n        return super.charge(amount) - 1;\n    }\n}\nPayment[] all = {new Card(), new Wallet()};\nSystem.out.println(all[0].charge(10) + \" \" + all[1].charge(10));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What happens when this code is compiled and run?","options":["It prints square, via dynamic dispatch","It prints shape, as the override isn't public","Compile error: the override has weaker access","It throws an exception when name() is called"],"correct":2,"explanation":"An override can't reduce visibility. The parent's method is public, so Square's version must be public too.","code":"class Shape {\n    public String name() {\n        return \"shape\";\n    }\n}\nclass Square extends Shape {\n    @Override\n    String name() {\n        return \"square\";\n    }\n}\nShape s = new Square();\nSystem.out.println(s.name());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["circle circle circle","shape circle shape","circle circle shape","shape circle circle"],"correct":1,"explanation":"Overloading is resolved at compile time from the declared type of the argument, not the object. s and (Shape) c are both declared as Shape.","code":"class Shape {\n}\nclass Circle extends Shape {\n}\nclass Renderer {\n    String draw(Shape s) {\n        return \"shape\";\n    }\n    String draw(Circle c) {\n        return \"circle\";\n    }\n}\nRenderer r = new Renderer();\nShape s = new Circle();\nCircle c = new Circle();\nSystem.out.println(r.draw(s) + \" \" + r.draw(c) + \" \" + r.draw((Shape) c));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Checkout code has a growing if/else on payment.getType() to decide how to pay. Which change lets you add a wallet type without touching checkout?","options":["Move the if/else into a static helper that checkout calls instead","Make every field public so checkout can read what it needs directly","Give each payment class its own pay() override and call payment.pay()","Add a new overload of checkout() for each payment class"],"correct":2,"explanation":"With overriding, the right pay() is picked at runtime from the actual object, so a new payment type only adds a class."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Which statement about overriding and overloading is false?","options":["The overload that runs is picked at runtime from the actual object","An override has the same signature as the parent method","@Override makes the compiler check that a method really overrides","Which override runs depends on the object, not the variable type"],"correct":0,"explanation":"Overloads are chosen at compile time from the declared argument types. Only overriding uses the runtime type."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"PdfReport and CsvReport share a title field, a constructor that sets it and formatting code. Only render() differs. What's the best design?","options":["An interface Report with a default render() method","Two unrelated classes, each with its own copy of the shared code","A final class Report that both of them extend","An abstract class Report holding the shared code and an abstract render()"],"correct":3,"explanation":"Shared state and constructor logic belong in an abstract class. Interfaces can't hold instance fields or constructors, and a final class can't be extended."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"A field must be usable by subclasses, even in another package, but not by unrelated classes in other packages. Which modifier fits?","options":["private","public","protected","no modifier (package-private)"],"correct":2,"explanation":"protected means same package plus subclasses. Package-private excludes subclasses in other packages, and private excludes all of them."},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What does this print?","options":["16 generics","8 generics","16 8","Compile error: len.get() needs a cast"],"correct":0,"explanation":"map declares its own type parameter R, inferred as Integer from String::length. get() then returns an Integer with no cast, and 8 * 2 is 16.","code":"class Box<T> {\n    private T value;\n    void set(T value) {\n        this.value = value;\n    }\n    T get() {\n        return value;\n    }\n    <R> Box<R> map(Function<T, R> fn) {\n        Box<R> out = new Box<>();\n        out.set(fn.apply(value));\n        return out;\n    }\n}\nBox<String> name = new Box<>();\nname.set(\"generics\");\nBox<Integer> len = name.map(String::length);\nSystem.out.println(len.get() * 2 + \" \" + name.get());"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What does this print?","options":["12 cherry banana","12 kiwi banana","12 kiwi fig","3 kiwi fig"],"correct":2,"explanation":"The bound lets max call compareTo on any Comparable type. Integers compare by value and Strings alphabetically, not by length.","code":"class Stats {\n    static <T extends Comparable<T>> T max(List<T> items) {\n        T best = items.get(0);\n        for (T item : items) {\n            if (item.compareTo(best) > 0) {\n                best = item;\n            }\n        }\n        return best;\n    }\n}\nString a = Stats.max(List.of(\"apple\", \"fig\", \"banana\"));\nString b = Stats.max(List.of(\"kiwi\", \"date\", \"cherry\"));\nInteger c = Stats.max(List.of(3, 12, 9));\nSystem.out.println(c + \" \" + b + \" \" + a);"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What happens when this code is compiled and run?","options":["It prints 3.5","Compile error: nums.add(0) isn't allowed","It prints 3","It throws UnsupportedOperationException"],"correct":1,"explanation":"With ? extends Number you can read items as Number, but you can't add, because the compiler doesn't know the exact element type.","code":"class Util {\n    static double total(List<? extends Number> nums) {\n        double t = 0;\n        for (Number n : nums) {\n            t += n.doubleValue();\n        }\n        nums.add(0);\n        return t;\n    }\n}\nSystem.out.println(Util.total(List.of(1, 2.5)));"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What does this print?","options":["[1, 4, 9] [1, 4]","[0.5, 1.0, 4.0, 9.0] [x, 1, 4]","Compile error: List<Object> isn't a List<? super Integer>","[0.5, 1, 4, 9] [x, 1, 4]"],"correct":3,"explanation":"? super Integer accepts a list of Integer or any supertype, such as Number or Object, and lets you add Integers. Existing items stay.","code":"class Util {\n    static void fill(List<? super Integer> out, int n) {\n        for (int i = 1; i <= n; i++) {\n            out.add(i * i);\n        }\n    }\n}\nList<Number> nums = new ArrayList<>();\nnums.add(0.5);\nUtil.fill(nums, 3);\nList<Object> objs = new ArrayList<>(List.of(\"x\"));\nUtil.fill(objs, 2);\nSystem.out.println(nums + \" \" + objs);"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What does this print?","options":["false false x1","true false x1","true true x1","false true x1"],"correct":2,"explanation":"Type arguments are erased after compiling, so at runtime a Box<String> and a Box<Integer> share one class, as do the two ArrayLists.","code":"class Box<T> {\n    T value;\n    Box(T value) {\n        this.value = value;\n    }\n}\nBox<String> a = new Box<>(\"x\");\nBox<Integer> b = new Box<>(1);\nList<String> l1 = new ArrayList<>();\nList<Integer> l2 = new ArrayList<>();\nSystem.out.println((a.getClass() == b.getClass()) + \" \" + (l1.getClass() == l2.getClass()) + \" \" + a.value + b.value);"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What happens when this runs?","options":["It throws ClassCastException and prints nothing","It prints ANA 42","Compile error: raw can't be assigned to a List<String>","It throws ClassCastException after printing ANA"],"correct":0,"explanation":"A raw type switches off type checking, so 42 sneaks in with only a warning. Reading it back as a String fails at runtime, before the println.","code":"List raw = new ArrayList();\nraw.add(\"ana\");\nraw.add(42);\nList<String> names = raw;\nString out = \"\";\nfor (int i = 0; i < names.size(); i++) {\n    out += names.get(i).toUpperCase() + \" \";\n}\nSystem.out.println(out);"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What does this print?","options":["7b[b, c]","7z[c, b]","0b[c, b]","7b[c, b]"],"correct":3,"explanation":"The compiler infers T from the arguments each time. The empty list falls back to 7, and pair returns its arguments swapped.","code":"class Lists {\n    static <T> T firstOrDefault(List<T> list, T fallback) {\n        return list.isEmpty() ? fallback : list.get(0);\n    }\n    static <T> List<T> pair(T a, T b) {\n        return List.of(b, a);\n    }\n}\nList<Integer> empty = List.of();\nInteger n = Lists.firstOrDefault(empty, 7);\nString s = Lists.firstOrDefault(List.of(\"b\", \"a\"), \"z\");\nList<String> p = Lists.pair(s, \"c\");\nSystem.out.println(n + s + p);"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What happens when this code is compiled and run?","options":["It prints 3.0 [1, 2, 2.5], as Double is a Number","Compile error: List<Integer> isn't a List<Number>","It throws ClassCastException at nums.add(2.5)","It prints 3.0 [1, 2], as nums is only a copy"],"correct":1,"explanation":"Generics are invariant: a List<Integer> can be viewed as List<? extends Number>, but never assigned to List<Number>.","code":"List<Integer> ints = new ArrayList<>(List.of(1, 2));\nList<? extends Number> view = ints;\ndouble sum = 0;\nfor (Number n : view) {\n    sum += n.doubleValue();\n}\nList<Number> nums = ints;\nnums.add(2.5);\nSystem.out.println(sum + \" \" + ints);"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What does this print?","options":["1 2 2","1 2 1","3 3 2","1 2 0"],"correct":0,"explanation":"Each object has its own items list, but there's only one static field shared by every Counter<T>, whatever T is.","code":"class Counter<T> {\n    static int created = 0;\n    private final List<T> items = new ArrayList<>();\n    Counter() {\n        created++;\n    }\n    void add(T item) {\n        items.add(item);\n    }\n    int size() {\n        return items.size();\n    }\n}\nCounter<String> a = new Counter<>();\nCounter<Integer> b = new Counter<>();\na.add(\"x\");\nb.add(1);\nb.add(2);\nSystem.out.println(a.size() + \" \" + b.size() + \" \" + Counter.created);"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What does this print?","options":["63age","60age3","60 age 3","Compile error: q.key needs a cast to int"],"correct":1,"explanation":"After swap, q.key is an Integer, so it unboxes for * 2 with no cast. 60 + \"age\" makes a String, and then 3 is concatenated.","code":"class Pair<K, V> {\n    final K key;\n    final V value;\n    Pair(K key, V value) {\n        this.key = key;\n        this.value = value;\n    }\n    Pair<V, K> swap() {\n        return new Pair<>(value, key);\n    }\n}\nPair<String, Integer> p = new Pair<>(\"age\", 30);\nPair<Integer, String> q = p.swap();\nint doubled = q.key * 2;\nSystem.out.println(doubled + q.value + p.key.length());"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What does this print?","options":["[b, a] [1, 3] []","[a, b] [3] []","[a, b] [1, 3] null","[a, b] [1, 3] []"],"correct":3,"explanation":"The TreeMap keeps keys sorted. computeIfAbsent reuses b's list for the second value, and getOrDefault returns the empty list for a missing key.","code":"class Index<K, V> {\n    private final Map<K, List<V>> map = new TreeMap<>();\n    void put(K key, V value) {\n        map.computeIfAbsent(key, k -> new ArrayList<>()).add(value);\n    }\n    List<V> get(K key) {\n        return map.getOrDefault(key, List.of());\n    }\n    Set<K> keys() {\n        return map.keySet();\n    }\n}\nIndex<String, Integer> idx = new Index<>();\nidx.put(\"b\", 1);\nidx.put(\"a\", 2);\nidx.put(\"b\", 3);\nSystem.out.println(idx.keys() + \" \" + idx.get(\"b\") + \" \" + idx.get(\"c\"));"},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"A utility copies every item from one list into another. Which signature follows PECS?","options":["<T> void copy(List<? super T> src, List<? extends T> dst)","<T> void copy(List<T> src, List<Object> dst)","<T> void copy(List<? extends T> src, List<? super T> dst)","<T> void copy(List<?> src, List<?> dst)"],"correct":2,"explanation":"The source produces items (extends), so you can read them as T. The destination consumes them (super), so you can add T values."},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"Why won't new T() compile inside a class Box<T>?","options":["T is erased at compile time, so the real type isn't known at runtime","T might be an interface, and interfaces have no constructors","Generic classes can't create any objects inside their methods","new needs a class with a no-arg constructor, and T has none"],"correct":0,"explanation":"After type erasure T becomes its bound (or Object), so there's no runtime type to construct."},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"Which statement about generics is false?","options":["Type arguments must be reference types, such as Integer","The diamond <> lets the compiler infer the type on the right","A raw List compiles with a warning but loses type checking","A List<Integer> can be passed where a List<Number> is expected"],"correct":3,"explanation":"Generics are invariant: List<Integer> is not a List<Number>, even though Integer is a Number. Use List<? extends Number>."},
    {"topic":"generics","subject":"java-engineer","section":"Generics","question":"What happens when this code is compiled and run with Java 21?","options":["It prints true true true true","It prints true true true false","Compile error: names instanceof List<String> isn't allowed","Compile error: obj instanceof List<String> isn't allowed"],"correct":3,"explanation":"Since Java 16, instanceof List<String> compiles when the compiler already knows the value is a List<String>. On a plain Object the type argument can't be checked after erasure, so only List<?> is allowed.","code":"List<String> names = new ArrayList<>(List.of(\"ana\"));\nList<Integer> ids = new ArrayList<>();\nObject obj = names;\nboolean b1 = names instanceof List<String>;\nboolean b2 = obj instanceof List<?>;\nboolean b3 = obj instanceof List<String>;\nboolean b4 = names.getClass() == ids.getClass();\nSystem.out.println(b1 + \" \" + b2 + \" \" + b3 + \" \" + b4);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["[apple, fig, pear] [pear, apple, fig] 8","[apple, fig, pear] [apple, fig, pear] 8","[apple, fig, pear] [pear, apple, fig] 4","[pear, apple, fig] [apple, fig, pear] 8"],"correct":0,"explanation":"TreeSet sorts and LinkedHashSet keeps first-insertion order; both drop the duplicate. getOrDefault lets the second \"pear\" add to the stored 4.","code":"List<String> raw = List.of(\"pear\", \"apple\", \"pear\", \"fig\");\nSet<String> sorted = new TreeSet<>(raw);\nSet<String> ordered = new LinkedHashSet<>(raw);\nMap<String, Integer> lengths = new HashMap<>();\nfor (String s : raw) {\n    lengths.put(s, lengths.getOrDefault(s, 0) + s.length());\n}\nSystem.out.println(sorted + \" \" + ordered + \" \" + lengths.get(\"pear\"));"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["125 4 2 2","125 3 2 2","100 3 2 2","125 3 1 3"],"correct":1,"explanation":"groupingBy makes one entry per region (3) and sums EU to 125. partitioningBy splits into true/false groups; 100 and 50 are >= 50.","code":"record Order(String region, int amount) {\n}\nList<Order> orders = List.of(\n    new Order(\"EU\", 100),\n    new Order(\"US\", 50),\n    new Order(\"EU\", 25),\n    new Order(\"APAC\", 40));\nMap<String, Integer> totals = orders.stream()\n    .collect(Collectors.groupingBy(Order::region, Collectors.summingInt(Order::amount)));\nMap<Boolean, Long> big = orders.stream()\n    .collect(Collectors.partitioningBy(o -> o.amount() >= 50, Collectors.counting()));\nSystem.out.println(totals.get(\"EU\") + \" \" + totals.size() + \" \" + big.get(true) + \" \" + big.get(false));"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It prints {hi=2, ok=1, yo=1} {hi=2, ok=2, yo=2}","It prints {hi=2, yo=1, ok=1} {hi=2, yo=2, ok=2}","It throws IllegalStateException before printing anything","It throws IllegalStateException after printing {hi=2, ok=1, yo=1}"],"correct":3,"explanation":"merge counts the words, and the TreeMap sorts the keys. toMap with no merge function throws IllegalStateException on the duplicate key \"hi\".","code":"List<String> words = List.of(\"hi\", \"yo\", \"hi\", \"ok\");\nMap<String, Integer> counts = new TreeMap<>();\nfor (String w : words) {\n    counts.merge(w, 1, Integer::sum);\n}\nSystem.out.print(counts + \" \");\nMap<String, Integer> lengths = words.stream()\n    .collect(Collectors.toMap(w -> w, String::length));\nSystem.out.println(lengths);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It prints [3, 5] [1, 3, 4], as remove(n) removes the 2","It prints [3, 5] [1, 2, 4], as remove(n) uses an index","It throws ConcurrentModificationException after printing [3, 5]","It throws ConcurrentModificationException before printing"],"correct":2,"explanation":"removeIf is the safe way to remove while filtering. Removing from the list inside a for-each loop over it throws ConcurrentModificationException.","code":"List<Integer> ids = new ArrayList<>(List.of(3, 8, 5, 10));\nids.removeIf(n -> n % 2 == 0);\nSystem.out.print(ids + \" \");\nList<Integer> more = new ArrayList<>(List.of(1, 2, 3, 4));\nfor (Integer n : more) {\n    if (n == 2) {\n        more.remove(n);\n    }\n}\nSystem.out.println(more);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It throws UnsupportedOperationException at frozen.set","It prints [z, b, c] [z, b, c, d] [w, y]","It throws UnsupportedOperationException at fixed.set","It throws UnsupportedOperationException at copy.add"],"correct":0,"explanation":"Arrays.asList is fixed-size but allows set(), and the ArrayList copy can grow. List.of is unmodifiable, so changing it throws.","code":"List<String> fixed = Arrays.asList(\"a\", \"b\", \"c\");\nfixed.set(0, \"z\");\nList<String> copy = new ArrayList<>(fixed);\ncopy.add(\"d\");\nList<String> frozen = List.of(\"x\", \"y\");\nfrozen.set(0, \"w\");\nString out = fixed + \" \" + copy + \" \" + frozen;\nSystem.out.println(out);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["al,ana,bo,kim none","kim,ana,bo none","ana,bo,kim none","al,ana,bo none"],"correct":3,"explanation":"After lower-casing, distinct leaves kim, ana, bo, al; sorted orders them and limit keeps three. No name is longer than 3, so the Optional is empty.","code":"List<String> names = List.of(\"kim\", \"Ana\", \"bo\", \"ana\", \"Kim\", \"al\");\nString result = names.stream()\n    .map(String::toLowerCase)\n    .distinct()\n    .sorted()\n    .limit(3)\n    .collect(Collectors.joining(\",\"));\nOptional<String> longest = names.stream()\n    .filter(n -> n.length() > 3)\n    .findFirst();\nSystem.out.println(result + \" \" + longest.orElse(\"none\"));"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It prints 24 19 2 2, as count() can run again","It throws IllegalStateException after printing 24 19 2","It prints 24 9 2 2, as reduce skips the identity","It throws IllegalStateException before printing"],"correct":1,"explanation":"reduce starts from its identity value, so the sum includes the 10. A stream can be consumed only once; the second count() throws.","code":"List<Integer> nums = List.of(2, 3, 4);\nint product = nums.stream().reduce(1, (a, b) -> a * b);\nint sum = nums.stream().reduce(10, Integer::sum);\nStream<Integer> evens = nums.stream().filter(n -> n % 2 == 0);\nlong count = evens.count();\nSystem.out.print(product + \" \" + sum + \" \" + count + \" \");\nlong again = evens.count();\nSystem.out.println(again);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["{dev=[Ben], ops=[Ana, Cy]} 5 0","{ops=[Ana, Cy], dev=[Ben]} 5 0","{dev=[Ben], ops=[Cy]} 5 0","{dev=[Ben], ops=[Ana, Cy]} 8 0"],"correct":0,"explanation":"computeIfAbsent creates each team's list once and reuses it; the TreeMap sorts the keys. Putting the same key again overwrites the value.","code":"Map<String, List<String>> teams = new TreeMap<>();\nString[][] people = {{\"ops\", \"Ana\"}, {\"dev\", \"Ben\"}, {\"ops\", \"Cy\"}};\nfor (String[] p : people) {\n    teams.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[1]);\n}\nMap<String, Integer> stock = new HashMap<>();\nstock.put(\"pen\", 3);\nstock.put(\"pen\", 5);\nSystem.out.println(teams + \" \" + stock.get(\"pen\") + \" \" + stock.getOrDefault(\"cup\", 0));"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"An import file has duplicate email addresses. You must drop the duplicates but keep the file's original order. Which collection fits?","options":["HashSet","LinkedHashSet","TreeSet","ArrayList"],"correct":1,"explanation":"LinkedHashSet rejects duplicates and keeps insertion order. HashSet has no guaranteed order, TreeSet sorts, and a List keeps duplicates."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"A leaderboard maps player name to score and must always print with names in alphabetical order. Which map fits?","options":["HashMap","LinkedHashMap","Map.of","TreeMap"],"correct":3,"explanation":"TreeMap keeps its keys sorted. LinkedHashMap keeps insertion order, HashMap has no order, and Map.of is unmodifiable."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"Which statement about collections is false?","options":["add() on a List.of list throws UnsupportedOperationException","Arrays.asList allows set() but not add() or remove()","List.of allows null elements as long as there are no duplicates","A HashMap allows one null key"],"correct":2,"explanation":"List.of, Set.of and Map.of don't allow null elements at all."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"Collectors.toMap(Order::customerId, o -> o) works in tests but throws IllegalStateException in production. What's the likely cause and fix?","options":["A customer has several orders; pass a merge function","The stream was reused; create a new stream for each collect","toMap needs a TreeMap; pass TreeMap::new as the supplier","An order is null; filter out nulls before calling collect"],"correct":0,"explanation":"toMap throws IllegalStateException on duplicate keys unless it's given a merge function to combine them."},
    {"topic":"streams-api","section":"Streams API","question":"What does this print?","options":["[3, 9] [p1, p3, p9]","[3, 9] [p1, p3, p9, x7, x8]","[3, 9] [p1, p3, p9, p27]","[1, 3] [p1, p3]"],"correct":0,"explanation":"Elements flow through one at a time, and limit stops the infinite stream once two have passed the filter. The second pipeline has no terminal operation, so its peek never runs.","code":"List<String> seen = new ArrayList<>();\nList<Integer> picked = Stream.iterate(1, n -> n * 3)\n    .peek(n -> seen.add(\"p\" + n))\n    .filter(n -> n > 2)\n    .limit(2)\n    .toList();\nStream.of(7, 8)\n    .peek(n -> seen.add(\"x\" + n))\n    .map(n -> n * 2);\nSystem.out.println(picked + \" \" + seen);"},
    {"topic":"streams-api","section":"Streams API","question":"What does this print?","options":["2 3 3","2 2 2","2 2 3","2 3 2"],"correct":2,"explanation":"After the filter only three failures are grouped, under two keys, and TIMEOUT counts 2. partitioningBy's false list holds the three results whose error isn't null.","code":"record Result(String test, String error) {\n}\nList<Result> results = List.of(\n    new Result(\"login\", \"TIMEOUT\"),\n    new Result(\"cart\", null),\n    new Result(\"search\", \"ASSERT\"),\n    new Result(\"checkout\", \"TIMEOUT\"),\n    new Result(\"profile\", null));\nMap<String, Long> byError = results.stream()\n    .filter(r -> r.error() != null)\n    .collect(Collectors.groupingBy(Result::error, Collectors.counting()));\nMap<Boolean, List<Result>> split = results.stream()\n    .collect(Collectors.partitioningBy(r -> r.error() == null));\nSystem.out.println(byError.get(\"TIMEOUT\") + \" \" + byError.size() + \" \" + split.get(false).size());"},
    {"topic":"streams-api","section":"Streams API","question":"What does this print?","options":["Belt|Hat|Shoes 110 35","Belt|Hat|Shoes 70 35","Shoes|Hat|Belt 70 35","It throws IllegalStateException on the second Shoes"],"correct":1,"explanation":"The third argument to toMap is a merge function, so the duplicate key keeps the lower price instead of throwing. Three entries remain: 35 + 15 + 20 is 70.","code":"List<String> visible = List.of(\"Shoes:40\", \"Hat:15\", \"Shoes:35\", \"Belt:20\");\nMap<String, Integer> lowest = visible.stream()\n    .map(s -> s.split(\":\"))\n    .collect(Collectors.toMap(p -> p[0], p -> Integer.parseInt(p[1]), Math::min));\nMap<String, Integer> sorted = new TreeMap<>(lowest);\nint total = lowest.values().stream().mapToInt(Integer::intValue).sum();\nString names = sorted.keySet().stream().collect(Collectors.joining(\"|\"));\nSystem.out.println(names + \" \" + total + \" \" + sorted.get(\"Shoes\"));"},
    {"topic":"streams-api","section":"Streams API","question":"What does this print?","options":["500 500 125.0 120 1","500 1500 125 120 1","500 1500 125.0 120 2","500 1500 125.0 120 1"],"correct":3,"explanation":"reduce starts from its identity, so 1000 is added to the sum. average() works in double (125.0), and only 200 is above it.","code":"List<Integer> times = List.of(120, 80, 200, 100);\nint total = times.stream().reduce(0, Integer::sum);\nint withBase = times.stream().reduce(1000, Integer::sum);\ndouble avg = times.stream().mapToInt(Integer::intValue).average().orElse(0);\nIntSummaryStatistics stats = times.stream().mapToInt(Integer::intValue).summaryStatistics();\nint range = stats.getMax() - stats.getMin();\nlong slow = times.stream().filter(t -> t > avg).count();\nSystem.out.println(total + \" \" + withBase + \" \" + avg + \" \" + range + \" \" + slow);"},
    {"topic":"streams-api","section":"Streams API","question":"What happens when this runs?","options":["It throws ConcurrentModificationException after printing [HOME, CART, HELP] [home, cart, help]","It prints [HOME, CART, HELP] [HOME, CART, HELP] [HOME, CART, HELP, HOME-2, HELP-2]","It prints [HOME, CART, HELP] [home, cart, help] [home, cart, help, home-2, help-2]","It throws ConcurrentModificationException after printing [HOME, CART, HELP] [HOME, CART, HELP]"],"correct":0,"explanation":"A stream never changes its source, so tabs keeps its lower-case items. Adding to the list while streaming over it throws ConcurrentModificationException.","code":"List<String> tabs = new ArrayList<>(List.of(\"home\", \"cart\", \"help\"));\nList<String> upper = tabs.stream()\n    .map(String::toUpperCase)\n    .toList();\nSystem.out.print(upper + \" \" + tabs + \" \");\ntabs.stream()\n    .filter(t -> t.startsWith(\"h\"))\n    .forEach(t -> tabs.add(t + \"-2\"));\nSystem.out.println(tabs);"},
    {"topic":"streams-api","section":"Streams API","question":"What does this print?","options":["[smoke, regression, auth] 2","[auth, regression, smoke] 2","[auth, regression, smoke, smoke] 2","[[smoke, regression], [smoke, auth], []] 3"],"correct":1,"explanation":"flatMap turns the three lists into one stream of tags, distinct drops the second smoke and sorted orders them. Only two lists are not empty.","code":"Map<String, List<String>> tagsByTest = new TreeMap<>();\ntagsByTest.put(\"login\", List.of(\"smoke\", \"auth\"));\ntagsByTest.put(\"cart\", List.of(\"smoke\", \"regression\"));\ntagsByTest.put(\"search\", List.of());\nList<String> tags = tagsByTest.values().stream()\n    .flatMap(List::stream)\n    .distinct()\n    .sorted()\n    .toList();\nlong tagged = tagsByTest.values().stream().filter(l -> !l.isEmpty()).count();\nSystem.out.println(tags + \" \" + tagged);"},
    {"topic":"streams-api","section":"Streams API","question":"What does this print?","options":["false [c1, c2, c3] false false","false [c1, c2] false false","false [c1, c2] false true","true [c1, c2, c3] false false"],"correct":1,"explanation":"allMatch short-circuits: 9 <= 7 fails at index 2, so index 3 is never checked. No price is 0, and 12 is over 10, so noneMatch is false.","code":"List<Integer> prices = List.of(5, 9, 7, 12);\nList<String> log = new ArrayList<>();\nboolean sorted = IntStream.range(1, prices.size())\n    .allMatch(i -> {\n        log.add(\"c\" + i);\n        return prices.get(i - 1) <= prices.get(i);\n    });\nboolean anyFree = prices.stream().anyMatch(p -> p == 0);\nboolean noneOver = prices.stream().noneMatch(p -> p > 10);\nSystem.out.println(sorted + \" \" + log + \" \" + anyFree + \" \" + noneOver);"},
    {"topic":"streams-api","section":"Streams API","question":"What does this print?","options":["ben none [m:ana, m:ben, m:cy]","ben null [m:ana, m:ben]","cy none [m:ana, m:ben, m:cy]","ben none [m:ana, m:ben]"],"correct":3,"explanation":"findFirst short-circuits, so cy is never mapped. An empty stream gives an empty Optional rather than null, and orElse supplies the fallback.","code":"List<String> log = new ArrayList<>();\nOptional<String> admin = Stream.of(\"ana:user\", \"ben:admin\", \"cy:admin\")\n    .map(s -> {\n        log.add(\"m:\" + s.split(\":\")[0]);\n        return s.split(\":\");\n    })\n    .filter(p -> p[1].equals(\"admin\"))\n    .map(p -> p[0])\n    .findFirst();\nOptional<String> guest = Stream.of(\"ana:user\").filter(s -> s.endsWith(\"guest\")).findFirst();\nSystem.out.println(admin.orElse(\"none\") + \" \" + guest.orElse(\"none\") + \" \" + log);"},
    {"topic":"streams-api","section":"Streams API","question":"A test runs results.parallelStream().forEach(r -> report.add(r)) with report a shared ArrayList. Some runs lose results or throw. What's the best fix?","options":["Collect the results with toList() instead of a shared list","Declare report as final so threads can't replace the list","Add peek() before forEach so elements arrive one by one","Call sorted() first so the threads take turns adding"],"correct":0,"explanation":"Parallel streams give wrong results or exceptions when threads change shared mutable state. Let the stream build the list with collect or toList."},
    {"topic":"streams-api","section":"Streams API","question":"A helper calls products.stream().peek(p -> log(p)).map(Product::name); and nothing is ever logged. Why?","options":["peek only runs in parallel streams, never in sequential ones","No terminal operation runs, so the lazy pipeline never executes","map throws away the side effects of every peek placed before it","The stream was already consumed when the products list was built"],"correct":1,"explanation":"Intermediate operations are lazy. Without a terminal operation such as toList or forEach, nothing flows through the pipeline."},
    {"topic":"streams-api","section":"Streams API","question":"Which statement about streams is false?","options":["A stream pipeline doesn't change its source collection","limit() can stop a pipeline over an infinite Stream.iterate","findFirst returns null when no element matches the filter","groupingBy with counting() gives a Map of key to Long count"],"correct":2,"explanation":"findFirst returns an Optional, which is empty when nothing matches, so callers use orElse or ifPresent instead of null checks."},
    {"topic":"streams-api","section":"Streams API","question":"A report needs passed and failed results as two lists, in a single pass over the results. Which terminal step fits?","options":["collect(Collectors.groupingBy(Result::passed, counting()))","collect(Collectors.partitioningBy(Result::passed))","collect(Collectors.toMap(Result::passed, r -> r))","filter(Result::passed).collect(Collectors.toList())"],"correct":1,"explanation":"partitioningBy splits into a Map<Boolean, List<Result>> in one pass. counting() gives numbers, toMap throws on the repeated true/false keys, and filter keeps only one side."},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"What does this print?","options":["[main, worker-2]","[worker-1, worker-2]","[worker-2, main]","[main, main]"],"correct":0,"explanation":"run() just calls the task on the current thread (main), so no new thread is created. start() runs it on worker-2, and join() waits for it.","code":"List<String> log = new ArrayList<>();\nRunnable task = () -> log.add(Thread.currentThread().getName());\nThread t1 = new Thread(task, \"worker-1\");\nThread t2 = new Thread(task, \"worker-2\");\nt1.run();\nt2.start();\nt2.join();\nSystem.out.println(log);"},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"What happens when this runs?","options":["It prints 1 11 12, as start() can run a thread again","It prints 1 1 2, as run() doesn't execute the task","It throws IllegalThreadStateException after printing 1 11","It throws IllegalThreadStateException after printing 1"],"correct":2,"explanation":"run() executes the task on the current thread, adding 10. A thread can be started only once, so the second t.start() throws.","code":"AtomicInteger runs = new AtomicInteger();\nThread t = new Thread(() -> runs.incrementAndGet());\nt.start();\nt.join();\nSystem.out.print(runs.get() + \" \");\nThread t2 = new Thread(() -> runs.addAndGet(10));\nt2.run();\nSystem.out.print(runs.get() + \" \");\nt.start();\nSystem.out.println(runs.get());"},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"What does this print?","options":["10000 10000","20000 20000","20000 10000","10000 20000"],"correct":1,"explanation":"Both counters are protected: the synchronized block lets one thread at a time increment, and incrementAndGet is atomic. join() waits for both threads.","code":"Object lock = new Object();\nint[] safe = {0};\nAtomicInteger atomic = new AtomicInteger();\nRunnable task = () -> {\n    for (int i = 0; i < 10_000; i++) {\n        synchronized (lock) {\n            safe[0]++;\n        }\n        atomic.incrementAndGet();\n    }\n};\nThread a = new Thread(task);\nThread b = new Thread(task);\na.start();\nb.start();\na.join();\nb.join();\nSystem.out.println(safe[0] + \" \" + atomic.get());"},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"What does this print?","options":["9 4 1","1 2 3","9 1 4","1 4 9"],"correct":3,"explanation":"The third task finishes first, but the loop calls get() on the futures in submission order, and get() blocks until each result is ready.","code":"ExecutorService pool = Executors.newFixedThreadPool(3);\nList<Future<Integer>> futures = new ArrayList<>();\nfor (int i = 1; i <= 3; i++) {\n    int n = i;\n    futures.add(pool.submit(() -> {\n        Thread.sleep(100 - n * 30);\n        return n * n;\n    }));\n}\nString out = \"\";\nfor (Future<Integer> f : futures) {\n    out += f.get() + \" \";\n}\npool.shutdown();\nSystem.out.println(out.trim());"},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"What does this print?","options":["Hi ana x3","HI ANA x3","Hi ANA x3","ANA x3"],"correct":2,"explanation":"Each thenApply transforms the previous step's result in order: upper-case first, then the prefix. allOf waits for both futures.","code":"CompletableFuture<String> user = CompletableFuture.supplyAsync(() -> \"ana\");\nCompletableFuture<String> greeting = user\n    .thenApply(name -> name.toUpperCase())\n    .thenApply(name -> \"Hi \" + name);\nCompletableFuture<Integer> size = CompletableFuture.supplyAsync(() -> 3);\nCompletableFuture.allOf(greeting, size).join();\nString msg = greeting.join() + \" x\" + size.join();\nSystem.out.println(msg);"},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"What does this print?","options":["3 2 2","1 1 2","3 2 5","5 5 2"],"correct":0,"explanation":"ConcurrentHashMap's merge is atomic per key, so no update is lost even with four threads. Waiting on every Future makes sure all tasks have run.","code":"Map<String, Integer> visits = new ConcurrentHashMap<>();\nExecutorService pool = Executors.newFixedThreadPool(4);\nList<Future<Integer>> jobs = new ArrayList<>();\nfor (String p : List.of(\"home\", \"cart\", \"home\", \"home\", \"cart\")) {\n    jobs.add(pool.submit(() -> visits.merge(p, 1, Integer::sum)));\n}\nfor (Future<Integer> job : jobs) {\n    job.get();\n}\npool.shutdown();\nSystem.out.println(visits.get(\"home\") + \" \" + visits.get(\"cart\") + \" \" + visits.size());"},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"What does this print?","options":["[a, other:true, b] true","[a, b, other:false] true","[a, other:false, b] false","[a, other:false, b] true"],"correct":3,"explanation":"While main holds the lock, the other thread's tryLock() fails at once instead of waiting. After the finally block releases it, main's tryLock() succeeds.","code":"Lock lock = new ReentrantLock();\nList<String> log = new ArrayList<>();\nlock.lock();\ntry {\n    log.add(\"a\");\n    Thread other = new Thread(() -> log.add(\"other:\" + lock.tryLock()));\n    other.start();\n    other.join();\n    log.add(\"b\");\n} finally {\n    lock.unlock();\n}\nSystem.out.println(log + \" \" + lock.tryLock());"},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"What does this print?","options":["null call [run]","run call [run]","void call [run]","null call []"],"correct":0,"explanation":"The first task is a Runnable, which has no return value, so its Future gives null. The second is a Callable returning \"call\". get() waits for both.","code":"ExecutorService pool = Executors.newFixedThreadPool(1);\nList<String> log = new ArrayList<>();\nFuture<?> a = pool.submit(() -> {\n    log.add(\"run\");\n});\nFuture<String> b = pool.submit(() -> \"call\");\nObject ra = a.get();\nString rb = b.get();\npool.shutdown();\nSystem.out.println(ra + \" \" + rb + \" \" + log);"},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"Two requests deposit into the same account at once, and one deposit sometimes disappears. Which fix is correct?","options":["Mark the balance field volatile so both writes are seen","Make deposit() synchronized so only one thread runs it at a time","Call Thread.sleep briefly inside deposit() to space out the writes","Run each deposit with run() instead of start() on its own thread"],"correct":1,"explanation":"balance += amount is read, add, write, so concurrent calls lose updates. synchronized makes the whole update run by one thread at a time; volatile only fixes visibility."},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"Which statement about threads and locks is false?","options":["wait() must be called inside a synchronized block","A synchronized static method locks on the Class object","join() waits for another thread to finish","Thread.sleep releases the locks the sleeping thread holds"],"correct":3,"explanation":"sleep keeps every lock the thread holds. wait() is the call that releases the lock."},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"transfer(from, to) locks from, then to. transfer(A, B) and transfer(B, A) run at the same time and both hang. Which fix works?","options":["Mark both account objects volatile","Replace synchronized with Thread.sleep between the two locks","Always lock the two accounts in one fixed order, such as by id","Call both transfers with run() instead of start()"],"correct":2,"explanation":"Each thread holds one lock and waits for the other: a deadlock. Acquiring locks in the same order everywhere makes the cycle impossible."},
    {"topic":"multithreading","subject":"java-engineer","section":"Concurrency & Threading","question":"A list of event listeners is read on every event but changed only at startup. Which collection suits it best?","options":["A CopyOnWriteArrayList","A plain ArrayList shared by every thread","A LinkedList wrapped in a synchronized block for reads","A ConcurrentHashMap keyed by index"],"correct":0,"explanation":"CopyOnWriteArrayList suits lists read far more often than written. A plain ArrayList isn't safe to share across threads."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
