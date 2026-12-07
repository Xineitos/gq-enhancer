import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Defining Functions and Arguments";
const B = "Scope, Closures and Lambdas";
const C = "Generators and yield";
const D = "Decorators";
const E = "Functional Patterns and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer-aws",
  topicSlug: "functions-and-generators",
  idPrefix: "dea.fn",
  questions: [
    q(A, "What does a function without a return statement return?", ["0", "None", "An error", "An empty string"], 1, "Implicit None."),
    q(A, "What does def greet(name=\"there\"): give when called as greet()?", ["Error", "name = \"there\"", "name = None", "name = \"\""], 1, "Default argument."),
    q(A, "What does greet(name=\"Ana\") use?", ["Positional argument", "A keyword argument", "A default only", "*args"], 1, "Named at the call site."),
    q(A, "What does *args collect?", ["Keyword arguments", "Extra positional arguments as a tuple", "A dict", "Nothing"], 1, "def f(*args)."),
    q(A, "What does **kwargs collect?", ["Positional args", "Extra keyword arguments as a dict", "A list", "Nothing"], 1, "def f(**kwargs)."),
    q(A, "What does f(*[1, 2]) do?", ["Passes one list", "Unpacks the list into two positional arguments", "Error", "Doubles values"], 1, "Argument unpacking."),
    q(A, "What does a bare * in def f(a, *, b): mean?", ["Varargs", "b must be passed as a keyword argument", "b is optional", "Error"], 1, "Keyword-only parameters."),
    q(A, "Can a Python function return multiple values?", ["No", "Yes — it returns a tuple that can be unpacked", "Only two", "Only with lists"], 1, "return a, b."),
    q(A, "What are type hints like def f(x: int) -> str for?", ["Runtime enforcement", "Documentation and static checking tools; not enforced at runtime", "Speed", "Required syntax"], 1, "mypy checks them."),
    q(A, "What does a docstring provide?", ["Comments ignored everywhere", "Documentation available via help() and IDEs", "Type checking", "Speed"], 1, "First string in a function."),

    q(B, "What is the LEGB rule?", ["A loop", "Name lookup order: Local, Enclosing, Global, Built-in", "A sorting rule", "A class rule"], 1, "How Python resolves names."),
    q(B, "What does the global keyword do?", ["Imports a module", "Lets a function assign to a module-level variable", "Creates a constant", "Exports a function"], 1, "Use sparingly."),
    q(B, "What does nonlocal do?", ["Same as global", "Lets a nested function assign to a variable in its enclosing function", "Deletes a variable", "Creates a closure"], 1, "Enclosing scope."),
    q(B, "What is a closure?", ["A closed file", "A nested function that remembers variables from its enclosing scope", "A class", "A generator"], 1, "Even after the outer function returns."),
    q(B, "What does make_multiplier(3)(5) return?", ["8", "15", "3", "Error"], 1, "The inner function remembers factor.", `def make_multiplier(factor):
    def multiply(x):
        return x * factor
    return multiply`),
    q(B, "What is a lambda?", ["A module", "A small anonymous function written as an expression", "A loop", "A class"], 1, "lambda x: x * 2."),
    q(B, "Can a lambda contain multiple statements?", ["Yes", "No — only a single expression", "Only two", "Only with braces"], 1, "Use def for more."),
    q(B, "What does sorted(rows, key=lambda r: r[1]) do?", ["Sorts by the first element", "Sorts by each row's second element", "Reverses", "Error"], 1, "Common lambda use."),
    q(B, "What does this print?", ["[0, 1, 2]", "[2, 2, 2]", "[0, 0, 0]", "Error"], 1, "Each lambda looks up i when called, after the loop ends.", `funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])`),
    q(B, "How do you fix the late-binding lambda trap?", ["You can't", "Bind the value as a default: lambda i=i: i", "Use global", "Use a tuple"], 1, "Defaults are evaluated at definition."),

    q(C, "What does yield do in a function?", ["Returns and ends", "Produces a value and pauses, making the function a generator", "Raises an error", "Prints"], 1, "Resumes on the next request."),
    q(C, "What does calling a generator function return?", ["Its first value", "A generator object; nothing runs until iterated", "A list", "None"], 1, "Lazy evaluation."),
    q(C, "Why are generators memory-efficient?", ["They compress data", "They produce items one at a time instead of building a whole list", "They use C", "They cache"], 1, "Great for large files."),
    q(C, "What does next(gen) do?", ["Restarts", "Gets the next yielded value", "Closes the generator", "Returns all values"], 1, "StopIteration when exhausted."),
    q(C, "What happens if you loop over an exhausted generator again?", ["It restarts", "It yields nothing", "Error", "Duplicates"], 1, "Generators are single-use."),
    q(C, "What does this print?", ["0 1 2", "[0, 1, 2]", "Nothing", "Error"], 0, "The generator yields 0, 1, 2 lazily.", `def count(n):
    i = 0
    while i < n:
        yield i
        i += 1

for x in count(3):
    print(x, end=" ")`),
    q(C, "What does yield from other_gen() do?", ["Returns a generator", "Yields every value from another iterable", "Errors", "Skips values"], 1, "Delegation."),
    q(C, "How would you process a 50 GB log file line by line?", ["f.read() into memory", "A generator that yields lines (or iterate the file object directly)", "Load into a list", "Use a dict"], 1, "Stream it."),
    q(C, "What does list(gen) do?", ["Copies lazily", "Consumes the generator into a list in memory", "Nothing", "Errors"], 1, "Careful with huge generators."),
    q(C, "Can you index a generator like gen[0]?", ["Yes", "No — generators aren't subscriptable", "Only the first", "Only with yield from"], 1, "Use next() or itertools.islice."),
    q(C, "What does itertools.islice(gen, 5) give?", ["All items", "The first 5 items lazily", "Item 5", "Error"], 1, "Slice an iterator."),

    q(D, "What is a decorator?", ["A comment", "A function that wraps another function to add behaviour", "A class attribute", "A loop"], 1, "@decorator syntax."),
    q(D, "What is @timer above def load(): equivalent to?", ["load()", "load = timer(load)", "timer = load", "Nothing"], 1, "Syntactic sugar."),
    q(D, "Why use functools.wraps inside a decorator?", ["Speed", "Preserves the wrapped function's name and docstring", "Required", "Caching"], 1, "Keeps metadata intact."),
    q(D, "Which decorator caches function results?", ["@staticmethod", "@functools.lru_cache (or @cache)", "@property", "@wraps"], 1, "Memoisation."),
    q(D, "What's a common decorator use in data pipelines?", ["Sorting", "Retrying a flaky API call or logging/timing a step", "Parsing CSV", "Indexing"], 1, "Cross-cutting concerns."),
    q(D, "What does @property do in a class?", ["Makes it static", "Lets a method be accessed like an attribute", "Caches it", "Deletes it"], 1, "Computed attributes."),
    q(D, "What does @staticmethod mean?", ["Uses self", "A method that receives neither self nor cls", "A cached method", "A property"], 1, "Namespaced function."),
    q(D, "What does @classmethod receive as its first argument?", ["self", "cls — the class", "Nothing", "The module"], 1, "Alternative constructors."),
    q(D, "What does a decorator with arguments, like @retry(times=3), need?", ["Nothing special", "An extra outer function that returns the actual decorator", "A class always", "A lambda"], 1, "Three layers of functions."),

    q(E, "What does map(str.upper, [\"a\", \"b\"]) return in Python 3?", ["['A', 'B']", "A lazy map object", "\"AB\"", "Error"], 1, "Wrap in list() to see values."),
    q(E, "What does filter(None, [0, 1, \"\", \"a\"]) keep?", ["Everything", "Truthy values: 1 and 'a'", "Only 0", "Nothing"], 1, "None means 'truthy filter'."),
    q(E, "What does functools.reduce(lambda a, b: a + b, [1, 2, 3]) return?", ["[1, 2, 3]", "6", "3", "Error"], 1, "Folds the list."),
    q(E, "Which is more Pythonic than map/filter with lambdas for simple cases?", ["Loops with indexes", "Comprehensions", "recursion", "eval"], 1, "Usually clearer."),
    q(E, "Why are pure functions useful in data pipelines?", ["Speed", "Same input → same output with no side effects, so they're easy to test and re-run", "Required", "Smaller files"], 1, "Predictable transforms."),
    q(E, "What's wrong with def append_row(row, rows=[]):?", ["Nothing", "The default list is shared across calls", "Syntax error", "It's slow"], 1, "Use rows=None."),
    q(E, "What does any(x > 10 for x in values) do?", ["Returns all", "True if at least one value is > 10, stopping early", "Counts", "Errors"], 1, "Short-circuits."),
    q(E, "What does all([]) return?", ["False", "True", "None", "Error"], 1, "Vacuously true."),
    q(E, "Why might recursion be a poor choice for very deep data in Python?", ["It's fine", "Python has a recursion limit (~1000) and no tail-call optimisation", "Recursion is banned", "It's always faster"], 1, "Use iteration."),
    q(C, "What does sum(1 for line in open(path)) compute efficiently?", ["File size", "The number of lines, without loading the whole file", "Words", "Bytes"], 1, "A generator expression streams lines."),
  ],
};
