import type { MasterPool } from "../types";

// Generated from existing master pools of the linked topics (plus new questions for sdet's own topics).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sdet",
  "domain": "java",
  "idPrefix": "sdet.m.java",
  "questions": [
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
      "options": [
        "Nothing",
        "An explicit cast, e.g. (int) value",
        "A wrapper class",
        "It's impossible"
      ],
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
      "options": [
        "Their characters",
        "Whether they are the same object reference",
        "Their lengths",
        "Their hash codes"
      ],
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
      "options": [
        "Returns 12",
        "Throws NumberFormatException",
        "Returns 0",
        "Returns null"
      ],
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
      "options": [
        "The switch exits",
        "Execution falls through into the next case",
        "A compile error",
        "The default case is skipped"
      ],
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
      "options": [
        "A List",
        "An array of the constants in declaration order",
        "A Set",
        "A Map"
      ],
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
      "options": [
        "No",
        "Yes — the constructor is implicitly private",
        "Only fields",
        "Only static methods"
      ],
      "correct": 1,
      "explanation": "e.g. enum Planet { EARTH(5.97e24); ... }",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "Is it safe to compare enum values with ==?",
      "options": [
        "No, always use equals",
        "Yes — each constant is a single instance",
        "Only in switch",
        "Only for ordinals"
      ],
      "correct": 1,
      "explanation": "== is null-safe and fast for enums.",
      "subject": "java-engineer"
    },
    {
      "topic": "control-flow-and-enums",
      "section": "Control Flow & Enums",
      "question": "In a switch expression, what does yield do?",
      "options": [
        "Pauses a thread",
        "Returns a value from a case block",
        "Breaks out of a loop",
        "Throws an exception"
      ],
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
      "options": [
        "Style",
        "&& short-circuits, so isActive() isn't called on null",
        "It's faster to compile",
        "It's required"
      ],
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
      "options": [
        "Always",
        "The parent has an accessible no-arg constructor",
        "The parent is final",
        "The child is abstract"
      ],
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
      "code": "class A { A() { System.out.print(\"A\"); } }\nclass B extends A { B() { System.out.print(\"B\"); } }\nnew B();"
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "Static blocks run?",
      "options": [
        "Per object",
        "Once when the class loads",
        "Never",
        "Per method call"
      ],
      "correct": 1,
      "explanation": "Class init."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "A private constructor prevents?",
      "options": [
        "Inheritance only",
        "Creating instances from outside the class",
        "Static methods",
        "Fields"
      ],
      "correct": 1,
      "explanation": "Controlled creation."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "A final field must be assigned?",
      "options": [
        "Never",
        "Exactly once by the end of construction",
        "In every method",
        "Only statically"
      ],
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
      "options": [
        "Required by Java",
        "Each page gets the driver it needs to interact with the browser",
        "Speed",
        "Static access"
      ],
      "correct": 1,
      "explanation": "Dependency."
    },
    {
      "topic": "classes-and-constructors",
      "section": "Classes and Constructors",
      "question": "Two constructors (int a) and (int b) in one class?",
      "options": [
        "Overloaded",
        "Compile error — duplicate signature",
        "Works",
        "Runtime error"
      ],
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
      "options": [
        "To replace abstract classes",
        "To add methods to interfaces without breaking existing implementations",
        "For performance",
        "To allow fields"
      ],
      "correct": 1,
      "explanation": "e.g. Collection.stream() was added this way.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "A class implements A and B, which both define default void hello(). What must it do?",
      "options": [
        "Nothing",
        "Override hello() to resolve the conflict",
        "Extend one of them",
        "Mark hello() static"
      ],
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
      "options": [
        "Instance fields",
        "public static final constants",
        "private variables",
        "Not allowed"
      ],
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
      "options": [
        "It has default methods",
        "It has exactly one abstract method",
        "It has no methods",
        "It's annotated @Override"
      ],
      "correct": 1,
      "explanation": "Lambdas can implement it.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "What does @FunctionalInterface do?",
      "options": [
        "Makes it faster",
        "Makes the compiler check there is exactly one abstract method",
        "Generates a lambda",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "It's optional but documents intent.",
      "subject": "java-engineer"
    },
    {
      "topic": "interfaces-and-default-methods",
      "section": "Interfaces and Default Methods",
      "question": "What are private interface methods (Java 9+) for?",
      "options": [
        "Hiding constants",
        "Sharing helper code between default methods",
        "Overriding",
        "Making the interface private"
      ],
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
      "options": [
        "The interface default",
        "The superclass method — classes win",
        "Compile error",
        "Neither runs"
      ],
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
      "options": [
        "Yes",
        "No — it can only call other interface methods",
        "Only with super",
        "Only if final"
      ],
      "correct": 1,
      "explanation": "Defaults work through the interface's API.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What is encapsulation?",
      "options": [
        "Using many classes",
        "Keeping fields private and exposing behaviour through methods",
        "Inheriting from a parent",
        "Writing interfaces"
      ],
      "correct": 1,
      "explanation": "It protects an object's internal state.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What is method overloading?",
      "options": [
        "Same signature in a subclass",
        "Same method name with different parameter lists in one class",
        "Calling super",
        "Making a method final"
      ],
      "correct": 1,
      "explanation": "Resolved at compile time.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "When is the overriding method chosen?",
      "options": [
        "At compile time",
        "At runtime, based on the object's actual type",
        "At class loading",
        "Never"
      ],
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
      "options": [
        "Nothing",
        "Hash-based collections like HashSet and HashMap behave incorrectly",
        "toString",
        "Serialization only"
      ],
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
      "options": [
        "Makes it static",
        "Prevents subclasses from overriding it",
        "Makes it faster",
        "Prevents calling it"
      ],
      "correct": 1,
      "explanation": "Overloading is still allowed.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What is the main benefit of List<String> over a raw List?",
      "options": [
        "Speed",
        "Compile-time type checking with no casts needed",
        "Smaller memory",
        "Thread safety"
      ],
      "correct": 1,
      "explanation": "Errors are caught at compile time.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What is type erasure?",
      "options": [
        "Deleting unused types",
        "Generic type information being removed at runtime",
        "A memory leak",
        "A compiler optimisation for loops"
      ],
      "correct": 1,
      "explanation": "List<String> and List<Integer> are both List at runtime.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "Is List<int> valid Java?",
      "options": [
        "Yes",
        "No — use the wrapper List<Integer>",
        "Only in Java 21",
        "Only for arrays"
      ],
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
      "options": [
        "Makes a raw type",
        "Lets the compiler infer the type arguments",
        "Creates an array",
        "Nothing"
      ],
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
      "options": [
        "Nothing",
        "Type safety — the compiler warns of unchecked operations",
        "Iteration",
        "Sorting"
      ],
      "correct": 1,
      "explanation": "Raw types exist only for old code.",
      "subject": "java-engineer"
    },
    {
      "topic": "generics",
      "section": "Generics",
      "question": "What does <T extends Number & Comparable<T>> declare?",
      "options": [
        "Two type parameters",
        "A single T that must satisfy both bounds",
        "A union type",
        "A compile error"
      ],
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
      "code": "class Box<T> {\n    private T value;\n    T get() { return value; }\n}\nBox<String> b = new Box<>();",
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
      "options": [
        "It's stored twice",
        "add returns false and the set is unchanged",
        "An exception",
        "It replaces the original"
      ],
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
      "code": "long n = List.of(1, 2, 3, 4).stream()\n    .filter(x -> x % 2 == 0)\n    .count();\nSystem.out.println(n);",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What is the difference between map and flatMap?",
      "options": [
        "None",
        "flatMap flattens each element's stream into one stream",
        "map is terminal",
        "flatMap sorts"
      ],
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
      "options": [
        "A List",
        "A Map from status to a list of orders",
        "A Set",
        "A count"
      ],
      "correct": 1,
      "explanation": "Group elements by a key.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does List.of(1, 2).add(3) do?",
      "options": [
        "Adds 3",
        "Throws UnsupportedOperationException",
        "Returns false",
        "Creates a new list"
      ],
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
      "options": [
        "map",
        "flatMap(List::stream)",
        "filter",
        "peek"
      ],
      "correct": 1,
      "explanation": "flatMap."
    },
    {
      "topic": "streams-api",
      "section": "Streams API",
      "question": "toMap with duplicate keys and no merge function?",
      "options": [
        "Keeps last",
        "IllegalStateException",
        "Keeps first",
        "Ignores"
      ],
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
      "options": [
        "Nothing",
        "Creates a new thread that runs run()",
        "Runs faster",
        "Stops the thread"
      ],
      "correct": 1,
      "explanation": "Calling run() directly runs on the current thread.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "What happens if you call start() twice on the same Thread?",
      "options": [
        "It runs twice",
        "IllegalThreadStateException",
        "It's ignored",
        "Deadlock"
      ],
      "correct": 1,
      "explanation": "A thread can be started only once.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "What does synchronized on a method guarantee?",
      "options": [
        "The method is faster",
        "Only one thread at a time executes it for the same lock",
        "No exceptions",
        "It runs on a new thread"
      ],
      "correct": 1,
      "explanation": "Mutual exclusion.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "Why is count++ unsafe when shared between threads?",
      "options": [
        "It's too slow",
        "It's read-modify-write, not atomic, so updates can be lost",
        "It throws",
        "It's always safe"
      ],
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
      "options": [
        "Atomic updates",
        "Visibility of writes to other threads",
        "Mutual exclusion",
        "Thread priority"
      ],
      "correct": 1,
      "explanation": "It doesn't make ++ atomic.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "Why use an ExecutorService rather than new Thread() for every task?",
      "options": [
        "It's required",
        "It reuses a pool of threads and manages task submission",
        "Threads become daemon",
        "It disables exceptions"
      ],
      "correct": 1,
      "explanation": "Creating threads is costly.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "What does future.get() do?",
      "options": [
        "Returns immediately",
        "Blocks until the task's result is available",
        "Cancels the task",
        "Starts the task"
      ],
      "correct": 1,
      "explanation": "Use a timeout overload to avoid waiting forever.",
      "subject": "java-engineer"
    },
    {
      "topic": "multithreading",
      "section": "Concurrency & Threading",
      "question": "What is a deadlock?",
      "options": [
        "A crashed thread",
        "Two or more threads each waiting forever for a lock the other holds",
        "A slow thread",
        "An infinite loop"
      ],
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
      "options": [
        "Anywhere",
        "Inside a synchronized block on the same object",
        "Only in main",
        "Only in static methods"
      ],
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
    }
  ]
};
