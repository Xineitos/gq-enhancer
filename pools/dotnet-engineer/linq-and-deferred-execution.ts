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
    q(A, "What is LINQ?", ["A lightweight database engine built into .NET", "Language-Integrated Query for collections and data", "A web framework for building query-based APIs", "A logging library that queries log files"], 1, "Unified querying."),
    q(A, "Which is method syntax?", ["from o in orders where o.Total > 100 select o", "orders.Where(o => o.Total > 100)", "SELECT * FROM orders", "orders[100]"], 1, "Extension methods with lambdas."),
    q(A, "Which is query syntax?", ["orders.Where(o => o.Total > 100).Select(o => o)", "from o in orders where o.Total > 100 select o", "orders.Filter(o => o.Total > 100).ToList()", "SELECT * FROM orders WHERE Total > 100"], 1, "SQL-like keywords."),
    q(A, "What does the compiler turn query syntax into?", ["SQL statements sent to the database", "Method calls like Where and Select", "Plain for loops over the collection", "Reflection calls made at runtime"], 1, "Same thing underneath."),
    q(A, "Which operator has no query-syntax keyword and needs method syntax?", ["Where, which filters elements", "Count / Distinct / Take", "Select, which projects elements", "OrderBy, which sorts elements"], 1, "Mix them when needed."),
    q(A, "When is query syntax often more readable?", ["Never — method syntax is always clearer", "Joins and multiple from clauses with let", "Single, simple filters on one list", "Counting the elements in a list"], 1, "Complex queries."),
    q(A, "What namespace provides LINQ methods for collections?", ["System.Data", "System.Linq", "System.IO", "System.Text"], 1, "using System.Linq."),
    q(B, "What does Select do?", ["Filters elements by a condition", "Projects each element into a new form", "Sorts elements by a key", "Counts the matching elements"], 1, "Map."),
    q(B, "What does Where do?", ["Projects each element into a new form", "Filters elements by a condition", "Groups elements by a key", "Joins two sequences on a key"], 1, "Filter."),
    q(B, "What does First() do when no element matches?", ["Returns null for reference types", "Throws InvalidOperationException", "Returns default(T) silently", "Returns -1 as a not-found marker"], 1, "Use FirstOrDefault."),
    q(B, "What does FirstOrDefault() return for no match on a list of classes?", ["Throws", "null", "An empty object", "-1"], 1, "Default value."),
    q(B, "What does Single() do with two matches?", ["Returns the first", "Throws", "Returns both", "Returns null"], 1, "Exactly one expected."),
    q(B, "What does Any(o => o.IsPaid) return?", ["A list of the paid orders", "true if at least one order is paid", "A count of the paid orders", "The first paid order found"], 1, "Short-circuits."),
    q(B, "Why prefer Any() over Count() > 0?", ["They behave the same way in every case", "Any stops at the first match; Count reads all", "Count() is invalid on plain sequences", "Any() is slower than Count() on lists"], 1, "Efficiency."),
    q(B, "What does GroupBy(o => o.Status) produce?", ["A list of the distinct statuses", "Groups of orders keyed by status", "A count of orders per status", "A Dictionary, always, keyed by status"], 1, "IGrouping<TKey, T>."),
    q(B, "What does SelectMany do?", ["Selects each element twice", "Flattens nested collections into one sequence", "Joins two dictionaries on their keys", "Counts the items in nested lists"], 1, "Flatten."),
    q(B, "What does OrderBy(x => x.Name).ThenBy(x => x.Age) do?", ["Sorts by age only, ignoring the name", "Sorts by name, then by age for equal names", "Groups by name, then sorts each by age", "A compile error for chained sorts"], 1, "Secondary sort."),
    q(B, "What does Distinct() remove?", ["Null elements from the sequence", "Duplicate elements (default equality)", "The first element of the sequence", "Nothing unless a comparer is given"], 1, "Use DistinctBy for keys (.NET 6)."),
    q(B, "What does ToDictionary(o => o.Id) throw if two orders share an Id?", ["Nothing — later duplicates are skipped", "ArgumentException (duplicate key)", "It returns null for the dictionary", "It keeps the last order for that Id"], 1, "Keys must be unique."),
    q(B, "What does Sum(o => o.Total) return on an empty sequence of decimals?", ["Throws", "0", "null", "NaN"], 1, "Sum of nothing is 0."),
    q(C, "What is deferred execution?", ["Running the query immediately when defined", "The query runs only when it's enumerated", "Running the query on a background thread", "Caching the query's results for reuse"], 1, "Lazy."),
    q(C, "Which operators execute a query immediately?", ["Where and Select, as they're called", "ToList, ToArray, Count, First, Sum", "OrderBy and ThenBy, when chained", "Skip and Take, when used for paging"], 1, "Materialising or aggregating."),
    q(C, "What does this print?", ["0", "1", "2", "Error"], 2, "The query runs at Count(), after 3 was added — 2 and 3 are > 1.", `var nums = new List<int> { 1, 2 };
var query = nums.Where(n => n > 1);
nums.Add(3);
Console.WriteLine(query.Count());`),
    q(C, "When does var q = orders.Where(o => o.Paid); hit the data?", ["Immediately, when the line runs", "When q is enumerated (foreach, ToList...)", "Never, unless it's awaited", "At compile time, when it's built"], 1, "Deferred."),
    q(C, "Why might ToList() be useful?", ["Never — it only adds overhead", "To snapshot results and avoid re-running", "To slow the query down deliberately", "LINQ requires it at the end"], 1, "Materialise once."),
    q(C, "Is OrderBy deferred?", ["No — it sorts immediately when called", "Yes, but reads everything once enumerated", "Only for arrays, not for lists", "Only in EF Core, not in memory"], 1, "Deferred but buffering."),
    q(C, "What does yield return have to do with LINQ?", ["Nothing — they're unrelated features", "LINQ operators are built on lazy iterators", "yield return is how LINQ talks to SQL", "yield return makes LINQ async"], 1, "Iterator blocks."),
    q(D, "What is multiple enumeration?", ["Using two different lists in one query", "Enumerating one deferred query more than once", "Running LINQ in parallel with PLINQ", "Sorting the same list twice"], 1, "Repeated work."),
    q(D, "Why is multiple enumeration a problem for a database query?", ["It isn't — results are cached", "Each enumeration sends another query", "The second run reads from a cache", "It's faster the second time"], 1, "Extra round trips."),
    q(D, "How many times does this query run?", ["Once", "Twice", "Zero", "Three"], 1, "Count() and foreach each enumerate.", `var active = users.Where(u => u.Active);
Console.WriteLine(active.Count());
foreach (var u in active) Console.WriteLine(u.Name);`),
    q(D, "How do you avoid multiple enumeration?", ["You can't avoid it with LINQ", "Materialise once with ToList() and reuse it", "Add more Where clauses to the query", "Declare the query with var"], 1, "Snapshot."),
    q(D, "Why might a method parameter of IEnumerable<T> be enumerated twice unexpectedly?", ["It can't — IEnumerable is always a list", "The caller may pass a deferred query that re-runs", "Lists are lazy, so they always re-run", "The GC forces it to re-enumerate"], 1, "Materialise or accept IReadOnlyList."),
    q(D, "What can happen when enumerating a query over a stream twice?", ["The same results are returned both times", "The second pass may get nothing or throw", "The second pass runs noticeably faster", "The results are cached after the first pass"], 1, "Not all sources are repeatable."),
    q(E, "What's the key difference between IEnumerable<T> and IQueryable<T>?", ["There's no real difference between them", "IEnumerable runs in memory; IQueryable is translated, e.g. to SQL", "IQueryable always runs in memory; IEnumerable is sent to SQL", "IEnumerable is SQL-only; IQueryable is for in-memory lists"], 1, "Where the query runs."),
    q(E, "With EF Core, where does dbContext.Orders.Where(o => o.Total > 100) run?", ["In memory", "In the database as SQL", "In the browser", "Nowhere"], 1, "IQueryable."),
    q(E, "What happens with dbContext.Orders.ToList().Where(o => o.Total > 100)?", ["It filters in SQL, exactly as normal", "Loads every order, then filters in memory", "It throws a query translation error", "It behaves the same as without ToList()"], 1, "Filter before materialising."),
    q(E, "What does AsEnumerable() do on an IQueryable?", ["Runs the SQL query immediately", "Switches the rest of the query to in-memory LINQ", "Nothing — it's a no-op on IQueryable", "Throws, since IQueryable can't convert"], 1, "Client-side from that point."),
    q(E, "Why can a custom C# method in an EF Core Where throw?", ["A bug in EF Core's query compiler", "EF can't translate arbitrary methods to SQL", "LINQ forbids custom methods in Where", "The method is async and can't run"], 1, "Translation error."),
    q(E, "What is an expression tree?", ["A binary tree used for sorting data", "Code as data that providers translate", "A cache of previously compiled queries", "An XML document describing the query"], 1, "Expression<Func<T, bool>>."),
    q(E, "Why return IQueryable from a repository carefully?", ["It's always fine to return it", "Callers can compose it, but it may run later", "It's invalid to return IQueryable", "It only affects speed, not behaviour"], 1, "Leaky abstraction risk."),
    q(F, "Calling FirstOrDefault() then using the result without a null check. Risk?", ["None — it never returns null", "NullReferenceException when nothing matches", "It throws whenever no match is found", "Boxing of the default value"], 1, "Check for null."),
    q(F, "Modifying a List while enumerating it with a LINQ query. Result?", ["It's fine, since LINQ copies the list", "InvalidOperationException (collection modified)", "It silently skips the changed items", "It duplicates the items that were changed"], 1, "Materialise first."),
    q(F, "Using Count() > 0 on an EF query vs Any() — which generates better SQL?", ["Count, which uses COUNT(*)", "Any — it uses EXISTS", "They generate the same SQL", "Neither can be translated"], 1, "EXISTS stops early."),
    q(F, "A loop calls dbContext.Orders.Where(...).ToList() for each customer. Problem?", ["None — it's the standard pattern", "N+1 queries — fetch in one query instead", "It's faster than one big query", "EF Core requires one query per customer"], 1, "Batch it."),
    q(F, "What's wrong with .Select(x => x).ToList().Count()?", ["Nothing — it's the normal pattern", "It builds a whole list just to count it", "It's a syntax error in LINQ", "It's async, so it can't count"], 1, "Avoid needless materialisation."),
    q(F, "Why might a deferred query throw later than expected?", ["It can't — errors happen at definition", "The error occurs when it's enumerated", "At compile time, as a build error", "During garbage collection"], 1, "Debugging tip."),
    q(F, "Why use Take(10) before ToList() on a large table?", ["It's only a style preference", "So only 10 rows are fetched (TOP/LIMIT)", "LINQ requires Take before ToList", "It sorts the first 10 rows"], 1, "Limit at the source."),
    q(F, "What does Skip(20).Take(10) implement?", ["Sorting the third set of rows", "Paging — the third page of 10", "Grouping rows into tens", "Joining 20 rows to 10 others"], 1, "Pair with OrderBy for stable pages."),
    q(F, "Why always OrderBy before Skip/Take for paging?", ["It's only a style preference for teams", "Without an order, rows can shift between pages", "C# requires OrderBy before calling Skip", "It makes paged queries run noticeably faster"], 1, "Stable paging."),
    q(F, "What does ToLookup do compared with GroupBy?", ["The same deferred timing as GroupBy", "Runs at once, building an indexable lookup", "It's deferred, exactly like GroupBy is", "It sorts the groups by their keys first"], 1, "Immediate grouping."),
  ],
};
