import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Query Syntax and Method Syntax";
const B = "Common Operators";
const C = "Deferred vs Immediate Execution";
const D = "Multiple Enumeration";
const E = "IEnumerable vs IQueryable";
const F = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "linq-and-deferred-execution",
  idPrefix: "net.linq",
  questions: [
    q(A, "What is LINQ?", ["A database", "Language-Integrated Query — querying collections and data sources in C#", "A web framework", "A logger"], 1, "Unified querying."),
    q(A, "Which is method syntax?", ["from o in orders where o.Total > 100 select o", "orders.Where(o => o.Total > 100)", "SELECT * FROM orders", "orders[100]"], 1, "Extension methods with lambdas."),
    q(A, "Which is query syntax?", ["orders.Where(...)", "from o in orders where o.Total > 100 select o", "orders.Select()", "orders.Filter()"], 1, "SQL-like keywords."),
    q(A, "What does the compiler turn query syntax into?", ["SQL", "Method calls like Where and Select", "Loops", "Reflection"], 1, "Same thing underneath."),
    q(A, "Which operator has no query-syntax keyword and needs method syntax?", ["Where", "Count / Distinct / Take", "Select", "OrderBy"], 1, "Mix them when needed."),
    q(A, "When is query syntax often more readable?", ["Never", "Joins and multiple from clauses with let", "Single filters", "Counting"], 1, "Complex queries."),
    q(A, "What namespace provides LINQ methods for collections?", ["System.Data", "System.Linq", "System.IO", "System.Text"], 1, "using System.Linq."),
    q(B, "What does Select do?", ["Filters", "Projects each element into a new form", "Sorts", "Counts"], 1, "Map."),
    q(B, "What does Where do?", ["Projects", "Filters elements by a condition", "Groups", "Joins"], 1, "Filter."),
    q(B, "What does First() do when no element matches?", ["Returns null", "Throws InvalidOperationException", "Returns default", "Returns -1"], 1, "Use FirstOrDefault."),
    q(B, "What does FirstOrDefault() return for no match on a list of classes?", ["Throws", "null", "An empty object", "-1"], 1, "Default value."),
    q(B, "What does Single() do with two matches?", ["Returns the first", "Throws", "Returns both", "Returns null"], 1, "Exactly one expected."),
    q(B, "What does Any(o => o.IsPaid) return?", ["A list", "true if at least one order is paid", "A count", "The first order"], 1, "Short-circuits."),
    q(B, "Why prefer Any() over Count() > 0?", ["Same", "Any stops at the first match; Count may enumerate everything", "Count is invalid", "Any is slower"], 1, "Efficiency."),
    q(B, "What does GroupBy(o => o.Status) produce?", ["A list of statuses", "Groups of orders keyed by status", "A count", "A dictionary always"], 1, "IGrouping<TKey, T>."),
    q(B, "What does SelectMany do?", ["Selects twice", "Flattens nested collections into one sequence", "Joins dictionaries", "Counts"], 1, "Flatten."),
    q(B, "What does OrderBy(x => x.Name).ThenBy(x => x.Age) do?", ["Sorts by age only", "Sorts by name, then age within equal names", "Groups", "Error"], 1, "Secondary sort."),
    q(B, "What does Distinct() remove?", ["Nulls", "Duplicate elements (using default equality)", "First element", "Nothing"], 1, "Use DistinctBy for keys (.NET 6)."),
    q(B, "What does ToDictionary(o => o.Id) throw if two orders share an Id?", ["Nothing", "ArgumentException (duplicate key)", "Null", "Returns the last"], 1, "Keys must be unique."),
    q(B, "What does Sum(o => o.Total) return on an empty sequence of decimals?", ["Throws", "0", "null", "NaN"], 1, "Sum of nothing is 0."),
    q(C, "What is deferred execution?", ["Running immediately", "The query runs only when it's enumerated", "Running in the background", "Caching"], 1, "Lazy."),
    q(C, "Which operators execute a query immediately?", ["Where, Select", "ToList, ToArray, Count, First, Sum", "OrderBy", "Skip"], 1, "Materialising or aggregating."),
    q(C, "What does this print?", ["0", "1", "2", "Error"], 2, "The query runs at Count(), after 3 was added — 2 and 3 are > 1.", `var nums = new List<int> { 1, 2 };
var query = nums.Where(n => n > 1);
nums.Add(3);
Console.WriteLine(query.Count());`),
    q(C, "When does var q = orders.Where(o => o.Paid); hit the data?", ["Immediately", "When q is enumerated (foreach, ToList, Count...)", "Never", "At compile time"], 1, "Deferred."),
    q(C, "Why might ToList() be useful?", ["Never", "To snapshot results and avoid re-running the query", "To slow it down", "Required"], 1, "Materialise once."),
    q(C, "Is OrderBy deferred?", ["No", "Yes, though it must read all elements when enumeration starts", "Only for arrays", "Only in EF"], 1, "Deferred but buffering."),
    q(C, "What does yield return have to do with LINQ?", ["Nothing", "LINQ operators are built on lazy iterators like yield return", "It's SQL", "It's async"], 1, "Iterator blocks."),
    q(D, "What is multiple enumeration?", ["Using two lists", "Enumerating the same deferred query more than once, re-running it each time", "Parallel LINQ", "Sorting twice"], 1, "Repeated work."),
    q(D, "Why is multiple enumeration a problem for a database query?", ["It isn't", "Each enumeration sends another query to the database", "It caches", "It's faster"], 1, "Extra round trips."),
    q(D, "How many times does this query run?", ["Once", "Twice", "Zero", "Three"], 1, "Count() and foreach each enumerate.", `var active = users.Where(u => u.Active);
Console.WriteLine(active.Count());
foreach (var u in active) Console.WriteLine(u.Name);`),
    q(D, "How do you avoid multiple enumeration?", ["You can't", "Materialise once with ToList() and reuse the list", "Use more Where", "Use var"], 1, "Snapshot."),
    q(D, "Why might a method parameter of IEnumerable<T> be enumerated twice unexpectedly?", ["It can't", "The caller may pass a deferred query; enumerating twice re-runs it", "Lists are lazy", "GC"], 1, "Materialise or accept IReadOnlyList."),
    q(D, "What can happen when enumerating a query over a stream twice?", ["Same results", "The second enumeration may get nothing or throw", "Faster", "Cached"], 1, "Not all sources are repeatable."),
    q(E, "What's the key difference between IEnumerable<T> and IQueryable<T>?", ["None", "IEnumerable runs in memory; IQueryable builds an expression tree the provider translates (e.g. to SQL)", "IQueryable is in memory", "IEnumerable is SQL"], 1, "Where the query runs."),
    q(E, "With EF Core, where does dbContext.Orders.Where(o => o.Total > 100) run?", ["In memory", "In the database as SQL", "In the browser", "Nowhere"], 1, "IQueryable."),
    q(E, "What happens with dbContext.Orders.ToList().Where(o => o.Total > 100)?", ["Filters in SQL", "Loads every order into memory, then filters", "Error", "Same as without ToList"], 1, "Filter before materialising."),
    q(E, "What does AsEnumerable() do on an IQueryable?", ["Runs SQL immediately", "Switches the rest of the query to in-memory LINQ", "Nothing", "Throws"], 1, "Client-side from that point."),
    q(E, "Why can a custom C# method in an EF Core Where throw?", ["Bug", "EF can't translate arbitrary methods to SQL", "LINQ forbids it", "It's async"], 1, "Translation error."),
    q(E, "What is an expression tree?", ["A binary tree", "A data structure representing code that providers can inspect and translate", "A cache", "XML"], 1, "Expression<Func<T, bool>>."),
    q(E, "Why return IQueryable from a repository carefully?", ["Always fine", "Callers can compose queries, but queries may run later or outside the intended scope", "It's invalid", "Speed"], 1, "Leaky abstraction risk."),
    q(F, "Calling FirstOrDefault() then using the result without a null check. Risk?", ["None", "NullReferenceException when nothing matches", "Throws always", "Boxing"], 1, "Check for null."),
    q(F, "Modifying a List while enumerating it with a LINQ query. Result?", ["Fine", "InvalidOperationException: collection was modified", "Silently skips", "Duplicates"], 1, "Materialise first."),
    q(F, "Using Count() > 0 on an EF query vs Any() — which generates better SQL?", ["Count", "Any — uses EXISTS", "Same", "Neither"], 1, "EXISTS stops early."),
    q(F, "A loop calls dbContext.Orders.Where(...).ToList() for each customer. Problem?", ["None", "N+1 queries — fetch in one query or use Include/grouping", "Faster", "Required"], 1, "Batch it."),
    q(F, "What's wrong with .Select(x => x).ToList().Count()?", ["Nothing", "Materialises a whole list just to count — use Count()", "Syntax", "Async"], 1, "Avoid needless materialisation."),
    q(F, "Why might a deferred query throw later than expected?", ["It can't", "The error occurs when it's enumerated, not where it was defined", "Compile time", "GC"], 1, "Debugging tip."),
    q(F, "Why use Take(10) before ToList() on a large table?", ["Style", "So only 10 rows are fetched (TOP/LIMIT in SQL)", "Required", "Sorting"], 1, "Limit at the source."),
    q(F, "What does Skip(20).Take(10) implement?", ["Sorting", "Paging — the third page of 10", "Grouping", "Joining"], 1, "Pair with OrderBy for stable pages."),
    q(F, "Why always OrderBy before Skip/Take for paging?", ["Style", "Without an order, the database may return rows in any order between pages", "Required by C#", "Faster"], 1, "Stable paging."),
    q(F, "What does ToLookup do compared with GroupBy?", ["Same timing", "Executes immediately and builds a lookup you can index by key", "Deferred", "Sorts"], 1, "Immediate grouping."),
  ],
};
