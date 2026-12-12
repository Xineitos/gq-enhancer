import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Creating Threads";
const B = "Race Conditions and synchronized";
const C = "volatile and Atomic Variables";
const D = "ExecutorService and Futures";
const E = "Locks, Concurrent Collections and CompletableFuture";
const F = "Deadlock and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "multithreading",
  idPrefix: "je.thread",
  questions: [
    q(A, "Which method actually starts a new thread?", ["run()", "start()", "execute()", "begin()"], 1, "start() creates the thread and calls run() on it."),
    q(A, "What happens when you call thread.run() directly?", ["A new thread starts running the task", "The task runs on the current thread", "A compile error for calling run()", "An IllegalStateException is thrown"], 1, "run() is just a normal method call."),
    q(A, "What happens when start() is called twice on the same Thread?", ["It runs the task a second time", "IllegalThreadStateException", "Nothing — the call is ignored", "It restarts the thread from scratch"], 1, "A thread can only be started once."),
    q(A, "What does t.join() do?", ["Merges the two threads into one", "Makes the current thread wait for t to finish", "Starts thread t if it isn't running", "Stops thread t immediately"], 1, "join blocks until the other thread completes."),
    q(A, "How does Callable differ from Runnable?", ["Callable can't be used with executors", "Callable returns a value and may throw checked ones", "Runnable returns a value; Callable doesn't", "There's no difference between them"], 1, "Runnable.run() returns void; Callable.call() returns a result."),
    q(A, "What's the usual preferred way to define a thread's work?", ["Extend Thread and override run()", "Implement Runnable (often as a lambda)", "Override main() in a new class", "Use static initialiser blocks"], 1, "Implementing Runnable keeps your class free to extend something else."),
    q(A, "What does Thread.sleep(1000) do?", ["Stops every thread running in the JVM", "Pauses the current thread for ~1 second", "Kills the thread after one second", "Releases every lock the thread holds"], 1, "It pauses only the calling thread (and throws InterruptedException)."),
    q(A, "What does Thread.currentThread().getName() return inside main()?", ["Thread-0", "main", "null", "MainThread"], 1, "The JVM runs main on a thread named \"main\"."),
    q(A, "What is a daemon thread?", ["A high-priority worker thread for urgent tasks", "A background thread that won't keep the JVM alive", "A thread that can never be interrupted", "The application's main thread that runs main()"], 1, "The JVM exits once only daemon threads remain."),
    q(A, "What happens when interrupt() is called on a thread that's sleeping?", ["Nothing — sleeping threads ignore it", "Its sleep throws InterruptedException", "It's killed immediately", "It sleeps for longer"], 1, "Interruption wakes blocking calls with InterruptedException."),

    q(B, "Is count++ atomic?", ["Yes — it's a single operation", "No — it's read, add, then write", "Only for int variables", "Only from Java 17 onwards"], 1, "Another thread can interleave between the steps."),
    q(B, "Two threads each call unsafeIncrement() 10,000 times on a shared counter. What's the likely total?", ["Exactly 20,000 every time", "20,000 or less — updates get lost", "Exactly 10,000 every time", "More than 20,000 on fast machines"], 1, "Race conditions lose increments.", `public void unsafeIncrement() { count++; }`),
    q(B, "What does a synchronized instance method lock on?", ["The class object", "this — the current object", "A global JVM lock", "Nothing at all"], 1, "Instance methods use the object's monitor."),
    q(B, "What does a synchronized static method lock on?", ["this", "The Class object", "Nothing", "The thread"], 1, "Static methods have no instance, so they lock the Class."),
    q(B, "Which is the correct synchronized block syntax?", ["synchronized { /* code */ }", "synchronized (lockObject) { }", "lock(lockObject) { /* code */ }", "@Synchronized { /* code */ }"], 1, "A block names the object whose monitor it takes."),
    q(B, "Besides mutual exclusion, what does synchronized guarantee?", ["Faster execution of the code inside the block", "Visibility to the next thread taking the lock", "A fixed ordering of every thread in the JVM", "Complete freedom from any possible deadlocks"], 1, "Releasing and acquiring a lock creates a happens-before relationship."),
    q(B, "Two threads call two different synchronized methods on the SAME object at once. What happens?", ["Both run together", "They run one at a time", "Deadlock", "Exception"], 1, "Both methods use the same object lock."),
    q(B, "Two threads call a synchronized method on two DIFFERENT objects. What happens?", ["They wait for each other", "They can run at the same time", "Deadlock", "Exception"], 1, "Each object has its own lock."),
    q(B, "A thread holding a lock calls another synchronized method on the same object. What happens?", ["It deadlocks on its own lock", "It proceeds — Java locks are reentrant", "An exception is thrown", "It must release the lock first"], 1, "Intrinsic locks are reentrant."),
    q(B, "What is a race condition?", ["Threads running too fast to keep track of", "A bug where results depend on thread timing", "A deadlock between two waiting threads", "Starvation of low-priority threads"], 1, "Unsynchronized shared state leads to timing-dependent results."),

    q(C, "What does volatile guarantee?", ["Atomicity of compound read-modify-writes", "Visibility of the latest write to all threads", "Mutual exclusion between threads", "Prevention of deadlocks between threads"], 1, "volatile ensures reads see the most recent write."),
    q(C, "Is count++ thread-safe if count is volatile?", ["Yes — volatile makes count++ atomic", "No — compound actions still aren't atomic", "Only for long values, not for int", "Only on single-CPU machines"], 1, "Use AtomicInteger or synchronization for counters."),
    q(C, "What's the best fit for a simple stop flag read by a worker loop?", ["A plain boolean", "A volatile boolean", "A static int", "A String"], 1, "volatile makes the worker see the change promptly."),
    q(C, "What does AtomicInteger.incrementAndGet() do?", ["Increments without any thread safety", "Atomically increments, returning the new value", "Increments, returning the old value", "Locks the whole class while incrementing"], 1, "It's a lock-free atomic count++."),
    q(C, "What does this print?", ["5", "6", "1", "0"], 1, "1 after incrementAndGet, then +5.", `AtomicInteger hits = new AtomicInteger();
hits.incrementAndGet();
hits.addAndGet(5);
System.out.println(hits.get());`),
    q(C, "What does compareAndSet(expected, newValue) do?", ["Always sets the value to newValue", "Sets it only if the value equals expected", "Compares two atomic variables for equality", "Resets the value to zero if they match"], 1, "CAS is the building block of lock-free algorithms."),

    q(D, "What does Executors.newFixedThreadPool(4) create?", ["4 new threads per task", "A pool of 4 reusable threads", "A single thread", "4 processes"], 1, "Tasks queue up and are run by the 4 pooled threads."),
    q(D, "What does submit(Callable) return?", ["The result directly", "A Future", "A Thread", "void"], 1, "The Future gives access to the result later."),
    q(D, "What does future.get() do?", ["Returns immediately with null", "Blocks until the result is ready", "Cancels the running task", "Starts the task if needed"], 1, "get() waits for completion."),
    q(D, "What happens if you never call shutdown() on an ExecutorService?", ["Nothing — the JVM exits normally", "Its threads can keep the JVM running", "Queued tasks are cancelled", "A compile error"], 1, "Non-daemon pool threads stay alive waiting for work."),
    q(D, "How does shutdown() differ from shutdownNow()?", ["They're identical in behaviour", "shutdown lets running tasks finish; shutdownNow tries to interrupt them", "shutdownNow waits for every task; shutdown interrupts them", "shutdown terminates the JVM; shutdownNow only stops the pool"], 1, "shutdownNow also returns the queued tasks that never started."),
    q(D, "What does invokeAll(tasks) return?", ["The first result", "A list of Futures for all tasks", "void", "A single combined value"], 1, "It runs every task and returns their Futures."),
    q(D, "A Callable throws an exception. How does it surface?", ["It's lost silently inside the thread pool", "future.get() throws an ExecutionException", "The whole thread pool crashes and stops", "It's reported as a compile-time error"], 1, "getCause() gives the original exception."),

    q(E, "Where must lock.unlock() be called when using ReentrantLock?", ["At the start", "In a finally block", "In a catch block only", "It's automatic"], 1, "finally guarantees release even if an exception is thrown."),
    q(E, "What advantage does lock.tryLock(1, SECONDS) give?", ["Faster locking than calling lock()", "It avoids waiting forever for a lock", "It locks two objects at the same time", "It prevents any exceptions from locking"], 1, "You can give up and handle contention."),
    q(E, "Why is ConcurrentHashMap preferred over Collections.synchronizedMap for many threads?", ["It allows null keys and null values", "Finer locking gives better concurrency", "It keeps its keys in sorted order", "It's immutable once it's been built"], 1, "Readers and writers on different parts of the map don't block each other."),
    q(E, "Does ConcurrentHashMap allow null keys or values?", ["Yes", "No", "Keys only", "Values only"], 1, "nulls are rejected to avoid ambiguity in concurrent reads."),
    q(E, "When does CopyOnWriteArrayList fit best?", ["Frequent writes", "Many reads, very few writes", "Sorting", "Large batches of inserts"], 1, "Every write copies the array, so reads are lock-free but writes are costly."),
    q(E, "What can happen if a plain HashMap is updated by several threads without synchronization?", ["Nothing — HashMap is thread-safe", "Lost updates or a corrupted map", "Automatic locking on writes", "A compile error"], 1, "HashMap isn't thread-safe."),
    q(E, "What does this print?", ["Ana", "Hi Ana", "Hi null", "Compile error"], 1, "thenApply transforms the async result.", `CompletableFuture<String> user = CompletableFuture.supplyAsync(() -> "Ana");
System.out.println(user.thenApply(name -> "Hi " + name).join());`),
    q(E, "When do you use thenCompose instead of thenApply?", ["Never — thenApply covers every case", "When the next step returns a CompletableFuture", "For synchronous code only, never async", "To cancel the future before it completes"], 1, "thenCompose flattens CompletableFuture<CompletableFuture<T>>."),
    q(E, "What does CompletableFuture.allOf(a, b, c) do?", ["Returns the fastest result", "Completes when all of them complete", "Cancels all of them", "Runs them one after another"], 1, "Use it to wait for several async tasks."),
    q(E, "What is CountDownLatch used for?", ["Locking a method for a single thread", "Making threads wait until a count hits zero", "Counting the threads in a pool", "Scheduling tasks at fixed times"], 1, "e.g. wait until N workers have finished."),

    q(F, "What is a deadlock?", ["A thread that runs more slowly than others", "Threads each waiting forever on the other's lock", "An exception that's thrown by a thread", "A race condition on a shared counter"], 1, "Neither thread can proceed."),
    q(F, "What's the standard way to prevent the classic two-lock deadlock?", ["Use more threads to share the work", "Always acquire the locks in the same order", "Add sleep calls between locks", "Make the lock fields volatile"], 1, "Consistent lock ordering removes the circular wait."),
    q(F, "Does Thread.sleep() release locks the thread holds?", ["Yes", "No", "Only volatile ones", "Only after 1 second"], 1, "Sleeping while holding a lock blocks other threads."),
    q(F, "What happens if wait() is called without holding the object's lock?", ["It waits normally for notify", "IllegalMonitorStateException", "A deadlock with other threads", "A compile error"], 1, "wait/notify must be called inside synchronized on that object."),
    q(F, "Does wait() release the lock while waiting?", ["No", "Yes", "Only after notify", "Only for static locks"], 1, "That's the key difference from sleep()."),
    q(F, "Why are immutable objects useful in multithreaded code?", ["They're faster to create than mutable ones", "They can be shared across threads lock-free", "They prevent every possible deadlock", "They use less memory than mutable ones"], 1, "State that never changes can't race."),
    q(F, "What does Thread.yield() do?", ["Stops the current thread", "Hints the thread will let others run", "Releases every lock it holds", "Waits until notify is called"], 1, "It's only a scheduler hint and may be ignored."),
  ],
};
