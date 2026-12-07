import type { TopicPool } from "../types";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "control-flow-and-enums",
  idPrefix: "je.control",
  questions: [
    // ── if / else and the Ternary Operator ──
    { section: "if / else and the Ternary Operator", difficulty: "easy",
      question: "Does this compile?",
      code: `int flag = 1;
if (flag) {
    System.out.println("on");
}`,
      options: ["Yes, prints on", "Yes, prints nothing", "No — int cannot be converted to boolean", "No — if needs an else"], correct: 2,
      explanation: "An if condition must be a boolean. Java never treats 1 or 0 as true or false." },
    { section: "if / else and the Ternary Operator", difficulty: "easy",
      question: "What does this print?",
      code: `int score = 82;
if (score >= 90) System.out.println("A");
else if (score >= 80) System.out.println("B");
else if (score >= 70) System.out.println("C");
else System.out.println("F");`,
      options: ["A", "B", "C", "B and C"], correct: 1,
      explanation: "Branches are checked top to bottom and only the first true one runs. 82 >= 80 matches first." },
    { section: "if / else and the Ternary Operator", difficulty: "medium",
      question: "What does this print?",
      code: `int score = 85;
if (score >= 70) System.out.println("C");
else if (score >= 80) System.out.println("B");
else if (score >= 90) System.out.println("A");`,
      options: ["A", "B", "C", "Nothing"], correct: 2,
      explanation: "The order is wrong: 85 >= 70 is checked first and is true, so \"C\" prints and the other branches never run." },
    { section: "if / else and the Ternary Operator", difficulty: "easy",
      question: "What is the value of label?",
      code: `int qty = 5;
String label = qty > 3 ? "bulk" : "single";`,
      options: ["bulk", "single", "true", "Compile error"], correct: 0,
      explanation: "The ternary returns the first value when the condition is true. 5 > 3, so label is \"bulk\"." },
    { section: "if / else and the Ternary Operator", difficulty: "medium",
      question: "What does this print?",
      code: `int n = 0;
String sign = n > 0 ? "positive" : n < 0 ? "negative" : "zero";
System.out.println(sign);`,
      options: ["positive", "negative", "zero", "Compile error"], correct: 2,
      explanation: "Nested ternaries group right to left, so this reads as n > 0 ? \"positive\" : (n < 0 ? \"negative\" : \"zero\"). Both conditions are false, giving \"zero\"." },
    { section: "if / else and the Ternary Operator", difficulty: "medium",
      question: "What happens when this runs with s = null?",
      code: `String s = null;
if (s != null && s.length() > 0) {
    System.out.println("has text");
}`,
      options: ["Prints has text", "Throws NullPointerException", "Prints nothing", "Compile error"], correct: 2,
      explanation: "&& short-circuits: s != null is false, so s.length() is never evaluated. Nothing prints and no exception is thrown." },
    { section: "if / else and the Ternary Operator", difficulty: "hard",
      question: "What happens when this runs with s = null?",
      code: `String s = null;
if (s != null & s.length() > 0) {
    System.out.println("has text");
}`,
      options: ["Prints nothing", "Prints has text", "Throws NullPointerException", "Compile error"], correct: 2,
      explanation: "Single & does NOT short-circuit — both sides are evaluated, so s.length() runs on null and throws." },

    // ── Classic switch and Fall-Through ──
    { section: "Classic switch and Fall-Through", difficulty: "medium",
      question: "What does this print?",
      code: `int day = 2;
switch (day) {
    case 1: System.out.println("Mon");
    case 2: System.out.println("Tue");
    case 3: System.out.println("Wed"); break;
    default: System.out.println("Other");
}`,
      options: ["Tue", "Tue Wed", "Tue Wed Other", "Mon Tue Wed"], correct: 1,
      explanation: "Execution starts at case 2 and falls through into case 3 because there's no break, stopping at the break after Wed." },
    { section: "Classic switch and Fall-Through", difficulty: "hard",
      question: "What does this print?",
      code: `int x = 5;
switch (x) {
    default: System.out.print("D");
    case 1:  System.out.print("1");
    case 2:  System.out.print("2"); break;
}`,
      options: ["D", "D12", "D1", "12"], correct: 1,
      explanation: "No case matches 5, so execution jumps to default — wherever it is — and then falls through case 1 and case 2 until the break." },
    { section: "Classic switch and Fall-Through", difficulty: "easy",
      question: "What happens when no case matches and there is no default?",
      options: ["A compile error", "An exception is thrown", "Nothing — the switch is skipped", "The first case runs"], correct: 2,
      explanation: "A classic switch statement without a matching case or default simply does nothing." },
    { section: "Classic switch and Fall-Through", difficulty: "medium",
      question: "Which of these types can NOT be used in a switch?",
      options: ["String", "an enum", "long", "char"], correct: 2,
      explanation: "switch supports byte, short, char, int (and their wrappers), String and enums — but not long, float, double or boolean." },
    { section: "Classic switch and Fall-Through", difficulty: "medium",
      question: "What does this print?",
      code: `String role = "Admin";
switch (role) {
    case "admin": System.out.println("full access"); break;
    default:      System.out.println("limited");
}`,
      options: ["full access", "limited", "full access limited", "Compile error"], correct: 1,
      explanation: "String switches use equals, which is case-sensitive. \"Admin\" doesn't equal \"admin\", so default runs." },
    { section: "Classic switch and Fall-Through", difficulty: "medium",
      question: "Does this compile?",
      code: `switch (code) {
    case 1: System.out.println("one"); break;
    case 1: System.out.println("uno"); break;
}`,
      options: ["Yes, both lines run", "Yes, only the first case runs", "No — duplicate case label", "Yes, only the last case runs"], correct: 2,
      explanation: "Each case label must be unique. Two case 1 labels is a compile error." },
    { section: "Classic switch and Fall-Through", difficulty: "medium",
      question: "What happens when this runs?",
      code: `String status = null;
switch (status) {
    case "OK": System.out.println("ok"); break;
    default:   System.out.println("other");
}`,
      options: ["Prints other", "Prints ok", "Throws NullPointerException", "Compile error"], correct: 2,
      explanation: "A classic switch on a null String (or null enum) throws NullPointerException before any case is checked." },

    // ── Switch Expressions (Arrow Syntax) ──
    { section: "Switch Expressions (Arrow Syntax)", difficulty: "easy",
      question: "Do arrow (->) switch cases fall through to the next case?",
      options: ["Yes, always", "Only without break", "No, never", "Only for enums"], correct: 2,
      explanation: "Arrow cases run only their own code — there is no fall-through and no break needed." },
    { section: "Switch Expressions (Arrow Syntax)", difficulty: "easy",
      question: "What is the value of type?",
      code: `int day = 6;
String type = switch (day) {
    case 1, 2, 3, 4, 5 -> "Weekday";
    case 6, 7 -> "Weekend";
    default -> "Invalid";
};`,
      options: ["Weekday", "Weekend", "Invalid", "Compile error"], correct: 1,
      explanation: "6 matches the case 6, 7 arm. Arrow cases can list several labels separated by commas." },
    { section: "Switch Expressions (Arrow Syntax)", difficulty: "medium",
      question: "What is yield used for in a switch expression?",
      options: ["To skip a case", "To return a value from a case block", "To pause the thread", "To fall through to the next case"], correct: 1,
      explanation: "When an arrow case needs several statements, you use a { } block and yield the value the switch expression should produce." },
    { section: "Switch Expressions (Arrow Syntax)", difficulty: "medium",
      question: "Why does this fail to compile?",
      code: `int code = 2;
String name = switch (code) {
    case 1 -> "one";
    case 2 -> "two";
};`,
      options: ["Arrow cases need break", "A switch expression on an int must be exhaustive — it needs a default", "Switch expressions can't return Strings", "case labels must be Strings"], correct: 1,
      explanation: "A switch expression must produce a value for every possible input. For an int that means adding default." },
    { section: "Switch Expressions (Arrow Syntax)", difficulty: "hard",
      question: "Does this compile?",
      code: `switch (day) {
    case 1: System.out.println("Mon"); break;
    case 2 -> System.out.println("Tue");
}`,
      options: ["Yes", "No — you can't mix : and -> cases in one switch", "Yes, but case 2 never runs", "No — case 2 needs a break"], correct: 1,
      explanation: "A switch must use either classic colon cases or arrow cases throughout — mixing them is a compile error." },
    { section: "Switch Expressions (Arrow Syntax)", difficulty: "medium",
      question: "What is the value of bonus?",
      code: `String type = "Weekend";
int bonus = switch (type) {
    case "Weekend" -> {
        int base = 50;
        yield base * 2;
    }
    default -> 0;
};`,
      options: ["50", "100", "0", "Compile error"], correct: 1,
      explanation: "The Weekend block runs and yields base * 2 = 100 as the value of the switch expression." },

    // ── Loops, break, continue and Labels ──
    { section: "Loops, break, continue and Labels", difficulty: "medium",
      question: "What does this print?",
      code: `for (int i = 0; i < 5; i++) {
    if (i == 1) continue;
    if (i == 3) break;
    System.out.print(i);
}`,
      options: ["0123", "02", "024", "0234"], correct: 1,
      explanation: "i = 0 prints, i = 1 is skipped by continue, i = 2 prints, and i = 3 hits break and ends the loop." },
    { section: "Loops, break, continue and Labels", difficulty: "easy",
      question: "How many times does this loop body run?",
      code: `for (int i = 0; i <= 3; i++) { }`,
      options: ["3", "4", "2", "5"], correct: 1,
      explanation: "i takes the values 0, 1, 2 and 3 — four iterations because the condition uses <=." },
    { section: "Loops, break, continue and Labels", difficulty: "easy",
      question: "How many times does the body of a do-while loop run if its condition is false from the start?",
      options: ["0", "1", "It loops forever", "It doesn't compile"], correct: 1,
      explanation: "do-while checks its condition after the body, so the body always runs at least once." },
    { section: "Loops, break, continue and Labels", difficulty: "easy",
      question: "How many times does this while loop body run?",
      code: `int n = 10;
while (n < 5) {
    n++;
}`,
      options: ["0", "1", "5", "It loops forever"], correct: 0,
      explanation: "while checks the condition first. 10 < 5 is false, so the body never runs." },
    { section: "Loops, break, continue and Labels", difficulty: "hard",
      question: "Why does this fail to compile?",
      code: `int x = 0;
while (false) {
    x++;
}`,
      options: ["x isn't final", "The body is an unreachable statement", "while needs a boolean variable", "It compiles fine"], correct: 1,
      explanation: "The compiler knows while (false) can never run its body, and Java reports unreachable code as an error." },
    { section: "Loops, break, continue and Labels", difficulty: "medium",
      question: "What does this print?",
      code: `int[] nums = {1, 2, 3};
for (int n : nums) {
    n = n * 2;
}
System.out.println(nums[0]);`,
      options: ["2", "1", "6", "Compile error"], correct: 1,
      explanation: "The enhanced for gives you a copy of each element in n. Changing n doesn't change the array." },
    { section: "Loops, break, continue and Labels", difficulty: "hard",
      question: "What does this print?",
      code: `outer:
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) continue outer;
        System.out.print(i + "" + j + " ");
    }
}`,
      options: ["00 01 02 10 11 12 20 21 22", "00 10 20", "00", "00 02 10 12 20 22"], correct: 1,
      explanation: "continue outer jumps straight to the next i as soon as j reaches 1, so only j = 0 prints for each i." },
    { section: "Loops, break, continue and Labels", difficulty: "medium",
      question: "Inside a nested loop, what does a plain break (no label) do?",
      options: ["Exits both loops", "Exits only the innermost loop", "Exits the method", "Skips to the next iteration"], correct: 1,
      explanation: "break without a label leaves the nearest enclosing loop or switch. Use a label to break out of an outer loop." },
    { section: "Loops, break, continue and Labels", difficulty: "medium",
      question: "What does for (;;) { } do?",
      options: ["Compile error", "Runs once", "Loops forever until a break or return", "Never runs"], correct: 2,
      explanation: "All three parts of a for loop are optional. With no condition, it's an infinite loop." },
    { section: "Loops, break, continue and Labels", difficulty: "easy",
      question: "What does this print?",
      code: `int i = 0;
while (i < 3) {
    i++;
}
System.out.println(i);`,
      options: ["2", "3", "4", "0"], correct: 1,
      explanation: "The loop increments i until the condition i < 3 is false, which happens when i is 3." },
    { section: "Loops, break, continue and Labels", difficulty: "medium",
      question: "What does this print?",
      code: `for (int i = 10; i > 0; i -= 3) {
    System.out.print(i + " ");
}`,
      options: ["10 7 4 1", "10 7 4", "10 7 4 1 -2", "7 4 1"], correct: 0,
      explanation: "i goes 10, 7, 4, 1, then becomes -2, which fails i > 0 and ends the loop." },
    { section: "Loops, break, continue and Labels", difficulty: "easy",
      question: "What happens when this is compiled?",
      code: `for (int i = 0; i < 3; i++) { }
System.out.println(i);`,
      options: ["Prints 3", "Prints 2", "Compile error: cannot find symbol i", "Prints 0"], correct: 2,
      explanation: "A variable declared in the for header only exists inside the loop." },
    { section: "Loops, break, continue and Labels", difficulty: "medium",
      question: "How many times does this loop run?",
      code: `for (int i = 1; i < 10; i += 2) { }`,
      options: ["4", "5", "9", "10"], correct: 1,
      explanation: "i takes the values 1, 3, 5, 7 and 9 — five iterations." },

    // ── Enums ──
    { section: "Enums", difficulty: "easy",
      question: "In what order does values() return an enum's constants?",
      options: ["Alphabetical order", "Declaration order", "Random order", "By ordinal descending"], correct: 1,
      explanation: "values() returns the constants in the order they are declared in the enum." },
    { section: "Enums", difficulty: "easy",
      question: "What does this print?",
      code: `enum Status { PENDING, PAID, SHIPPED }
System.out.println(Status.PAID.ordinal());`,
      options: ["0", "1", "2", "PAID"], correct: 1,
      explanation: "ordinal() is the zero-based position in the declaration: PENDING = 0, PAID = 1, SHIPPED = 2." },
    { section: "Enums", difficulty: "easy",
      question: "What does Status.PAID.name() return?",
      options: ["\"Paid\"", "\"PAID\"", "1", "\"Status.PAID\""], correct: 1,
      explanation: "name() returns the constant's exact name as declared." },
    { section: "Enums", difficulty: "medium",
      question: "What happens when this runs?",
      code: `enum Status { PENDING, PAID, SHIPPED }
Status s = Status.valueOf("shipped");`,
      options: ["s is SHIPPED", "s is null", "Throws IllegalArgumentException", "Compile error"], correct: 2,
      explanation: "valueOf is case-sensitive and must match a constant name exactly. \"shipped\" doesn't, so it throws." },
    { section: "Enums", difficulty: "easy",
      question: "Is it safe to compare two enum values with ==?",
      options: ["No, always use equals", "Yes — each constant is a single instance", "Only for enums with fields", "Only inside a switch"], correct: 1,
      explanation: "Each enum constant exists exactly once, so == is safe (and null-safe on the left side, unlike equals)." },
    { section: "Enums", difficulty: "easy",
      question: "What is the default output of System.out.println(Status.PAID)?",
      options: ["1", "PAID", "Status@1b6d3586", "Status.PAID"], correct: 1,
      explanation: "An enum's default toString() returns its name." },
    { section: "Enums", difficulty: "medium",
      question: "What happens when you write new Status() for an enum Status?",
      options: ["It creates a new constant", "Compile error — enums can't be instantiated with new", "It returns the first constant", "It throws at runtime"], correct: 1,
      explanation: "The set of enum constants is fixed. Enum constructors can only be called by the constants themselves." },
    { section: "Enums", difficulty: "hard",
      question: "What does this print?",
      code: `enum Status { PENDING, PAID, SHIPPED }
System.out.println(Status.PENDING.compareTo(Status.SHIPPED));`,
      options: ["-2", "2", "0", "Compile error"], correct: 0,
      explanation: "Enums compare by ordinal. PENDING (0) minus SHIPPED (2) gives -2." },

    // ── Enums with Fields, Constructors and Methods ──
    { section: "Enums with Fields, Constructors and Methods", difficulty: "medium",
      question: "What is the access level of an enum's constructor?",
      options: ["public", "protected", "Always private (implicitly)", "Package-private only"], correct: 2,
      explanation: "Enum constructors are implicitly private. Declaring one public or protected is a compile error." },
    { section: "Enums with Fields, Constructors and Methods", difficulty: "easy",
      question: "What does this print?",
      code: `enum Plan {
    FREE(0), PRO(15), TEAM(40);
    private final int price;
    Plan(int price) { this.price = price; }
    int getPrice() { return price; }
}
System.out.println(Plan.PRO.getPrice());`,
      options: ["0", "15", "40", "1"], correct: 1,
      explanation: "Each constant passes its value to the constructor, so PRO's price field is 15." },
    { section: "Enums with Fields, Constructors and Methods", difficulty: "medium",
      question: "In a switch on an enum, how are the case labels usually written?",
      options: ["case Status.PAID:", "case \"PAID\":", "case PAID:", "case 1:"], correct: 2,
      explanation: "Inside a switch on an enum, case labels use the bare constant name, e.g. case PAID." },
    { section: "Enums with Fields, Constructors and Methods", difficulty: "hard",
      question: "Does this compile?",
      code: `enum Plan { FREE, PRO, TEAM }

String describe(Plan p) {
    return switch (p) {
        case FREE -> "No cost";
        case PRO, TEAM -> "Paid";
    };
}`,
      options: ["Yes — every constant is handled, so no default is needed", "No — switch expressions always need default", "No — enums can't be used in switch expressions", "Yes, but it throws for TEAM"], correct: 0,
      explanation: "A switch expression over an enum is exhaustive when every constant has a case, so default isn't required." },
    { section: "Enums with Fields, Constructors and Methods", difficulty: "medium",
      question: "Can an enum implement an interface?",
      options: ["No, never", "Yes", "Only functional interfaces", "Only if it has no fields"], correct: 1,
      explanation: "Enums can implement any number of interfaces, and each constant can even provide its own implementation." },
    { section: "Enums with Fields, Constructors and Methods", difficulty: "hard",
      question: "Can an enum extend another class?",
      options: ["Yes, any class", "Only abstract classes", "No — every enum already extends java.lang.Enum", "Only other enums"], correct: 2,
      explanation: "Enums implicitly extend java.lang.Enum, and Java allows only one superclass, so they can't extend anything else." },
    { section: "Enums with Fields, Constructors and Methods", difficulty: "medium",
      question: "What is EnumMap best used for?",
      options: ["Mapping Strings to enums", "A fast map whose keys are constants of one enum", "Converting enums to JSON", "Storing enum ordinals in a database"], correct: 1,
      explanation: "EnumMap is a compact, very fast Map implementation for keys that are constants of a single enum type." },
    { section: "Enums with Fields, Constructors and Methods", difficulty: "hard",
      question: "Can each enum constant provide its own implementation of a method?",
      options: ["No, all constants share one implementation", "Yes — with a constant-specific class body overriding an abstract or regular method", "Only for static methods", "Only in Java 21"], correct: 1,
      explanation: "A constant can have its own body, e.g. PRO { double discount() { return 0.1; } }, overriding a method declared in the enum." },

    // ── Common Traps ──
    { section: "Common Traps", difficulty: "medium",
      question: "Why is storing an enum's ordinal() in a database risky?",
      options: ["Ordinals are random", "Reordering or inserting constants changes every ordinal", "Ordinals can't be saved as numbers", "Ordinals change every run"], correct: 1,
      explanation: "ordinal() comes from declaration order. Add or reorder a constant and stored numbers start pointing at the wrong values — store the name instead." },
  ],
};
