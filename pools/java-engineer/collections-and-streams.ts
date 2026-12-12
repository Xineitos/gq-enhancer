import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Collections Framework";
const B = "Immutable Collections and Common Operations";
const C = "Stream Basics: Lazy Pipelines";
const D = "reduce, collect and Collectors";
const E = "Optional and Short-Circuiting";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "collections-and-streams",
  idPrefix: "je.coll",
  questions: [
    q(A, "Which collection keeps insertion order and allows duplicates?", ["Set", "List", "Map", "TreeSet"], 1, "Lists are ordered and allow duplicates."),
    q(A, "What is the defining property of a Set?", ["Sorted elements", "No duplicate elements", "Key-value pairs", "Index access"], 1, "Sets reject duplicates."),
    q(A, "What iteration order does HashSet guarantee?", ["Insertion order", "Sorted order", "No guaranteed order", "Reverse order"], 2, "HashSet makes no ordering promise."),
    q(A, "Which Set keeps its elements sorted?", ["HashSet", "LinkedHashSet", "TreeSet", "EnumSet"], 2, "TreeSet orders by natural ordering or a Comparator."),
    q(A, "Which Set keeps insertion order?", ["HashSet", "LinkedHashSet", "TreeSet", "CopyOnWriteArraySet"], 1, "LinkedHashSet remembers insertion order."),
    q(A, "What does this print?", ["3", "5", "8", "[3, 5]"], 1, "Putting an existing key overwrites its value.", `Map<String, Integer> stock = new HashMap<>();
stock.put("apple", 3);
stock.put("apple", 5);
System.out.println(stock.get("apple"));`),
    q(A, "What does stock.getOrDefault(\"pear\", 0) return when pear isn't in the map?", ["null", "0", "Throws an exception", "pear"], 1, "getOrDefault returns the fallback for missing keys."),
    q(A, "Does Map extend the Collection interface?", ["Yes", "No", "Only HashMap", "Only TreeMap"], 1, "Map is part of the framework but separate from Collection."),
    q(A, "What is the time complexity of ArrayList.get(index)?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 0, "ArrayList is backed by an array, so index access is constant time."),
    q(A, "When is LinkedList a better fit than ArrayList?", ["Random access to items by their index", "Frequent inserts/removals at the ends", "Sorting very large lists in place", "Storing items using less memory"], 1, "LinkedList adds and removes at either end cheaply."),
    q(A, "How many null keys does HashMap allow?", ["None", "One", "Unlimited", "Only in Java 8+"], 1, "HashMap permits a single null key."),
    q(A, "What happens when you put a null key into a TreeMap using natural ordering?", ["Stored first", "NullPointerException", "Ignored", "Compile error"], 1, "TreeMap must compare keys, and null can't be compared."),
    q(A, "What does this print?", ["[b, a, b]", "[a, b]", "[b, a]", "[a, b, b]"], 1, "TreeSet removes duplicates and sorts.", `System.out.println(new TreeSet<>(List.of("b", "a", "b")));`),
    q(A, "An ArrayDeque used as a stack with push and pop behaves as...", ["FIFO", "LIFO", "Sorted", "Random"], 1, "push/pop work on the head — last in, first out."),
    q(A, "A Queue using offer and poll behaves as...", ["LIFO", "FIFO", "Sorted", "Random"], 1, "Queues process elements first in, first out."),

    q(B, "What happens when this runs?", ["It adds \"c\" to the end of the list", "It throws UnsupportedOperationException", "It's a compile error for the call", "It returns false and leaves the list as-is"], 1, "List.of creates an unmodifiable list.", `List<String> fixed = List.of("a", "b");
fixed.add("c");`),
    q(B, "What happens with List.of(\"a\", null)?", ["A list with a null", "NullPointerException", "Compile error", "The null is skipped"], 1, "The List.of / Set.of / Map.of factories reject null elements."),
    q(B, "Arrays.asList(1, 2, 3) returns a list that...", ["Is fully mutable in every way", "Allows set(), but not add/remove", "Allows add(), but not set()", "Is completely immutable"], 1, "It's a fixed-size view over the array."),
    q(B, "What does counts contain afterwards?", ["{hi=1, yo=1}", "{hi=2, yo=1}", "{hi=3}", "Compile error"], 1, "merge starts at 1 and sums for repeated keys.", `Map<String, Integer> counts = new HashMap<>();
for (String w : List.of("hi", "yo", "hi")) counts.merge(w, 1, Integer::sum);`),
    q(B, "What does map.computeIfAbsent(key, k -> new ArrayList<>()) do?", ["Always replaces the existing value", "Stores a value if the key's missing, then returns it", "Removes the key whenever its value is empty", "Returns null whenever the key is missing"], 1, "Perfect for grouping into lists without null checks."),
    q(B, "With Collections.unmodifiableList(original), are later changes to original visible through the wrapper?", ["No — the wrapper is a copy", "Yes — it's a read-only view", "Only additions show through", "It throws on any change"], 1, "unmodifiableList is a view; List.copyOf makes an independent copy."),

    q(C, "Intermediate stream operations such as filter and map are...", ["Executed immediately when called", "Lazy — run only on a terminal operation", "Executed in parallel by default", "Executed twice for safety"], 1, "Nothing happens until a terminal operation pulls data through."),
    q(C, "Which of these is a terminal operation?", ["filter", "map", "sorted", "collect"], 3, "collect produces a result and ends the pipeline."),
    q(C, "What is result?", ["[5, 8, 9]", "[50, 80, 90]", "[20, 50, 80, 90]", "[90, 80, 50]"], 1, "Filter keeps 5, 8, 9; map multiplies by 10; sorted orders them.", `List<Integer> result = List.of(5, 2, 8, 1, 9).stream()
    .filter(n -> n > 2)
    .map(n -> n * 10)
    .sorted()
    .toList();`),
    q(C, "What happens when you call a terminal operation on a stream that's already been used?", ["It restarts", "IllegalStateException", "Returns empty", "Compile error"], 1, "Streams can be consumed only once."),
    q(C, "Does list.stream().map(...).toList() change the original list?", ["Yes", "No", "Only for mutable lists", "Only map does"], 1, "Streams produce new results and leave the source untouched."),
    q(C, "What does this print?", ["1 2 3", "Nothing", "Compile error", "3"], 1, "There's no terminal operation, so the lazy map never runs.", `Stream.of(1, 2, 3).map(n -> {
    System.out.println(n);
    return n;
});`),
    q(C, "What does IntStream.range(0, 3) produce?", ["0, 1, 2, 3", "0, 1, 2", "1, 2, 3", "3"], 1, "range's end is exclusive; rangeClosed includes it."),
    q(C, "What does this produce?", ["[[1, 2], [3]]", "[1, 2, 3]", "[3]", "Compile error"], 1, "flatMap flattens nested lists into one stream.", `List.of(List.of(1, 2), List.of(3)).stream()
    .flatMap(List::stream)
    .toList();`),
    q(C, "What does sorted(Comparator.reverseOrder()) give for [3, 1, 2]?", ["[1, 2, 3]", "[3, 2, 1]", "[2, 1, 3]", "[3, 1, 2]"], 1, "reverseOrder sorts descending."),
    q(C, "What does Comparator.comparing(Person::age).thenComparing(Person::name) sort by?", ["Name first, then age for ties", "Age first, then name for ties", "Age only, ignoring name", "Name only, ignoring age"], 1, "thenComparing breaks ties from the first comparator."),
    q(C, "What does Stream.of(1, 1, 2).distinct().toList() return?", ["[1, 1, 2]", "[1, 2]", "[2]", "[1]"], 1, "distinct removes duplicates."),
    q(C, "What does Stream.of(5, 6, 7).limit(2).toList() return?", ["[6, 7]", "[5, 6]", "[5]", "[5, 6, 7]"], 1, "limit keeps the first n elements."),

    q(D, "What does this return?", ["4", "10", "24", "0"], 1, "reduce folds the values with the identity 0.", `List.of(1, 2, 3, 4).stream().reduce(0, Integer::sum);`),
    q(D, "What is byRegion?", ["{EU=2, US=1}", "{EU=125, US=50}", "{EU=100, US=50}", "[125, 50]"], 1, "groupingBy groups by region; summingInt adds the amounts.", `record Order(String region, int amount) {}
var orders = List.of(new Order("EU", 100), new Order("US", 50), new Order("EU", 25));
Map<String, Integer> byRegion = orders.stream()
    .collect(Collectors.groupingBy(Order::region, Collectors.summingInt(Order::amount)));`),
    q(D, "What does Stream.of(\"a\", \"b\", \"c\").collect(Collectors.joining(\",\")) return?", ["[a, b, c]", "a,b,c", "abc", "a, b, c"], 1, "joining concatenates with the delimiter."),
    q(D, "What does Collectors.partitioningBy(n -> n > 2) return?", ["Map<Integer, List<...>>", "Map<Boolean, List<...>>", "Two separate lists", "A Set"], 1, "Elements are split into true and false groups."),
    q(D, "What happens when Collectors.toMap sees two elements with the same key and no merge function?", ["Keeps the first", "Keeps the last", "IllegalStateException", "Creates a list"], 2, "Pass a merge function as the third argument to handle duplicates."),
    q(D, "What type does Collectors.counting() produce?", ["int", "Integer", "Long", "Double"], 2, "counting() returns a Long."),
    q(D, "What does stream.mapToInt(String::length).sum() avoid compared to map(...).reduce(0, Integer::sum)?", ["Laziness", "Boxing overhead", "Parallelism", "Ordering"], 1, "Primitive streams work with int directly instead of Integer objects."),

    q(E, "What do findFirst(), min() and max() return?", ["The element or null", "An Optional", "A List", "A boolean"], 1, "Optional represents a possibly-missing result."),
    q(E, "What does this print?", ["kiwi", "apple", "none", "Optional[apple]"], 1, "apple is the first element starting with 'a'.", `Optional<String> first = Stream.of("kiwi", "apple", "fig")
    .filter(s -> s.startsWith("a"))
    .findFirst();
System.out.println(first.orElse("none"));`),
    q(E, "What happens when you call get() on an empty Optional?", ["Returns null", "NoSuchElementException", "Returns an empty string", "Compile error"], 1, "Use orElse, orElseGet or orElseThrow instead."),
    q(E, "What does Stream.of(\"a\", \"\", \"b\").anyMatch(String::isEmpty) return?", ["false", "true", "\"\"", "1"], 1, "One element is empty."),
    q(E, "What does allMatch return on an empty stream?", ["false", "true", "Throws", "null"], 1, "Vacuously true — no element fails the condition."),
    q(E, "Which operation is short-circuiting?", ["map", "sorted", "anyMatch", "collect"], 2, "anyMatch stops at the first match."),

    q(F, "What happens when this runs?", ["It removes all of the even numbers", "It throws ConcurrentModificationException", "It's a compile error for the loop", "It removes nothing from the list"], 1, "Modifying a list while iterating with for-each breaks the iterator.", `List<Integer> list = new ArrayList<>(List.of(1, 2, 3, 4));
for (Integer n : list) if (n % 2 == 0) list.remove(n);`),
    q(F, "What does list.removeIf(n -> n % 2 == 0) leave in [1, 2, 3, 4]?", ["[2, 4]", "[1, 3]", "[]", "[1, 2, 3, 4]"], 1, "removeIf safely removes matching elements."),
    q(F, "Is Iterator.remove() safe to call during iteration?", ["No", "Yes", "Only for sets", "Only for maps"], 1, "Removing through the iterator keeps it consistent."),
    q(F, "What's true about list.parallelStream().forEach(System.out::println)?", ["Output is always in list order", "Output order isn't guaranteed", "It doesn't compile", "It runs single-threaded"], 1, "Use forEachOrdered if order matters."),
  ],
};
