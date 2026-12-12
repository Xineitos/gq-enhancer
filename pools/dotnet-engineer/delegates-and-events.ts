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
    q(A, "What is a delegate?", ["A thread that runs a method in the background", "A type-safe reference to methods with one signature", "An interface that a class implements to be callable", "A class field that stores a method's return value"], 1, "Like a typed function pointer."),
    q(A, "What does Func<int, int, int> represent?", ["A method with no return value and two ints", "A method taking two ints and returning an int", "A list holding three integer values", "An event raised with two integer arguments"], 1, "The last type argument is the return type."),
    q(A, "What does Action<string> represent?", ["A method that returns a string value", "A method taking a string and returning void", "A predicate that tests a string value", "An event raised with a string argument"], 1, "Action has no return value."),
    q(A, "What does Predicate<T> return?", ["T", "bool", "void", "int"], 1, "Used by List<T>.FindAll."),
    q(A, "What does Func<int, int> square = x => x * x; square(4) return?", ["8", "16", "4", "Error"], 1, "A lambda assigned to a delegate."),
    q(A, "How do you declare a custom delegate type?", ["delegate int Op(int a, int b);", "func Op(int a, int b);", "interface Op {}", "event Op;"], 0, "delegate keyword."),
    q(A, "Can a delegate point to an instance method?", ["No — delegates only point to static methods", "Yes — it captures the target object as well", "Only static methods, never instance ones", "Only lambdas, never named instance methods"], 1, "Target + method."),
    q(A, "What does a lambda capture from its surrounding scope?", ["Nothing — lambdas can't see outer variables", "The variables it uses (a closure)", "Only constants declared nearby", "Only fields of the enclosing class"], 1, "Closures capture variables."),
    q(A, "What does LINQ's Where take as its argument?", ["A string holding the filter expression", "A Func<T, bool> delegate", "An Action<T> delegate", "An event to subscribe to"], 1, "Delegates power LINQ."),
    q(A, "What does Invoke do on a delegate?", ["Deletes the delegate from memory", "Calls the referenced method(s)", "Copies the delegate to a new one", "Subscribes the delegate to an event"], 1, "d(x) is shorthand for d.Invoke(x)."),
    q(A, "Are delegates immutable?", ["No — += changes the original in place", "Yes — += creates a new combined delegate", "Only Func delegates are immutable", "Only delegates behind events are"], 1, "Combining returns a new instance."),
    q(A, "What does a method group conversion like Func<string, int> f = int.Parse; do?", ["It's a compile error without a lambda", "Creates a delegate pointing to int.Parse", "Calls int.Parse once and stores the result", "Boxes int.Parse into an object"], 1, "No lambda needed."),
    q(A, "When would you pass a delegate to a method?", ["Never — methods should hard-code behaviour", "To let callers supply behaviour, e.g. a callback", "To store data that the method can reuse", "For threading only, to run code in parallel"], 1, "Strategy pattern."),
    q(B, "What does handler += MethodB; do on a delegate?", ["Replaces MethodA with MethodB", "Adds MethodB to the invocation list", "Removes MethodA from the list", "Throws, since delegates are immutable"], 1, "Multicast."),
    q(B, "In what order are multicast delegate methods called?", ["In a random order each time", "In the order they were added", "In reverse order of adding", "Alphabetically by method name"], 1, "Invocation list order."),
    q(B, "What does a multicast Func<int> return when invoked?", ["All results", "The last method's result", "The first method's result", "An array"], 1, "Earlier results are discarded."),
    q(B, "If one method in a multicast delegate throws, what happens?", ["The others still run after it", "Later methods in the list don't run", "The exception is ignored and logged", "The failed method is retried once"], 1, "Use GetInvocationList to isolate."),
    q(B, "What does -= do?", ["Adds another method to the list", "Removes a method from the invocation list", "Clears every method from the list", "Throws if the method isn't in the list"], 1, "Unsubscribe."),
    q(B, "What does GetInvocationList() return?", ["The number of methods in the chain", "The individual delegates in the multicast chain", "A string describing each method in it", "The target object of the first method"], 1, "Call each separately if needed."),
    q(B, "Removing the last method from a delegate leaves it as?", ["Empty delegate", "null", "Throws", "The same"], 1, "Invoke it with ?. ."),
    q(B, "Why is multicast mainly used with Action rather than Func?", ["It's a compiler rule for multicast", "Only the last return value survives", "Action delegates run faster when combined", "Func delegates can't be combined at all"], 1, "Return values get lost."),
    q(B, "Can a lambda be removed with -= using a new identical lambda?", ["Yes — identical lambdas are equal", "No — it's a different delegate instance", "Only for static lambdas", "Only from .NET 8 onwards"], 1, "Keep a reference to unsubscribe."),
    q(C, "What does the event keyword add to a delegate field?", ["It makes invoking the delegate faster", "Outside code can only += and -=, not invoke or replace it", "It makes every handler run asynchronously", "It makes the delegate thread-safe automatically"], 1, "Encapsulation."),
    q(C, "What's the standard .NET event handler signature?", ["void Handler() with no parameters", "void Handler(object? sender, EventArgs e)", "int Handler(string message)", "Task Handler(CancellationToken token)"], 1, "EventHandler pattern."),
    q(C, "How do you declare an event with custom data?", ["public event Action OrderPlaced;", "public event EventHandler<OrderPlacedEventArgs>? OrderPlaced;", "public event int OrderPlaced = 0;", "public delegate event OrderPlaced(OrderPlacedEventArgs e);"], 1, "Generic EventHandler<T>."),
    q(C, "What's the conventional way to raise an event?", ["OrderPlaced(); called directly from any class", "OrderPlaced?.Invoke(this, args) in a protected OnOrderPlaced", "new OrderPlaced(this, args); to create and raise it", "OrderPlaced.Raise(this, args); on the event object"], 1, "Null-safe raise."),
    q(C, "Why derive event data classes from EventArgs?", ["The compiler requires it for every event", "Convention that keeps handlers consistent", "EventArgs makes events run faster", "It makes the data serializable"], 1, "Standard pattern."),
    q(C, "Who can raise an event declared in a class?", ["Anyone", "Only the declaring class", "Subscribers", "Derived classes directly"], 1, "Use a protected OnX method for derived classes."),
    q(C, "What does sender usually hold?", ["The EventArgs passed with the event", "The object that raised the event", "null, in every standard event", "The handler that's being called"], 1, "The publisher."),
    q(C, "What's the publisher/subscriber relationship in events?", ["Subscribers own and create the publisher", "The publisher raises events without knowing who listens", "Both sides call each other's methods directly", "There's no relationship between the two"], 1, "Loose coupling."),
    q(C, "Why copy the event to a local before invoking (older code)?", ["It's only a style preference from old docs", "Avoid a race if the last subscriber leaves mid-check", "It makes the event invocation run faster", "The compiler requires a local copy to invoke"], 1, "?.Invoke does this for you."),
    q(C, "What is EventArgs.Empty?", ["null, for events with no data", "A shared instance for events with no data", "An error marker for failed events", "A new object created on each access"], 1, "Avoid allocations."),
    q(C, "Which is the right name for an event raised after an order is placed?", ["PlaceOrder", "OrderPlaced", "OnOrder", "OrderEvent"], 1, "Past tense for 'happened'."),
    q(C, "What's a common name for the method that raises the event?", ["RaiseOrder", "OnOrderPlaced", "OrderPlacedHandler", "FireOrder"], 1, "OnX convention."),
    q(D, "What happens if you invoke an event with no subscribers without ?.?", ["Nothing — the call is skipped", "NullReferenceException", "It waits for a subscriber", "A compile error"], 1, "Use ?.Invoke."),
    q(D, "Why can subscribing to a long-lived publisher cause memory leaks?", ["It can't — events are weak references", "The publisher holds the subscriber, keeping it alive", "Events copy the subscriber's whole object", "The GC ignores objects that handle events"], 1, "Unsubscribe when done."),
    q(D, "A form subscribes to a static event and is closed but never unsubscribes. Result?", ["It's freed once the form closes", "The form stays in memory", "An exception is thrown on close", "Nothing happens either way"], 1, "Static events live forever."),
    q(D, "Why use event instead of a public delegate field?", ["It's only a style preference", "A public delegate can be overwritten or invoked by anyone", "Events run faster than public delegate fields", "C# requires events for every callback"], 1, "event protects the invocation list."),
    q(D, "An event handler throws. What happens to later subscribers?", ["They still run, in order", "They don't run unless it's handled", "They're retried after a delay", "Nothing changes for them"], 1, "Handlers should handle their own errors."),
    q(D, "What's wrong with async void event handlers?", ["Nothing — they're the recommended pattern", "Exceptions can't be awaited and may crash the app", "They run more slowly than sync handlers", "They're invalid syntax for event handlers"], 1, "async void is only for event handlers, and needs care."),
    q(D, "Why can't you unsubscribe a lambda written inline?", ["You always can, with an identical lambda", "You need the same instance — store it in a variable", "Lambdas are static, so they can't be removed", "Events forbid removing lambda handlers"], 1, "Keep a reference."),
    q(D, "A closure inside a loop captures the loop variable. Concern?", ["No concern in modern C# loops of any kind", "In for loops, closures can all see the final value", "It's a compile error to capture loop variables", "The captured values are boxed on every pass"], 1, "foreach variables are per-iteration since C# 5."),
    q(D, "Func<int> vs Action — which returns a value?", ["Action", "Func<int>", "Both", "Neither"], 1, "Func returns."),
    q(D, "Should events be raised while holding a lock?", ["Yes — holding a lock keeps handlers safe", "Avoid it — handlers could be slow or deadlock", "Always, for every event raised in a class", "Only for static events shared across threads"], 1, "Raise outside locks."),
    q(D, "What does the compiler generate for a field-like event?", ["Nothing beyond the delegate field", "A private delegate field plus add/remove accessors", "A new class for each event declared", "An interface for subscribers to implement"], 1, "Encapsulated accessors."),
    q(D, "What does Func<T, bool> commonly represent in APIs?", ["A setter", "A filter or condition", "An event", "A constructor"], 1, "Predicates."),
    q(D, "Which interface replaced many event patterns for push-based streams?", ["IEnumerable", "IObservable<T>", "IDisposable", "ICloneable"], 1, "Reactive Extensions."),
    q(D, "Which is the best choice for a simple callback with no return value?", ["Func<void>", "Action", "Predicate", "EventArgs"], 1, "Func<void> isn't valid."),
    q(D, "What does an event's add accessor run?", ["When the event is raised", "When someone subscribes with +=", "When the publisher is disposed", "Never, for field-like events"], 1, "Custom add/remove possible."),
    q(D, "Why prefer weak event patterns in some UI frameworks?", ["They make events run faster", "Subscribers can be collected even if they don't unsubscribe", "UI frameworks require weak events for all controls", "They make the event code noticeably smaller"], 1, "Avoid leaks."),
  ],
};
