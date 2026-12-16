import type { Lesson } from "../types";

// .NET Engineer — C# Language Fundamentals, Asynchronous Programming & LINQ
export const dotnetCSharpLessons: Lesson[] = [
  // ── C# Language Fundamentals ────────────────────────────────────────────
  {
    slug: "types-memory-and-value-semantics",
    title: "Types, Memory & Value Semantics",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Every C# variable is either a value type or a reference type, and that choice decides what happens when you assign it, pass it to a method or compare it. Get it wrong and you get bugs where a change \"doesn't stick\" — or changes something it shouldn't. Use case 1: Passing a Point struct to a method that moves it, then wondering why the original didn't move. Use case 2: Two parts of the app sharing one List and one of them unexpectedly clearing it. Use case 3: A hot loop that slows down because ints are being boxed into objects millions of times. The GQ tests value vs reference behaviour, boxing and struct semantics.",
      },
      {
        heading: "Value Types vs Reference Types",
        content:
          "Value types (int, double, bool, char, decimal, DateTime, enums and any struct) hold their data directly; assigning one copies the whole value. Reference types (class, string, arrays, delegates, interfaces, object) hold a reference to an object; assigning one copies the reference, so both variables point to the same object.",
        code: `int a = 5;
int b = a;      // copy of the value
b = 10;
Console.WriteLine(a);   // 5

var list1 = new List<int> { 1 };
var list2 = list1;      // copy of the REFERENCE — same list
list2.Add(2);
Console.WriteLine(list1.Count);   // 2`,
      },
      {
        heading: "Stack, Heap and Where Things Live",
        content:
          "Objects of reference types are always allocated on the managed heap and cleaned up by the garbage collector. Value types live wherever they're declared: a local int is typically on the stack, but an int field inside a class lives on the heap as part of that object. The important rule isn't \"value types are on the stack\" — it's that value types are copied and reference types are shared.",
        code: `class Order
{
    public int Quantity;      // value type, but stored on the heap inside the Order object
    public string Name;       // reference to a string object on the heap
}

void Process()
{
    int count = 3;            // local value type — typically on the stack
    var order = new Order();  // reference on the stack, Order object on the heap
}`,
      },
      {
        heading: "Structs and Copy Semantics",
        content:
          "A struct is a value type: passing it to a method or assigning it creates a copy, so the method changes its own copy. Use ref (or in for read-only) to pass by reference. Mark structs readonly when they shouldn't change, so the compiler rejects any code that tries to modify them. Structs suit small, immutable values (like coordinates or money amounts); classes suit entities with identity and larger data.",
        code: `struct Point { public int X; public int Y; }

void Move(Point p) { p.X += 10; }          // changes a copy
void MoveRef(ref Point p) { p.X += 10; }   // changes the original

var pt = new Point { X = 1, Y = 1 };
Move(pt);
Console.WriteLine(pt.X);   // 1
MoveRef(ref pt);
Console.WriteLine(pt.X);   // 11

public readonly struct Money
{
    public decimal Amount { get; }
    public Money(decimal amount) => Amount = amount;
}`,
      },
      {
        heading: "Boxing and Unboxing",
        content:
          "Boxing wraps a value type in an object on the heap so it can be treated as object (or an interface). Unboxing extracts it again with an explicit cast — and must use the exact original type. Every box is a new heap object that the garbage collector must later clean up, so boxing inside a loop that runs millions of times slows it down noticeably. Generics (List<int>) avoid boxing; old non-generic collections (ArrayList) box every value.",
        code: `int n = 42;
object boxed = n;            // boxing: new heap object
int back = (int)boxed;       // unboxing

// long wrong = (long)boxed;  // InvalidCastException — must unbox to int first
long ok = (long)(int)boxed;  // unbox, then convert

var list = new ArrayList();  // stores object → boxes every int
var fast = new List<int>();  // no boxing`,
      },
      {
        heading: "Strings: Immutable Reference Types",
        content:
          "string is a reference type, but it's immutable and == compares its contents, so it often behaves like a value. Every modification creates a new string, so building a large string in a loop with + creates many temporary objects, each copying all the text built so far, so the loop gets slower and slower as the string grows. StringBuilder appends into one growing buffer instead.",
        code: `string s = "hi";
string t = s;
t += "!";                 // creates a NEW string; s is unchanged
Console.WriteLine(s);     // hi

var sb = new StringBuilder();
for (int i = 0; i < 1000; i++) sb.Append(i).Append(',');
string csv = sb.ToString();`,
      },
      {
        heading: "Common Traps",
        content:
          "Modifying a struct returned from a property or a List indexer changes a temporary copy (the compiler often refuses: \"cannot modify the return value\"). Mutable structs are confusing because it's easy to change a copy and silently lose the change — make them readonly. Unboxing to the wrong type throws InvalidCastException even if a conversion would normally work. Comparing two class instances with == checks reference equality unless the type overrides it.",
        code: `var points = new List<Point> { new Point() };
// points[0].X = 5;        // compile error: points[0] returns a copy
var p = points[0];
p.X = 5;
points[0] = p;            // write the modified copy back`,
      },
    ],
  },
  {
    slug: "nullability-and-pattern-matching",
    title: "Nullability & Pattern Matching",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "NullReferenceException is the most common runtime error in .NET apps. Modern C# gives you tools to make null visible at compile time and to handle it concisely, plus pattern matching to replace long chains of type checks and ifs. Use case 1: Turning on nullable reference types so the compiler warns that a customer's Email might be null before it reaches production. Use case 2: Supplying a default display name with ?? when a user hasn't set one. Use case 3: Pricing an order differently based on its type and size with a single switch expression. The GQ tests nullable annotations, the null operators and pattern syntax.",
      },
      {
        heading: "Nullable Value Types",
        content:
          "Value types can't be null by default. int? (Nullable<int>) adds the ability: check HasValue or compare with null, and read Value (which throws if empty) or GetValueOrDefault(). This is useful for optional database columns.",
        code: `int? discount = null;
Console.WriteLine(discount.HasValue);            // False
Console.WriteLine(discount.GetValueOrDefault()); // 0
// int x = discount.Value;                       // InvalidOperationException
int pct = discount ?? 0;                         // 0`,
      },
      {
        heading: "Nullable Reference Types",
        content:
          "With <Nullable>enable</Nullable> in the project, reference types are non-nullable by default: string means \"never null\" and string? means \"may be null\". The compiler tracks null state and warns when you dereference something that might be null, or assign null to a non-nullable variable. These are compile-time warnings only — they don't change runtime behaviour. The null-forgiving operator ! silences a warning when you know better — use it sparingly: if you're wrong, the code still throws NullReferenceException at runtime, and the warning that would have caught it is gone.",
        code: `public class Customer
{
    public string Name { get; set; } = "";   // must never be null
    public string? Email { get; set; }        // may be null
}

void Send(Customer c)
{
    Console.WriteLine(c.Email.Length);   // warning CS8602: possible null dereference
    if (c.Email is not null)
        Console.WriteLine(c.Email.Length);   // fine — compiler knows it's not null here
}`,
      },
      {
        heading: "The Null Operators",
        content:
          "?. (null-conditional) returns null instead of throwing if the left side is null. ?? (null-coalescing) returns the right side when the left is null. ??= assigns only if the variable is currently null. Chain them for safe defaults.",
        code: `string? city = order?.Customer?.Address?.City;        // null if any link is null
int count = order?.Lines?.Count ?? 0;                   // default when null
string name = user.DisplayName ?? user.Email ?? "Guest";

cache ??= new Dictionary<string, Order>();              // create only once`,
      },
      {
        heading: "Pattern Matching with is",
        content:
          "is tests a value against a pattern and can declare a variable at the same time (a type pattern). It also supports constant patterns (is null, is not null), relational patterns (is > 100) and logical patterns combining and, or and not. Property patterns check members: is { Status: \"PAID\" }.",
        code: `object value = 42;
if (value is int n && n > 10)
    Console.WriteLine($"Big int {n}");

if (order is { Status: "PAID", Total: > 100m })
    ApplyFreeShipping(order);

if (input is null or "")
    return;

bool isWeekend = day is DayOfWeek.Saturday or DayOfWeek.Sunday;`,
      },
      {
        heading: "Switch Expressions",
        content:
          "A switch expression returns a value from the first matching arm, using any pattern. _ is the discard pattern that matches anything (the default case). Arms are checked top to bottom, so put specific patterns first. If no arm matches at runtime, it throws SwitchExpressionException, and the compiler warns when the arms aren't exhaustive.",
        code: `decimal Shipping(Order o) => o switch
{
    null                          => throw new ArgumentNullException(nameof(o)),
    { Total: >= 100m }            => 0m,
    { Country: "US" or "CA" }     => 5m,
    { Weight: > 20 }              => 25m,
    _                             => 12m,
};

string Describe(Shape s) => s switch
{
    Circle c    => $"Circle r={c.Radius}",
    Square { Side: var side } => $"Square {side}",
    _           => "Unknown",
};`,
      },
      {
        heading: "Common Traps",
        content:
          "Nullable reference types are only warnings — public APIs still need runtime null checks (ArgumentNullException.ThrowIfNull). Overusing ! hides real bugs: each one turns a compile-time warning back into a possible runtime crash. Placing the _ arm or a broad pattern first in a switch expression makes later arms unreachable — the compiler rejects that with error CS8510 (the pattern has already been handled by a previous arm), so order the arms from most specific to most general. == null calls the type's == operator, which can be overloaded (and a buggy overload can return the wrong answer); is null always checks for an actual null reference.",
      },
    ],
  },
  {
    slug: "records-generics-and-equality",
    title: "Records, Generics & Equality",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Records give you immutable data models with value-based equality in one line, generics let you write type-safe reusable code, and correct equality makes collections like HashSet and Dictionary work. Use case 1: An immutable OrderDto record that compares equal when its data matches, perfect for tests and caching. Use case 2: A generic Repository<T> with a where T : class, IEntity constraint, reused for every entity. Use case 3: A Money class that overrides Equals and GetHashCode so two $10 amounts are treated as the same dictionary key. The GQ tests record behaviour, generic constraints and overriding equality correctly.",
      },
      {
        heading: "Records",
        content:
          "A record (record class) is a reference type designed for data. The positional syntax generates init-only properties, a constructor, deconstruction and a readable ToString. Records use value-based equality: two records with the same property values are equal. with expressions create a modified copy without changing the original. record struct is the value-type version.",
        code: `public record OrderDto(int Id, string Customer, decimal Total);

var a = new OrderDto(1, "Ana", 50m);
var b = new OrderDto(1, "Ana", 50m);
Console.WriteLine(a == b);              // True  — compares values
Console.WriteLine(ReferenceEquals(a, b)); // False — different objects
Console.WriteLine(a);                   // OrderDto { Id = 1, Customer = Ana, Total = 50 }

var discounted = a with { Total = 40m };   // copy with one change
// a.Total = 10;                            // compile error: init-only
var (id, customer, _) = a;                  // deconstruction`,
      },
      {
        heading: "Generics and Constraints",
        content:
          "Generic types and methods take type parameters, so the same code works for many types with compile-time checking and no casting or boxing. Constraints with where restrict what T can be, which unlocks members you can call on it: class (reference type), struct (value type), new() (has a parameterless constructor), notnull, a base class, or an interface.",
        code: `public interface IEntity { int Id { get; } }

public class Repository<T> where T : class, IEntity
{
    private readonly Dictionary<int, T> _items = new();
    public void Add(T item) => _items[item.Id] = item;   // .Id allowed by the constraint
    public T? Find(int id) => _items.GetValueOrDefault(id);
}

public static T Max<T>(T a, T b) where T : IComparable<T>
    => a.CompareTo(b) >= 0 ? a : b;

Console.WriteLine(Max(3, 9));       // 9
Console.WriteLine(Max("b", "a"));   // b`,
      },
      {
        heading: "Reference Equality vs Value Equality",
        content:
          "For classes, == and Equals default to reference equality — are these the same object? Structs default to comparing their fields, which can be slow because it may use reflection. Records, strings and many framework types override equality to compare values. To give your own class value semantics, override Equals and GetHashCode together, and usually implement IEquatable<T> and the == / != operators.",
        code: `public sealed class Money : IEquatable<Money>
{
    public decimal Amount { get; }
    public string Currency { get; }
    public Money(decimal amount, string currency) => (Amount, Currency) = (amount, currency);

    public bool Equals(Money? other) =>
        other is not null && Amount == other.Amount && Currency == other.Currency;

    public override bool Equals(object? obj) => Equals(obj as Money);
    public override int GetHashCode() => HashCode.Combine(Amount, Currency);

    public static bool operator ==(Money? a, Money? b) => Equals(a, b);
    public static bool operator !=(Money? a, Money? b) => !Equals(a, b);
}`,
      },
      {
        heading: "Why GetHashCode Matters",
        content:
          "Dictionary and HashSet first use GetHashCode to find a bucket, then Equals to confirm a match. Equal objects must return the same hash code; if you override Equals but not GetHashCode, two equal objects land in different buckets and lookups fail. Don't base the hash code on mutable properties — if they change after an object is added to a HashSet, it can't be found again.",
        code: `var set = new HashSet<Money> { new Money(10m, "USD") };
Console.WriteLine(set.Contains(new Money(10m, "USD")));
// True only because both Equals AND GetHashCode are overridden`,
      },
      {
        heading: "Common Traps",
        content:
          "Records are shallowly immutable: a record holding a List can still have that list modified, and equality compares the list by reference. Overriding Equals without GetHashCode (the compiler warns). Using a mutable class as a dictionary key — change it after adding it and the entry can no longer be found. Expecting == on two class instances to compare their data. Using record for EF Core entities that need identity-based tracking: records treat any two objects with the same data as equal and are designed to be copied with with rather than changed, while EF Core tracks each entity as one specific object whose changes it saves.",
      },
    ],
  },
  {
    slug: "delegates-and-events",
    title: "Delegates & Events",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Delegates let you pass behaviour around as a value, and events let one component announce that something happened without knowing who's listening. That keeps components decoupled: you can add a new listener without editing the code that raises the event. Use case 1: A payment service that raises PaymentCompleted, while email, analytics and inventory each subscribe without the payment code knowing about them. Use case 2: Passing a filtering rule into a reusable method as a Func<Order, bool>. Use case 3: Every LINQ query you write — Where and Select take delegates. The GQ tests delegate types, multicast behaviour and the event pattern.",
      },
      {
        heading: "Delegates",
        content:
          "A delegate is a type-safe reference to a method with a specific signature. You can declare your own delegate type, but usually you use the built-in generic ones: Action<...> (returns void), Func<..., TResult> (the last type parameter is the return type) and Predicate<T> (returns bool). Lambdas and method groups can be assigned to delegates.",
        code: `Func<int, int, int> add = (a, b) => a + b;
Action<string> log = msg => Console.WriteLine($"[log] {msg}");
Predicate<int> isEven = n => n % 2 == 0;

Console.WriteLine(add(2, 3));   // 5
log("started");                 // [log] started

List<Order> Filter(List<Order> orders, Func<Order, bool> rule)
    => orders.Where(rule).ToList();

var big = Filter(orders, o => o.Total > 100m);`,
      },
      {
        heading: "Multicast Delegates",
        content:
          "Delegates can hold several methods: += adds a method to the invocation list and -= removes one. Invoking the delegate calls them in the order they were added. If a multicast delegate returns a value, you only get the last method's result. A delegate with no methods is null, so calling it directly throws NullReferenceException — invoke one that might be empty with ?.Invoke().",
        code: `Action notify = () => Console.WriteLine("email");
notify += () => Console.WriteLine("sms");
notify += () => Console.WriteLine("push");
notify();            // email, sms, push

Func<int> numbers = () => 1;
numbers += () => 2;
Console.WriteLine(numbers());   // 2 — only the last result is returned

Action? maybe = null;
maybe?.Invoke();     // safe: does nothing`,
      },
      {
        heading: "Events and the Standard Pattern",
        content:
          "The event keyword wraps a delegate so outside code can only subscribe (+=) and unsubscribe (-=) — only the declaring class can raise it or replace its subscribers. The standard .NET pattern uses EventHandler or EventHandler<TEventArgs>, with the sender and a data object, raised through a protected virtual OnXxx method.",
        code: `public class PaymentCompletedEventArgs : EventArgs
{
    public required string OrderId { get; init; }
    public required decimal Amount { get; init; }
}

public class PaymentService
{
    public event EventHandler<PaymentCompletedEventArgs>? PaymentCompleted;

    public void Pay(string orderId, decimal amount)
    {
        // ...charge the card...
        OnPaymentCompleted(new PaymentCompletedEventArgs { OrderId = orderId, Amount = amount });
    }

    protected virtual void OnPaymentCompleted(PaymentCompletedEventArgs e)
        => PaymentCompleted?.Invoke(this, e);
}

var payments = new PaymentService();
payments.PaymentCompleted += (sender, e) => Console.WriteLine($"Email receipt for {e.OrderId}");
payments.PaymentCompleted += (sender, e) => Console.WriteLine($"Update stock for {e.OrderId}");
payments.Pay("A-42", 25m);`,
      },
      {
        heading: "Common Traps",
        content:
          "Forgetting to unsubscribe a short-lived object from a long-lived publisher's event keeps it alive (a memory leak) — the publisher holds a reference to the subscriber. Unsubscribing a lambda with -= doesn't work unless you kept a reference to the same delegate instance. Raising an event without a null check throws NullReferenceException when there are no subscribers, because the event's delegate is then null. An exception in one subscriber stops the remaining subscribers from running and escapes to the code that raised the event.",
        code: `EventHandler<PaymentCompletedEventArgs> handler = (s, e) => Console.WriteLine(e.OrderId);
payments.PaymentCompleted += handler;
payments.PaymentCompleted -= handler;   // works — same instance

payments.PaymentCompleted -= (s, e) => Console.WriteLine(e.OrderId);   // does nothing: new lambda`,
      },
    ],
  },
  {
    slug: "exceptions-and-resource-management",
    title: "Exceptions & Resource Management",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Good exception handling decides whether a failure is logged, recovered from or shown to the user — and resource management makes sure files, database connections and network sockets are released even when something goes wrong. Use case 1: Catching a transient SqlException and retrying, while letting programming errors surface. Use case 2: Wrapping a database connection in a using statement so the connection pool never runs dry. Use case 3: Throwing a custom OrderNotFoundException that an API maps to a 404. The GQ tests try/catch/finally behaviour, rethrowing and IDisposable/using.",
      },
      {
        heading: "try, catch, finally",
        content:
          "Code that might fail goes in try. catch blocks are checked in order, so put specific exception types before general ones (the compiler rejects an unreachable catch). finally always runs — whether the try succeeds, an exception is caught or one propagates — making it the place for cleanup. Exception filters (when) catch only when a condition is true, without unwinding the stack first — if the condition is false, the exception carries on untouched to the next catch, with its stack still intact for debugging.",
        code: `try
{
    var order = repo.Get(id);
    Process(order);
}
catch (OrderNotFoundException ex)
{
    logger.LogWarning(ex, "Order {Id} not found", id);
}
catch (SqlException ex) when (ex.Number == 1205)    // deadlock → retry
{
    Retry();
}
catch (Exception ex)
{
    logger.LogError(ex, "Unexpected failure");
    throw;                                          // rethrow, keep the stack trace
}
finally
{
    metrics.Increment("orders.processed");          // always runs
}`,
      },
      {
        heading: "Throwing and Rethrowing",
        content:
          "throw; inside a catch rethrows the same exception and keeps its original stack trace. throw ex; resets the stack trace to the current line, hiding where the error really happened. To add context, wrap it: throw new XException(\"message\", ex) keeps the original as InnerException. Only catch exceptions you can handle; let the rest bubble up to a global handler, which logs them in one place instead of each method half-handling or hiding them.",
        code: `catch (IOException ex)
{
    throw;                                           // ✓ original stack trace kept
    // throw ex;                                     // ✗ stack trace now starts here
    // throw new ImportException("Import failed", ex); // ✓ adds context, keeps inner
}`,
      },
      {
        heading: "Custom Exceptions",
        content:
          "Create a custom exception when callers need to handle a specific situation differently. Derive from Exception (not ApplicationException, which adds nothing and which .NET's design guidelines advise against), end the name with Exception, and provide the standard constructors including one that accepts an inner exception. Use guard helpers like ArgumentNullException.ThrowIfNull and ArgumentOutOfRangeException.ThrowIfNegative for input validation.",
        code: `public class OrderNotFoundException : Exception
{
    public int OrderId { get; }
    public OrderNotFoundException(int orderId)
        : base($"Order {orderId} was not found.") => OrderId = orderId;
    public OrderNotFoundException(string message, Exception inner) : base(message, inner) { }
}

public void Ship(Order order, int quantity)
{
    ArgumentNullException.ThrowIfNull(order);
    ArgumentOutOfRangeException.ThrowIfNegativeOrZero(quantity);
}`,
      },
      {
        heading: "IDisposable and using",
        content:
          "Classes that hold unmanaged or scarce resources (file handles, database connections, HttpResponseMessage, streams) implement IDisposable. Dispose releases the resource immediately instead of waiting for the garbage collector, which may not run for a long time — meanwhile the file stays locked or the connection stays borrowed from the pool. A using statement or using declaration calls Dispose automatically when the scope ends — even if an exception is thrown. For async resources, IAsyncDisposable and await using do the same.",
        code: `// using declaration: disposed at the end of the enclosing scope
using var connection = new SqlConnection(connectionString);
await connection.OpenAsync();

// using statement: disposed at the end of the block
using (var reader = new StreamReader("orders.csv"))
{
    string? line = reader.ReadLine();
}   // reader.Dispose() called here, even on exceptions

await using var stream = File.OpenWrite("report.pdf");   // IAsyncDisposable`,
      },
      {
        heading: "The Dispose Pattern and Finalizers",
        content:
          "A finalizer (~ClassName) is a last-resort cleanup the garbage collector runs at some unknown time — only needed when a class directly owns unmanaged handles. The full dispose pattern implements Dispose() to call Dispose(true) and GC.SuppressFinalize(this), so the garbage collector skips the finalizer and the cleanup doesn't run a second time. Most classes only wrap other disposables and just need a simple Dispose that disposes them; prefer SafeHandle over writing finalizers, because it already contains a correct one and hand-written finalizers are easy to get wrong. The example below is that simple form.",
        code: `public class ReportWriter : IDisposable
{
    private readonly StreamWriter _writer = new("report.txt");
    private bool _disposed;

    public void Dispose()
    {
        if (_disposed) return;
        _writer.Dispose();        // dispose what we own
        _disposed = true;
        GC.SuppressFinalize(this); // no finalizer here, but a subclass might add one
    }
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Catching Exception and doing nothing (swallowing errors). Using throw ex; and losing the stack trace. Using exceptions for normal control flow, which is slow (throwing captures a stack trace and unwinds the stack, far costlier than returning false) — use TryParse-style methods instead. Forgetting to dispose HttpResponseMessage, streams or connections, leading to exhausted connection pools. Creating a new HttpClient per request and disposing it: each disposed client's connection lingers in the operating system for a while, so under load you run out of sockets and new calls fail — use IHttpClientFactory or one shared instance.",
        code: `if (int.TryParse(input, out int qty)) { ... }   // ✓ no exception for bad input
// try { qty = int.Parse(input); } catch { }    // ✗ exceptions as control flow`,
      },
    ],
  },

  // ── Asynchronous Programming & LINQ ─────────────────────────────────────
  {
    slug: "async-await-patterns-and-pitfalls",
    title: "Async/Await Patterns & Pitfalls",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Web servers handle thousands of requests with a limited thread pool. async/await frees a thread while waiting for a database or HTTP call, so the same server handles far more load. Done wrong, it causes deadlocks, thread-pool starvation and lost exceptions. Use case 1: An API endpoint that awaits a database query and an HTTP call without blocking a thread. Use case 2: Calling three independent services in parallel with Task.WhenAll. Use case 3: Cancelling a long report query when the user closes the page, using a CancellationToken. The GQ tests async return types, blocking calls, cancellation and ConfigureAwait.",
      },
      {
        heading: "Task, async and await",
        content:
          "An async method returns Task (no result), Task<T> (a result) or ValueTask<T> (to avoid allocations on hot paths that often complete synchronously). await pauses the method without blocking the thread, and resumes when the awaited task completes; exceptions are rethrown at the await. Async methods should end in Async by convention. async void is only for event handlers, because callers can't await it or catch its exceptions — an exception thrown in one can crash the whole process.",
        code: `public async Task<Order> GetOrderAsync(int id)
{
    var order = await _db.Orders.FindAsync(id);          // thread freed while waiting
    if (order is null) throw new OrderNotFoundException(id);
    order.Customer = await _crm.GetCustomerAsync(order.CustomerId);
    return order;
}

async void Button_Click(object sender, EventArgs e) { ... }   // only for event handlers`,
      },
      {
        heading: "Running Work Concurrently",
        content:
          "Awaiting tasks one after another runs them sequentially. Start independent tasks first, then await them together with Task.WhenAll, so the total time is the slowest call rather than the sum. Task.WhenAny returns when the first task finishes (useful for timeouts). Task.Run moves CPU-bound work to the thread pool — it doesn't make I/O faster, because an awaited I/O call already waits without using a thread.",
        code: `// Sequential: ~300ms
var user = await GetUserAsync(id);       // 100ms
var orders = await GetOrdersAsync(id);   // 100ms
var prefs = await GetPrefsAsync(id);     // 100ms

// Concurrent: ~100ms
Task<User> userTask = GetUserAsync(id);
Task<List<Order>> ordersTask = GetOrdersAsync(id);
Task<Prefs> prefsTask = GetPrefsAsync(id);
await Task.WhenAll(userTask, ordersTask, prefsTask);
var user2 = userTask.Result;             // safe: already completed`,
      },
      {
        heading: "Cancellation Tokens",
        content:
          "A CancellationToken lets callers ask an operation to stop. Accept one as the last parameter, pass it down to every async API you call, and check it in long loops with ThrowIfCancellationRequested. Cancelled operations throw OperationCanceledException — an expected way to stop, so catch it separately rather than logging it as an error. ASP.NET Core provides one that fires when the client disconnects (HttpContext.RequestAborted, or a CancellationToken parameter on an action).",
        code: `public async Task<Report> BuildReportAsync(int year, CancellationToken ct)
{
    var rows = await _db.Sales.Where(s => s.Year == year).ToListAsync(ct);
    foreach (var row in rows)
    {
        ct.ThrowIfCancellationRequested();
        Aggregate(row);
    }
    return Finish();
}

using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(30));   // timeout
var report = await BuildReportAsync(2026, cts.Token);`,
      },
      {
        heading: "Blocking Calls and Deadlocks",
        content:
          ".Result, .Wait() and .GetAwaiter().GetResult() block the current thread until the task completes. In environments with a synchronization context (classic ASP.NET, WPF, WinForms), blocking on a task whose continuation needs that same context causes a deadlock: the thread waits for the task, and the task waits for the thread. Even in ASP.NET Core (no sync context), blocking wastes thread-pool threads and causes starvation under load. The fix is \"async all the way\": await instead of blocking.",
        code: `// ✗ Blocks; can deadlock in UI / classic ASP.NET, starves threads in ASP.NET Core
public Order GetOrder(int id) => GetOrderAsync(id).Result;

// ✓ Async all the way up
public async Task<Order> GetOrder(int id) => await GetOrderAsync(id);`,
      },
      {
        heading: "ConfigureAwait(false)",
        content:
          "By default, await captures the current synchronization context and resumes on it (for example the UI thread). ConfigureAwait(false) tells it to resume on any thread-pool thread instead. In library code, using ConfigureAwait(false) avoids needlessly hopping back to a caller's context and protects against deadlocks if a caller blocks. ASP.NET Core has no synchronization context, so it matters mostly for libraries and UI apps — and after ConfigureAwait(false) you must not touch UI elements: the code may now be running on a background thread, and UI controls throw if touched from any thread other than the UI thread.",
        code: `// In a reusable library
public async Task<string> DownloadAsync(string url)
{
    var response = await _http.GetAsync(url).ConfigureAwait(false);
    return await response.Content.ReadAsStringAsync().ConfigureAwait(false);
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Forgetting to await a task (fire-and-forget) means exceptions are lost and work may not finish. async void outside event handlers crashes the process on exceptions. Wrapping I/O in Task.Run inside ASP.NET Core just uses an extra thread for no gain. Not passing the CancellationToken down, so abandoned requests keep running queries nobody will read. Using .Result in a loop over many tasks instead of Task.WhenAll, which blocks the thread at every step.",
        code: `SaveAuditAsync(entry);          // ✗ not awaited — failures vanish silently
await SaveAuditAsync(entry);    // ✓`,
      },
    ],
  },
  {
    slug: "linq-and-deferred-execution",
    title: "LINQ & Deferred Execution",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "LINQ lets you filter, transform, group and join data with concise, readable queries — over in-memory collections and, through Entity Framework, over databases. Understanding when queries actually run is what separates fast code from code that hits the database 50 times. Use case 1: Getting the top 10 customers by spend from a list of orders in one expression. Use case 2: Building an EF Core query step by step from optional filters, sent to SQL only once. Use case 3: Fixing a slow page caused by enumerating the same query three times. The GQ tests query vs method syntax, deferred execution and multiple enumeration.",
      },
      {
        heading: "Query Syntax and Method Syntax",
        content:
          "LINQ has two equivalent syntaxes. Method syntax chains extension methods with lambdas (Where, Select, OrderBy) and is the most common. Query syntax looks like SQL (from ... where ... select) and can be clearer for joins and grouping. The compiler turns query syntax into method calls.",
        code: `// Method syntax
var bigOrders = orders
    .Where(o => o.Total > 100m)
    .OrderByDescending(o => o.Total)
    .Select(o => new { o.Id, o.Total });

// Query syntax — same result
var bigOrders2 =
    from o in orders
    where o.Total > 100m
    orderby o.Total descending
    select new { o.Id, o.Total };`,
      },
      {
        heading: "Common Operators",
        content:
          "Filtering: Where, OfType. Projection: Select, SelectMany (flatten). Ordering: OrderBy, ThenBy, OrderByDescending. Grouping: GroupBy. Joining: Join, GroupJoin. Aggregates: Count, Sum, Average, Min, Max, Aggregate. Element: First / FirstOrDefault, Single / SingleOrDefault, Last, ElementAt. Quantifiers: Any, All, Contains. Set: Distinct, DistinctBy, Union, Intersect, Except. Paging: Skip, Take.",
        code: `var topCustomers = orders
    .GroupBy(o => o.CustomerId)
    .Select(g => new { CustomerId = g.Key, Spent = g.Sum(o => o.Total) })
    .OrderByDescending(x => x.Spent)
    .Take(10)
    .ToList();

bool anyRefunds = orders.Any(o => o.Status == "REFUNDED");
var allItems = orders.SelectMany(o => o.Lines);     // flatten order lines
var first = orders.FirstOrDefault(o => o.Id == 42); // null if none
// orders.Single(o => o.Customer == "Ana");         // throws if 0 or more than 1 match`,
      },
      {
        heading: "Deferred vs Immediate Execution",
        content:
          "Most LINQ operators (Where, Select, OrderBy, GroupBy, Take...) are deferred: they build a query description and do nothing until you enumerate it with foreach or a materialising method. The query runs every time it's enumerated, against the data as it is at that moment. Immediate operators run right away: ToList, ToArray, ToDictionary, Count, Sum, First, Any and similar.",
        code: `var numbers = new List<int> { 1, 2, 3 };
var evens = numbers.Where(n => n % 2 == 0);   // nothing runs yet

numbers.Add(4);
Console.WriteLine(string.Join(",", evens));   // 2,4 — runs now, sees the added 4

var snapshot = numbers.Where(n => n > 1).ToList();   // runs immediately
numbers.Add(5);
Console.WriteLine(snapshot.Count);                   // 3 — the list was already built`,
      },
      {
        heading: "Multiple Enumeration",
        content:
          "Because a deferred query re-runs every time it's enumerated, using the same IEnumerable several times repeats the work — expensive calculations run again, and against a database (IQueryable) each enumeration is a new SQL query. If you'll use results more than once, materialise them once with ToList(). Analyzers warn about \"possible multiple enumeration\".",
        code: `IEnumerable<Order> pending = db.Orders.Where(o => o.Status == "PENDING");

if (pending.Any())                       // SQL query #1
{
    var count = pending.Count();          // SQL query #2
    foreach (var o in pending) { }        // SQL query #3
}

var pendingList = pending.ToList();       // ✓ one query, then work in memory`,
      },
      {
        heading: "IEnumerable vs IQueryable",
        content:
          "IEnumerable<T> queries run in memory, executing your lambdas as C# code. IQueryable<T> (from EF Core) builds an expression tree that the provider translates into SQL, so filtering happens in the database. Calling AsEnumerable() or ToList() too early switches to in-memory processing: every row matched so far — possibly the whole table — is downloaded, then filtered in your app. Keep composing on IQueryable until the query is complete.",
        code: `// ✓ WHERE and TOP are translated to SQL — only 10 rows come back
var top = await db.Orders.Where(o => o.Total > 100m)
                         .OrderByDescending(o => o.Total)
                         .Take(10)
                         .ToListAsync();

// ✗ Downloads the entire Orders table, then filters in memory
var slow = db.Orders.ToList().Where(o => o.Total > 100m).Take(10);`,
      },
      {
        heading: "Common Traps",
        content:
          "Expecting a query result to be fixed when it's deferred (later changes to the source show up). First() on an empty sequence throws InvalidOperationException; FirstOrDefault returns default (null for reference types). Single() throws if there's more than one match. Calling a C# method EF Core can't translate inside a database query throws at runtime. A lambda in a deferred query reads captured variables when the query runs, not when it's written — so changing the variable in between changes the result.",
        code: `int minimum = 10;
var query = numbers.Where(n => n > minimum);
minimum = 100;                     // changes the result — the lambda reads it later
var result = query.ToList();       // uses minimum = 100`,
      },
    ],
  },
];
