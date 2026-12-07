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
    q(A, "What happens when you call thread.run() directly?", ["A new thread starts", "The task runs on the current thread", "Compile error", "IllegalStateException"], 1, "run() is just a normal method call."),
    q(A, "What happens when start() is called twice on the same Thread?", ["It runs twice", "IllegalThreadStateException", "Nothing", "It restarts"], 1, "A thread can only be started once."),
    q(A, "What does t.join() do?", ["Merges two threads", "Makes the current thread wait until t finishes", "Starts t", "Stops t"], 1, "join blocks until the other thread completes."),
    q(A, "How does Callable differ from Runnable?", ["Callable can't be used with executors", "Callable returns a value and can throw checked exceptions", "Runnable returns a value", "No difference"], 1, "Runnable.run() returns void; Callable.call() returns a result."),
    q(A, "What's the usual preferred way to define a thread's work?", ["Extend Thread", "Implement Runnable (often as a lambda)", "Override main", "Use static blocks"], 1, "Implementing Runnable keeps your class free to extend something else."),
    q(A, "What does Thread.sleep(1000) do?", ["Stops all threads", "Pauses the current thread for about a second", "Kills the thread", "Releases all locks"], 1, "It pauses only the calling thread (and throws InterruptedException)."),
    q(A, "What does Thread.currentThread().getName() return inside main()?", ["Thread-0", "main", "null", "MainThread"], 1, "The JVM runs main on a thread named \"main\"."),
    q(A, "What is a daemon thread?", ["A high-priority thread", "A background thread that doesn't keep the JVM alive", "A thread that can't be interrupted", "The main thread"], 1, "The JVM exits once only daemon threads remain."),
    q(A, "What happens when interrupt() is called on a thread that's sleeping?", ["Nothing", "Its sleep throws InterruptedException", "It's killed immediately", "It sleeps longer"], 1, "Interruption wakes blocking calls with InterruptedException."),

    q(B, "Is count++ atomic?", ["Yes", "No — it's read, add, then write", "Only for int", "Only in Java 17"], 1, "Another thread can interleave between the steps."),
    q(B, "Two threads each call unsafeIncrement() 10,000 times on a shared counter. What's the likely total?", ["Exactly 20,000", "20,000 or less — updates get lost", "Exactly 10,000", "More than 20,000"], 1, "Race conditions lose increments.", `public void unsafeIncrement() { count++; }`),
    q(B, "What does a synchronized instance method lock on?", ["The class", "this — the current object", "A global lock", "Nothing"], 1, "Instance methods use the object's monitor."),
    q(B, "What does a synchronized static method lock on?", ["this", "The Class object", "Nothing", "The thread"], 1, "Static methods have no instance, so they lock the Class."),
    q(B, "Which is the correct synchronized block syntax?", ["synchronized { }", "synchronized (lockObject) { }", "lock(lockObject) { }", "@Synchronized { }"], 1, "A block names the object whose monitor it takes."),
    q(B, "Besides mutual exclusion, what does synchronized guarantee?", ["Faster code", "Visibility — changes are seen by the next thread taking the same lock", "Ordering of all threads", "Deadlock freedom"], 1, "Releasing and acquiring a lock creates a happens-before relationship."),
    q(B, "Two threads call two different synchronized methods on the SAME object at once. What happens?", ["Both run together", "They run one at a time", "Deadlock", "Exception"], 1, "Both methods use the same object lock."),
    q(B, "Two threads call a synchronized method on two DIFFERENT objects. What happens?", ["They wait for each other", "They can run at the same time", "Deadlock", "Exception"], 1, "Each object has its own lock."),
    q(B, "A thread holding a lock calls another synchronized method on the same object. What happens?", ["Deadlock", "It proceeds — Java locks are reentrant", "Exception", "It must release first"], 1, "Intrinsic locks are reentrant."),
    q(B, "What is a race condition?", ["Threads running too fast", "A bug where the result depends on the timing of thread interleaving", "A deadlock", "Thread starvation"], 1, "Unsynchronized shared state leads to timing-dependent results."),

    q(C, "What does volatile guarantee?", ["Atomicity", "Visibility of the latest write to all threads", "Mutual exclusion", "Deadlock prevention"], 1, "volatile ensures reads see the most recent write."),
    q(C, "Is count++ thread-safe if count is volatile?", ["Yes", "No — volatile doesn't make compound actions atomic", "Only for long", "Only with one CPU"], 1, "Use AtomicInteger or synchronization for counters."),
    q(C, "What's the best fit for a simple stop flag read by a worker loop?", ["A plain boolean", "A volatile boolean", "A static int", "A String"], 1, "volatile makes the worker see the change promptly."),
    q(C, "What does AtomicInteger.incrementAndGet() do?", ["Increments without thread safety", "Atomically increments and returns the new value", "Returns the old value", "Locks the class"], 1, "It's a lock-free atomic count++."),
    q(C, "What does this print?", ["5", "6", "1", "0"], 1, "1 after incrementAndGet, then +5.", `AtomicInteger hits = new AtomicInteger();
hits.incrementAndGet();
hits.addAndGet(5);
System.out.println(hits.get());`),
    q(C, "What does compareAndSet(expected, newValue) do?", ["Always sets newValue", "Sets newValue only if the current value equals expected", "Compares two atomics", "Resets to zero"], 1, "CAS is the building block of lock-free algorithms."),

    q(D, "What does Executors.newFixedThreadPool(4) create?", ["4 new threads per task", "A pool of 4 reusable threads", "A single thread", "4 processes"], 1, "Tasks queue up and are run by the 4 pooled threads."),
    q(D, "What does submit(Callable) return?", ["The result directly", "A Future", "A Thread", "void"], 1, "The Future gives access to the result later."),
    q(D, "What does future.get() do?", ["Returns immediately", "Blocks until the result is ready", "Cancels the task", "Starts the task"], 1, "get() waits for completion."),
    q(D, "What happens if you never call shutdown() on an ExecutorService?", ["Nothing", "Its threads can keep the JVM running", "Tasks are cancelled", "Compile error"], 1, "Non-daemon pool threads stay alive waiting for work."),
    q(D, "How does shutdown() differ from shutdownNow()?", ["They're identical", "shutdown lets running tasks finish and accepts no new ones; shutdownNow tries to interrupt running tasks", "shutdownNow waits for tasks", "shutdown kills the JVM"], 1, "shutdownNow also returns the queued tasks that never started."),
    q(D, "What does invokeAll(tasks) return?", ["The first result", "A list of Futures for all tasks", "void", "A single combined value"], 1, "It runs every task and returns their Futures."),
    q(D, "A Callable throws an exception. How does it surface?", ["It's lost", "future.get() throws ExecutionException wrapping it", "The pool crashes", "Compile error"], 1, "getCause() gives the original exception."),

    q(E, "Where must lock.unlock() be called when using ReentrantLock?", ["At the start", "In a finally block", "In a catch block only", "It's automatic"], 1, "finally guarantees release even if an exception is thrown."),
    q(E, "What advantage does lock.tryLock(1, SECONDS) give?", ["Faster locking", "Avoids waiting forever if the lock isn't available", "Locks two objects", "Prevents exceptions"], 1, "You can give up and handle contention."),
    q(E, "Why is ConcurrentHashMap preferred over Collections.synchronizedMap for many threads?", ["It allows nulls", "Finer-grained locking gives much better concurrency", "It's sorted", "It's immutable"], 1, "Readers and writers on different parts of the map don't block each other."),
    q(E, "Does ConcurrentHashMap allow null keys or values?", ["Yes", "No", "Keys only", "Values only"], 1, "nulls are rejected to avoid ambiguity in concurrent reads."),
    q(E, "When does CopyOnWriteArrayList fit best?", ["Frequent writes", "Many reads, very few writes", "Sorting", "Large batches of inserts"], 1, "Every write copies the array, so reads are lock-free but writes are costly."),
    q(E, "What can happen if a plain HashMap is updated by several threads without synchronization?", ["Nothing", "Lost updates or a corrupted map", "Automatic locking", "Compile error"], 1, "HashMap isn't thread-safe."),
    q(E, "What does this print?", ["Ana", "Hi Ana", "Hi null", "Compile error"], 1, "thenApply transforms the async result.", `CompletableFuture<String> user = CompletableFuture.supplyAsync(() -> "Ana");
System.out.println(user.thenApply(name -> "Hi " + name).join());`),
    q(E, "When do you use thenCompose instead of thenApply?", ["Never", "When the next step itself returns a CompletableFuture, to avoid nesting", "For synchronous code", "To cancel"], 1, "thenCompose flattens CompletableFuture<CompletableFuture<T>>."),
    q(E, "What does CompletableFuture.allOf(a, b, c) do?", ["Returns the fastest result", "Completes when all of them complete", "Cancels them", "Runs them sequentially"], 1, "Use it to wait for several async tasks."),
    q(E, "What is CountDownLatch used for?", ["Locking a method", "Making threads wait until a count reaches zero", "Counting threads", "Scheduling tasks"], 1, "e.g. wait until N workers have finished."),

    q(F, "What is a deadlock?", ["A slow thread", "Threads each waiting forever for a lock the other holds", "An exception", "A race condition"], 1, "Neither thread can proceed."),
    q(F, "What's the standard way to prevent the classic two-lock deadlock?", ["Use more threads", "Always acquire the locks in the same order", "Use sleep", "Use volatile"], 1, "Consistent lock ordering removes the circular wait."),
    q(F, "Does Thread.sleep() release locks the thread holds?", ["Yes", "No", "Only volatile ones", "Only after 1 second"], 1, "Sleeping while holding a lock blocks other threads."),
    q(F, "What happens if wait() is called without holding the object's lock?", ["It waits normally", "IllegalMonitorStateException", "Deadlock", "Compile error"], 1, "wait/notify must be called inside synchronized on that object."),
    q(F, "Does wait() release the lock while waiting?", ["No", "Yes", "Only after notify", "Only for static locks"], 1, "That's the key difference from sleep()."),
    q(F, "Why are immutable objects useful in multithreaded code?", ["They're faster to create", "They can be shared between threads without synchronization", "They prevent deadlocks", "They use less memory"], 1, "State that never changes can't race."),
    q(F, "What does Thread.yield() do?", ["Stops the thread", "Hints that the current thread is willing to let others run", "Releases all locks", "Waits for notify"], 1, "It's only a scheduler hint and may be ignored."),
  ],
};
