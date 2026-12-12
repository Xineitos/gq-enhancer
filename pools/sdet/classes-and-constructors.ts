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
    q(A, "What is a class?", ["An object created at runtime", "A blueprint defining fields and methods", "A variable holding a reference", "A package grouping related files"], 1, "Objects are instances."),
    q(A, "What does new do?", ["Declares a new class type for later use", "Creates an object; returns a reference to it", "Deletes an object that's no longer referenced", "Imports a class from another package"], 1, "Instantiation."),
    q(A, "Default value of an uninitialised int instance field?", ["null", "0", "undefined", "Compile error"], 1, "Numeric default."),
    q(A, "Default value of an uninitialised String instance field?", ["\"\"", "null", "\"null\"", "0"], 1, "Reference default."),
    q(A, "Default value of a boolean instance field?", ["true", "false", "null", "0"], 1, "Boolean default."),
    q(A, "Do local variables get default values?", ["Yes — like fields, they default", "No — they must be assigned before use", "Only int locals get a default", "Only String locals get null"], 1, "Compile error if unassigned."),
    q(A, "A static field is?", ["One copy per object created", "Shared by all instances of the class", "Immutable once it's set", "Private to the declaring class"], 1, "Class-level."),
    q(A, "What does this refer to inside an instance method?", ["The class", "The current object", "The parent", "null"], 1, "Current instance."),
    q(A, "Why write this.driver = driver?", ["It's purely a style preference in Java", "To tell the field apart from the same-named param", "Java requires this. on every single field write", "To make the driver field static for all pages"], 1, "Shadowing."),
    q(A, "Where are objects stored?", ["Stack", "Heap", "Registers", "Disk"], 1, "References may live on the stack."),
    q(B, "What return type does a constructor have?", ["void", "None — not even void", "The class type", "Object"], 1, "No return type."),
    q(B, "A constructor's name must?", ["Start with new", "Match the class name exactly", "Be lowercase", "End with Constructor"], 1, "Same name."),
    q(B, "If you write no constructor, what does the compiler add?", ["Nothing", "A no-arg default constructor", "A private constructor", "A static constructor"], 1, "Default constructor."),
    q(B, "Class User has only User(String email). What does new User() do?", ["It works, setting email to null", "Compile error — no no-arg constructor exists", "It creates a user with an empty email", "It throws a runtime exception"], 1, "Default not generated."),
    q(B, "What is this?", ["A constructor, as it matches the class name", "A method that just shares the class name", "A compile error, since void isn't allowed", "A static initialiser block for the class"], 1, "Has a return type.", `class Page {
    void Page() { }
}`),
    q(B, "Can constructors be private?", ["No — constructors must always be public", "Yes — e.g. for singletons or static factories", "Only when declared inside an interface", "Only when the class itself is abstract"], 1, "Restricts creation."),
    q(B, "Can a constructor be abstract, static or final?", ["Yes", "No", "Only final", "Only static"], 1, "Not allowed."),
    q(B, "What's the access level of the compiler-generated default constructor?", ["private", "Same as the class's access", "protected always", "package-private always"], 1, "Public class → public."),
    q(B, "Constructor purpose?", ["Destroy objects when done", "Initialise a new object's state", "Return a value to the caller", "Import the required packages"], 1, "Initialisation."),
    q(B, "A final field not assigned in a constructor or initializer?", ["Defaults to 0", "Compile error", "Null", "Runtime error"], 1, "Must be assigned once."),
    q(C, "What is constructor overloading?", ["Inheriting the parent's constructors", "Several constructors with different parameter lists", "Calling one constructor twice in a row", "A static factory that wraps the constructor"], 1, "Different signatures."),
    q(C, "What does this(...) do in a constructor?", ["Creates a brand-new object", "Calls another constructor of this class", "Calls the parent's constructor", "Returns the current object"], 1, "Chaining."),
    q(C, "Where must this(...) appear?", ["Anywhere in the constructor body", "As the first statement of the constructor", "As the last statement of the constructor", "In a regular method, not a constructor"], 1, "First line."),
    q(C, "Can a constructor call both this(...) and super(...)?", ["Yes, in either order", "No — only one, and it must be first", "Only this(...) then super(...)", "Only in abstract classes"], 1, "One or the other."),
    q(C, "Why chain constructors?", ["It makes construction faster", "Keeps defaults and assignments in one place", "Java requires constructors to chain", "It makes the fields static"], 1, "DRY."),
    q(C, "What does new User() set role to?", ["null", "\"STUDENT\"", "\"ADMIN\"", "Compile error"], 1, "Chain to (email, \"STUDENT\").", `User() {
    this("test@example.com");
}
User(String email) {
    this(email, "STUDENT");
}
User(String email, String role) {
    this.email = email;
    this.role = role;
}`),
    q(C, "Two constructors User(String a) and User(String b). Result?", ["They're overloaded correctly", "Compile error — same signature", "It works; the last one wins", "A runtime error on creation"], 1, "Names don't matter, types do."),
    q(C, "Constructor A calls this(...) on B, B calls this(...) on A. Result?", ["It works, alternating between them", "Compile error — recursive constructor invocation", "A stack overflow, but only at runtime", "It creates objects without end"], 1, "Detected by compiler."),
    q(C, "Which is a common alternative to many overloaded constructors?", ["Static fields", "The builder pattern", "Interfaces", "Enums only"], 1, "Readable object creation."),
    q(C, "A test data builder like aUser().withRole(\"ADMIN\").build() helps tests by?", ["Nothing beyond what new does", "Creating readable objects with sensible defaults", "Slowing tests down to be more realistic", "Removing the need for assertions"], 1, "Builder in tests."),
    q(D, "Are constructors inherited?", ["Yes", "No", "Only public ones", "Only no-arg"], 1, "Each class declares its own."),
    q(D, "What does every subclass constructor do first?", ["Nothing — it starts with its own body", "Calls a superclass constructor (explicitly or not)", "Calls the main method of the application", "Calls toString on the new object"], 1, "super() chain."),
    q(D, "Parent has only Parent(String). Child has Child() { }. Result?", ["It works — Java adds the matching call", "Compile error — implicit super() has no match", "A runtime error when Child is created", "The parent part of the object is left null"], 1, "Must call super(arg)."),
    q(D, "Where must super(...) appear?", ["Anywhere in the constructor", "The first statement in the constructor", "The last statement in the constructor", "Inside a static block"], 1, "First line."),
    q(D, "What does this print?", ["CA", "AC", "C", "A"], 1, "Parent constructor runs first.", `class A {
    A() {
        System.out.print("A");
    }
}
class C extends A {
    C() {
        System.out.print("C");
    }
}
new C();`),
    q(D, "In a Page Object hierarchy, BasePage(WebDriver) is the only constructor. DashboardPage must?", ["Nothing extra — it's inherited", "Call super(driver) in its constructor", "Be declared abstract", "Be declared static"], 1, "Explicit super."),
    q(D, "protected fields in BasePage are accessible to?", ["Nobody outside BasePage itself", "Subclasses and classes in the same package", "Only BasePage and its inner classes", "Every class in every package"], 1, "protected access."),
    q(D, "Can an abstract class have a constructor?", ["No — abstract classes can't have one", "Yes — it runs when a subclass is created", "Only a static one, run at class load", "Only a private one, for factories"], 1, "Initialises shared state."),
    q(D, "Can you instantiate an abstract class with new?", ["Yes", "No", "Only with no-arg", "Only in tests"], 1, "Only subclasses."),
    q(D, "If a subclass constructor has no explicit super(...), the compiler inserts?", ["Nothing", "super();", "this();", "return;"], 1, "Implicit no-arg call."),
    q(E, "When do static initialisers run?", ["Each time an object is created", "Once, when the class is first loaded", "Never, unless called", "On garbage collection"], 1, "Class initialisation."),
    q(E, "For a new object, what runs first?", ["Subclass field initialisers", "The superclass constructor", "Subclass constructor body", "Static blocks every time"], 1, "Parent first."),
    q(E, "What does this print?", ["CBS", "SBC", "BSC", "BCS"], 1, "Static, then instance block, then constructor.", `class X {
    static {
        System.out.print("S");
    }
    {
        System.out.print("B");
    }
    X() {
        System.out.print("C");
    }
}
new X();`),
    q(E, "Same class X, new X() called twice. Output?", ["SBCSBC", "SBCBC", "SBC", "BCBC"], 1, "Static runs once."),
    q(E, "Instance initialiser blocks run?", ["Before the superclass constructor runs", "After super(), before the rest of the body", "Only once per class load", "After the whole constructor body"], 1, "Order of initialisation."),
    q(E, "Field initialisers and instance blocks run in?", ["In a random order each time", "Textual (top-to-bottom) order", "Alphabetical order by name", "Reverse textual order"], 1, "Source order."),
    q(E, "Why avoid calling overridable methods in a constructor?", ["It makes object construction noticeably slower", "A subclass override may run before its fields are set", "It's a compile error in all recent Java versions", "The JVM refuses to call overridable methods there"], 1, "Partially built object."),
    q(E, "A final instance field can be assigned in?", ["Any method of the class, as long as it's only once", "Its declaration, an instance initialiser, or every constructor", "A static initialiser block when the class first loads", "Only the main method, before any objects are created"], 1, "Exactly once."),
    q(E, "A static final constant like MAX = 10 is initialised?", ["Per object", "Once per class", "Never", "In each constructor"], 1, "Class constant."),
    q(A, "What does this print?", ["0", "2", "1", "Compile error"], 1, "Static counter shared.", `class Page {
    static int created = 0;
    Page() {
        created++;
    }
}
new Page();
new Page();
System.out.println(Page.created);`),
  ],
};
