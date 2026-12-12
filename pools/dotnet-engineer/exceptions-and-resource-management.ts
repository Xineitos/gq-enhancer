import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "try, catch, finally";
const B = "Throwing and Rethrowing";
const C = "Custom Exceptions";
const D = "IDisposable and using";
const E = "The Dispose Pattern and Finalizers";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "exceptions-and-resource-management",
  idPrefix: "net.exc",
  questions: [
    q(A, "When does a finally block run?", ["Only when the try block succeeds", "Always — even if try or catch returns", "Only when an exception is caught", "Never when the try block returns"], 1, "Cleanup always runs."),
    q(A, "In what order should catch blocks be listed?", ["General types like Exception first", "Most specific exception types first", "In any order — the runtime sorts them", "Alphabetically by exception name"], 1, "The compiler rejects unreachable catches."),
    q(A, "What does catch (Exception ex) when (ex.Message.Contains(\"timeout\")) do?", ["It's a syntax error in C#", "Catches only when the filter is true", "Catches every exception regardless", "Rethrows when the filter is true"], 1, "Exception filters."),
    q(A, "Can you have try/finally with no catch?", ["No — every try block needs at least one catch", "Yes — it propagates after finally runs", "Only in async methods that return Task", "Only in static methods with no instance"], 1, "Valid."),
    q(A, "Which exception does int.Parse(\"abc\") throw?", ["ArgumentNullException", "FormatException", "OverflowException", "InvalidCastException"], 1, "Use TryParse to avoid it."),
    q(A, "Which exception does accessing a member on a null reference throw?", ["ArgumentException", "NullReferenceException", "InvalidOperationException", "KeyNotFoundException"], 1, "Common bug."),
    q(A, "Which exception does dict[\"missing\"] throw?", ["IndexOutOfRangeException", "KeyNotFoundException", "NullReferenceException", "None"], 1, "Use TryGetValue."),
    q(A, "Which exception does array[10] on a 5-element array throw?", ["KeyNotFoundException", "IndexOutOfRangeException", "OverflowException", "None"], 1, "Out of bounds."),
    q(A, "Why prefer int.TryParse over int.Parse in a try/catch?", ["It's only a style preference", "Exceptions are costly; TryParse returns false", "int.Parse isn't allowed in try blocks", "They run at exactly the same speed"], 1, "Don't use exceptions for control flow."),
    q(B, "What's the difference between throw; and throw ex; inside a catch?", ["There's no difference between them", "throw; keeps the stack trace; throw ex; resets it", "throw ex; keeps the stack; throw; resets it", "Both reset the stack trace to the catch"], 1, "Use throw; to rethrow."),
    q(B, "How do you wrap an exception with more context?", ["Swallow it and log the message only", "throw new OrderException(\"Failed to save order\", ex);", "throw new Exception(ex.Message); with no inner", "return null so the caller can decide"], 1, "Set InnerException."),
    q(B, "What does InnerException hold?", ["The exception's message text", "The original exception that caused it", "The stack trace of the exception", "Nothing unless it's set manually"], 1, "Exception chaining."),
    q(B, "Which exception should a method throw for a null argument?", ["Exception", "ArgumentNullException", "NullReferenceException", "InvalidOperationException"], 1, "Validate arguments."),
    q(B, "Which exception fits 'object is in the wrong state for this call'?", ["ArgumentException", "InvalidOperationException", "FormatException", "IOException"], 1, "e.g. Read after Close."),
    q(B, "Which exception fits an argument outside the allowed range?", ["ArgumentOutOfRangeException", "IndexOutOfRangeException", "OverflowException", "FormatException"], 0, "Validation."),
    q(B, "What does nameof(param) help with in exceptions?", ["Faster creation of exception objects", "Refactor-safe parameter names", "Security for parameter values", "Logging only, and nothing else"], 1, "nameof(orderId)."),
    q(B, "Can throw be used as an expression (C# 7+)?", ["No — throw can only be used as a statement", "Yes — e.g. x ?? throw new ArgumentNullException()", "Only inside lambda expressions and delegates", "Only inside async methods that return a Task"], 1, "Throw expressions."),
    q(B, "Why not catch and ignore exceptions (empty catch)?", ["It's fine — some errors don't matter", "Failures disappear silently, hiding bugs", "It's faster than rethrowing", "It's required for clean code"], 1, "Handle or rethrow."),
    q(C, "How do you create a custom exception?", ["Implement an IException interface", "A class deriving from Exception, with standard ctors", "Define a struct named OrderNotFoundError", "Write a static method that throws a string"], 1, "Derive from Exception."),
    q(C, "Which constructors should a custom exception provide?", ["None — the base class covers it", "Parameterless, (message), (message, inner)", "Only (int code), for error numbers", "Only private ones, for factories"], 1, "Standard set."),
    q(C, "What's a good reason for a custom exception?", ["Every error deserves its own type", "Callers must catch a specific domain failure", "They make exceptions faster to throw", "ASP.NET Core requires them"], 1, "Meaningful types."),
    q(C, "What naming convention do exception classes follow?", ["An Error suffix, e.g. PaymentError", "An Exception suffix, e.g. PaymentException", "An Ex prefix, e.g. ExPaymentFailed", "No convention is followed"], 1, "Convention."),
    q(C, "Can custom exceptions carry extra properties like OrderId?", ["No — exceptions can't have extra data", "Yes — add properties set in the constructor", "Only string properties are allowed", "Only in Debug builds"], 1, "Helpful for handlers."),
    q(C, "Should custom exceptions derive from ApplicationException?", ["Yes — it's the recommended base", "No — derive from Exception instead", "Always, for application code", "Only for web applications"], 1, "ApplicationException adds nothing."),
    q(C, "Where should domain exceptions usually be translated into HTTP responses?", ["Deep in the domain, where they're thrown", "At the edge — middleware or exception filters", "In the views that show the error", "Never — let them reach the client"], 1, "Central handling."),
    q(C, "Which is better for expected outcomes like 'user not found' in a lookup?", ["Always throw, for every outcome", "Often a return value (null, bool, Result)", "Exit the app with an error code", "Log it and continue with no value"], 1, "Exceptions are for exceptional cases."),
    q(D, "What does the using statement guarantee?", ["Faster code inside the block", "Dispose() runs at the end, even on exceptions", "Thread safety for the enclosed code", "Caching of the object for reuse"], 1, "Deterministic cleanup."),
    q(D, "What does using var stream = File.OpenRead(path); do (C# 8)?", ["It's a compile error before C# 9", "Disposes it at the end of the enclosing scope", "Never disposes the stream at all", "Disposes it immediately after opening"], 1, "using declaration."),
    q(D, "Which types should be disposed?", ["Every object, so memory is freed sooner", "IDisposable types like streams and connections", "Only strings that hold very large text", "Only structs that hold object references"], 1, "Unmanaged or expensive resources."),
    q(D, "What does await using do?", ["Nothing beyond a normal using", "Calls DisposeAsync on IAsyncDisposable", "Runs the block synchronously", "Locks the resource during the block"], 1, "Async cleanup."),
    q(D, "What does a using statement compile to?", ["A lock statement around the block", "A try/finally that calls Dispose", "A loop that runs until disposed", "A catch that calls Dispose on error"], 1, "Syntactic sugar."),
    q(D, "Why not wrap HttpClient in using for every request?", ["It's fine — it's the recommended pattern", "Many clients exhaust sockets; reuse one", "It's invalid, since HttpClient isn't IDisposable", "It only matters for speed, not for resources"], 1, "Classic pitfall."),
    q(D, "Can you dispose an object twice safely?", ["Never — a second call always throws", "Dispose should be idempotent and not throw twice", "Only structs can be disposed twice", "Only once is ever allowed by the runtime"], 1, "Design guideline."),
    q(D, "What should happen when you use an object after disposing it?", ["It keeps working as before", "It typically throws ObjectDisposedException", "It returns null from every member", "It re-opens the underlying resource"], 1, "Guard disposed state."),
    q(E, "What is a finalizer (~ClassName)?", ["A constructor that runs before others", "A method the GC may run for unmanaged cleanup", "A static method that cleans up shared state", "Another name for the Dispose method"], 1, "Non-deterministic."),
    q(E, "When does a finalizer run?", ["Immediately when the variable goes out of scope", "At an unpredictable time during garbage collection", "When Dispose() is called by the owner", "Never, in managed .NET code"], 1, "Don't rely on timing."),
    q(E, "What does GC.SuppressFinalize(this) in Dispose do?", ["Forces a garbage collection right away", "Tells the GC the finalizer needn't run", "Deletes the object from memory", "Nothing — it's only a hint"], 1, "Avoid extra GC work."),
    q(E, "What's the Dispose(bool disposing) pattern for?", ["Running disposal asynchronously", "Sharing cleanup with the finalizer", "Making disposal thread-safe", "Logging each disposal"], 1, "Classic dispose pattern."),
    q(E, "Do most classes need a finalizer?", ["Yes — every class should have one", "No — only those owning unmanaged resources", "Always, for classes with fields", "Only for structs, never classes"], 1, "Finalizers add cost."),
    q(E, "What is SafeHandle used for?", ["Storing large strings efficiently", "Wrapping unmanaged handles safely", "Threading primitives for locks", "Parsing JSON into handles"], 1, "Preferred for handles."),
    q(E, "Why is relying on finalizers for file handles risky?", ["It isn't — finalizers run immediately", "Files may stay locked until the GC runs", "It's faster than calling Dispose", "It's required for file handles"], 1, "Dispose deterministically."),
    q(E, "In Dispose(false) (called from the finalizer), what should you avoid?", ["Freeing the object's unmanaged resources", "Touching other, maybe finalized, objects", "Returning early from the Dispose method", "Logging that the disposal has happened"], 1, "Only unmanaged cleanup."),
    q(F, "throw ex; in a catch block causes what problem?", ["None — it rethrows the same exception", "The original stack trace is lost", "It causes an infinite loop", "It's a compile error"], 1, "Use throw;."),
    q(F, "catch (Exception) { } around a whole method. Problem?", ["None — it's a safe default", "It swallows every error, including bugs", "It's faster than specific catches", "It's required for logging"], 1, "Catch what you can handle."),
    q(F, "A DbConnection is opened but not disposed in an error path. Result?", ["Nothing — connections close themselves", "Connections leak and the pool can be exhausted", "It's faster to leave them open", "They're closed instantly by the GC"], 1, "Use using."),
    q(F, "Why is using exceptions for normal control flow bad?", ["It's fine for most code paths", "It's expensive and obscures intent", "It's required for validation", "It's faster than if checks"], 1, "Use return values."),
    q(F, "A finally block itself throws. What happens to the original exception?", ["It's kept and rethrown later", "It's replaced by the new exception", "Both are thrown together", "It's ignored by the runtime"], 1, "Avoid throwing in finally."),
    q(F, "Catching Exception and logging only ex.Message loses what?", ["Nothing important at all", "The stack trace and inner exceptions", "Only the exception's type", "The speed of the logging call"], 1, "Log the whole exception."),
    q(F, "Can a struct implement IDisposable?", ["No — only classes can implement it", "Yes, but copies risk double disposal", "Only readonly structs can implement it", "Only ref structs can implement it"], 1, "Be careful with copies."),
    q(F, "An async method throws but the task is never awaited. Effect?", ["Exception surfaces immediately", "The exception is lost or unobserved", "The app crashes always", "Retries"], 1, "Await tasks."),
  ],
};
