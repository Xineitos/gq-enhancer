import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Delegates";
const B = "Multicast Delegates";
const C = "Events and the Standard Pattern";
const D = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "delegates-and-events",
  idPrefix: "net.deleg",
  questions: [
    q(A, "What is a delegate?", ["A thread", "A type-safe reference to a method with a specific signature", "An interface", "A class field"], 1, "Like a typed function pointer."),
    q(A, "What does Func<int, int, int> represent?", ["A method with no return", "A method taking two ints and returning an int", "A list", "An event"], 1, "The last type argument is the return type."),
    q(A, "What does Action<string> represent?", ["Returns a string", "A method taking a string and returning void", "A predicate", "An event"], 1, "Action has no return value."),
    q(A, "What does Predicate<T> return?", ["T", "bool", "void", "int"], 1, "Used by List<T>.FindAll."),
    q(A, "What does Func<int, int> square = x => x * x; square(4) return?", ["8", "16", "4", "Error"], 1, "A lambda assigned to a delegate."),
    q(A, "How do you declare a custom delegate type?", ["delegate int Op(int a, int b);", "func Op(int a, int b);", "interface Op {}", "event Op;"], 0, "delegate keyword."),
    q(A, "Can a delegate point to an instance method?", ["No", "Yes — it captures the target object too", "Only static", "Only lambdas"], 1, "Target + method."),
    q(A, "What does a lambda capture from its surrounding scope?", ["Nothing", "Variables it uses (a closure)", "Only constants", "Only fields"], 1, "Closures capture variables."),
    q(A, "What does LINQ's Where take as its argument?", ["A string", "A Func<T, bool> delegate", "An Action", "An event"], 1, "Delegates power LINQ."),
    q(A, "What does Invoke do on a delegate?", ["Deletes it", "Calls the referenced method(s)", "Copies it", "Subscribes"], 1, "d(x) is shorthand for d.Invoke(x)."),
    q(A, "Are delegates immutable?", ["No", "Yes — += creates a new combined delegate", "Only Func", "Only events"], 1, "Combining returns a new instance."),
    q(A, "What does a method group conversion like Func<string, int> f = int.Parse; do?", ["Error", "Creates a delegate pointing to int.Parse", "Calls int.Parse", "Boxes"], 1, "No lambda needed."),
    q(A, "When would you pass a delegate to a method?", ["Never", "To let the caller supply behaviour, e.g. a comparison or callback", "To store data", "For threading only"], 1, "Strategy pattern."),
    q(B, "What does handler += MethodB; do on a delegate?", ["Replaces MethodA", "Adds MethodB to the invocation list", "Removes MethodA", "Throws"], 1, "Multicast."),
    q(B, "In what order are multicast delegate methods called?", ["Random", "The order they were added", "Reverse order", "Alphabetical"], 1, "Invocation list order."),
    q(B, "What does a multicast Func<int> return when invoked?", ["All results", "The last method's result", "The first method's result", "An array"], 1, "Earlier results are discarded."),
    q(B, "If one method in a multicast delegate throws, what happens?", ["Others still run", "Later methods in the list don't run", "It's ignored", "It retries"], 1, "Use GetInvocationList to isolate."),
    q(B, "What does -= do?", ["Adds", "Removes a method from the invocation list", "Clears all", "Throws"], 1, "Unsubscribe."),
    q(B, "What does GetInvocationList() return?", ["A count", "The individual delegates in the multicast chain", "A string", "The target"], 1, "Call each separately if needed."),
    q(B, "Removing the last method from a delegate leaves it as?", ["Empty delegate", "null", "Throws", "The same"], 1, "Invoke it with ?. ."),
    q(B, "Why is multicast mainly used with Action rather than Func?", ["Rule", "Only the last return value survives", "Speed", "Func can't multicast"], 1, "Return values get lost."),
    q(B, "Can a lambda be removed with -= using a new identical lambda?", ["Yes", "No — it's a different delegate instance", "Only static", "Only in .NET 8"], 1, "Keep a reference to unsubscribe."),
    q(C, "What does the event keyword add to a delegate field?", ["Speed", "Outside code can only subscribe (+=) and unsubscribe (-=), not invoke or replace it", "Async", "Thread safety"], 1, "Encapsulation."),
    q(C, "What's the standard .NET event handler signature?", ["void Handler()", "void Handler(object? sender, EventArgs e)", "int Handler(string s)", "Task Handler()"], 1, "EventHandler pattern."),
    q(C, "How do you declare an event with custom data?", ["event Action e;", "public event EventHandler<OrderPlacedEventArgs>? OrderPlaced;", "event int OrderPlaced;", "delegate event OrderPlaced;"], 1, "Generic EventHandler<T>."),
    q(C, "What's the conventional way to raise an event?", ["OrderPlaced();", "OrderPlaced?.Invoke(this, args); in a protected virtual OnOrderPlaced method", "new OrderPlaced()", "OrderPlaced.Raise()"], 1, "Null-safe raise."),
    q(C, "Why derive event data classes from EventArgs?", ["Required by the compiler", "Convention that keeps handlers consistent and extensible", "Speed", "Serialization"], 1, "Standard pattern."),
    q(C, "Who can raise an event declared in a class?", ["Anyone", "Only the declaring class", "Subscribers", "Derived classes directly"], 1, "Use a protected OnX method for derived classes."),
    q(C, "What does sender usually hold?", ["The EventArgs", "The object that raised the event", "null always", "The handler"], 1, "The publisher."),
    q(C, "What's the publisher/subscriber relationship in events?", ["Subscribers own the publisher", "The publisher raises events without knowing who listens", "Both call each other", "None"], 1, "Loose coupling."),
    q(C, "Why copy the event to a local before invoking (older code)?", ["Style", "Avoid a race where the last subscriber unsubscribes between the null check and the call", "Speed", "Required"], 1, "?.Invoke does this for you."),
    q(C, "What is EventArgs.Empty?", ["null", "A shared instance for events with no data", "An error", "A new object each time"], 1, "Avoid allocations."),
    q(C, "Which is the right name for an event raised after an order is placed?", ["PlaceOrder", "OrderPlaced", "OnOrder", "OrderEvent"], 1, "Past tense for 'happened'."),
    q(C, "What's a common name for the method that raises the event?", ["RaiseOrder", "OnOrderPlaced", "OrderPlacedHandler", "FireOrder"], 1, "OnX convention."),
    q(D, "What happens if you invoke an event with no subscribers without ?.?", ["Nothing", "NullReferenceException", "It waits", "Compile error"], 1, "Use ?.Invoke."),
    q(D, "Why can subscribing to a long-lived publisher cause memory leaks?", ["It can't", "The publisher's delegate holds a reference to the subscriber, keeping it alive", "Events copy objects", "GC ignores events"], 1, "Unsubscribe when done."),
    q(D, "A form subscribes to a static event and is closed but never unsubscribes. Result?", ["Freed", "The form stays in memory", "Exception", "Nothing"], 1, "Static events live forever."),
    q(D, "Why use event instead of a public delegate field?", ["Style", "A public delegate can be overwritten or invoked by anyone", "Speed", "Required"], 1, "event protects the invocation list."),
    q(D, "An event handler throws. What happens to later subscribers?", ["They run", "They don't run unless handled", "They retry", "Nothing"], 1, "Handlers should handle their own errors."),
    q(D, "What's wrong with async void event handlers?", ["Nothing ever", "Exceptions can't be awaited and may crash the process", "They're slow", "They're invalid"], 1, "async void is only for event handlers, and needs care."),
    q(D, "Why can't you unsubscribe a lambda written inline?", ["You can always", "You need the same delegate instance — store the lambda in a variable", "Lambdas are static", "Events forbid it"], 1, "Keep a reference."),
    q(D, "A closure inside a loop captures the loop variable. Concern?", ["None in modern C# foreach", "In for loops, all closures can see the final value", "Compile error", "Boxing"], 1, "foreach variables are per-iteration since C# 5."),
    q(D, "Func<int> vs Action — which returns a value?", ["Action", "Func<int>", "Both", "Neither"], 1, "Func returns."),
    q(D, "Should events be raised while holding a lock?", ["Yes", "Avoid it — handlers could take long or deadlock", "Always", "Only static"], 1, "Raise outside locks."),
    q(D, "What does the compiler generate for a field-like event?", ["Nothing", "A private delegate field plus add/remove accessors", "A class", "An interface"], 1, "Encapsulated accessors."),
    q(D, "What does Func<T, bool> commonly represent in APIs?", ["A setter", "A filter or condition", "An event", "A constructor"], 1, "Predicates."),
    q(D, "Which interface replaced many event patterns for push-based streams?", ["IEnumerable", "IObservable<T>", "IDisposable", "ICloneable"], 1, "Reactive Extensions."),
    q(D, "Which is the best choice for a simple callback with no return value?", ["Func<void>", "Action", "Predicate", "EventArgs"], 1, "Func<void> isn't valid."),
    q(D, "What does an event's add accessor run?", ["When the event fires", "When someone subscribes with +=", "On dispose", "Never"], 1, "Custom add/remove possible."),
    q(D, "Why prefer weak event patterns in some UI frameworks?", ["Speed", "Subscribers can be collected even if they forget to unsubscribe", "Required", "Smaller code"], 1, "Avoid leaks."),
  ],
};
