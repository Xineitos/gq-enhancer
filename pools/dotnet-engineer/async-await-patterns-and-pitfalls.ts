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
    q(A, "What does Task<T> represent?", ["A thread", "An operation that will produce a T in the future", "A lock", "A list"], 1, "A promise of a result."),
    q(A, "What does await do?", ["Blocks the thread", "Pauses the method until the task completes without blocking the thread", "Starts a thread", "Cancels"], 1, "Frees the thread meanwhile."),
    q(A, "What must a method be marked as to use await?", ["static", "async", "virtual", "sealed"], 1, "async modifier."),
    q(A, "What return types are typical for async methods?", ["void only", "Task, Task<T> or ValueTask", "int", "IEnumerable"], 1, "async void only for event handlers."),
    q(A, "Does async create a new thread?", ["Always", "No — it's about not blocking; I/O often uses no extra thread", "Only on Windows", "Only in ASP.NET"], 1, "Async ≠ multithreading."),
    q(A, "Why use async for database or HTTP calls in ASP.NET Core?", ["Required", "Threads are freed while waiting, so the server handles more requests", "Faster CPU", "Smaller memory"], 1, "Scalability."),
    q(A, "What does async Task<int> GetCountAsync() return to callers?", ["int", "Task<int>", "void", "object"], 1, "The task wraps the result."),
    q(A, "What's the naming convention for async methods?", ["Async prefix", "Async suffix, e.g. SaveAsync", "No convention", "Task suffix"], 1, "Convention."),
    q(A, "What happens to an exception thrown inside an async Task method?", ["Crashes immediately", "It's stored in the task and rethrown when awaited", "Lost", "Logged"], 1, "Await to observe it."),
    q(B, "How do you run two independent calls in parallel and wait for both?", ["await a; await b;", "await Task.WhenAll(GetA(), GetB());", "Task.WaitAll in async", "Thread.Sleep"], 1, "Start both, then await together."),
    q(B, "What does Task.WhenAny do?", ["Waits for all", "Completes when the first task completes", "Cancels all", "Sorts"], 1, "Timeouts and races."),
    q(B, "What's slow about this?", ["Nothing", "The calls run one after another though they're independent", "Syntax", "Deadlock"], 1, "Use Task.WhenAll.", `var user = await GetUserAsync(id);
var orders = await GetOrdersAsync(id);`),
    q(B, "When should you use Task.Run?", ["For every async call", "To offload CPU-bound work from the current thread", "For I/O calls", "Never"], 1, "Not for I/O."),
    q(B, "What does Parallel.ForEachAsync help with (.NET 6+)?", ["Sorting", "Processing many items concurrently with a degree-of-parallelism limit", "Locking", "Logging"], 1, "Throttled concurrency."),
    q(B, "Why limit concurrency when calling an external API for 10,000 items?", ["No reason", "Avoid overwhelming the API, rate limits and socket exhaustion", "Required by C#", "Faster always"], 1, "Throttle with SemaphoreSlim or Parallel.ForEachAsync."),
    q(B, "What does SemaphoreSlim.WaitAsync help with?", ["Parsing", "Limiting how many async operations run at once", "Cancelling", "Logging"], 1, "Async-friendly throttling."),
    q(B, "Does Task.WhenAll throw if one task fails?", ["No", "Yes — awaiting it throws the first exception (all are in the Exception property)", "Only the last", "Only on timeout"], 1, "Inspect task.Exception for all."),
    q(C, "What is a CancellationToken for?", ["Security", "Cooperatively signalling that work should stop", "Retrying", "Logging"], 1, "Cancellation."),
    q(C, "Where does ASP.NET Core provide a cancellation token?", ["Nowhere", "HttpContext.RequestAborted, or as an action parameter, cancelled when the client disconnects", "In appsettings", "In middleware only"], 1, "Pass it down."),
    q(C, "How should a method react to cancellation?", ["Ignore it", "Pass the token to async calls and/or call token.ThrowIfCancellationRequested()", "Kill the thread", "Return null always"], 1, "Cooperative."),
    q(C, "What exception signals cancellation?", ["TimeoutException", "OperationCanceledException (or TaskCanceledException)", "AbortException", "IOException"], 1, "Handle it separately."),
    q(C, "How do you create a token that cancels after 5 seconds?", ["Thread.Sleep", "new CancellationTokenSource(TimeSpan.FromSeconds(5)).Token", "Task.Delay(5)", "Not possible"], 1, "Timeout via CTS."),
    q(C, "Why pass the CancellationToken to EF Core and HttpClient calls?", ["Required", "So abandoned requests stop wasting database and network work", "Speed", "Logging"], 1, "Free resources early."),
    q(C, "Is cancellation forced or cooperative in .NET?", ["Forced", "Cooperative — code must check or pass the token", "Random", "OS-controlled"], 1, "No thread abort."),
    q(D, "Why is calling .Result or .Wait() on a task risky?", ["It isn't", "It blocks the thread and can deadlock in contexts with a synchronization context", "It's slow only", "It cancels"], 1, "Sync over async."),
    q(D, "What is 'sync over async'?", ["Good practice", "Blocking on async code with .Result/.Wait(), wasting threads and risking deadlocks", "Parallelism", "A pattern for speed"], 1, "Avoid it."),
    q(D, "In classic ASP.NET or UI apps, why can .Result deadlock?", ["Random", "The continuation needs the captured context, which is blocked waiting for the result", "GC", "Memory"], 1, "Context deadlock."),
    q(D, "Does ASP.NET Core have a SynchronizationContext?", ["Yes", "No — so that deadlock is less likely, but blocking still wastes threads", "Only in MVC", "Only in Blazor"], 1, "Still avoid blocking."),
    q(D, "What's 'async all the way'?", ["Using Task.Run everywhere", "Making callers async too instead of blocking on async code", "Avoiding async", "Using threads"], 1, "Propagate async."),
    q(D, "What is thread-pool starvation?", ["Too much memory", "Threads blocked on synchronous waits so new work can't get a thread", "A GC mode", "Deadlock only"], 1, "Blocking under load."),
    q(D, "Which is safe in an async method?", ["Thread.Sleep(1000)", "await Task.Delay(1000)", "task.Wait()", "task.Result"], 1, "Non-blocking delay."),
    q(E, "What does ConfigureAwait(false) do?", ["Cancels", "Doesn't resume on the captured synchronization context", "Runs synchronously", "Retries"], 1, "Library code optimisation."),
    q(E, "Where is ConfigureAwait(false) most useful?", ["Razor views", "General-purpose library code", "UI event handlers that touch controls", "Nowhere"], 1, "Libraries don't need the context."),
    q(E, "Why not use ConfigureAwait(false) in UI code that updates controls afterwards?", ["It's slow", "The continuation may run off the UI thread", "It's invalid", "It deadlocks always"], 1, "UI needs its thread."),
    q(E, "Is ConfigureAwait(false) required in ASP.NET Core app code?", ["Yes", "No — there's no synchronization context there", "Always", "Only for EF"], 1, "Optional in app code."),
    q(E, "Does ConfigureAwait(false) make code run in parallel?", ["Yes", "No — it only affects where the continuation resumes", "Sometimes", "Only in loops"], 1, "Not parallelism."),
    q(F, "Why avoid async void (except event handlers)?", ["Slower", "Callers can't await it and exceptions can crash the process", "Invalid", "No reason"], 1, "Return Task."),
    q(F, "A method calls SaveAsync() but forgets await. Result?", ["Waits anyway", "The call runs unobserved — errors are lost and code continues before it finishes", "Compile error", "Deadlock"], 1, "Fire-and-forget bug."),
    q(F, "What's wrong with async lambdas in List.ForEach?", ["Nothing", "ForEach takes Action, so the lambda becomes async void and isn't awaited", "Syntax", "Slow"], 1, "Use foreach with await."),
    q(F, "What's ValueTask for?", ["Everything", "Hot paths that often complete synchronously, avoiding Task allocations", "Threads", "Events"], 1, "Don't await a ValueTask twice."),
    q(F, "Can you await a ValueTask more than once?", ["Yes", "No — consume it once (or convert with AsTask())", "Only in Release", "Always"], 1, "Single consumption."),
    q(F, "Why shouldn't you wrap I/O-bound async calls in Task.Run in ASP.NET Core?", ["Required", "It just moves work to another pool thread, adding overhead", "Faster", "Safer"], 1, "Already async."),
    q(F, "What does async Task Main() allow?", ["Nothing", "Awaiting directly in a console app's entry point", "Threads", "UI"], 1, "C# 7.1+."),
    q(F, "IAsyncEnumerable<T> with await foreach is useful for?", ["Sorting", "Streaming results as they arrive, e.g. paged API data", "Locks", "Events"], 1, "Async streams."),
    q(F, "A loop does await DbCall() for each of 1,000 ids. Better approach?", ["Same", "Batch the query (WHERE id IN ...) or limited concurrency", "Thread.Sleep", "Task.Run each"], 1, "Avoid N round trips."),
    q(F, "What does Task.CompletedTask return?", ["null", "An already-completed Task for synchronous paths", "A new thread", "Error"], 1, "Avoids async overhead."),
    q(F, "Why use Task.FromResult(value)?", ["Threads", "Return an already-completed Task<T> from a non-async implementation", "Cancel", "Delay"], 1, "Synchronous result."),
    q(F, "Catching exceptions from Task.WhenAll only gives the first. How do you see all?", ["You can't", "Inspect the WhenAll task's Exception (AggregateException) or each task", "Use Result", "Rethrow"], 1, "All failures."),
    q(F, "What does await do if the task already completed?", ["Waits forever", "Continues synchronously without yielding", "Throws", "Creates a thread"], 1, "Fast path."),
    q(F, "Which is better for a periodic background job in ASP.NET Core?", ["async void loop in a controller", "A BackgroundService / IHostedService", "Thread.Sleep loop", "Timer in a view"], 1, "Hosted services."),
  ],
};
