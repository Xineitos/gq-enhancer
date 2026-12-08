import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Classes, Fields and Objects";
const B = "Constructors";
const C = "Overloading and this() Chaining";
const D = "Inheritance and super()";
const E = "Initialisation Order";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "classes-and-constructors",
  idPrefix: "sdet.ctor",
  questions: [
    q(A, "What is a class?", ["An object", "A blueprint defining fields and methods", "A variable", "A package"], 1, "Objects are instances."),
    q(A, "What does new do?", ["Declares a class", "Creates an object and returns a reference to it", "Deletes an object", "Imports a class"], 1, "Instantiation."),
    q(A, "Default value of an uninitialised int instance field?", ["null", "0", "undefined", "Compile error"], 1, "Numeric default."),
    q(A, "Default value of an uninitialised String instance field?", ["\"\"", "null", "\"null\"", "0"], 1, "Reference default."),
    q(A, "Default value of a boolean instance field?", ["true", "false", "null", "0"], 1, "Boolean default."),
    q(A, "Do local variables get default values?", ["Yes", "No — they must be assigned before use", "Only ints", "Only Strings"], 1, "Compile error if unassigned."),
    q(A, "A static field is?", ["Per object", "Shared by all instances of the class", "Immutable", "Private"], 1, "Class-level."),
    q(A, "What does this refer to inside an instance method?", ["The class", "The current object", "The parent", "null"], 1, "Current instance."),
    q(A, "Why write this.driver = driver?", ["Style", "To distinguish the field from the parameter with the same name", "Required always", "To make it static"], 1, "Shadowing."),
    q(A, "Where are objects stored?", ["Stack", "Heap", "Registers", "Disk"], 1, "References may live on the stack."),
    q(B, "What return type does a constructor have?", ["void", "None — not even void", "The class type", "Object"], 1, "No return type."),
    q(B, "A constructor's name must?", ["Start with new", "Match the class name exactly", "Be lowercase", "End with Constructor"], 1, "Same name."),
    q(B, "If you write no constructor, what does the compiler add?", ["Nothing", "A no-arg default constructor", "A private constructor", "A static constructor"], 1, "Default constructor."),
    q(B, "Class User has only User(String email). What does new User() do?", ["Works", "Compile error — no no-arg constructor exists", "Creates null email", "Runtime error"], 1, "Default not generated."),
    q(B, "What is this?", ["A constructor", "A method that happens to share the class name", "Compile error", "A static block"], 1, "Has a return type.", `class Page {
    void Page() { }
}`),
    q(B, "Can constructors be private?", ["No", "Yes — e.g. for singletons or static factory methods", "Only in interfaces", "Only abstract"], 1, "Restricts creation."),
    q(B, "Can a constructor be abstract, static or final?", ["Yes", "No", "Only final", "Only static"], 1, "Not allowed."),
    q(B, "What's the access level of the compiler-generated default constructor?", ["private", "Same as the class's access", "protected always", "package-private always"], 1, "Public class → public."),
    q(B, "Constructor purpose?", ["Destroy objects", "Initialise a new object's state", "Return values", "Import packages"], 1, "Initialisation."),
    q(B, "A final field not assigned in a constructor or initializer?", ["Defaults to 0", "Compile error", "Null", "Runtime error"], 1, "Must be assigned once."),
    q(C, "What is constructor overloading?", ["Inheriting constructors", "Several constructors with different parameter lists", "One constructor called twice", "A static factory"], 1, "Different signatures."),
    q(C, "What does this(...) do in a constructor?", ["Creates a new object", "Calls another constructor of the same class", "Calls the parent", "Returns this"], 1, "Chaining."),
    q(C, "Where must this(...) appear?", ["Anywhere", "As the first statement of the constructor", "Last statement", "In a method"], 1, "First line."),
    q(C, "Can a constructor call both this(...) and super(...)?", ["Yes", "No — only one, and it must be first", "Only in that order", "Only in abstract classes"], 1, "One or the other."),
    q(C, "Why chain constructors?", ["Speed", "Keep defaults and assignments in one place", "Required", "To make fields static"], 1, "DRY."),
    q(C, "What does new User() set role to?", ["null", "\"STUDENT\"", "\"ADMIN\"", "Compile error"], 1, "Chain to (email, \"STUDENT\").", `User() { this("test@example.com"); }
User(String email) { this(email, "STUDENT"); }
User(String email, String role) { this.email = email; this.role = role; }`),
    q(C, "Two constructors User(String a) and User(String b). Result?", ["Overloaded", "Compile error — same signature", "Works", "Runtime error"], 1, "Names don't matter, types do."),
    q(C, "Constructor A calls this(...) on B, B calls this(...) on A. Result?", ["Works", "Compile error — recursive constructor invocation", "Stack overflow at runtime only", "Infinite objects"], 1, "Detected by compiler."),
    q(C, "Which is a common alternative to many overloaded constructors?", ["Static fields", "The builder pattern", "Interfaces", "Enums only"], 1, "Readable object creation."),
    q(C, "A test data builder like aUser().withRole(\"ADMIN\").build() helps tests by?", ["Nothing", "Creating readable objects with sensible defaults", "Slowing tests", "Removing assertions"], 1, "Builder in tests."),
    q(D, "Are constructors inherited?", ["Yes", "No", "Only public ones", "Only no-arg"], 1, "Each class declares its own."),
    q(D, "What does every subclass constructor do first?", ["Nothing", "Calls a superclass constructor (explicitly or implicitly)", "Calls main", "Calls toString"], 1, "super() chain."),
    q(D, "Parent has only Parent(String). Child has Child() { }. Result?", ["Works", "Compile error — implicit super() has no match", "Runtime error", "Null parent"], 1, "Must call super(arg)."),
    q(D, "Where must super(...) appear?", ["Anywhere", "First statement in the constructor", "Last", "In a static block"], 1, "First line."),
    q(D, "What does this print?", ["CA", "AC", "C", "A"], 1, "Parent constructor runs first.", `class A { A() { System.out.print("A"); } }
class C extends A { C() { System.out.print("C"); } }
new C();`),
    q(D, "In a Page Object hierarchy, BasePage(WebDriver) is the only constructor. DashboardPage must?", ["Nothing", "Call super(driver) in its constructor", "Be abstract", "Be static"], 1, "Explicit super."),
    q(D, "protected fields in BasePage are accessible to?", ["Nobody", "Subclasses and classes in the same package", "Only BasePage", "Everyone"], 1, "protected access."),
    q(D, "Can an abstract class have a constructor?", ["No", "Yes — it runs when a subclass is created", "Only static", "Only private"], 1, "Initialises shared state."),
    q(D, "Can you instantiate an abstract class with new?", ["Yes", "No", "Only with no-arg", "Only in tests"], 1, "Only subclasses."),
    q(D, "If a subclass constructor has no explicit super(...), the compiler inserts?", ["Nothing", "super();", "this();", "return;"], 1, "Implicit no-arg call."),
    q(E, "When do static initialisers run?", ["Every new object", "Once, when the class is first loaded", "Never", "On garbage collection"], 1, "Class initialisation."),
    q(E, "For a new object, what runs first?", ["Subclass field initialisers", "The superclass constructor", "Subclass constructor body", "Static blocks every time"], 1, "Parent first."),
    q(E, "What does this print?", ["CBS", "SBC", "BSC", "BCS"], 1, "Static, then instance block, then constructor.", `class X {
    static { System.out.print("S"); }
    { System.out.print("B"); }
    X() { System.out.print("C"); }
}
new X();`),
    q(E, "Same class X, new X() called twice. Output?", ["SBCSBC", "SBCBC", "SBC", "BCBC"], 1, "Static runs once."),
    q(E, "Instance initialiser blocks run?", ["Before the superclass constructor", "After the superclass constructor and before the rest of the constructor body", "Only once", "After the constructor"], 1, "Order of initialisation."),
    q(E, "Field initialisers and instance blocks run in?", ["Random order", "Textual (top-to-bottom) order", "Alphabetical order", "Reverse order"], 1, "Source order."),
    q(E, "Why avoid calling overridable methods in a constructor?", ["Slower", "The subclass override may run before the subclass's fields are initialised", "Compile error", "Not allowed"], 1, "Partially built object."),
    q(E, "A final instance field can be assigned in?", ["Any method", "Its declaration, an instance initialiser, or every constructor", "Static block", "Only main"], 1, "Exactly once."),
    q(E, "A static final constant like MAX = 10 is initialised?", ["Per object", "Once per class", "Never", "In each constructor"], 1, "Class constant."),
    q(A, "What does this print?", ["0", "2", "1", "Compile error"], 1, "Static counter shared.", `class Page { static int created = 0; Page() { created++; } }
new Page(); new Page();
System.out.println(Page.created);`),
  ],
};
