import type { Lesson } from "../types";

// Java Engineer — Advanced Java Features
export const javaAdvancedLessons: Lesson[] = [
  {
    slug: "interfaces-and-default-methods",
    title: "Interfaces and Default Methods",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Interfaces are how Java code stays flexible: you program against a contract, not a specific class, so implementations can be swapped without touching the callers. Use case 1: A NotificationSender interface with EmailSender and SmsSender implementations — the order service just calls send() and doesn't care which one it got. Use case 2: Adding a new method to an interface that 20 classes already implement — a default method gives everyone a working version so nothing breaks (this is exactly how Java added forEach to every Collection in Java 8). Use case 3: Writing a lambda for a Comparator or a Runnable — lambdas only work because those are functional interfaces. The GQ tests default-method rules, especially what happens when two interfaces provide the same default.",
      },
      {
        heading: "Defining and Implementing an Interface",
        content:
          "An interface declares methods a class promises to provide. Interface methods without a body are implicitly public and abstract, and interface fields are implicitly public static final (constants). A class uses implements and can implement any number of interfaces, but must provide every abstract method (or be declared abstract itself). An interface can extend other interfaces.",
        code: `interface Shape {
    double PI = 3.14159;        // implicitly public static final
    double area();              // implicitly public abstract
}

interface Named {
    String name();
}

class Circle implements Shape, Named {   // many interfaces allowed
    private final double r;

    Circle(double r) {
        this.r = r;
    }

    @Override
    public double area() {                // must be public
        return PI * r * r;
    }

    @Override
    public String name() {
        return "circle";
    }
}`,
      },
      {
        heading: "Default Methods",
        content:
          "A default method has a body inside the interface, marked with the default keyword. Implementing classes inherit it automatically and can override it if they want. The main purpose is backward compatibility: you can add behaviour to an existing interface without breaking every class that already implements it.",
        code: `interface Greeter {
    String name();
    default String greet() {             // has a body
        return "Hello, " + name();
    }
}

class English implements Greeter {
    @Override
    public String name() {
        return "Ana";
    }
}

class Formal implements Greeter {
    @Override
    public String name() {
        return "Dr. Smith";
    }

    @Override
    public String greet() {
        return "Good day, " + name();
    }
}

System.out.println(new English().greet());  // Hello, Ana
System.out.println(new Formal().greet());   // Good day, Dr. Smith`,
      },
      {
        heading: "Static and Private Interface Methods",
        content:
          "Static methods in an interface belong to the interface itself and are called as InterfaceName.method() — they are not inherited by implementing classes, so you cannot call them on an instance or through the implementing class's name. Java designed it that way so a class implementing two interfaces with the same static method never faces an ambiguous call. Since Java 9, interfaces can also have private methods, which let several default methods share helper code without exposing it — anything non-private in an interface becomes part of the public contract that every caller can use.",
        code: `interface Validator {
    boolean isValid(String s);

    static Validator notEmpty() {             // factory method on the interface
        return s -> s != null && !s.isEmpty();
    }

    default Validator and(Validator other) {
        return s -> check(s) && other.isValid(s);
    }

    private boolean check(String s) {         // shared helper, not visible outside
        return isValid(s);
    }
}

Validator v = Validator.notEmpty();          // called on the interface
System.out.println(v.isValid(""));           // false`,
      },
      {
        heading: "The Diamond Problem: Conflicting Defaults",
        content:
          "If a class implements two interfaces that both provide a default method with the same signature, the code will not compile until the class overrides that method itself — Java refuses to guess which version you meant, because silently picking one could run the wrong logic. Inside the override, InterfaceName.super.method() calls a specific interface's version. Rule of precedence: a method from a class (including a superclass) always wins over an interface default, and a more specific interface wins over the interface it extends.",
        code: `interface A {
    default String hello() {
        return "A";
    }
}

interface B {
    default String hello() {
        return "B";
    }
}

class C implements A, B {
    @Override
    public String hello() {               // required — otherwise compile error
        return A.super.hello() + B.super.hello();
    }
}

System.out.println(new C().hello());   // AB`,
      },
      {
        heading: "Functional Interfaces and Lambdas",
        content:
          "A functional interface has exactly one abstract method (default and static methods don't count). Any functional interface can be implemented with a lambda or a method reference: a lambda is just one body with no method name, so the compiler needs exactly one abstract method to attach it to. @FunctionalInterface makes the compiler enforce the single-abstract-method rule, so if someone later adds a second abstract method, the error points straight at the interface instead of at lambdas scattered across the codebase. java.util.function provides the common ones: Function<T,R>, Predicate<T>, Consumer<T>, Supplier<T> and BiFunction<T,U,R>.",
        code: `@FunctionalInterface
interface Calculator {
    int apply(int a, int b);
}

Calculator add = (a, b) -> a + b;
Calculator max = Math::max;            // method reference
System.out.println(add.apply(2, 3));   // 5

Predicate<String> isLong = s -> s.length() > 5;
Function<String, Integer> length = String::length;
System.out.println(isLong.test("interface"));  // true`,
      },
      {
        heading: "Interface vs Abstract Class",
        content:
          "Choose an interface for a capability many unrelated classes can share (Comparable, Runnable, Serializable) — a class can implement many. Choose an abstract class when subclasses share state (instance fields) and constructor logic — a class can extend only one. Interfaces cannot have instance fields or constructors; abstract classes can.",
      },
      {
        heading: "Common Traps",
        content:
          "Implementing an interface method with a weaker access modifier (default/package-private instead of public) is a compile error, because interface methods are public. Interface constants are static final, so trying to reassign one is a compile error. Static interface methods can't be called through an implementing class. Two conflicting defaults force an override — the GQ often asks whether such a class compiles.",
        code: `interface Speaker {
    void speak();
}

class Quiet implements Speaker {
    // void speak() {
    // }                         // compile error: weaker access than public

    @Override
    public void speak() {        // correct
    }
}`,
      },
    ],
  },

  {
    slug: "generics",
    title: "Generics",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Generics let you write a class or method once and use it safely with many types, with the compiler catching type mistakes instead of your users. Use case 1: A repository class like Repository<User> and Repository<Order> sharing all its save/find logic without casting. Use case 2: A utility method such as findMax(List<T>) that works for numbers, dates or any Comparable type. Use case 3: An API response wrapper ApiResponse<T> that carries a typed payload, so callers get a User back instead of an Object they have to cast. Without generics you get ClassCastException at runtime; with them you get a compile error before the code ships.",
      },
      {
        heading: "Generic Classes",
        content:
          "A type parameter in angle brackets (conventionally T, E, K, V) is a placeholder for a real type that the caller supplies. The diamond operator <> lets the compiler infer the type on the right-hand side. Type arguments must be reference types (classes), not primitives, because the compiler treats T as an object under the hood — so use Integer instead of int (autoboxing handles the conversion).",
        code: `class Box<T> {
    private T value;

    void set(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

Box<String> b = new Box<>();     // diamond: type inferred
b.set("hello");
String s = b.get();              // no cast needed
// b.set(42);                    // compile error: 42 is not a String

// Box<int> bad;                 // compile error: must use Integer`,
      },
      {
        heading: "Generic Methods",
        content:
          "A method can declare its own type parameters before the return type. The compiler usually infers the type from the arguments, so you rarely have to write it explicitly.",
        code: `static <T> T firstOrDefault(List<T> list, T fallback) {
    return list.isEmpty() ? fallback : list.get(0);
}

String name = firstOrDefault(List.of("Ana", "Ben"), "none");  // T = String
Integer num = firstOrDefault(List.of(), 0);                     // T = Integer`,
      },
      {
        heading: "Bounded Type Parameters",
        content:
          "<T extends Something> restricts T to that type or its subtypes, which lets you call that type's methods on T. extends is used for both classes and interfaces here. Multiple bounds are joined with & (a class must come first).",
        code: `static <T extends Comparable<T>> T max(List<T> items) {
    T best = items.get(0);
    for (T item : items) {
        if (item.compareTo(best) > 0) {   // allowed: T is Comparable
            best = item;
        }
    }
    return best;
}

System.out.println(max(List.of(3, 9, 4)));        // 9
System.out.println(max(List.of("b", "z", "a")));  // z

static <T extends Number> double sum(List<T> nums) {
    return nums.stream().mapToDouble(Number::doubleValue).sum();
}`,
      },
      {
        heading: "Wildcards and PECS",
        content:
          "? means \"some unknown type\". ? extends T accepts T or any subtype — you can read items as T, but you can't add to it (the compiler doesn't know the exact type). ? super T accepts T or any supertype — you can add T values, but reading only gives Object. The rule of thumb is PECS: Producer Extends, Consumer Super. Important: List<Integer> is NOT a List<Number>, even though Integer is a Number — generics are invariant. If it were allowed, code holding it as a List<Number> could add a Double to a list meant only for Integers, and a later read would crash with ClassCastException.",
        code: `static double total(List<? extends Number> nums) {   // producer: read only
    double t = 0;
    for (Number n : nums) {
        t += n.doubleValue();
    }
    return t;
}
total(List.of(1, 2, 3));        // List<Integer> works
total(List.of(1.5, 2.5));       // List<Double> works

static void fill(List<? super Integer> out) {        // consumer: write
    out.add(1);
    out.add(2);
}
fill(new ArrayList<Number>());  // allowed

List<Integer> ints = new ArrayList<>();
// List<Number> nums = ints;    // compile error: generics are invariant`,
      },
      {
        heading: "Type Erasure",
        content:
          "Generics are a compile-time feature. After compiling, type parameters are erased (replaced by their bound, or Object), so at runtime a List<String> and a List<Integer> are the same class. That's why you can't do new T() (the runtime doesn't know which class T is), can't check an unknown object with instanceof List<String> (the runtime can only see that it's a List), can't create a generic array like new T[10], and can't overload methods that differ only by type argument. Since Java 16, instanceof List<String> is allowed when the compiler already knows the value is a List<String> — the check is then about the List part only — but on a plain Object it's still a compile error; use instanceof List<?>.",
        code: `List<String> a = new ArrayList<>();
List<Integer> b = new ArrayList<>();
System.out.println(a.getClass() == b.getClass());   // true — both ArrayList

Object obj = a;
// if (obj instanceof List<String>) { } // compile error: Object cannot be safely cast
System.out.println(obj instanceof List<?>);         // true — the wildcard is fine
// T item = new T();                    // compile error
// void print(List<String> x) {}        // these two can't both exist:
// void print(List<Integer> x) {}       // same erasure`,
      },
      {
        heading: "Common Traps",
        content:
          "Raw types (List instead of List<String>) switch off type checking and only produce a warning — Java still allows them so pre-generics code (before Java 5) keeps compiling — so a wrong type sneaks in and fails later with ClassCastException, often far from the line that caused it. Remember that List<Object> does not accept a List<String> — use List<?> to mean \"a list of anything\". Static fields can't use the class's type parameter, because there's only one static field shared by every Box<T>.",
        code: `List raw = new ArrayList();      // raw type — warning only
raw.add("text");
raw.add(42);                     // nothing stops this
List<String> strings = raw;      // unchecked warning
String s = strings.get(1);       // ClassCastException at runtime`,
      },
    ],
  },

  {
    slug: "collections-and-streams",
    title: "Collections and Streams",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Almost every Java service spends its day holding, searching and transforming groups of objects. Picking the right collection and using streams well decides both correctness and speed. Use case 1: Caching users by ID — a HashMap gives near-instant lookups instead of scanning a list. Use case 2: Removing duplicate email addresses from an import file — a Set does it automatically. Use case 3: Building a report of total sales per region from a list of orders — a stream with groupingBy does in three lines what used to take a page of loops. The GQ asks you to predict stream output and to choose the right collection for a scenario.",
      },
      {
        heading: "The Collections Framework",
        content:
          "List keeps insertion order and allows duplicates (ArrayList for fast index access, LinkedList for frequent inserts at the ends). Set rejects duplicates: HashSet has no guaranteed order, LinkedHashSet keeps insertion order, TreeSet keeps items sorted. Map stores key → value pairs with unique keys: HashMap (no order), LinkedHashMap (insertion order), TreeMap (sorted by key). Map is part of the framework but does not extend Collection.",
        code: `List<String> names = new ArrayList<>(List.of("b", "a", "b"));
System.out.println(names);              // [b, a, b] — order + duplicates kept

Set<String> unique = new TreeSet<>(names);
System.out.println(unique);             // [a, b] — sorted, no duplicates

Map<String, Integer> stock = new HashMap<>();
stock.put("apple", 3);
stock.put("apple", 5);                  // same key overwrites
System.out.println(stock.get("apple")); // 5
System.out.println(stock.getOrDefault("pear", 0)); // 0`,
      },
      {
        heading: "Immutable Collections and Common Operations",
        content:
          "List.of(), Set.of() and Map.of() create unmodifiable collections — calling add() or remove() on them throws UnsupportedOperationException, and they don't allow null elements (List.of(\"a\", null) throws NullPointerException). Both failures happen at runtime, not at compile time. Arrays.asList() returns a fixed-size list backed by the original array, and an array can't grow: you can set() elements but not add() or remove(). Use computeIfAbsent and merge to update maps without manual null checks — get() returns null for a missing key, so a hand-written count++ on it would throw NullPointerException.",
        code: `List<String> fixed = List.of("a", "b");
// fixed.add("c");        // UnsupportedOperationException

Map<String, Integer> counts = new HashMap<>();
for (String w : List.of("hi", "yo", "hi")) {
    counts.merge(w, 1, Integer::sum);   // add 1, or start at 1
}
System.out.println(counts);  // {hi=2, yo=1} (order not guaranteed)

Map<String, List<String>> groups = new HashMap<>();
groups.computeIfAbsent("team-a", k -> new ArrayList<>()).add("Ana");`,
      },
      {
        heading: "Stream Basics: Lazy Pipelines",
        content:
          "A stream is a pipeline: a source, zero or more intermediate operations (filter, map, sorted, distinct, limit) and one terminal operation (collect, forEach, count, reduce, findFirst). Intermediate operations are lazy — nothing runs until a terminal operation is called, which lets the stream skip work it doesn't need (findFirst stops at the first match instead of filtering the whole list). A stream can be consumed only once; reusing it throws IllegalStateException. Streams don't modify the source collection.",
        code: `List<Integer> nums = List.of(5, 2, 8, 1, 9);

List<Integer> result = nums.stream()
    .filter(n -> n > 2)        // 5, 8, 9
    .map(n -> n * 10)          // 50, 80, 90
    .sorted()
    .toList();                 // [50, 80, 90]

Stream<Integer> s = nums.stream();
s.count();
// s.count();                 // IllegalStateException: stream already used`,
      },
      {
        heading: "reduce, collect and Collectors",
        content:
          "reduce combines elements into one value, starting from an identity value. collect gathers results using a Collector: toList(), toSet(), joining(\", \"), toMap(keyFn, valueFn), groupingBy(classifier) and partitioningBy(predicate). groupingBy can take a downstream collector such as counting() or summingInt().",
        code: `int total = List.of(1, 2, 3, 4).stream()
    .reduce(0, Integer::sum);                 // 10

record Order(String region, int amount) {
}

List<Order> orders = List.of(
    new Order("EU", 100), new Order("US", 50), new Order("EU", 25));

Map<String, Integer> byRegion = orders.stream()
    .collect(Collectors.groupingBy(Order::region,
             Collectors.summingInt(Order::amount)));
// {EU=125, US=50}

String csv = Stream.of("a", "b", "c").collect(Collectors.joining(","));  // a,b,c`,
      },
      {
        heading: "Optional and Short-Circuiting",
        content:
          "findFirst(), findAny(), min() and max() return an Optional because the stream might be empty. Use orElse, orElseGet, orElseThrow or ifPresent instead of calling get() blindly — get() on an empty Optional throws NoSuchElementException, which is the same crash Optional was meant to prevent. anyMatch, allMatch, noneMatch, findFirst and limit are short-circuiting — they stop processing as soon as they know the answer.",
        code: `Optional<String> first = Stream.of("kiwi", "apple", "fig")
    .filter(s -> s.startsWith("a"))
    .findFirst();
System.out.println(first.orElse("none"));        // apple

boolean anyEmpty = Stream.of("a", "", "b").anyMatch(String::isEmpty);  // true

Optional<String> none = Stream.<String>empty().findFirst();
// none.get();          // NoSuchElementException`,
      },
      {
        heading: "Common Traps",
        content:
          "Removing items from a collection while looping over it with for-each throws ConcurrentModificationException — the loop's hidden iterator notices the list changed under it and stops rather than skip elements, leaving the list half-edited. Use removeIf() or an Iterator's own remove(). HashMap allows one null key; TreeMap (it must compare keys) and the Map.of() family throw NullPointerException on one. Collectors.toMap throws IllegalStateException on duplicate keys unless you pass a merge function. Because streams are lazy, a peek() or map() with a side effect never runs if there's no terminal operation.",
        code: `List<Integer> list = new ArrayList<>(List.of(1, 2, 3, 4));
// for (Integer n : list) if (n % 2 == 0) list.remove(n); // ConcurrentModificationException
list.removeIf(n -> n % 2 == 0);       // safe: [1, 3]

Stream.of(1, 2, 3).map(n -> {
    System.out.println(n);            // never prints — no terminal operation
    return n;
});`,
      },
    ],
  },

  {
    slug: "multithreading",
    title: "Multithreading",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Servers handle many requests at once, and batch jobs speed up by working in parallel — both mean multiple threads touching shared data. Get it wrong and you get bugs that only appear under load. Use case 1: A web server where two requests update the same account balance at the same time — without synchronization, one update silently overwrites the other. Use case 2: Calling three slow downstream APIs in parallel with an ExecutorService or CompletableFuture instead of one after another, cutting response time to the slowest call. Use case 3: A shared in-memory cache read by every request — ConcurrentHashMap keeps it safe without locking the whole map. The GQ focuses on race conditions, synchronized, volatile and the java.util.concurrent tools.",
      },
      {
        heading: "Creating Threads",
        content:
          "A thread runs a Runnable (a task with no return value). You can pass a Runnable or lambda to new Thread(...) and call start(), which runs the task on a new thread. Calling run() directly just runs it on the current thread — no new thread is created. join() makes the current thread wait until the other one finishes. A thread can be started only once.",
        code: `Thread t = new Thread(() -> System.out.println("worker: " + Thread.currentThread().getName()));
t.start();       // runs on a new thread
t.join();        // wait for it to finish

Thread t2 = new Thread(() -> System.out.println("hi"));
t2.run();        // runs on the CURRENT thread — not concurrent
// t.start();    // IllegalThreadStateException: already started`,
      },
      {
        heading: "Race Conditions and synchronized",
        content:
          "count++ looks like one step but is really three (read, add, write). If two threads do it at the same time, updates get lost. synchronized ensures only one thread at a time runs a block or method guarded by the same lock (monitor). A synchronized instance method locks on this; a synchronized static method locks on the Class object. Synchronization also guarantees visibility — changes made inside the block are seen by the next thread that takes the same lock.",
        code: `class Counter {
    private int count = 0;

    public void unsafeIncrement() {          // race condition
        count++;
    }

    public synchronized void increment() {   // one thread at a time
        count++;
    }

    public int get() {
        return count;
    }
}

// Two threads each calling unsafeIncrement() 10,000 times
// often end with a total below 20,000. With increment(), it's always 20,000.`,
      },
      {
        heading: "volatile and Atomic Variables",
        content:
          "volatile guarantees visibility: every read sees the latest write from any thread. It does NOT make compound actions like count++ atomic — two threads can still both read 5 and both write 6. It's ideal for a simple flag such as a stop signal: without volatile, a worker thread may keep reading its cached running = true and never stop. For counters, use the atomic classes (AtomicInteger, AtomicLong), which perform read-modify-write operations atomically without locks.",
        code: `class Worker implements Runnable {
    private volatile boolean running = true;    // visible to all threads

    public void stop() {
        running = false;
    }

    @Override
    public void run() {
        while (running) {
            // do work
        }
    }
}

AtomicInteger hits = new AtomicInteger();
hits.incrementAndGet();          // thread-safe count++
hits.addAndGet(5);
System.out.println(hits.get());  // 6`,
      },
      {
        heading: "ExecutorService and Futures",
        content:
          "Creating a raw Thread per task is expensive: each one is a real operating-system thread with its own memory (typically about 1 MB of stack), so thousands of them slow the server down or run it out of memory. An ExecutorService manages a pool of reusable threads: submit a Runnable or a Callable (which returns a value and can throw checked exceptions) and get back a Future. future.get() blocks until the result is ready. Always shut the executor down, or its threads keep the JVM alive and the program never exits. Since Java 19 you can instead write try (ExecutorService pool = ...) { ... } (try-with-resources): when the block ends, the pool is shut down and its tasks are waited for automatically. Java 21 also added virtual threads (Executors.newVirtualThreadPerTaskExecutor()) — lightweight threads managed by the JVM, cheap enough to create one per task.",
        code: `ExecutorService pool = Executors.newFixedThreadPool(4);

Future<Integer> f = pool.submit(() -> {   // Callable — returns a value
    Thread.sleep(100);
    return 42;
});

System.out.println(f.get());   // blocks until done: 42
pool.shutdown();               // stop accepting tasks, let running ones finish`,
      },
      {
        heading: "Locks, Concurrent Collections and CompletableFuture",
        content:
          "ReentrantLock gives more control than synchronized (tryLock with a timeout, fairness) but you must unlock in a finally block — if an exception skips the unlock, the lock stays held and every other thread waits for it forever. ConcurrentHashMap allows safe concurrent reads and writes without locking the whole map; CopyOnWriteArrayList suits lists read far more than written, because every write copies the whole underlying array — cheap reads, expensive writes. CompletableFuture chains asynchronous steps without blocking, and allOf waits for several tasks.",
        code: `Lock lock = new ReentrantLock();
lock.lock();
try {
    // critical section
} finally {
    lock.unlock();            // always release, even on exceptions
}

Map<String, Integer> visits = new ConcurrentHashMap<>();
visits.merge("home", 1, Integer::sum);   // atomic per key

CompletableFuture<String> user = CompletableFuture.supplyAsync(() -> "Ana");
CompletableFuture<String> greeting = user.thenApply(name -> "Hi " + name);
System.out.println(greeting.join());     // Hi Ana`,
      },
      {
        heading: "Deadlock and Common Traps",
        content:
          "A deadlock happens when two threads each hold a lock the other needs, so both wait forever. The usual fix is to always acquire locks in the same order. Other traps: wrapping a HashMap in Collections.synchronizedMap still needs manual locking while iterating, or another thread's put() mid-loop throws ConcurrentModificationException; using a plain HashMap from many threads can corrupt it, so entries silently go missing; Thread.sleep does not release locks, so other threads stay blocked for the whole sleep, while wait() does (and must be called inside synchronized, or it throws IllegalMonitorStateException).",
        code: `// Thread 1                      // Thread 2
synchronized (accountA) {         synchronized (accountB) {
    synchronized (accountB) {         synchronized (accountA) {
        transfer();                       transfer();
    }                                 }
}                                 }
// Each holds one lock and waits for the other → deadlock.
// Fix: both threads lock accountA first, then accountB.`,
      },
    ],
  },
];
