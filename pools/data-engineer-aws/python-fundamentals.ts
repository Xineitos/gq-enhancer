import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Variables, Types and Truthiness";
const B = "Control Flow";
const C = "Error Handling";
const D = "File I/O and Context Managers";
const E = "Classes and OOP";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer-aws",
  topicSlug: "python-fundamentals",
  idPrefix: "dea.py",
  questions: [
    q(A, "What does type(3.0) return?", ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'number'>"], 1, "Decimal point means float."),
    q(A, "What does 7 // 2 evaluate to?", ["3.5", "3", "4", "1"], 1, "// is floor division."),
    q(A, "What does 7 / 2 evaluate to in Python 3?", ["3", "3.5", "4", "Error"], 1, "/ always returns a float."),
    q(A, "What does 2 ** 3 evaluate to?", ["6", "8", "9", "5"], 1, "** is exponentiation."),
    q(A, "What does \"5\" + 3 do?", ["Returns 8", "Raises a TypeError", "Returns \"53\"", "Returns 53"], 1, "Python doesn't coerce str and int."),
    q(A, "Which value is falsy in Python?", ["\"0\"", "[]", "[0]", "\" \""], 1, "Empty containers are falsy."),
    q(A, "What does bool(None) return?", ["True", "False", "None", "Error"], 1, "None is falsy."),
    q(A, "How do you check whether x is None?", ["x == None", "x is None", "x = None", "None(x)"], 1, "Use identity for None."),
    q(A, "What does int(\"42\") return?", ["\"42\"", "42", "42.0", "Error"], 1, "Explicit conversion."),
    q(A, "What does f\"{name} has {count} rows\" create?", ["A list", "A formatted string with the values inserted", "A file", "A tuple"], 1, "f-strings."),
    q(A, "Are Python variables statically typed?", ["Yes", "No — names can be bound to values of any type", "Only ints", "Only in functions"], 1, "Dynamic typing (type hints are optional)."),

    q(B, "What does this print?", ["small", "medium", "large", "Nothing"], 1, "50 is not < 10 but is < 100.", `n = 50
if n < 10:
    print("small")
elif n < 100:
    print("medium")
else:
    print("large")`),
    q(B, "What does range(3) produce when looped over?", ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3"], 1, "Stops before 3."),
    q(B, "What does range(2, 10, 3) produce?", ["2, 5, 8", "2, 3, 4", "3, 6, 9", "2, 10"], 0, "Start 2, step 3, stop before 10."),
    q(B, "What does enumerate([\"a\", \"b\"]) give in a loop?", ["Only values", "(index, value) pairs: (0, 'a'), (1, 'b')", "Only indexes", "Dict"], 1, "for i, v in enumerate(...)."),
    q(B, "What does zip([1, 2], [\"a\", \"b\"]) produce?", ["[1, 2, 'a', 'b']", "Pairs (1, 'a'), (2, 'b')", "A dict always", "Error"], 1, "Stops at the shortest input."),
    q(B, "What does break do in a loop?", ["Skips one iteration", "Exits the loop", "Restarts it", "Nothing"], 1, "continue skips to the next iteration."),
    q(B, "When does a for loop's else block run?", ["Always", "When the loop finishes without hitting break", "Never", "On errors"], 1, "Often used for search loops."),
    q(B, "What does the match statement (3.10+) provide?", ["Regex", "Structural pattern matching, like a richer switch", "Loops", "Imports"], 1, "case patterns."),
    q(B, "What does x = 5 if flag else 0 do?", ["Error", "Assigns 5 when flag is truthy, otherwise 0", "Assigns flag", "Loops"], 1, "Conditional expression."),

    q(C, "What does try/except do?", ["Loops", "Catches exceptions raised in the try block so you can handle them", "Imports modules", "Defines classes"], 1, "Handle expected errors."),
    q(C, "Why avoid a bare except:?", ["It's slow", "It catches everything, including KeyboardInterrupt and bugs, hiding problems", "It's invalid", "It's required"], 1, "Catch specific exceptions."),
    q(C, "When does a finally block run?", ["Only on success", "Always — whether or not an exception occurred", "Only on errors", "Never"], 1, "Cleanup code."),
    q(C, "When does an else block on a try run?", ["Always", "Only if no exception was raised in try", "Only on error", "Never"], 1, "Keeps try small."),
    q(C, "Which exception does int(\"abc\") raise?", ["TypeError", "ValueError", "KeyError", "IndexError"], 1, "Right type, invalid value."),
    q(C, "Which exception does {\"a\": 1}[\"b\"] raise?", ["IndexError", "KeyError", "ValueError", "NameError"], 1, "Missing dict key."),
    q(C, "How do you raise your own error?", ["throw Error()", "raise ValueError(\"bad input\")", "error(\"bad\")", "except ValueError"], 1, "raise."),
    q(C, "What does raise ... from err do?", ["Ignores err", "Chains a new exception to the original cause", "Retries", "Logs only"], 1, "Preserves the traceback cause."),
    q(C, "How do you define a custom exception?", ["def MyError()", "class MyError(Exception): pass", "raise MyError", "import MyError"], 1, "Subclass Exception."),

    q(D, "What does with open(\"data.csv\") as f: guarantee?", ["Faster reads", "The file is closed automatically, even if an error occurs", "The file is created", "Encryption"], 1, "A context manager."),
    q(D, "What mode does open(path, \"w\") use?", ["Read", "Write — truncating the file if it exists", "Append", "Binary read"], 1, "\"a\" appends."),
    q(D, "Which mode appends to a file?", ["\"r\"", "\"a\"", "\"w\"", "\"x\""], 1, "Adds to the end."),
    q(D, "How do you read a file line by line efficiently?", ["f.read() always", "for line in f:", "f.readlines()[0]", "open().all()"], 1, "Iterating streams lines."),
    q(D, "Why pass encoding=\"utf-8\" to open()?", ["Speed", "Avoids platform-dependent default encodings breaking non-ASCII text", "Required", "Compression"], 1, "Be explicit."),
    q(D, "Which module reads CSV files in the standard library?", ["json", "csv", "os", "sys"], 1, "csv.reader / csv.DictReader."),
    q(D, "What does json.load(f) do?", ["Writes JSON", "Parses JSON from a file object into Python objects", "Validates only", "Compresses"], 1, "json.loads for strings."),
    q(D, "Which module offers object-oriented filesystem paths?", ["os.walk", "pathlib", "shutil", "glob only"], 1, "Path(\"data\") / \"file.csv\"."),

    q(E, "What is __init__ in a class?", ["A destructor", "The initializer that runs when an instance is created", "A static method", "A module"], 1, "Sets instance attributes."),
    q(E, "What does self refer to in a method?", ["The class", "The current instance", "The module", "The parent class"], 1, "Passed automatically."),
    q(E, "How does class Child(Parent): relate the classes?", ["Composition", "Child inherits from Parent", "Parent inherits from Child", "No relation"], 1, "Inheritance."),
    q(E, "What does super().__init__() do in a subclass?", ["Nothing", "Calls the parent's initializer", "Creates a new class", "Deletes the parent"], 1, "Reuse parent setup."),
    q(E, "What does @dataclass generate for you?", ["A database", "__init__, __repr__ and __eq__ from annotated fields", "A REST API", "Threads"], 1, "Less boilerplate."),
    q(E, "What does __repr__ define?", ["Equality", "The developer-friendly string representation of an object", "Hashing", "Iteration"], 1, "Shown in the REPL and logs."),
    q(E, "What does a leading underscore like _cache signal?", ["Private enforced", "By convention, an internal attribute not meant for outside use", "A constant", "A class variable"], 1, "Python doesn't enforce privacy."),
    q(E, "What's the difference between a class attribute and an instance attribute?", ["None", "Class attributes are shared by all instances; instance attributes belong to one object", "Reversed", "Only types differ"], 1, "Mutable class attributes are a trap."),

    q(F, "What's wrong with def add(item, items=[]):?", ["Nothing", "The default list is created once and shared between calls", "Syntax error", "It's slow"], 1, "Use items=None and create a list inside."),
    q(F, "What does 0.1 + 0.2 == 0.3 return?", ["True", "False", "Error", "None"], 1, "Floating-point rounding; use math.isclose or Decimal."),
    q(F, "Why use Decimal for money?", ["Speed", "Exact decimal arithmetic avoids float rounding errors", "Required", "Smaller memory"], 1, "from decimal import Decimal."),
    q(F, "Why is is wrong for comparing strings or numbers?", ["It isn't", "It compares identity, not value — use ==", "It's slower", "It's deprecated"], 1, "Small ints may look equal by accident."),
    q(F, "Indentation in Python is...", ["Optional style", "Part of the syntax — it defines blocks", "Only for classes", "Ignored"], 1, "Mixing tabs and spaces causes errors."),
  ],
};
