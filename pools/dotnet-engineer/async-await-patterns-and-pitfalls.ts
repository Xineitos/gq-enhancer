import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Task, async and await";
const B = "Running Work Concurrently";
const C = "Cancellation Tokens";
const D = "Blocking Calls and Deadlocks";
const E = "ConfigureAwait(false)";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "async-await-patterns-and-pitfalls",
  idPrefix: "net.async",
  questions: [
    q(A, "What does Task<T> represent?", ["A dedicated thread that runs the work", "An operation that will produce a T later", "A lock that guards shared data until released", "A lazy list of T values computed on demand"], 1, "A promise of a result."),
    q(A, "What does await do?", ["Blocks the current thread until the task is done", "Pauses the method until the task completes, without blocking", "Starts a new thread to run the rest of the method", "Cancels the task if it takes longer than expected"], 1, "Frees the thread meanwhile."),
    q(A, "What must a method be marked as to use await?", ["static", "async", "virtual", "sealed"], 1, "async modifier."),
    q(A, "What return types are typical for async methods?", ["void only, for every async method", "Task, Task<T> or ValueTask", "int, holding the thread id", "IEnumerable<T>, yielded lazily"], 1, "async void only for event handlers."),
    q(A, "Does async create a new thread?", ["Always — each await starts a new thread", "No — it avoids blocking; I/O needs no extra thread", "Only on Windows, where it uses the thread pool", "Only in ASP.NET Core, inside request handlers"], 1, "Async ≠ multithreading."),
    q(A, "Why use async for database or HTTP calls in ASP.NET Core?", ["ASP.NET Core requires async for all I/O calls", "Threads are freed while waiting, so more requests fit in", "The CPU runs noticeably faster with async code", "The app uses much less memory overall"], 1, "Scalability."),
    q(A, "What does async Task<int> GetCountAsync() return to callers?", ["int", "Task<int>", "void", "object"], 1, "The task wraps the result."),
    q(A, "What's the naming convention for async methods?", ["An Async prefix, e.g. AsyncSave", "An Async suffix, e.g. SaveAsync", "No naming convention at all", "A Task suffix, e.g. SaveTask"], 1, "Convention."),
    q(A, "What happens to an exception thrown inside an async Task method?", ["It crashes the whole process immediately", "It's stored in the task and rethrown when awaited", "It's silently lost, even when it's awaited", "It's logged by the runtime and then swallowed"], 1, "Await to observe it."),
    q(B, "How do you run two independent calls in parallel and wait for both?", ["var a = await GetA(); var b = await GetB();", "await Task.WhenAll(GetA(), GetB());", "Task.WaitAll(GetA(), GetB()); inside the async method", "await Task.Run(() => { GetA(); GetB(); });"], 1, "Start both, then await together."),
    q(B, "What does Task.WhenAny do?", ["Waits until every task has completed", "Completes when the first task completes", "Cancels every task except the fastest", "Sorts the tasks by how long they took"], 1, "Timeouts and races."),
    q(B, "What's slow about this?", ["Nothing — awaiting in sequence is fastest", "The calls run one after another though independent", "It has a syntax error in the second await", "It deadlocks on the second awaited call"], 1, "Use Task.WhenAll.", `var user = await GetUserAsync(id);
var orders = await GetOrdersAsync(id);`),
    q(B, "When should you use Task.Run?", ["For every async call, as a wrapper", "To offload CPU-bound work from the thread", "For I/O calls like HTTP and database access", "Never, since async replaces it entirely"], 1, "Not for I/O."),
    q(B, "What does Parallel.ForEachAsync help with (.NET 6+)?", ["Sorting large collections in parallel", "Running items concurrently with a limit", "Locking shared state across async calls", "Logging each item's processing time"], 1, "Throttled concurrency."),
    q(B, "Why limit concurrency when calling an external API for 10,000 items?", ["No reason — unlimited calls finish fastest", "Avoid overwhelming the API and its rate limits", "C# requires a limit on concurrent HTTP calls", "It's always faster with a concurrency limit"], 1, "Throttle with SemaphoreSlim or Parallel.ForEachAsync."),
    q(B, "What does SemaphoreSlim.WaitAsync help with?", ["Parsing input from async streams", "Limiting how many async operations run at once", "Cancelling operations that run too long", "Logging how long each operation takes"], 1, "Async-friendly throttling."),
    q(B, "Does Task.WhenAll throw if one task fails?", ["No — failures are ignored by WhenAll", "Yes — awaiting it throws the first exception", "Only the last exception is thrown", "Only when a timeout is reached"], 1, "Inspect task.Exception for all."),
    q(C, "What is a CancellationToken for?", ["Securing the work from other threads", "Cooperatively signalling work should stop", "Retrying the work after a failure occurs", "Logging the progress of long-running work"], 1, "Cancellation."),
    q(C, "Where does ASP.NET Core provide a cancellation token?", ["Nowhere — you must create your own", "HttpContext.RequestAborted or an action parameter", "In appsettings.json, under Cancellation", "In middleware only, never in actions"], 1, "Pass it down."),
    q(C, "How should a method react to cancellation?", ["Ignore it and finish the work anyway", "Pass the token on, or call ThrowIfCancellationRequested()", "Kill the thread that's running the work immediately", "Return null from every method in the call chain"], 1, "Cooperative."),
    q(C, "What exception signals cancellation?", ["TimeoutException", "OperationCanceledException", "ThreadAbortException", "InvalidOperationException"], 1, "Handle it separately."),
    q(C, "How do you create a token that cancels after 5 seconds?", ["Thread.Sleep(5000) before the work", "new CancellationTokenSource(TimeSpan.FromSeconds(5)).Token", "await Task.Delay(5).ContinueWith(_ => token.Cancel())", "It isn't possible to cancel after a delay"], 1, "Timeout via CTS."),
    q(C, "Why pass the CancellationToken to EF Core and HttpClient calls?", ["EF Core and HttpClient both require a token", "So abandoned requests stop wasting DB and network work", "It makes each database call noticeably faster", "It logs which of the calls were cancelled"], 1, "Free resources early."),
    q(C, "Is cancellation forced or cooperative in .NET?", ["Forced — the runtime aborts the thread", "Cooperative — code must check or pass the token", "Random, depending on the scheduler", "Controlled entirely by the OS"], 1, "No thread abort."),
    q(D, "Why is calling .Result or .Wait() on a task risky?", ["It isn't — it's the same as awaiting", "It blocks the thread and can deadlock", "It's only slower, with no other risk", "It cancels the task if it's still running"], 1, "Sync over async."),
    q(D, "What is 'sync over async'?", ["A recommended practice for libraries", "Blocking on async code with .Result/.Wait(), wasting threads and risking deadlocks", "A form of parallelism that speeds up I/O-bound work in web apps", "A pattern for speeding up CPU-bound work by running it synchronously"], 1, "Avoid it."),
    q(D, "In classic ASP.NET or UI apps, why can .Result deadlock?", ["It happens randomly, with no cause", "The continuation needs the blocked captured context", "The GC pauses the thread holding the result", "The task runs out of memory while waiting"], 1, "Context deadlock."),
    q(D, "Does ASP.NET Core have a SynchronizationContext?", ["Yes — exactly the same as classic ASP.NET", "No — fewer deadlocks, but blocking wastes threads", "Only in MVC controllers, not minimal APIs", "Only in Blazor Server components"], 1, "Still avoid blocking."),
    q(D, "What's 'async all the way'?", ["Wrapping every call in Task.Run", "Making callers async rather than blocking", "Avoiding async methods wherever possible", "Using dedicated threads for each call"], 1, "Propagate async."),
    q(D, "What is thread-pool starvation?", ["Too much memory allocated for tasks", "Blocked threads leave none for new work", "A garbage collection mode for servers", "A deadlock, and nothing else"], 1, "Blocking under load."),
    q(D, "Which is safe in an async method?", ["Thread.Sleep(1000)", "await Task.Delay(1000)", "task.Wait()", "task.Result"], 1, "Non-blocking delay."),
    q(E, "What does ConfigureAwait(false) do?", ["Cancels the task if it runs too long", "Doesn't resume on the captured synchronization context", "Runs the task synchronously on the current thread", "Retries the task if it fails"], 1, "Library code optimisation."),
    q(E, "Where is ConfigureAwait(false) most useful?", ["Razor views", "General-purpose library code", "UI event handlers that touch controls", "Nowhere"], 1, "Libraries don't need the context."),
    q(E, "Why not use ConfigureAwait(false) in UI code that updates controls afterwards?", ["It's slower in UI applications", "The continuation may run off the UI thread", "It's invalid syntax in UI projects", "It always causes a deadlock in UI apps"], 1, "UI needs its thread."),
    q(E, "Is ConfigureAwait(false) required in ASP.NET Core app code?", ["Yes — it's required on every single await", "No — there's no synchronization context there", "Always, for every library and every app", "Only for EF Core database calls"], 1, "Optional in app code."),
    q(E, "Does ConfigureAwait(false) make code run in parallel?", ["Yes — continuations always run in parallel", "No — it only affects where the continuation resumes", "Sometimes, when the thread pool is busy", "Only inside loops that contain many awaits"], 1, "Not parallelism."),
    q(F, "Why avoid async void (except event handlers)?", ["It's slower than async Task", "Callers can't await it; exceptions can crash the app", "It's invalid syntax outside event handlers", "There's no real reason to avoid it"], 1, "Return Task."),
    q(F, "A method calls SaveAsync() but forgets await. Result?", ["It waits for the save anyway", "The call runs unobserved — errors are lost and code moves on", "A compile error is raised for the missing await", "It deadlocks the calling thread"], 1, "Fire-and-forget bug."),
    q(F, "What's wrong with async lambdas in List.ForEach?", ["Nothing — ForEach awaits each lambda", "ForEach takes Action, so it's async void, not awaited", "It's a syntax error to use async lambdas there", "It's slow, but otherwise works correctly"], 1, "Use foreach with await."),
    q(F, "What's ValueTask for?", ["Every async method, in all cases", "Hot paths that often complete synchronously", "Creating threads for background work", "Raising events across threads"], 1, "Don't await a ValueTask twice."),
    q(F, "Can you await a ValueTask more than once?", ["Yes — as many times as you need", "No — consume it once (or AsTask())", "Only in Release builds, not Debug", "Always, exactly like a normal Task"], 1, "Single consumption."),
    q(F, "Why shouldn't you wrap I/O-bound async calls in Task.Run in ASP.NET Core?", ["ASP.NET Core requires Task.Run for I/O", "It moves work to another thread, adding overhead", "It makes I/O calls finish faster", "It makes I/O calls safer from deadlocks"], 1, "Already async."),
    q(F, "What does async Task Main() allow?", ["Nothing beyond a normal Main method", "Awaiting directly in the entry point", "Creating threads in the entry point", "Running a UI message loop in Main"], 1, "C# 7.1+."),
    q(F, "IAsyncEnumerable<T> with await foreach is useful for?", ["Sorting results as they're read from a source", "Streaming results as they arrive, e.g. pages", "Locking a shared resource across awaits", "Raising an event for each item in a list"], 1, "Async streams."),
    q(F, "A loop does await DbCall() for each of 1,000 ids. Better approach?", ["The same loop, which is already optimal", "Batch the query (WHERE id IN ...) or use limited concurrency", "Add Thread.Sleep between calls to reduce load", "Wrap each call in Task.Run so they all start at once"], 1, "Avoid N round trips."),
    q(F, "What does Task.CompletedTask return?", ["null, which callers must check for", "An already-completed Task for sync paths", "A new thread that completes at once", "An error if no work was done"], 1, "Avoids async overhead."),
    q(F, "Why use Task.FromResult(value)?", ["Starting a thread that returns the value", "Return a completed Task<T> from sync code", "Cancelling a task and returning a value", "Delaying the value until it's awaited"], 1, "Synchronous result."),
    q(F, "Catching exceptions from Task.WhenAll only gives the first. How do you see all?", ["You can't — only the first is kept", "Inspect WhenAll's Exception (AggregateException)", "Read .Result on the WhenAll task to get them all", "Rethrow the caught exception to see the rest"], 1, "All failures."),
    q(F, "What does await do if the task already completed?", ["It waits forever for a completion", "It continues synchronously without yielding", "It throws, since the task already finished", "It creates a new thread to continue"], 1, "Fast path."),
    q(F, "Which is better for a periodic background job in ASP.NET Core?", ["async void loop in a controller", "A BackgroundService / IHostedService", "Thread.Sleep loop", "Timer in a view"], 1, "Hosted services."),
  ],
};
