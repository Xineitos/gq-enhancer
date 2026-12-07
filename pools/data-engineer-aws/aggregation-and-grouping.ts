import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Aggregate Functions";
const B = "GROUP BY";
const C = "WHERE vs HAVING";
const D = "Window Functions: Ranking and Running Totals";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer-aws",
  topicSlug: "aggregation-and-grouping",
  idPrefix: "dea.agg",
  questions: [
    q(A, "What does COUNT(*) count?", ["Non-null values", "All rows, including those with NULLs", "Distinct rows", "Columns"], 1, "Row count."),
    q(A, "What does SUM(amount) return for an empty table?", ["0", "NULL", "Error", "1"], 1, "Wrap in COALESCE for 0."),
    q(A, "What does AVG(score) do with NULL scores?", ["Counts them as 0", "Ignores them", "Errors", "Returns NULL"], 1, "Average of non-null values."),
    q(A, "What does MIN(order_date) return?", ["The newest date", "The earliest date", "A count", "NULL always"], 1, "Works on dates and strings too."),
    q(A, "What does COUNT(DISTINCT city) return?", ["All rows", "Number of unique non-null cities", "City names", "Null count"], 1, "Distinct count."),
    q(A, "Values 10, 20, NULL. What does AVG return?", ["10", "15", "NULL", "30"], 1, "(10 + 20) / 2."),
    q(A, "Values 10, 20, NULL. What does COUNT(col) return?", ["3", "2", "1", "NULL"], 1, "NULL isn't counted."),
    q(A, "Without GROUP BY, how many rows does SELECT SUM(amount) FROM sales return?", ["One per row", "One row", "Zero", "Depends"], 1, "Aggregates collapse the table."),
    q(A, "What does STRING_AGG(name, ', ') (or LISTAGG) do?", ["Counts names", "Concatenates values from many rows into one string", "Sorts", "Splits"], 1, "Names vary by database."),
    q(A, "Why might AVG on an integer column return a truncated value in some databases?", ["Bug", "Integer arithmetic — cast to DECIMAL first", "NULLs", "Never happens"], 1, "e.g. SQL Server."),

    q(B, "What does GROUP BY country do?", ["Sorts by country", "Creates one result row per country for aggregates", "Filters countries", "Removes country"], 1, "Aggregates per group."),
    q(B, "Which columns may appear in SELECT with GROUP BY?", ["Any column", "Grouped columns and aggregate expressions", "Only aggregates", "Only one column"], 1, "Otherwise the database errors (most do)."),
    q(B, "What does SELECT country, COUNT(*) FROM customers GROUP BY country return?", ["One row", "Each country with its number of customers", "Only counts", "Error"], 1, "Classic grouping."),
    q(B, "What does GROUP BY country, city produce?", ["One row per country", "One row per country-city combination", "Error", "One row per city regardless of country"], 1, "Multi-column groups."),
    q(B, "Which query gives total sales per year?", ["SELECT SUM(amount) FROM sales", "SELECT EXTRACT(YEAR FROM sale_date) AS yr, SUM(amount) FROM sales GROUP BY EXTRACT(YEAR FROM sale_date)", "SELECT year, amount FROM sales", "GROUP BY amount"], 1, "Group by the derived year."),
    q(B, "Are NULL values grouped together in GROUP BY?", ["No, each separate", "Yes — all NULLs form one group", "They're excluded", "Error"], 1, "One NULL group."),
    q(B, "What does ORDER BY COUNT(*) DESC do after GROUP BY?", ["Error", "Sorts groups by size, largest first", "Filters", "Counts again"], 1, "Top groups first."),
    q(B, "What does GROUP BY ROLLUP(country, city) add?", ["Nothing", "Subtotal rows per country and a grand total", "Sorting", "Filtering"], 1, "Hierarchical subtotals."),
    q(B, "Which query finds the top 3 customers by revenue?", ["SELECT TOP 3 * FROM customers", "SELECT customer_id, SUM(amount) AS rev FROM sales GROUP BY customer_id ORDER BY rev DESC LIMIT 3", "GROUP BY amount LIMIT 3", "COUNT(*) LIMIT 3"], 1, "Aggregate, sort, limit."),
    q(B, "What does SELECT city, MAX(price) ... GROUP BY city return?", ["The max overall", "The highest price within each city", "One row", "Error"], 1, "Per-group max."),

    q(C, "What does HAVING filter?", ["Individual rows", "Groups, after aggregation", "Columns", "Joins"], 1, "e.g. HAVING COUNT(*) > 5."),
    q(C, "Which finds countries with more than 100 customers?", ["WHERE COUNT(*) > 100", "GROUP BY country HAVING COUNT(*) > 100", "WHERE country > 100", "ORDER BY 100"], 1, "Filter on the aggregate."),
    q(C, "Which filter is applied first?", ["HAVING", "WHERE", "Same time", "ORDER BY"], 1, "WHERE filters rows before grouping."),
    q(C, "Why put row-level conditions in WHERE rather than HAVING?", ["Style only", "Filtering rows before grouping is more efficient and clearer", "HAVING can't do it", "Required"], 1, "Reduce data early."),
    q(C, "What does WHERE status = 'PAID' ... GROUP BY customer_id HAVING SUM(amount) > 1000 return?", ["All customers", "Customers whose paid orders total over 1000", "Paid orders", "Error"], 1, "Both filters combined."),
    q(C, "Can HAVING reference an aggregate that isn't in SELECT?", ["No", "Yes", "Only COUNT", "Only in MySQL"], 1, "e.g. HAVING AVG(x) > 5."),
    q(C, "What happens if you use HAVING without GROUP BY?", ["Error always", "The whole table is treated as one group", "It acts like WHERE", "Nothing"], 1, "Valid but rare."),
    q(C, "Which query is invalid?", ["SELECT dept, AVG(salary) FROM e GROUP BY dept", "SELECT dept FROM e WHERE AVG(salary) > 50000 GROUP BY dept", "SELECT dept FROM e GROUP BY dept HAVING AVG(salary) > 50000", "SELECT COUNT(*) FROM e"], 1, "Aggregates aren't allowed in WHERE."),

    q(D, "What makes a window function different from GROUP BY?", ["Nothing", "It computes over a set of rows but keeps every row in the result", "It deletes rows", "It sorts only"], 1, "OVER (...)"),
    q(D, "What does ROW_NUMBER() OVER (ORDER BY amount DESC) do?", ["Counts rows", "Numbers rows 1, 2, 3... in amount order, highest first", "Ranks with ties", "Sums"], 1, "Unique numbers."),
    q(D, "How do RANK and DENSE_RANK differ with ties (scores 100, 100, 90)?", ["Same", "RANK: 1, 1, 3. DENSE_RANK: 1, 1, 2", "RANK: 1, 2, 3", "DENSE_RANK skips"], 1, "RANK leaves gaps."),
    q(D, "What does PARTITION BY do in OVER (PARTITION BY dept ORDER BY salary DESC)?", ["Filters", "Restarts the window calculation for each department", "Groups and collapses rows", "Sorts the output"], 1, "Per-group windows."),
    q(D, "How do you get the top earner per department?", ["MAX in WHERE", "ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) = 1 in an outer query", "GROUP BY salary", "LIMIT 1"], 1, "Filter the window result in a CTE."),
    q(D, "What does SUM(amount) OVER (ORDER BY sale_date) compute?", ["Total of all", "A running total by date", "Average", "Count"], 1, "Cumulative sum."),
    q(D, "What does LAG(amount) OVER (ORDER BY sale_date) return?", ["The next row's amount", "The previous row's amount", "The total", "NULL always"], 1, "LEAD gives the next row."),
    q(D, "How do you compute day-over-day change?", ["amount - 1", "amount - LAG(amount) OVER (ORDER BY day)", "SUM(amount)", "RANK()"], 1, "Compare with the previous row."),
    q(D, "What does AVG(amount) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) compute?", ["Weekly total", "A 7-day moving average", "Monthly average", "Running total"], 1, "Window frame."),
    q(D, "Can you use a window function directly in WHERE?", ["Yes", "No — compute it in a subquery/CTE, then filter (or use QUALIFY where supported)", "Only RANK", "Only in MySQL"], 1, "Windows run after WHERE."),
    q(D, "What does SUM(amount) OVER (PARTITION BY customer_id) add to each row?", ["Running total", "The customer's total across all their rows", "A rank", "Nothing"], 1, "Great for % of customer total."),
    q(D, "How do you deduplicate keeping the latest row per id?", ["DISTINCT", "ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC) = 1", "GROUP BY *", "MAX(*)"], 1, "Common data engineering pattern."),

    q(E, "Why is SELECT name, COUNT(*) FROM customers GROUP BY country an error in most databases?", ["COUNT is wrong", "name isn't grouped or aggregated", "Missing WHERE", "Typo"], 1, "Each group has many names."),
    q(E, "Averages of averages give the wrong overall average. Why?", ["Rounding", "Groups have different sizes; compute SUM/COUNT over all rows instead", "NULLs", "Bug"], 1, "Weighted correctly."),
    q(E, "COUNT(*) after a LEFT JOIN counts customers with no orders as 1 order. Fix?", ["Use COUNT(*)", "Use COUNT(o.id), which ignores NULLs", "Use SUM", "Use INNER JOIN always"], 1, "Count a right-side column."),
    q(E, "A total is inflated after joining orders to order_items before SUM(order.shipping). Why?", ["Bug", "Fan-out repeats the shipping per item — aggregate at the right grain", "NULLs", "Indexes"], 1, "Mind the grain."),
    q(E, "Why might SUM return NULL instead of 0 in a report?", ["Bug", "No rows matched (or all were NULL) — use COALESCE(SUM(x), 0)", "Integer overflow", "Index"], 1, "Handle empty groups."),
    q(E, "ROW_NUMBER returns different results each run for tied rows. Why?", ["Bug", "Ties have no deterministic order — add a tie-breaker column to ORDER BY", "NULLs", "Caching"], 1, "Make ordering unique."),
    q(E, "Grouping by a timestamp with seconds gives far too many groups. Fix?", ["Use HAVING", "Truncate to the needed grain, e.g. DATE_TRUNC('day', ts)", "Use DISTINCT", "ORDER BY"], 1, "Group at the right level."),
    q(E, "COUNT(DISTINCT a, b) isn't supported in some databases. Alternative?", ["None", "Count distinct rows from a subquery: SELECT COUNT(*) FROM (SELECT DISTINCT a, b ...)", "SUM(a, b)", "GROUP BY only"], 1, "Portable approach."),
    q(E, "Which is faster for 'customers with more than 5 orders': HAVING or a window function?", ["Window always", "GROUP BY ... HAVING is usually simplest and efficient", "Neither works", "CROSS JOIN"], 1, "Use the simplest correct tool."),
    q(E, "What does a running total without ORDER BY in OVER() give?", ["Running total", "The full partition total on every row", "Error", "Zero"], 1, "ORDER BY defines the frame."),
  ],
};
