import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Lists";
const B = "Dictionaries";
const C = "Sets and Tuples";
const D = "Comprehensions";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer-aws",
  topicSlug: "data-structures",
  idPrefix: "dea.ds",
  questions: [
    q(A, "What does nums[-1] return for nums = [10, 20, 30]?", ["10", "30", "Error", "20"], 1, "Negative indexes count from the end."),
    q(A, "What does nums[1:3] return for [10, 20, 30, 40]?", ["[10, 20]", "[20, 30]", "[20, 30, 40]", "[30, 40]"], 1, "Stop index is exclusive."),
    q(A, "What does nums[::-1] return?", ["The same list", "A reversed copy", "An error", "The last item"], 1, "Step -1."),
    q(A, "What does append do?", ["Adds several items", "Adds one item to the end", "Inserts at the start", "Returns a new list"], 1, "Mutates in place, returns None."),
    q(A, "What does extend([4, 5]) do on [1, 2, 3]?", ["[1, 2, 3, [4, 5]]", "[1, 2, 3, 4, 5]", "[4, 5]", "Error"], 1, "append would nest the list."),
    q(A, "What does pop() return?", ["None", "The removed last item", "The list", "The length"], 1, "pop(0) removes the first."),
    q(A, "What does sorted(nums) do compared with nums.sort()?", ["Same", "sorted returns a new list; sort() sorts in place and returns None", "sort returns a new list", "sorted mutates"], 1, "Common trap."),
    q(A, "What does len([1, [2, 3]]) return?", ["3", "2", "1", "Error"], 1, "Nested list counts as one item."),
    q(A, "What does \"b\" in [\"a\", \"b\"] return?", ["False", "True", "1", "Error"], 1, "Membership test (O(n) for lists)."),
    q(A, "How do you sort records by a key, e.g. age?", ["sorted(people)", "sorted(people, key=lambda p: p[\"age\"])", "people.sort(\"age\")", "sort(people, age)"], 1, "key= function."),

    q(B, "What does d.get(\"x\", 0) return when \"x\" is missing?", ["KeyError", "0", "None always", "\"x\""], 1, "Safe lookup with default."),
    q(B, "What does d[\"x\"] do when \"x\" is missing?", ["Returns None", "Raises KeyError", "Returns 0", "Adds x"], 1, "Use get or in."),
    q(B, "How do you loop over keys and values?", ["for k in d.values()", "for k, v in d.items():", "for k, v in d:", "d.loop()"], 1, "items() gives pairs."),
    q(B, "Since Python 3.7, do dicts preserve insertion order?", ["No", "Yes", "Only for strings", "Only small dicts"], 1, "Guaranteed by the language."),
    q(B, "Which types can be dict keys?", ["Any type", "Hashable (immutable) types like str, int, tuple", "Only strings", "Lists"], 1, "Lists can't be keys."),
    q(B, "What does d.setdefault(\"k\", []).append(1) do?", ["Error", "Creates an empty list for k if missing, then appends 1", "Replaces k", "Nothing"], 1, "Grouping helper."),
    q(B, "What does collections.defaultdict(list) provide?", ["A sorted dict", "A dict that creates a default value (empty list) for missing keys", "A frozen dict", "A queue"], 1, "Great for grouping."),
    q(B, "What does collections.Counter([\"a\", \"b\", \"a\"]) give?", ["['a', 'b']", "Counter({'a': 2, 'b': 1})", "3", "{'a', 'b'}"], 1, "Counts items."),
    q(B, "How do you merge dicts a and b (3.9+) with b winning on conflicts?", ["a + b", "a | b", "a & b", "merge(a, b)"], 1, "Or {**a, **b}."),
    q(B, "What's the average time complexity of a dict lookup?", ["O(n)", "O(1)", "O(log n)", "O(n²)"], 1, "Hash table."),
    q(B, "What does d.pop(\"k\") do?", ["Returns all items", "Removes k and returns its value (KeyError if missing, unless a default is given)", "Adds k", "Clears d"], 1, "Remove and return."),

    q(C, "What does set([1, 1, 2]) produce?", ["[1, 1, 2]", "{1, 2}", "{1}", "Error"], 1, "Unique values."),
    q(C, "Why is membership testing faster on a set than a list?", ["It isn't", "Sets use hashing — average O(1) vs O(n)", "Sets are sorted", "Lists are compressed"], 1, "Use sets for lookups."),
    q(C, "What does {1, 2} & {2, 3} return?", ["{1, 2, 3}", "{2}", "{1, 3}", "Error"], 1, "Intersection."),
    q(C, "What does {1, 2} | {2, 3} return?", ["{2}", "{1, 2, 3}", "{1, 3}", "Error"], 1, "Union."),
    q(C, "What does {1, 2, 3} - {2} return?", ["{2}", "{1, 3}", "{1, 2, 3}", "Error"], 1, "Difference."),
    q(C, "How do you find ids in today's load but not yesterday's?", ["today & yesterday", "set(today) - set(yesterday)", "today + yesterday", "len(today)"], 1, "Set difference."),
    q(C, "What is a tuple?", ["A mutable list", "An immutable ordered sequence", "A set", "A dict"], 1, "(1, 2)."),
    q(C, "Can a tuple be used as a dict key?", ["Never", "Yes, if all its elements are hashable", "Only empty tuples", "Only with strings"], 1, "e.g. (year, month) keys."),
    q(C, "What does a, b = (1, 2) do?", ["Error", "Unpacks: a = 1, b = 2", "Creates a tuple a", "Nothing"], 1, "Tuple unpacking."),
    q(C, "How do you write a one-element tuple?", ["(1)", "(1,)", "[1]", "{1}"], 1, "The comma makes the tuple."),
    q(C, "What does {} create?", ["An empty set", "An empty dict", "An error", "An empty tuple"], 1, "Use set() for an empty set."),

    q(D, "What does [x * 2 for x in range(3)] produce?", ["[2, 4, 6]", "[0, 2, 4]", "[0, 1, 2]", "6"], 1, "List comprehension."),
    q(D, "What does [x for x in nums if x > 0] do?", ["Squares", "Keeps only positive numbers", "Counts", "Sorts"], 1, "Filtering."),
    q(D, "What does {k: v for k, v in pairs} create?", ["A set", "A dict", "A list", "A tuple"], 1, "Dict comprehension."),
    q(D, "What does {x % 3 for x in range(6)} produce?", ["[0, 1, 2, 0, 1, 2]", "{0, 1, 2}", "6", "Error"], 1, "Set comprehension."),
    q(D, "What does (x * 2 for x in nums) create?", ["A tuple", "A generator expression (lazy)", "A list", "A set"], 1, "Parentheses make a generator."),
    q(D, "What does [[r, c] for r in range(2) for c in range(2)] produce?", ["[[0, 0], [1, 1]]", "[[0, 0], [0, 1], [1, 0], [1, 1]]", "[[0, 1]]", "Error"], 1, "Nested loops, outer first."),
    q(D, "What does [\"even\" if n % 2 == 0 else \"odd\" for n in [1, 2]] produce?", ["['odd', 'even']", "['even', 'odd']", "['odd']", "Error"], 0, "Conditional expression inside."),
    q(D, "When should you avoid a comprehension?", ["Never", "When the logic is complex or has side effects — use a normal loop for readability", "Always", "For dicts"], 1, "Clarity first."),
    q(D, "What does sum(x for x in range(4)) return?", ["4", "6", "10", "Error"], 1, "0 + 1 + 2 + 3."),

    q(E, "What's the problem with grid = [[0] * 3] * 3; grid[0][0] = 1?", ["None", "All three rows change — they're the same list object", "Syntax error", "Only row 0 changes"], 1, "Use a comprehension."),
    q(E, "b = a (a is a list). Then b.append(4). What is a?", ["Unchanged", "Also changed — both names point to the same list", "Error", "Empty"], 1, "Assignment doesn't copy."),
    q(E, "What does copy.copy(nested_list) give you?", ["A deep copy", "A shallow copy — inner lists are still shared", "A tuple", "Error"], 1, "Use copy.deepcopy for nested data."),
    q(E, "Why not remove items from a list while iterating over it?", ["It's slow", "Items get skipped because indexes shift", "It's invalid syntax", "It's fine"], 1, "Build a new list instead."),
    q(E, "Why might checking 'if x in big_list' inside a loop be slow?", ["It isn't", "Each check is O(n); convert big_list to a set first", "Lists are lazy", "Python limitation"], 1, "Complexity matters at scale."),
    q(E, "What happens when you change a dict's size while iterating over it?", ["Nothing", "RuntimeError: dictionary changed size during iteration", "Silent skip", "Sorted"], 1, "Iterate over a copy of the keys."),
    q(E, "What does sorted([\"b\", \"A\", \"a\"]) return?", ["['a', 'A', 'b']", "['A', 'a', 'b']", "['b', 'a', 'A']", "Error"], 1, "Uppercase sorts first; use key=str.lower."),
    q(E, "What does list(\"abc\") produce?", ["['abc']", "['a', 'b', 'c']", "Error", "('a', 'b', 'c')"], 1, "Strings are iterable."),
    q(E, "Which structure fits a fast FIFO queue?", ["list with pop(0)", "collections.deque", "set", "tuple"], 1, "list.pop(0) is O(n)."),
  ],
};
