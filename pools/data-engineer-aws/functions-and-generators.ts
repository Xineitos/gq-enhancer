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
    q(A, "What does *args collect?", ["Extra keyword arguments as a dict", "Extra positional arguments as a tuple", "All arguments as a single list", "Nothing unless called with a list"], 1, "def f(*args)."),
    q(A, "What does **kwargs collect?", ["Extra positional arguments as a tuple", "Extra keyword arguments as a dict", "All keyword arguments as a list", "Nothing unless defaults are given"], 1, "def f(**kwargs)."),
    q(A, "What does f(*[1, 2]) do?", ["Passes the list as a single argument", "Unpacks the list into two positional arguments", "Raises an error, since * needs a tuple", "Doubles each value before passing it"], 1, "Argument unpacking."),
    q(A, "What does a bare * in def f(a, *, b): mean?", ["Everything after it is collected as varargs", "b must be passed as a keyword argument", "b becomes optional with a default of None", "It's a syntax error in a function header"], 1, "Keyword-only parameters."),
    q(A, "Can a Python function return multiple values?", ["No — a function can only return one value", "Yes — it returns a tuple that can be unpacked", "Only two values, using a special syntax", "Only by returning a list of the values"], 1, "return a, b."),
    q(A, "What are type hints like def f(x: int) -> str for?", ["Runtime enforcement that raises on wrong types", "Documentation and static checkers; not enforced at runtime", "Speed, since typed functions are compiled ahead", "Required syntax in Python 3 for every function"], 1, "mypy checks them."),
    q(A, "What does a docstring provide?", ["Comments that Python ignores everywhere", "Documentation available via help() and IDEs", "Type checking for the function's arguments", "Speed, since documented code is optimised"], 1, "First string in a function."),

    q(B, "What is the LEGB rule?", ["A loop pattern for iterating nested data", "Name lookup: Local, Enclosing, Global, Built-in", "A sorting rule for lists of mixed types", "A rule for how classes inherit methods"], 1, "How Python resolves names."),
    q(B, "What does the global keyword do?", ["Imports a module into every function", "Lets a function assign to a module-level variable", "Creates a constant that can't be reassigned", "Exports a function so other modules can use it"], 1, "Use sparingly."),
    q(B, "What does nonlocal do?", ["Exactly the same thing as global", "Lets a nested function assign to a variable in its enclosing function", "Deletes a variable from the enclosing scope when the function returns", "Creates a closure that copies every variable in the module"], 1, "Enclosing scope."),
    q(B, "What is a closure?", ["A file that has been closed after use", "A nested function that remembers outer variables", "A class whose attributes can't be changed", "A generator that has finished yielding values"], 1, "Even after the outer function returns."),
    q(B, "What does make_multiplier(3)(5) return?", ["8", "15", "3", "Error"], 1, "The inner function remembers factor.", `def make_multiplier(factor):
    def multiply(x):
        return x * factor
    return multiply`),
    q(B, "What is a lambda?", ["A module of helper functions", "A small anonymous expression function", "A loop written on a single line", "A class with a single method"], 1, "lambda x: x * 2."),
    q(B, "Can a lambda contain multiple statements?", ["Yes — separate them with semicolons", "No — only a single expression", "Only two statements are allowed", "Only when wrapped in braces"], 1, "Use def for more."),
    q(B, "What does sorted(rows, key=lambda r: r[1]) do?", ["Sorts by the first element", "Sorts by each row's second element", "Reverses", "Error"], 1, "Common lambda use."),
    q(B, "What does this print?", ["[0, 1, 2]", "[2, 2, 2]", "[0, 0, 0]", "Error"], 1, "Each lambda looks up i when called, after the loop ends.", `funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])`),
    q(B, "How do you fix the late-binding lambda trap?", ["You can't — it's a Python limitation", "Bind the value as a default: lambda i=i: i", "Declare i as global inside the lambda", "Wrap i in a tuple before the loop"], 1, "Defaults are evaluated at definition."),

    q(C, "What does yield do in a function?", ["Returns a value and ends the function", "Produces a value and pauses, making it a generator", "Raises a StopIteration error to the caller", "Prints the value and continues running"], 1, "Resumes on the next request."),
    q(C, "What does calling a generator function return?", ["Its first value, computed immediately", "A generator object; nothing runs until iterated", "A list of every value it will yield", "None, since the function has no return"], 1, "Lazy evaluation."),
    q(C, "Why are generators memory-efficient?", ["They compress data as it's produced", "They yield items one at a time instead of building a list", "They're implemented in C, so they use less memory", "They cache values so they're only computed once"], 1, "Great for large files."),
    q(C, "What does next(gen) do?", ["Restarts", "Gets the next yielded value", "Closes the generator", "Returns all values"], 1, "StopIteration when exhausted."),
    q(C, "What happens if you loop over an exhausted generator again?", ["It restarts", "It yields nothing", "Error", "Duplicates"], 1, "Generators are single-use."),
    q(C, "What does this print?", ["0 1 2", "[0, 1, 2]", "Nothing", "Error"], 0, "The generator yields 0, 1, 2 lazily.", `def count(n):
    i = 0
    while i < n:
        yield i
        i += 1

for x in count(3):
    print(x, end=" ")`),
    q(C, "What does yield from other_gen() do?", ["Returns the other generator object itself", "Yields every value from another iterable", "Raises an error unless used with return", "Skips the values of the other generator"], 1, "Delegation."),
    q(C, "How would you process a 50 GB log file line by line?", ["f.read() the whole file into memory", "A generator yielding lines (or iterate the file)", "f.readlines() into a list, then loop over it", "Load each line into a dict keyed by number"], 1, "Stream it."),
    q(C, "What does list(gen) do?", ["Copies the generator lazily, without consuming it", "Consumes the generator into a list in memory", "Nothing — it returns the generator unchanged", "Raises an error, since generators aren't lists"], 1, "Careful with huge generators."),
    q(C, "Can you index a generator like gen[0]?", ["Yes — generators support indexing", "No — generators aren't subscriptable", "Only gen[0], the first item", "Only when used with yield from"], 1, "Use next() or itertools.islice."),
    q(C, "What does itertools.islice(gen, 5) give?", ["All items, then drops the rest", "The first 5 items lazily", "Only the item at index 5", "An error for generators"], 1, "Slice an iterator."),

    q(D, "What is a decorator?", ["A comment that documents a function", "A function that wraps another function to add behaviour", "A class attribute that stores a function's settings", "A loop that runs a function several times"], 1, "@decorator syntax."),
    q(D, "What is @timer above def load(): equivalent to?", ["load()", "load = timer(load)", "timer = load", "Nothing"], 1, "Syntactic sugar."),
    q(D, "Why use functools.wraps inside a decorator?", ["It makes the wrapper run faster", "Preserves the wrapped function's name and docstring", "It's required for every decorator to work", "It caches the wrapped function's results"], 1, "Keeps metadata intact."),
    q(D, "Which decorator caches function results?", ["@staticmethod on the function", "@functools.lru_cache (or @cache)", "@property on the function", "@functools.wraps on the function"], 1, "Memoisation."),
    q(D, "What's a common decorator use in data pipelines?", ["Sorting the rows a step returns", "Retrying flaky calls or timing a step", "Parsing CSV files into dicts", "Indexing tables before each load"], 1, "Cross-cutting concerns."),
    q(D, "What does @property do in a class?", ["Makes the method static, with no self", "Lets a method be accessed like an attribute", "Caches the method's result forever", "Deletes the method from instances"], 1, "Computed attributes."),
    q(D, "What does @staticmethod mean?", ["A method that takes self as usual", "A method that receives neither self nor cls", "A method whose results are cached", "A method accessed like an attribute"], 1, "Namespaced function."),
    q(D, "What does @classmethod receive as its first argument?", ["self", "cls — the class", "Nothing", "The module"], 1, "Alternative constructors."),
    q(D, "What does a decorator with arguments, like @retry(times=3), need?", ["Nothing special — it works like any decorator", "An extra outer function that returns the actual decorator", "A class every time, since functions can't take arguments", "A lambda that captures the arguments for the decorator"], 1, "Three layers of functions."),

    q(E, "What does map(str.upper, [\"a\", \"b\"]) return in Python 3?", ["['A', 'B']", "A lazy map object", "\"AB\"", "Error"], 1, "Wrap in list() to see values."),
    q(E, "What does filter(None, [0, 1, \"\", \"a\"]) keep?", ["Everything, since None means no filter", "Truthy values: 1 and 'a'", "Only the falsy values 0 and ''", "Nothing, since None matches nothing"], 1, "None means 'truthy filter'."),
    q(E, "What does functools.reduce(lambda a, b: a + b, [1, 2, 3]) return?", ["[1, 2, 3]", "6", "3", "Error"], 1, "Folds the list."),
    q(E, "Which is more Pythonic than map/filter with lambdas for simple cases?", ["Loops with indexes", "Comprehensions", "recursion", "eval"], 1, "Usually clearer."),
    q(E, "Why are pure functions useful in data pipelines?", ["They run faster than functions with state", "Same input, same output, no side effects: easy to test", "Pipelines require pure functions for every step", "They make the code files noticeably smaller"], 1, "Predictable transforms."),
    q(E, "What's wrong with def append_row(row, rows=[]):?", ["Nothing — a new list is made on each call", "The default list is shared across calls", "It's a syntax error to default to a list", "It's slow, since the list is copied each call"], 1, "Use rows=None."),
    q(E, "What does any(x > 10 for x in values) do?", ["Returns all values greater than 10", "True if any value is > 10, stopping early", "Counts how many values are greater than 10", "Raises an error, since any() needs a list"], 1, "Short-circuits."),
    q(E, "What does all([]) return?", ["False", "True", "None", "Error"], 1, "Vacuously true."),
    q(E, "Why might recursion be a poor choice for very deep data in Python?", ["It's fine — Python handles any depth", "Python has a recursion limit (~1000) and no tail-call optimisation", "Recursion is banned in Python data pipelines by style guides", "It's always faster, so the only problem is readability"], 1, "Use iteration."),
    q(C, "What does sum(1 for line in open(path)) compute efficiently?", ["The size of the file in bytes", "The line count, without loading the file", "The number of words in the file", "The number of non-empty lines only"], 1, "A generator expression streams lines."),
  ],
};
