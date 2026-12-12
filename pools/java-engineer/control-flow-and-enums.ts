import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "control-flow-and-enums",
  idPrefix: "je.control",
  questions: ([
    // ── if / else and the Ternary Operator ──
    { section: "if / else and the Ternary Operator",
      question: "Does this compile?",
      code: `int flag = 1;
if (flag) {
    System.out.println("on");
}`,
      options: ["Yes, and it prints \"on\"", "Yes, but it prints nothing", "No — int can't be converted to boolean", "No — an if always needs an else"], correct: 2,
      explanation: "An if condition must be a boolean. Java never treats 1 or 0 as true or false." },
    { section: "if / else and the Ternary Operator",
      question: "What does this print?",
      code: `int score = 82;
if (score >= 90) System.out.println("A");
else if (score >= 80) System.out.println("B");
else if (score >= 70) System.out.println("C");
else System.out.println("F");`,
      options: ["A", "B", "C", "B and C"], correct: 1,
      explanation: "Branches are checked top to bottom and only the first true one runs. 82 >= 80 matches first." },
    { section: "if / else and the Ternary Operator",
      question: "What does this print?",
      code: `int score = 85;
if (score >= 70) System.out.println("C");
else if (score >= 80) System.out.println("B");
else if (score >= 90) System.out.println("A");`,
      options: ["A", "B", "C", "Nothing"], correct: 2,
      explanation: "The order is wrong: 85 >= 70 is checked first and is true, so \"C\" prints and the other branches never run." },
    { section: "if / else and the Ternary Operator",
      question: "What is the value of label?",
      code: `int qty = 5;
String label = qty > 3 ? "bulk" : "single";`,
      options: ["bulk", "single", "true", "Compile error"], correct: 0,
      explanation: "The ternary returns the first value when the condition is true. 5 > 3, so label is \"bulk\"." },
    { section: "if / else and the Ternary Operator",
      question: "What does this print?",
      code: `int n = 0;
String sign = n > 0 ? "positive" : n < 0 ? "negative" : "zero";
System.out.println(sign);`,
      options: ["positive", "negative", "zero", "Compile error"], correct: 2,
      explanation: "Nested ternaries group right to left, so this reads as n > 0 ? \"positive\" : (n < 0 ? \"negative\" : \"zero\"). Both conditions are false, giving \"zero\"." },
    { section: "if / else and the Ternary Operator",
      question: "What happens when this runs with s = null?",
      code: `String s = null;
if (s != null && s.length() > 0) {
    System.out.println("has text");
}`,
      options: ["Prints has text", "Throws NullPointerException", "Prints nothing", "Compile error"], correct: 2,
      explanation: "&& short-circuits: s != null is false, so s.length() is never evaluated. Nothing prints and no exception is thrown." },
    { section: "if / else and the Ternary Operator",
      question: "What happens when this runs with s = null?",
      code: `String s = null;
if (s != null & s.length() > 0) {
    System.out.println("has text");
}`,
      options: ["It prints nothing at all", "It prints \"has text\"", "It throws NullPointerException", "It's a compile error"], correct: 2,
      explanation: "Single & does NOT short-circuit — both sides are evaluated, so s.length() runs on null and throws." },

    // ── Classic switch and Fall-Through ──
    { section: "Classic switch and Fall-Through",
      question: "What does this print?",
      code: `int day = 2;
switch (day) {
    case 1:
        System.out.println("Mon");
    case 2:
        System.out.println("Tue");
    case 3:
        System.out.println("Wed");
        break;
    default:
        System.out.println("Other");
}`,
      options: ["Tue", "Tue Wed", "Tue Wed Other", "Mon Tue Wed"], correct: 1,
      explanation: "Execution starts at case 2 and falls through into case 3 because there's no break, stopping at the break after Wed." },
    { section: "Classic switch and Fall-Through",
      question: "What does this print?",
      code: `int x = 5;
switch (x) {
    default:
        System.out.print("D");
    case 1:
        System.out.print("1");
    case 2:
        System.out.print("2");
        break;
}`,
      options: ["D", "D12", "D1", "12"], correct: 1,
      explanation: "No case matches 5, so execution jumps to default — wherever it is — and then falls through case 1 and case 2 until the break." },
    { section: "Classic switch and Fall-Through",
      question: "What happens when no case matches and there is no default?",
      options: ["It's a compile error for the switch", "An exception is thrown at runtime", "Nothing — the switch is simply skipped", "The first case runs by default"], correct: 2,
      explanation: "A classic switch statement without a matching case or default simply does nothing." },
    { section: "Classic switch and Fall-Through",
      question: "Which of these types can NOT be used in a switch?",
      options: ["String", "an enum", "long", "char"], correct: 2,
      explanation: "switch supports byte, short, char, int (and their wrappers), String and enums — but not long, float, double or boolean." },
    { section: "Classic switch and Fall-Through",
      question: "What does this print?",
      code: `String role = "Admin";
switch (role) {
    case "admin":
        System.out.println("full access");
        break;
    default:
        System.out.println("limited");
}`,
      options: ["full access", "limited", "full access limited", "Compile error"], correct: 1,
      explanation: "String switches use equals, which is case-sensitive. \"Admin\" doesn't equal \"admin\", so default runs." },
    { section: "Classic switch and Fall-Through",
      question: "Does this compile?",
      code: `switch (code) {
    case 1:
        System.out.println("one");
        break;
    case 1:
        System.out.println("uno");
        break;
}`,
      options: ["Yes, both lines run", "Yes, only the first case runs", "No — duplicate case label", "Yes, only the last case runs"], correct: 2,
      explanation: "Each case label must be unique. Two case 1 labels is a compile error." },
    { section: "Classic switch and Fall-Through",
      question: "What happens when this runs?",
      code: `String status = null;
switch (status) {
    case "OK":
        System.out.println("ok");
        break;
    default:
        System.out.println("other");
}`,
      options: ["It prints \"other\" to the console", "It prints \"ok\" to the console", "It throws NullPointerException", "It's a compile error for the switch"], correct: 2,
      explanation: "A classic switch on a null String (or null enum) throws NullPointerException before any case is checked." },

    // ── Switch Expressions (Arrow Syntax) ──
    { section: "Switch Expressions (Arrow Syntax)",
      question: "Do arrow (->) switch cases fall through to the next case?",
      options: ["Yes, always", "Only without break", "No, never", "Only for enums"], correct: 2,
      explanation: "Arrow cases run only their own code — there is no fall-through and no break needed." },
    { section: "Switch Expressions (Arrow Syntax)",
      question: "What is the value of type?",
      code: `int day = 6;
String type = switch (day) {
    case 1, 2, 3, 4, 5 -> "Weekday";
    case 6, 7 -> "Weekend";
    default -> "Invalid";
};`,
      options: ["Weekday", "Weekend", "Invalid", "Compile error"], correct: 1,
      explanation: "6 matches the case 6, 7 arm. Arrow cases can list several labels separated by commas." },
    { section: "Switch Expressions (Arrow Syntax)",
      question: "What is yield used for in a switch expression?",
      options: ["To skip a case", "To return a value from a case block", "To pause the thread", "To fall through to the next case"], correct: 1,
      explanation: "When an arrow case needs several statements, you use a { } block and yield the value the switch expression should produce." },
    { section: "Switch Expressions (Arrow Syntax)",
      question: "Why does this fail to compile?",
      code: `int code = 2;
String name = switch (code) {
    case 1 -> "one";
    case 2 -> "two";
};`,
      options: ["Arrow cases need a break statement", "Int switch expressions must be exhaustive", "Switch expressions can't return Strings", "case labels must be Strings, not ints"], correct: 1,
      explanation: "A switch expression must produce a value for every possible input. For an int that means adding default." },
    { section: "Switch Expressions (Arrow Syntax)",
      question: "Does this compile?",
      code: `switch (day) {
    case 1:
        System.out.println("Mon");
        break;
    case 2 -> System.out.println("Tue");
}`,
      options: ["Yes, it compiles fine", "No — : and -> can't be mixed", "Yes, but case 2 never runs", "No — case 2 needs a break"], correct: 1,
      explanation: "A switch must use either classic colon cases or arrow cases throughout — mixing them is a compile error." },
    { section: "Switch Expressions (Arrow Syntax)",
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
    { section: "Loops, break, continue and Labels",
      question: "What does this print?",
      code: `for (int i = 0; i < 5; i++) {
    if (i == 1) continue;
    if (i == 3) break;
    System.out.print(i);
}`,
      options: ["0123", "02", "024", "0234"], correct: 1,
      explanation: "i = 0 prints, i = 1 is skipped by continue, i = 2 prints, and i = 3 hits break and ends the loop." },
    { section: "Loops, break, continue and Labels",
      question: "How many times does this loop body run?",
      code: `for (int i = 0; i <= 3; i++) { }`,
      options: ["3", "4", "2", "5"], correct: 1,
      explanation: "i takes the values 0, 1, 2 and 3 — four iterations because the condition uses <=." },
    { section: "Loops, break, continue and Labels",
      question: "How many times does the body of a do-while loop run if its condition is false from the start?",
      options: ["0", "1", "It loops forever", "It doesn't compile"], correct: 1,
      explanation: "do-while checks its condition after the body, so the body always runs at least once." },
    { section: "Loops, break, continue and Labels",
      question: "How many times does this while loop body run?",
      code: `int n = 10;
while (n < 5) {
    n++;
}`,
      options: ["0", "1", "5", "It loops forever"], correct: 0,
      explanation: "while checks the condition first. 10 < 5 is false, so the body never runs." },
    { section: "Loops, break, continue and Labels",
      question: "Why does this fail to compile?",
      code: `int x = 0;
while (false) {
    x++;
}`,
      options: ["x isn't final", "The body is an unreachable statement", "while needs a boolean variable", "It compiles fine"], correct: 1,
      explanation: "The compiler knows while (false) can never run its body, and Java reports unreachable code as an error." },
    { section: "Loops, break, continue and Labels",
      question: "What does this print?",
      code: `int[] nums = {1, 2, 3};
for (int n : nums) {
    n = n * 2;
}
System.out.println(nums[0]);`,
      options: ["2", "1", "6", "Compile error"], correct: 1,
      explanation: "The enhanced for gives you a copy of each element in n. Changing n doesn't change the array." },
    { section: "Loops, break, continue and Labels",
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
    { section: "Loops, break, continue and Labels",
      question: "Inside a nested loop, what does a plain break (no label) do?",
      options: ["Exits both loops", "Exits only the innermost loop", "Exits the method", "Skips to the next iteration"], correct: 1,
      explanation: "break without a label leaves the nearest enclosing loop or switch. Use a label to break out of an outer loop." },
    { section: "Loops, break, continue and Labels",
      question: "What does for (;;) { } do?",
      options: ["It's a compile error for the loop", "It runs exactly once and stops", "It loops until break or return", "It never runs at all"], correct: 2,
      explanation: "All three parts of a for loop are optional. With no condition, it's an infinite loop." },
    { section: "Loops, break, continue and Labels",
      question: "What does this print?",
      code: `int i = 0;
while (i < 3) {
    i++;
}
System.out.println(i);`,
      options: ["2", "3", "4", "0"], correct: 1,
      explanation: "The loop increments i until the condition i < 3 is false, which happens when i is 3." },
    { section: "Loops, break, continue and Labels",
      question: "What does this print?",
      code: `for (int i = 10; i > 0; i -= 3) {
    System.out.print(i + " ");
}`,
      options: ["10 7 4 1", "10 7 4", "10 7 4 1 -2", "7 4 1"], correct: 0,
      explanation: "i goes 10, 7, 4, 1, then becomes -2, which fails i > 0 and ends the loop." },
    { section: "Loops, break, continue and Labels",
      question: "What happens when this is compiled?",
      code: `for (int i = 0; i < 3; i++) { }
System.out.println(i);`,
      options: ["It prints 3 to the console", "It prints 2 to the console", "Compile error: i isn't in scope", "It prints 0 to the console"], correct: 2,
      explanation: "A variable declared in the for header only exists inside the loop." },
    { section: "Loops, break, continue and Labels",
      question: "How many times does this loop run?",
      code: `for (int i = 1; i < 10; i += 2) { }`,
      options: ["4", "5", "9", "10"], correct: 1,
      explanation: "i takes the values 1, 3, 5, 7 and 9 — five iterations." },

    // ── Enums ──
    { section: "Enums",
      question: "In what order does values() return an enum's constants?",
      options: ["Alphabetical order", "Declaration order", "Random order", "By ordinal descending"], correct: 1,
      explanation: "values() returns the constants in the order they are declared in the enum." },
    { section: "Enums",
      question: "What does this print?",
      code: `enum Status { PENDING, PAID, SHIPPED }
System.out.println(Status.PAID.ordinal());`,
      options: ["0", "1", "2", "PAID"], correct: 1,
      explanation: "ordinal() is the zero-based position in the declaration: PENDING = 0, PAID = 1, SHIPPED = 2." },
    { section: "Enums",
      question: "What does Status.PAID.name() return?",
      options: ["\"Paid\"", "\"PAID\"", "1", "\"Status.PAID\""], correct: 1,
      explanation: "name() returns the constant's exact name as declared." },
    { section: "Enums",
      question: "What happens when this runs?",
      code: `enum Status { PENDING, PAID, SHIPPED }
Status s = Status.valueOf("shipped");`,
      options: ["s is SHIPPED", "s is null", "It throws IllegalArgumentException", "It's a compile error for the enum"], correct: 2,
      explanation: "valueOf is case-sensitive and must match a constant name exactly. \"shipped\" doesn't, so it throws." },
    { section: "Enums",
      question: "Is it safe to compare two enum values with ==?",
      options: ["No — always use equals() for enums", "Yes — each constant is a single instance", "Only for enums that have fields", "Only inside a switch statement"], correct: 1,
      explanation: "Each enum constant exists exactly once, so == is safe (and null-safe on the left side, unlike equals)." },
    { section: "Enums",
      question: "What is the default output of System.out.println(Status.PAID)?",
      options: ["1", "PAID", "Status@1b6d3586", "Status.PAID"], correct: 1,
      explanation: "An enum's default toString() returns its name." },
    { section: "Enums",
      question: "What happens when you write new Status() for an enum Status?",
      options: ["It creates a new constant at runtime", "Compile error — enums can't use new", "It returns the enum's first constant", "It throws an exception at runtime"], correct: 1,
      explanation: "The set of enum constants is fixed. Enum constructors can only be called by the constants themselves." },
    { section: "Enums",
      question: "What does this print?",
      code: `enum Status { PENDING, PAID, SHIPPED }
System.out.println(Status.PENDING.compareTo(Status.SHIPPED));`,
      options: ["-2", "2", "0", "Compile error"], correct: 0,
      explanation: "Enums compare by ordinal. PENDING (0) minus SHIPPED (2) gives -2." },

    // ── Enums with Fields, Constructors and Methods ──
    { section: "Enums with Fields, Constructors and Methods",
      question: "What is the access level of an enum's constructor?",
      options: ["public", "protected", "Always private (implicitly)", "Package-private only"], correct: 2,
      explanation: "Enum constructors are implicitly private. Declaring one public or protected is a compile error." },
    { section: "Enums with Fields, Constructors and Methods",
      question: "What does this print?",
      code: `enum Plan {
    FREE(0), PRO(15), TEAM(40);
    private final int price;
    Plan(int price) {
        this.price = price;
    }
    int getPrice() {
        return price;
    }
}
System.out.println(Plan.PRO.getPrice());`,
      options: ["0", "15", "40", "1"], correct: 1,
      explanation: "Each constant passes its value to the constructor, so PRO's price field is 15." },
    { section: "Enums with Fields, Constructors and Methods",
      question: "In a switch on an enum, how are the case labels usually written?",
      options: ["case Status.PAID:", "case \"PAID\":", "case PAID:", "case 1:"], correct: 2,
      explanation: "Inside a switch on an enum, case labels usually use the bare constant name, e.g. case PAID (since Java 21, case Status.PAID also compiles)." },
    { section: "Enums with Fields, Constructors and Methods",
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
    { section: "Enums with Fields, Constructors and Methods",
      question: "Can an enum implement an interface?",
      options: ["No, never", "Yes", "Only functional interfaces", "Only if it has no fields"], correct: 1,
      explanation: "Enums can implement any number of interfaces, and each constant can even provide its own implementation." },
    { section: "Enums with Fields, Constructors and Methods",
      question: "Can an enum extend another class?",
      options: ["Yes — any class it likes to extend", "Only abstract classes, not concrete ones", "No — enums already extend Enum", "Only other enum types in the package"], correct: 2,
      explanation: "Enums implicitly extend java.lang.Enum, and Java allows only one superclass, so they can't extend anything else." },
    { section: "Enums with Fields, Constructors and Methods",
      question: "What is EnumMap best used for?",
      options: ["Mapping Strings to enum constants", "A fast map keyed by one enum's constants", "Converting enums to and from JSON", "Storing enum ordinals in a database"], correct: 1,
      explanation: "EnumMap is a compact, very fast Map implementation for keys that are constants of a single enum type." },
    { section: "Enums with Fields, Constructors and Methods",
      question: "Can each enum constant provide its own implementation of a method?",
      options: ["No — all constants share one implementation", "Yes — via a constant-specific class body", "Only for static methods on the enum", "Only from Java 21 onwards"], correct: 1,
      explanation: "A constant can have its own body, e.g. PRO { double discount() { return 0.1; } }, overriding a method declared in the enum." },

    // ── Common Traps ──
    { section: "Common Traps",
      question: "Why is storing an enum's ordinal() in a database risky?",
      options: ["Ordinals are assigned at random", "Reordering or adding constants changes ordinals", "Ordinals can't be stored as numbers", "Ordinals change on every run of the JVM"], correct: 1,
      explanation: "ordinal() comes from declaration order. Add or reorder a constant and stored numbers start pointing at the wrong values — store the name instead." },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"if / else and the Ternary Operator","question":"What does this print?","options":["C honours","B honours","B standard","BC honours"],"correct":1,"explanation":"else-if branches are checked top to bottom and only the first true one runs. 80 >= 80, so the ternary picks \"honours\".","code":"int score = 80;\nString grade;\nif (score >= 90) grade = \"A\";\nelse if (score >= 80) grade = \"B\";\nelse if (score >= 70) grade = \"C\";\nelse grade = \"F\";\nString label = score >= 80 ? \"honours\" : \"standard\";\nSystem.out.println(grade + \" \" + label);"},
    {"section":"if / else and the Ternary Operator","question":"What happens when this code is compiled and run?","options":["It prints has items","It prints empty","Compile error — an int isn't a boolean","has items — any non-zero int counts as true"],"correct":2,"explanation":"A Java condition must be a boolean. Unlike some languages, an int can't be used as a condition — write items > 0.","code":"int items = 3;\nif (items) {\n    System.out.println(\"has items\");\n} else {\n    System.out.println(\"empty\");\n}"},
    {"section":"if / else and the Ternary Operator","question":"What gets printed, in order?","options":["mild 15, ok","cold 15, ok","mild 10, ok","mild 510, ok"],"correct":0,"explanation":"Chained ternaries are checked left to right: 18 > 25 is false and 18 > 15 is true. The parentheses make fee + 10 add numbers before the string is joined.","code":"int temp = 18;\nString feel = temp > 25 ? \"hot\" : temp > 15 ? \"mild\" : \"cold\";\nint fee = temp < 20 ? 5 : 0;\nSystem.out.println(feel + \" \" + (fee + 10));\nSystem.out.println(temp > 30 ? \"warning\" : \"ok\");"},
    {"section":"Classic switch and Fall-Through","question":"What does this print?","options":["b","bc","bcdz","bcz"],"correct":1,"explanation":"Execution starts at case 2 and falls through into case 3 until the break.","code":"int level = 2;\nString out = \"\";\nswitch (level) {\n    case 1:\n        out += \"a\";\n    case 2:\n        out += \"b\";\n    case 3:\n        out += \"c\";\n        break;\n    case 4:\n        out += \"d\";\n    default:\n        out += \"z\";\n}\nSystem.out.println(out);"},
    {"section":"Classic switch and Fall-Through","question":"What does this print?","options":["other","other two three","other two","one other two"],"correct":2,"explanation":"No case matches 9, so execution starts at default — and default falls through into the case below it until the break.","code":"int code = 9;\nString out = \"\";\nswitch (code) {\n    case 1:\n        out += \"one \";\n    default:\n        out += \"other \";\n    case 2:\n        out += \"two \";\n        break;\n    case 3:\n        out += \"three \";\n}\nSystem.out.println(out.trim());"},
    {"section":"Classic switch and Fall-Through","question":"What does this print?","options":["full","write","Compile error — you can't switch on a String","read"],"correct":3,"explanation":"switch on a String works, but the match is case-sensitive: \"Admin\" isn't \"admin\", so default runs.","code":"String role = \"Admin\";\nString access;\nswitch (role) {\n    case \"admin\":\n        access = \"full\";\n        break;\n    case \"editor\":\n        access = \"write\";\n        break;\n    default:\n        access = \"read\";\n}\nSystem.out.println(access);"},
    {"section":"Classic switch and Fall-Through","question":"What happens when this code is compiled and run?","options":["Compile error — a switch can't use a long","It prints two, then done","It prints done — no case matches a long","It prints one, two, then done"],"correct":0,"explanation":"A switch works on int-compatible types (byte, short, char, int), their wrappers, String and enums — not on long, double or boolean.","code":"long id = 2L;\nswitch (id) {\n    case 1:\n        System.out.println(\"one\");\n        break;\n    case 2:\n        System.out.println(\"two\");\n        break;\n}\nSystem.out.println(\"done\");"},
    {"section":"Switch Expressions (Arrow Syntax)","question":"What does this print?","options":["spring summer autumn","spring","autumn","winter"],"correct":1,"explanation":"Several labels can share an arrow case, and arrow cases never fall through.","code":"int month = 4;\nString season = switch (month) {\n    case 12, 1, 2 -> \"winter\";\n    case 3, 4, 5 -> \"spring\";\n    case 6, 7, 8 -> \"summer\";\n    default -> \"autumn\";\n};\nSystem.out.println(season);"},
    {"section":"Switch Expressions (Arrow Syntax)","question":"What does this print?","options":["15","99","60","0"],"correct":2,"explanation":"A case with a block uses yield to return the switch expression's value: 15 × 4.","code":"String plan = \"PRO\";\nint seats = 4;\nint price = switch (plan) {\n    case \"FREE\" -> 0;\n    case \"PRO\" -> {\n        int perSeat = 15;\n        yield perSeat * seats;\n    }\n    default -> 99;\n};\nSystem.out.println(price);"},
    {"section":"Switch Expressions (Arrow Syntax)","question":"What does this print?","options":["Mon","Mon Tue Other","Mon Tue","Other"],"correct":0,"explanation":"Arrow cases never fall through, so only the matching case runs — no break needed.","code":"int day = 1;\nString out = \"\";\nswitch (day) {\n    case 1 -> out += \"Mon \";\n    case 2 -> out += \"Tue \";\n    default -> out += \"Other \";\n}\nSystem.out.println(out.trim());"},
    {"section":"Switch Expressions (Arrow Syntax)","question":"What happens when this code is compiled and run?","options":["It prints two","two — 1 and 2 are the only values used here","Compile error — the switch isn't exhaustive","It prints null"],"correct":2,"explanation":"A switch expression must handle every possible value. An int has many more values than 1 and 2, so it needs a default.","code":"int n = 2;\nString word = switch (n) {\n    case 1 -> \"one\";\n    case 2 -> \"two\";\n};\nSystem.out.println(word);"},
    {"section":"Loops, break, continue and Labels","question":"What does this print?","options":["4","3","10","5"],"correct":0,"explanation":"i takes the values 1, 4, 7 and 10 — <= includes 10 — then 13 ends the loop.","code":"int count = 0;\nfor (int i = 1; i <= 10; i += 3) {\n    count++;\n}\nSystem.out.println(count);"},
    {"section":"Loops, break, continue and Labels","question":"What does this print?","options":["135","024","1","13"],"correct":3,"explanation":"continue skips the even numbers. At i = 5, break ends the loop before 5 is added.","code":"String out = \"\";\nfor (int i = 0; i < 6; i++) {\n    if (i % 2 == 0) continue;\n    if (i == 5) break;\n    out += i;\n}\nSystem.out.println(out);"},
    {"section":"Loops, break, continue and Labels","question":"What does this print?","options":["0 0","0 1","1 1","1 0"],"correct":1,"explanation":"while checks first, so it may run zero times. do-while checks after the body, so it always runs at least once.","code":"int a = 5, runsA = 0;\nwhile (a < 5) {\n    runsA++;\n    a++;\n}\n\nint b = 5, runsB = 0;\ndo {\n    runsB++;\n    b++;\n} while (b < 5);\n\nSystem.out.println(runsA + \" \" + runsB);"},
    {"section":"Loops, break, continue and Labels","question":"What does this print?","options":["1 2 3 2 3 6 9","1 2 3","1 2 3 2","1 2 3 2 6 3 6 9"],"correct":2,"explanation":"break outer exits both loops at i = 2, j = 2. A plain break would only have left the inner loop.","code":"String out = \"\";\nouter:\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (i * j == 4) break outer;\n        out += i * j + \" \";\n    }\n}\nSystem.out.println(out.trim());"},
    {"section":"Loops, break, continue and Labels","question":"What does this print?","options":["245 1","175 2","245 2","245 3"],"correct":2,"explanation":"The index loop adds all three scores. The enhanced for walks every element and counts the two that are at least 85.","code":"int[] scores = {70, 85, 90};\nint total = 0;\nfor (int i = 0; i < scores.length; i++) total += scores[i];\nint count = 0;\nfor (int s : scores) if (s >= 85) count++;\nSystem.out.println(total + \" \" + count);"},
    {"section":"Loops, break, continue and Labels","question":"What does this print?","options":["6","9","3","4"],"correct":0,"explanation":"The inner loop starts at i, so it runs 3, then 2, then 1 times.","code":"int count = 0;\nfor (int i = 0; i < 3; i++) {\n    for (int j = i; j < 3; j++) {\n        count++;\n    }\n}\nSystem.out.println(count);"},
    {"section":"Loops, break, continue and Labels","question":"What does this print?","options":["32 1","3210 -1","321 0","321 1"],"correct":2,"explanation":"The body runs for 3, 2 and 1; after n becomes 0 the condition fails, leaving n at 0.","code":"int n = 3;\nString out = \"\";\ndo {\n    out += n;\n    n--;\n} while (n > 0);\nSystem.out.println(out + \" \" + n);"},
    {"section":"Enums","question":"What gets printed, in order?","options":["SHIPPED 3, 4 true","SHIPPED 2, 4 true","SHIPPED 2, 3 true","SHIPPED 2, 4 false"],"correct":1,"explanation":"ordinal() is zero-based. values() has all four constants, and valueOf returns the same single instance, so == is true.","code":"enum Status { PENDING, PAID, SHIPPED, DELIVERED }\n\nStatus s = Status.SHIPPED;\nSystem.out.println(s.name() + \" \" + s.ordinal());\nSystem.out.println(Status.values().length + \" \" + (s == Status.valueOf(\"SHIPPED\")));"},
    {"section":"Enums","question":"What does this print?","options":["1","MEDIUM","bad size","null"],"correct":2,"explanation":"valueOf is case-sensitive and throws IllegalArgumentException when the name doesn't match exactly.","code":"enum Size { SMALL, MEDIUM, LARGE }\n\nString input = \"medium\";\ntry {\n    Size s = Size.valueOf(input);\n    System.out.println(s.ordinal());\n} catch (IllegalArgumentException e) {\n    System.out.println(\"bad size\");\n}"},
    {"section":"Enums","question":"What does this print?","options":["L0H1","L0H2","L1H3","L0M1H2"],"correct":1,"explanation":"values() returns the constants in declaration order, and skipping MEDIUM doesn't change HIGH's ordinal (2).","code":"enum Level { LOW, MEDIUM, HIGH }\n\nString out = \"\";\nfor (Level l : Level.values()) {\n    if (l == Level.MEDIUM) continue;\n    out += l.name().charAt(0) + \"\" + l.ordinal();\n}\nSystem.out.println(out);"},
    {"section":"Enums with Fields, Constructors and Methods","question":"What does this print?","options":["55 40","0 2","55 3","55 2"],"correct":3,"explanation":"Each constant passes its own price to the constructor. TEAM is the third constant, so its ordinal is 2.","code":"enum Plan {\n    FREE(0), PRO(15), TEAM(40);\n    private final int price;\n    Plan(int price) {\n        this.price = price;\n    }\n    int getPrice() {\n        return price;\n    }\n}\nint total = 0;\nfor (Plan p : Plan.values()) total += p.getPrice();\nSystem.out.println(total + \" \" + Plan.TEAM.ordinal());"},
    {"section":"Enums with Fields, Constructors and Methods","question":"What happens when this code is compiled and run?","options":["Compile error — enums can't be created with new","It prints PRO","It prints null","It prints a new constant with a price of 25"],"correct":0,"explanation":"An enum's constructor is always private and only runs for the declared constants. You can't call new on an enum.","code":"enum Plan {\n    FREE(0), PRO(15);\n    private final int price;\n    Plan(int price) {\n        this.price = price;\n    }\n}\nPlan custom = new Plan(25);\nSystem.out.println(custom);"},
    {"section":"Enums with Fields, Constructors and Methods","question":"What does this print?","options":["pack","wait pack track","pack track","track"],"correct":2,"explanation":"Enum case labels use the bare constant names. A classic switch on an enum falls through too, so PAID runs into SHIPPED.","code":"enum Status { PENDING, PAID, SHIPPED }\n\nStatus s = Status.PAID;\nString out = \"\";\nswitch (s) {\n    case PENDING:\n        out += \"wait \";\n    case PAID:\n        out += \"pack \";\n    case SHIPPED:\n        out += \"track \";\n}\nSystem.out.println(out.trim());"},
    {"section":"Common Traps","question":"What happens when this runs?","options":["It prints other","It prints wait","Compile error — s might be null","It throws NullPointerException"],"correct":3,"explanation":"Switching on a null enum (or String) throws NullPointerException. default doesn't catch null.","code":"enum Status { PENDING, PAID }\n\nStatus s = null;\nString out;\nswitch (s) {\n    case PENDING:\n        out = \"wait\";\n        break;\n    default:\n        out = \"other\";\n}\nSystem.out.println(out);"},
    {"section":"Enums with Fields, Constructors and Methods","question":"What does this print?","options":["Paid 3","No cost","Paid 2","Compile error — a default case is required"],"correct":2,"explanation":"Every constant is handled, so the enum switch expression is exhaustive without a default.","code":"enum Plan { FREE, PRO, TEAM }\n\nPlan p = Plan.TEAM;\nString label = switch (p) {\n    case FREE -> \"No cost\";\n    case PRO, TEAM -> \"Paid \" + p.ordinal();\n};\nSystem.out.println(label);"},
    {"section":"Common Traps","question":"A system saved Priority.HIGH.ordinal() under the old enum, then loads it with the new enum. What does this print?","options":["1 HIGH","2 HIGH","1 MEDIUM","2 MEDIUM"],"correct":2,"explanation":"ordinal() is just the position. Adding MEDIUM moved HIGH to 2, so the saved 1 now means MEDIUM — which is why ordinals shouldn't be stored.","code":"enum Priority { LOW, HIGH }\nenum PriorityV2 { LOW, MEDIUM, HIGH }\n\nint saved = Priority.HIGH.ordinal();\nPriorityV2 loaded = PriorityV2.values()[saved];\nSystem.out.println(saved + \" \" + loaded);"},
    {"section":"Common Traps","question":"What does this print?","options":["out of bounds after 15","out of bounds after 0","out of bounds after 9","It never prints — the loop stops at 6"],"correct":0,"explanation":"<= runs one extra time. Index 3 doesn't exist, but by then all three values (15) have been added.","code":"int[] data = {4, 5, 6};\nint sum = 0;\ntry {\n    for (int i = 0; i <= data.length; i++) sum += data[i];\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println(\"out of bounds after \" + sum);\n}"},
    {"section":"Classic switch and Fall-Through","question":"What does this print?","options":["3","2","0","4"],"correct":1,"explanation":"An empty case 'B' falls through into case 'C', so the two labels share code. char works in a switch.","code":"char grade = 'B';\nint points;\nswitch (grade) {\n    case 'A':\n        points = 4;\n        break;\n    case 'B':\n    case 'C':\n        points = 2;\n        break;\n    default:\n        points = 0;\n}\nSystem.out.println(points);"},
    {"section":"Switch Expressions (Arrow Syntax)","question":"What does this print?","options":["error","ok","missing","missing /users"],"correct":3,"explanation":"The block case runs its statements and yields the value for the whole switch expression.","code":"String status = \"404\";\nString msg = switch (status) {\n    case \"200\", \"201\" -> \"ok\";\n    case \"404\" -> {\n        String path = \"/users\";\n        yield \"missing \" + path;\n    }\n    default -> \"error\";\n};\nSystem.out.println(msg);"},
    {"section":"Loops, break, continue and Labels","question":"What does this print?","options":["3","6","9","1"],"correct":1,"explanation":"continue outer moves to the next i as soon as j passes i, so the counts are 1, 2 and 3.","code":"int found = 0;\nouter:\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (j > i) continue outer;\n        found++;\n    }\n}\nSystem.out.println(found);"},
    {"section":"Enums","question":"What does this print?","options":["true 3 1","false 3 1","true 3 2","true 5 1"],"correct":0,"explanation":"Each constant is a single instance, so == is true. name() is \"RED\", and GREEN is at position 1.","code":"enum Color { RED, GREEN }\n\nColor a = Color.valueOf(\"RED\");\nColor b = Color.RED;\nString n = a.name();\nSystem.out.println((a == b) + \" \" + n.length() + \" \" + Color.GREEN.ordinal());"},
    {"section":"if / else and the Ternary Operator","question":"What does this print?","options":["senior","child","adult","adult senior"],"correct":2,"explanation":"Only the first true branch runs. 70 > 12 matches first, so the senior branch is never reached — the order of the checks matters.","code":"int age = 70;\nString fare;\nif (age > 12) fare = \"adult\";\nelse if (age > 65) fare = \"senior\";\nelse fare = \"child\";\nSystem.out.println(fare);"},
    {"section":"Classic switch and Fall-Through","question":"Which types can a classic switch use?","options":["int-compatible types, their wrappers, String and enums","Any primitive, including long, double and boolean","Only int and String, and nothing else","Only enums and the primitive wrapper classes"],"correct":0,"explanation":"byte, short, char and int (plus their wrappers), String and enums work. long, double and boolean don't."},
    {"section":"Switch Expressions (Arrow Syntax)","question":"Which statement about arrow (->) switches is false?","options":["Several labels can share one case, like case 6, 7 ->","A switch expression must handle every possible value","An arrow case falls through to the next one without break","yield returns a value from a case written as a block"],"correct":2,"explanation":"Arrow cases never fall through — only classic colon cases do."},
    {"section":"Common Traps","question":"A service stores Status.ordinal() in the database. Later someone adds RETURNED at the start of the enum. What happens?","options":["Every saved number now maps to a different status","Java renumbers the saved values automatically","Nothing — ordinal() is fixed when the enum is made","It fails to compile until the database is migrated"],"correct":0,"explanation":"ordinal() is the declaration position, so inserting a constant shifts every number after it. Store name() instead."},
    {"section":"Loops, break, continue and Labels","question":"A retry loop must run its body at least once, even when its condition starts out false. Which loop fits?","options":["do-while","while","for","enhanced for"],"correct":0,"explanation":"do-while checks its condition after the body, so the body always runs once. while and for check first."},
    {"section":"Enums","question":"Status.valueOf(\"paid\") is called on enum Status { PENDING, PAID }. What happens?","options":["It throws IllegalArgumentException — names are case-sensitive","It returns PAID, because valueOf ignores letter case","It returns null, because no constant matches the name","It creates a new constant called paid at runtime"],"correct":0,"explanation":"valueOf needs the exact constant name. Anything else throws IllegalArgumentException."},
    {"section":"Enums","question":"Why is == safe for comparing enum values?","options":["Each constant is a single instance, so == compares the same object","== on enums compares their names one character at a time","Enums redefine == so that it compares their ordinal values","It isn't — enum values must always be compared with equals()"],"correct":0,"explanation":"There's exactly one object per enum constant, so reference comparison with == is correct."},
    {"section":"Common Traps","question":"What's wrong with for (int i = 0; i <= arr.length; i++) { … arr[i] … }?","options":["It runs once too often — arr[arr.length] isn't a valid index","It skips the first element because i starts at 0","It never stops, because <= keeps re-checking the length","Nothing — <= and < run the same number of times"],"correct":0,"explanation":"Valid indexes go up to length - 1, so <= length goes one step too far. Use <."},
  ] as SeedQuestion[]).map(retireAt([6,7,13,15,19,23,25,29,32,34,36,41,46,47,49])),
};
