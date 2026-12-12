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
    q(A, "What does f\"{name} has {count} rows\" create?", ["A list holding the name and count values", "A formatted string with the values inserted", "A file named after the name and count values", "A tuple of the name and the count values"], 1, "f-strings."),
    q(A, "Are Python variables statically typed?", ["Yes — each name keeps its first type", "No — names can be bound to values of any type", "Only ints are fixed; other types can change", "Only inside functions, not at module level"], 1, "Dynamic typing (type hints are optional)."),

    q(B, "What does this print?", ["small", "medium", "large", "Nothing"], 1, "50 is not < 10 but is < 100.", `n = 50
if n < 10:
    print("small")
elif n < 100:
    print("medium")
else:
    print("large")`),
    q(B, "What does range(3) produce when looped over?", ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3"], 1, "Stops before 3."),
    q(B, "What does range(2, 10, 3) produce?", ["2, 5, 8", "2, 3, 4", "3, 6, 9", "2, 10"], 0, "Start 2, step 3, stop before 10."),
    q(B, "What does enumerate([\"a\", \"b\"]) give in a loop?", ["Only the values, one per iteration", "(index, value) pairs: (0, 'a'), (1, 'b')", "Only the indexes 0 and 1, without values", "A dict mapping each value to its index"], 1, "for i, v in enumerate(...)."),
    q(B, "What does zip([1, 2], [\"a\", \"b\"]) produce?", ["[1, 2, 'a', 'b']", "Pairs (1, 'a'), (2, 'b')", "A dict always", "Error"], 1, "Stops at the shortest input."),
    q(B, "What does break do in a loop?", ["Skips one iteration", "Exits the loop", "Restarts it", "Nothing"], 1, "continue skips to the next iteration."),
    q(B, "When does a for loop's else block run?", ["Always, after the loop ends", "When the loop finishes without hitting break", "Never — else only works with if", "Only when an error is raised in the loop"], 1, "Often used for search loops."),
    q(B, "What does the match statement (3.10+) provide?", ["Regular expression matching on strings", "Structural pattern matching, like a richer switch", "A new loop syntax for iterating patterns", "Conditional imports based on the platform"], 1, "case patterns."),
    q(B, "What does x = 5 if flag else 0 do?", ["Raises an error, since if needs a block", "Assigns 5 when flag is truthy, otherwise 0", "Assigns the value of flag to x", "Loops until flag becomes false"], 1, "Conditional expression."),

    q(C, "What does try/except do?", ["Loops over code until it stops failing", "Catches exceptions raised in the try block so you can handle them", "Imports modules only if they're installed on the machine", "Defines a class that wraps the code inside the try block"], 1, "Handle expected errors."),
    q(C, "Why avoid a bare except:?", ["It's slow, since every error is inspected", "It catches everything, including KeyboardInterrupt and bugs, hiding problems", "It's invalid syntax in Python 3, so the module fails to load", "It's required by style guides as the last except in every try"], 1, "Catch specific exceptions."),
    q(C, "When does a finally block run?", ["Only when the try block succeeds", "Always — whether or not an exception occurred", "Only when an exception is raised and caught", "Never, unless it's called explicitly"], 1, "Cleanup code."),
    q(C, "When does an else block on a try run?", ["Always, after the try block finishes", "Only if no exception was raised in try", "Only when an exception was caught", "Never — else isn't valid after try"], 1, "Keeps try small."),
    q(C, "Which exception does int(\"abc\") raise?", ["TypeError", "ValueError", "KeyError", "IndexError"], 1, "Right type, invalid value."),
    q(C, "Which exception does {\"a\": 1}[\"b\"] raise?", ["IndexError", "KeyError", "ValueError", "NameError"], 1, "Missing dict key."),
    q(C, "How do you raise your own error?", ["throw new ValueError(\"bad input\")", "raise ValueError(\"bad input\")", "error ValueError(\"bad input\")", "except ValueError(\"bad input\")"], 1, "raise."),
    q(C, "What does raise ... from err do?", ["Ignores err and raises the new exception", "Chains a new exception to the original cause", "Retries the failed code once before raising", "Logs err and suppresses the new exception"], 1, "Preserves the traceback cause."),
    q(C, "How do you define a custom exception?", ["def MyError(Exception): pass", "class MyError(Exception): pass", "raise class MyError(Exception)", "MyError = Exception.new(\"MyError\")"], 1, "Subclass Exception."),

    q(D, "What does with open(\"data.csv\") as f: guarantee?", ["Faster reads than opening the file normally", "The file is closed automatically, even if an error occurs", "The file is created if it doesn't already exist", "The file contents are encrypted while it's open"], 1, "A context manager."),
    q(D, "What mode does open(path, \"w\") use?", ["Read only, failing if the file is missing", "Write — truncating the file if it exists", "Append — adding to the end of the file", "Binary read, returning bytes"], 1, "\"a\" appends."),
    q(D, "Which mode appends to a file?", ["\"r\"", "\"a\"", "\"w\"", "\"x\""], 1, "Adds to the end."),
    q(D, "How do you read a file line by line efficiently?", ["f.read() always", "for line in f:", "f.readlines()[0]", "open().all()"], 1, "Iterating streams lines."),
    q(D, "Why pass encoding=\"utf-8\" to open()?", ["It makes reading the file faster", "Platform default encodings can break non-ASCII text", "Python requires an encoding for every file it opens", "It compresses the text as it's written to disk"], 1, "Be explicit."),
    q(D, "Which module reads CSV files in the standard library?", ["json", "csv", "os", "sys"], 1, "csv.reader / csv.DictReader."),
    q(D, "What does json.load(f) do?", ["Writes Python objects to a file as JSON", "Parses JSON from a file object into Python objects", "Validates the JSON in a file without loading it", "Compresses a JSON file into a smaller format"], 1, "json.loads for strings."),
    q(D, "Which module offers object-oriented filesystem paths?", ["os.walk", "pathlib", "shutil", "glob only"], 1, "Path(\"data\") / \"file.csv\"."),

    q(E, "What is __init__ in a class?", ["A destructor that runs when an object is deleted", "The initializer that runs when an instance is created", "A static method that creates the class itself", "A module-level function that imports the class"], 1, "Sets instance attributes."),
    q(E, "What does self refer to in a method?", ["The class", "The current instance", "The module", "The parent class"], 1, "Passed automatically."),
    q(E, "How does class Child(Parent): relate the classes?", ["Composition", "Child inherits from Parent", "Parent inherits from Child", "No relation"], 1, "Inheritance."),
    q(E, "What does super().__init__() do in a subclass?", ["Nothing — it's only needed in Python 2", "Calls the parent's initializer", "Creates a new class from the parent", "Deletes the parent's attributes"], 1, "Reuse parent setup."),
    q(E, "What does @dataclass generate for you?", ["A database table built from the fields", "__init__, __repr__ and __eq__ from annotated fields", "A REST API with an endpoint for each field", "Threads that update the fields in parallel"], 1, "Less boilerplate."),
    q(E, "What does __repr__ define?", ["How two objects are compared for equality", "The developer-friendly string representation of an object", "How an object is hashed for use in sets and dicts", "How an object is iterated over in a for loop"], 1, "Shown in the REPL and logs."),
    q(E, "What does a leading underscore like _cache signal?", ["A private attribute that Python enforces", "An internal attribute, by convention only", "A constant whose value can't be reassigned", "A class variable shared by all instances"], 1, "Python doesn't enforce privacy."),
    q(E, "What's the difference between a class attribute and an instance attribute?", ["None — both behave the same in every case", "Class attributes are shared by all instances; instance attributes belong to one object", "Instance attributes are shared by all objects; class attributes belong to one instance", "Only their types differ; class attributes must be constants that never change"], 1, "Mutable class attributes are a trap."),

    q(F, "What's wrong with def add(item, items=[]):?", ["Nothing — a fresh list is made for each call", "The default list is created once and shared between calls", "It's a syntax error to use a list as a default value", "It's slow, since the list is copied on every call"], 1, "Use items=None and create a list inside."),
    q(F, "What does 0.1 + 0.2 == 0.3 return?", ["True", "False", "Error", "None"], 1, "Floating-point rounding; use math.isclose or Decimal."),
    q(F, "Why use Decimal for money?", ["Decimal arithmetic runs faster than float", "Exact decimal arithmetic avoids float rounding errors", "Python requires Decimal for currency values", "Decimal values use less memory than floats"], 1, "from decimal import Decimal."),
    q(F, "Why is is wrong for comparing strings or numbers?", ["It isn't — is and == are the same for values", "It compares identity, not value — use ==", "It's slower than == for small values", "It's deprecated for strings and numbers"], 1, "Small ints may look equal by accident."),
    q(F, "Indentation in Python is...", ["An optional style convention", "Part of the syntax — it defines blocks", "Only significant inside class bodies", "Ignored by the interpreter entirely"], 1, "Mixing tabs and spaces causes errors."),
  ],
};
