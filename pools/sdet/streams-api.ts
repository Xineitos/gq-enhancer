import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Creating a Pipeline";
const B = "Intermediate Operations Are Lazy";
const C = "Terminal Operations";
const D = "Collectors";
const E = "Pitfalls";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "streams-api",
  idPrefix: "sdet.streams",
  questions: [
    q(A, "What are the parts of a stream pipeline?", ["A source only, consumed by a for-each loop", "A source, zero or more intermediate ops, one terminal op", "A source and at least two terminal operations", "A loop wrapped around a collection's iterator"], 1, "Pipeline structure."),
    q(A, "Does a stream modify its source collection?", ["Yes", "No", "Only with map", "Only with filter"], 1, "Non-destructive."),
    q(A, "Can a stream be reused after a terminal operation?", ["Yes — it can be replayed any number of times", "No — it throws IllegalStateException", "Only sequential streams can be reused", "Only parallel streams can be reused"], 1, "Single use."),
    q(A, "Which creates a stream from values?", ["Stream.new(1, 2)", "Stream.of(1, 2, 3)", "List.stream(1, 2)", "new Stream()"], 1, "Factory method."),
    q(A, "Which creates an IntStream of 0 to 4?", ["IntStream.of(5)", "IntStream.range(0, 5)", "IntStream.rangeClosed(0, 5)", "IntStream.to(4)"], 1, "End exclusive."),
    q(A, "IntStream.rangeClosed(1, 3) produces?", ["1, 2", "1, 2, 3", "0, 1, 2, 3", "1, 3"], 1, "End inclusive."),
    q(A, "How do you get a stream from a List?", ["list.toStream()", "list.stream()", "Stream(list)", "list.iterate()"], 1, "Collection.stream()."),
    q(A, "How do you get a stream from an array?", ["array.stream()", "Arrays.stream(array)", "Stream.array()", "List.of(array)"], 1, "Arrays utility."),
    q(A, "What does toList() (Java 16+) return?", ["A mutable ArrayList", "An unmodifiable List", "A Set", "An array"], 1, "Unmodifiable."),
    q(A, "Do streams store data?", ["Yes — they hold a copy of the data", "No — they process data from a source", "Only sorted streams keep the data", "Only parallel streams keep the data"], 1, "Views over data."),
    q(B, "Which is an intermediate operation?", ["count", "filter", "collect", "forEach"], 1, "Returns a stream."),
    q(B, "Which is a terminal operation?", ["map", "collect", "sorted", "peek"], 1, "Produces a result."),
    q(B, "What does this print?", ["a b c", "Nothing", "Error", "abc"], 1, "No terminal operation.", `Stream.of("a", "b", "c").peek(System.out::println);`),
    q(B, "When do intermediate operations execute?", ["Immediately, as each one is called", "Only when a terminal operation runs", "At compile time, by the compiler", "Never — they're just declarations"], 1, "Lazy."),
    q(B, "What does map do?", ["Filters elements", "Transforms each element", "Sorts", "Counts"], 1, "One-to-one."),
    q(B, "What does filter do?", ["Transforms each element into another", "Keeps elements matching a predicate", "Sorts the elements by natural order", "Removes elements that are duplicated"], 1, "Predicate."),
    q(B, "What does distinct do?", ["Sorts the elements", "Removes duplicates (via equals)", "Counts the elements", "Limits the stream's size"], 1, "Unique elements."),
    q(B, "What does limit(3) do?", ["Skips the first 3 elements", "Keeps at most the first 3 elements", "Repeats the stream 3 times", "Sorts and keeps the top 3"], 1, "Short-circuits."),
    q(B, "What does skip(2) do?", ["Keeps only the first 2 elements", "Discards the first 2 elements", "Limits the stream to 2 elements", "Repeats each element twice"], 1, "Offset."),
    q(B, "What does this print?", ["1 2 3 4 5", "1 2 4 8 16", "Infinite output", "2 4 6 8 10"], 1, "limit stops the infinite stream.", `Stream.iterate(1, n -> n * 2).limit(5).forEach(n -> System.out.print(n + " "));`),
    q(B, "What does flatMap do?", ["The same as map, applied to each item twice", "Maps each element to a stream, then flattens", "Filters out the null elements before mapping", "Sorts nested collections in place, then maps"], 1, "List<List<T>> → Stream<T>."),
    q(B, "sorted() with no arguments uses?", ["A random order each run", "Natural ordering (Comparable)", "The original insertion order", "Reverse natural ordering"], 1, "Natural order."),
    q(B, "How do you sort users by name?", ["sorted(User::name)", "sorted(Comparator.comparing(User::name))", "sorted(Comparator.naturalOrder(User::name))", "sort(Comparator.comparing(User::name))"], 1, "Comparator."),
    q(C, "What does count() return?", ["int", "long", "Integer", "Optional"], 1, "Long count."),
    q(C, "What does findFirst() return?", ["The element or null", "An Optional", "A List", "A boolean"], 1, "May be empty."),
    q(C, "What does anyMatch return?", ["A list of the matching elements", "A boolean: true if any element matches", "An Optional holding the first match", "A count of the matching elements"], 1, "Short-circuit."),
    q(C, "allMatch on an empty stream returns?", ["false", "true", "Exception", "null"], 1, "Vacuously true."),
    q(C, "noneMatch(x -> x > 5) on [1, 2, 3]?", ["false", "true", "Exception", "3"], 1, "None exceed 5."),
    q(C, "What does this return?", ["6", "10", "0", "4"], 1, "Sum with identity 0.", `Stream.of(1, 2, 3, 4).reduce(0, Integer::sum)`),
    q(C, "How do you sum an int property?", ["map(Order::qty).sum()", "mapToInt(Order::qty).sum()", "sum(Order::qty)", "reduce(Order::qty)"], 1, "Primitive stream."),
    q(C, "IntStream.average() returns?", ["double", "OptionalDouble", "int", "Double"], 1, "May be empty."),
    q(C, "max(Comparator) returns?", ["The element", "An Optional", "A boolean", "A list"], 1, "May be empty."),
    q(C, "Which checks a list of prices is sorted ascending?", ["prices.stream().sorted().equals(prices)", "IntStream.range(1, n).allMatch(i -> p.get(i - 1) <= p.get(i))", "IntStream.range(0, n).anyMatch(i -> p.get(i) <= p.get(i + 1))", "prices.stream().sorted().count() == prices.size()"], 1, "Pairwise check."),
    q(C, "forEach on a stream returns?", ["A stream", "void", "A list", "An Optional"], 1, "Terminal, side effect."),
    q(D, "Collectors.toSet() returns?", ["A List", "A Set", "A Map", "An array"], 1, "Unique elements."),
    q(D, "What does Collectors.joining(\", \") produce?", ["A List containing each of the elements", "A single String, elements separated by \", \"", "A Set of the elements with \", \" removed", "A Map from each index to its element"], 1, "Concatenation."),
    q(D, "groupingBy(Result::type) produces?", ["List<Result>", "Map<Type, List<Result>>", "Set<Type>", "Map<Type, Long>"], 1, "Grouped lists."),
    q(D, "groupingBy(Result::type, counting()) produces?", ["Map<Type, List<Result>>", "Map<Type, Long>", "List<Long>", "Long"], 1, "Counts per group."),
    q(D, "partitioningBy(r -> r.passed()) produces?", ["Map<String, List<Result>>", "Map<Boolean, List<Result>>", "Two separate List<Result>", "Set<Boolean>"], 1, "true/false keys."),
    q(D, "toMap with duplicate keys and no merge function?", ["It keeps the first value", "It throws IllegalStateException", "It keeps the last value", "It ignores the duplicates"], 1, "Pass a merge function."),
    q(D, "How do you keep the last value on duplicate keys in toMap?", ["Not possible", "toMap(k, v, (a, b) -> b)", "toMap(k, v, last)", "toSet()"], 1, "Merge function."),
    q(D, "What does this produce?", ["\"abc\"", "\"a-b-c\"", "[a, b, c]", "\"a b c\""], 1, "Joined with -.", `Stream.of("a", "b", "c").collect(Collectors.joining("-"))`),
    q(D, "Collectors.toList() vs Stream.toList()?", ["They're identical in behaviour and in their guarantees", "Collectors.toList() guarantees nothing; toList() is unmodifiable", "Stream.toList() returns a mutable ArrayList you can add to", "Neither exists — both were removed in modern Java"], 1, "Subtle difference."),
    q(E, "Why avoid side effects in map or filter?", ["They noticeably slow the pipeline down", "They make pipelines unpredictable, esp. in parallel", "They cause a compile error in the lambda", "They aren't permitted by the Stream API"], 1, "Keep lambdas pure."),
    q(E, "Modifying the source list inside forEach causes?", ["Nothing — modifying it there is safe", "ConcurrentModificationException (or undefined behaviour)", "Faster iteration, since elements are already loaded", "The list gets sorted as a side effect of iterating"], 1, "Don't mutate the source."),
    q(E, "When might parallelStream() help?", ["Always — it's faster for every workload", "CPU-heavy work on large data, no shared mutable state", "For small lists of only a handful of items", "For I/O-bound UI test steps run in a browser"], 1, "Overhead otherwise."),
    q(E, "A pipeline uses map to log values but has no terminal op. Result?", ["Logs print", "Nothing happens", "Exception", "Compile error"], 1, "Lazy."),
    q(E, "List<List<String>> to a flat List<String>?", ["map(List::stream)", "flatMap(List::stream)", "filter(List::isEmpty)", "distinct()"], 1, "Flatten."),
    q(E, "Which is clearer for collecting visible element texts?", ["A nested for loop with an if inside that adds each visible text to a list", "elements.stream().filter(WebElement::isDisplayed).map(WebElement::getText).toList()", "elements.stream().map(WebElement::getText).filter(WebElement::isDisplayed).toList()", "A while loop over an iterator, removing hidden elements as it goes"], 1, "Readable pipeline."),
    q(E, "Calling get() on an empty Optional from findFirst()?", ["Returns null", "Throws NoSuchElementException", "Returns an empty string", "Returns 0"], 1, "Use orElse/orElseThrow."),
  ],
};
