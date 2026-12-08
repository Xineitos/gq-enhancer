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
    q(A, "When does a finally block run?", ["Only on success", "Always — after try or catch, even if one returns", "Only on errors", "Never with return"], 1, "Cleanup always runs."),
    q(A, "In what order should catch blocks be listed?", ["General first", "Most specific exception types first", "Any order", "Alphabetical"], 1, "The compiler rejects unreachable catches."),
    q(A, "What does catch (Exception ex) when (ex.Message.Contains(\"timeout\")) do?", ["Syntax error", "Catches only when the filter is true", "Catches all", "Rethrows"], 1, "Exception filters."),
    q(A, "Can you have try/finally with no catch?", ["No", "Yes — the exception still propagates after finally", "Only in async", "Only static"], 1, "Valid."),
    q(A, "Which exception does int.Parse(\"abc\") throw?", ["ArgumentNullException", "FormatException", "OverflowException", "InvalidCastException"], 1, "Use TryParse to avoid it."),
    q(A, "Which exception does accessing a member on a null reference throw?", ["ArgumentException", "NullReferenceException", "InvalidOperationException", "KeyNotFoundException"], 1, "Common bug."),
    q(A, "Which exception does dict[\"missing\"] throw?", ["IndexOutOfRangeException", "KeyNotFoundException", "NullReferenceException", "None"], 1, "Use TryGetValue."),
    q(A, "Which exception does array[10] on a 5-element array throw?", ["KeyNotFoundException", "IndexOutOfRangeException", "OverflowException", "None"], 1, "Out of bounds."),
    q(A, "Why prefer int.TryParse over int.Parse in a try/catch?", ["Style", "Exceptions are costly; TryParse returns false instead", "Required", "Same speed"], 1, "Don't use exceptions for control flow."),
    q(B, "What's the difference between throw; and throw ex; inside a catch?", ["None", "throw; keeps the original stack trace; throw ex; resets it", "throw ex; keeps it", "Both reset it"], 1, "Use throw; to rethrow."),
    q(B, "How do you wrap an exception with more context?", ["Swallow it", "throw new OrderException(\"Failed to save order\", ex);", "throw ex.Message;", "return null"], 1, "Set InnerException."),
    q(B, "What does InnerException hold?", ["The message", "The original exception that caused this one", "The stack trace", "Nothing"], 1, "Exception chaining."),
    q(B, "Which exception should a method throw for a null argument?", ["Exception", "ArgumentNullException", "NullReferenceException", "InvalidOperationException"], 1, "Validate arguments."),
    q(B, "Which exception fits 'object is in the wrong state for this call'?", ["ArgumentException", "InvalidOperationException", "FormatException", "IOException"], 1, "e.g. Read after Close."),
    q(B, "Which exception fits an argument outside the allowed range?", ["ArgumentOutOfRangeException", "IndexOutOfRangeException", "OverflowException", "FormatException"], 0, "Validation."),
    q(B, "What does nameof(param) help with in exceptions?", ["Speed", "Refactor-safe parameter names in messages", "Security", "Logging only"], 1, "nameof(orderId)."),
    q(B, "Can throw be used as an expression (C# 7+)?", ["No", "Yes — e.g. name ?? throw new ArgumentNullException(nameof(name))", "Only in lambdas", "Only async"], 1, "Throw expressions."),
    q(B, "Why not catch and ignore exceptions (empty catch)?", ["It's fine", "Failures disappear silently, hiding bugs", "It's faster", "Required"], 1, "Handle or rethrow."),
    q(C, "How do you create a custom exception?", ["implement IException", "class OrderNotFoundException : Exception with the standard constructors", "struct Error", "A static method"], 1, "Derive from Exception."),
    q(C, "Which constructors should a custom exception provide?", ["None", "Parameterless, (message) and (message, innerException)", "Only (int code)", "Only private"], 1, "Standard set."),
    q(C, "What's a good reason for a custom exception?", ["Every error", "Callers need to catch a specific domain failure or you need extra data", "Speed", "Required by ASP.NET"], 1, "Meaningful types."),
    q(C, "What naming convention do exception classes follow?", ["Error suffix", "Exception suffix, e.g. PaymentFailedException", "Ex prefix", "No convention"], 1, "Convention."),
    q(C, "Can custom exceptions carry extra properties like OrderId?", ["No", "Yes — add properties and set them in the constructor", "Only strings", "Only in Debug"], 1, "Helpful for handlers."),
    q(C, "Should custom exceptions derive from ApplicationException?", ["Yes", "No — Microsoft recommends deriving from Exception", "Always", "Only for web apps"], 1, "ApplicationException adds nothing."),
    q(C, "Where should domain exceptions usually be translated into HTTP responses?", ["Deep in the domain", "At the edge — middleware or exception filters", "In views", "Never"], 1, "Central handling."),
    q(C, "Which is better for expected outcomes like 'user not found' in a lookup?", ["Always throw", "Often a return value (null, bool or Result type) rather than an exception", "Exit the app", "Log only"], 1, "Exceptions are for exceptional cases."),
    q(D, "What does the using statement guarantee?", ["Faster code", "Dispose() is called when the block ends, even if an exception occurs", "Thread safety", "Caching"], 1, "Deterministic cleanup."),
    q(D, "What does using var stream = File.OpenRead(path); do (C# 8)?", ["Error", "Disposes the stream at the end of the enclosing scope", "Never disposes", "Disposes immediately"], 1, "using declaration."),
    q(D, "Which types should be disposed?", ["All objects", "Types implementing IDisposable, like streams, DB connections and HttpResponseMessage", "Only strings", "Only structs"], 1, "Unmanaged or expensive resources."),
    q(D, "What does await using do?", ["Nothing", "Calls DisposeAsync for IAsyncDisposable resources", "Runs synchronously", "Locks"], 1, "Async cleanup."),
    q(D, "What does a using statement compile to?", ["A lock", "A try/finally that calls Dispose", "A loop", "A catch"], 1, "Syntactic sugar."),
    q(D, "Why not wrap HttpClient in using for every request?", ["It's fine", "Creating and disposing many HttpClients can exhaust sockets — reuse it or use IHttpClientFactory", "It's invalid", "Speed only"], 1, "Classic pitfall."),
    q(D, "Can you dispose an object twice safely?", ["Never", "Dispose should be idempotent — calling it twice must not throw", "Only structs", "Only once allowed"], 1, "Design guideline."),
    q(D, "What should happen when you use an object after disposing it?", ["Works", "It typically throws ObjectDisposedException", "Returns null", "Re-opens"], 1, "Guard disposed state."),
    q(E, "What is a finalizer (~ClassName)?", ["A constructor", "A method the GC may call before reclaiming an object, for unmanaged cleanup", "A static method", "Dispose"], 1, "Non-deterministic."),
    q(E, "When does a finalizer run?", ["Immediately on scope exit", "At an unpredictable time during garbage collection", "On Dispose", "Never"], 1, "Don't rely on timing."),
    q(E, "What does GC.SuppressFinalize(this) in Dispose do?", ["Forces GC", "Tells the GC the finalizer no longer needs to run", "Deletes the object", "Nothing"], 1, "Avoid extra GC work."),
    q(E, "What's the Dispose(bool disposing) pattern for?", ["Async", "Sharing cleanup between Dispose() and the finalizer; disposing = true frees managed resources too", "Threading", "Logging"], 1, "Classic dispose pattern."),
    q(E, "Do most classes need a finalizer?", ["Yes", "No — only those directly owning unmanaged resources (prefer SafeHandle)", "Always", "Only structs"], 1, "Finalizers add cost."),
    q(E, "What is SafeHandle used for?", ["Strings", "Wrapping unmanaged handles with reliable release, avoiding custom finalizers", "Threading", "JSON"], 1, "Preferred for handles."),
    q(E, "Why is relying on finalizers for file handles risky?", ["It isn't", "Files may stay locked until the GC eventually runs", "Faster", "Required"], 1, "Dispose deterministically."),
    q(E, "In Dispose(false) (called from the finalizer), what should you avoid?", ["Freeing unmanaged resources", "Touching other managed objects, which may already be finalized", "Returning", "Logging"], 1, "Only unmanaged cleanup."),
    q(F, "throw ex; in a catch block causes what problem?", ["None", "The original stack trace is lost", "Infinite loop", "Compile error"], 1, "Use throw;."),
    q(F, "catch (Exception) { } around a whole method. Problem?", ["None", "Swallows every error, including bugs", "Faster", "Required"], 1, "Catch what you can handle."),
    q(F, "A DbConnection is opened but not disposed in an error path. Result?", ["Nothing", "Connections leak and the pool can be exhausted", "Faster", "Auto-closed instantly"], 1, "Use using."),
    q(F, "Why is using exceptions for normal control flow bad?", ["It's fine", "Throwing is expensive and obscures intent", "Required", "Faster"], 1, "Use return values."),
    q(F, "A finally block itself throws. What happens to the original exception?", ["Kept", "It's replaced by the new exception", "Both thrown", "Ignored"], 1, "Avoid throwing in finally."),
    q(F, "Catching Exception and logging only ex.Message loses what?", ["Nothing", "The stack trace and inner exceptions", "The type only", "Speed"], 1, "Log the whole exception."),
    q(F, "Can a struct implement IDisposable?", ["No", "Yes, but copies can lead to double disposal or missed disposal", "Only readonly", "Only ref structs"], 1, "Be careful with copies."),
    q(F, "An async method throws but the task is never awaited. Effect?", ["Exception surfaces immediately", "The exception is lost or unobserved", "The app crashes always", "Retries"], 1, "Await tasks."),
  ],
};
