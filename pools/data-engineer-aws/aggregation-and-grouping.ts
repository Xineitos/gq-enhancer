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
    q(A, "What does COUNT(*) count?", ["Only the non-null values in the first column", "All rows, including those with NULLs", "Only the distinct rows in the result", "The number of columns in the table"], 1, "Row count."),
    q(A, "What does SUM(amount) return for an empty table?", ["0", "NULL", "Error", "1"], 1, "Wrap in COALESCE for 0."),
    q(A, "What does AVG(score) do with NULL scores?", ["Counts them as 0", "Ignores them", "Errors", "Returns NULL"], 1, "Average of non-null values."),
    q(A, "What does MIN(order_date) return?", ["The newest date", "The earliest date", "A count", "NULL always"], 1, "Works on dates and strings too."),
    q(A, "What does COUNT(DISTINCT city) return?", ["All rows, including duplicate cities", "Number of unique non-null cities", "A list of the distinct city names", "The number of rows where city is NULL"], 1, "Distinct count."),
    q(A, "Values 10, 20, NULL. What does AVG return?", ["10", "15", "NULL", "30"], 1, "(10 + 20) / 2."),
    q(A, "Values 10, 20, NULL. What does COUNT(col) return?", ["3", "2", "1", "NULL"], 1, "NULL isn't counted."),
    q(A, "Without GROUP BY, how many rows does SELECT SUM(amount) FROM sales return?", ["One per row", "One row", "Zero", "Depends"], 1, "Aggregates collapse the table."),
    q(A, "What does STRING_AGG(name, ', ') (or LISTAGG) do?", ["Counts the names in each group of rows", "Concatenates values from many rows into one string", "Sorts names alphabetically within each group", "Splits one string into rows at each comma"], 1, "Names vary by database."),
    q(A, "Why might AVG on an integer column return a truncated value in some databases?", ["A bug in the database's AVG implementation", "Integer arithmetic — cast to DECIMAL first", "NULL values are counted as zero in the average", "It never happens in any mainstream database"], 1, "e.g. SQL Server."),

    q(B, "What does GROUP BY country do?", ["Sorts the rows by country before returning them", "Creates one result row per country for aggregates", "Filters out rows that have no country value", "Removes the country column from the output"], 1, "Aggregates per group."),
    q(B, "Which columns may appear in SELECT with GROUP BY?", ["Any column in the table, grouped or not", "Grouped columns and aggregate expressions", "Only aggregate expressions, nothing else", "Only one column, the one being grouped"], 1, "Otherwise the database errors (most do)."),
    q(B, "What does SELECT country, COUNT(*) FROM customers GROUP BY country return?", ["One row with the total number of customers", "Each country with its number of customers", "Only the counts, without the country names", "An error, because COUNT needs a column name"], 1, "Classic grouping."),
    q(B, "What does GROUP BY country, city produce?", ["One row per country", "One row per country-city combination", "Error", "One row per city regardless of country"], 1, "Multi-column groups."),
    q(B, "Which query gives total sales per year?", ["SELECT EXTRACT(YEAR FROM sale_date) AS yr, SUM(amount) FROM sales GROUP BY amount", "SELECT EXTRACT(YEAR FROM sale_date) AS yr, SUM(amount) FROM sales GROUP BY EXTRACT(YEAR FROM sale_date)", "SELECT EXTRACT(YEAR FROM sale_date) AS yr, SUM(amount) FROM sales ORDER BY EXTRACT(YEAR FROM sale_date)", "SELECT EXTRACT(YEAR FROM sale_date) AS yr, amount FROM sales GROUP BY EXTRACT(YEAR FROM sale_date)"], 1, "Group by the derived year."),
    q(B, "Are NULL values grouped together in GROUP BY?", ["No — each NULL forms its own separate group", "Yes — all NULLs form one group", "They're excluded from the result entirely", "An error is raised for NULL group keys"], 1, "One NULL group."),
    q(B, "What does ORDER BY COUNT(*) DESC do after GROUP BY?", ["An error, since COUNT can't be sorted", "Sorts groups by size, largest first", "Filters out the smaller groups", "Counts the groups a second time"], 1, "Top groups first."),
    q(B, "What does GROUP BY ROLLUP(country, city) add?", ["Nothing beyond a normal GROUP BY", "Subtotal rows per country and a grand total", "Sorting of the groups by country and city", "Filtering out cities without subtotals"], 1, "Hierarchical subtotals."),
    q(B, "Which query finds the top 3 customers by revenue?", ["SELECT customer_id, SUM(amount) AS rev FROM sales GROUP BY customer_id ORDER BY rev ASC LIMIT 3", "SELECT customer_id, SUM(amount) AS rev FROM sales GROUP BY customer_id ORDER BY rev DESC LIMIT 3", "SELECT customer_id, SUM(amount) AS rev FROM sales GROUP BY amount ORDER BY rev DESC LIMIT 3", "SELECT customer_id, MAX(amount) AS rev FROM sales ORDER BY rev DESC LIMIT 3 GROUP BY customer_id"], 1, "Aggregate, sort, limit."),
    q(B, "What does SELECT city, MAX(price) ... GROUP BY city return?", ["The highest price across every city", "The highest price within each city", "One row holding the overall max", "An error, since MAX needs HAVING"], 1, "Per-group max."),

    q(C, "What does HAVING filter?", ["Individual rows, before any grouping", "Groups, after aggregation", "Columns, by removing them from output", "Joins, by filtering the join condition"], 1, "e.g. HAVING COUNT(*) > 5."),
    q(C, "Which finds countries with more than 100 customers?", ["WHERE COUNT(*) > 100 GROUP BY country", "GROUP BY country HAVING COUNT(*) > 100", "GROUP BY country WHERE COUNT(*) > 100", "HAVING country > 100 GROUP BY COUNT(*)"], 1, "Filter on the aggregate."),
    q(C, "Which filter is applied first?", ["HAVING", "WHERE", "Same time", "ORDER BY"], 1, "WHERE filters rows before grouping."),
    q(C, "Why put row-level conditions in WHERE rather than HAVING?", ["It's only a style preference with no effect", "Filtering rows before grouping is more efficient and clearer", "HAVING can't filter on columns that aren't aggregated", "SQL requires all filters to be written in WHERE"], 1, "Reduce data early."),
    q(C, "What does WHERE status = 'PAID' ... GROUP BY customer_id HAVING SUM(amount) > 1000 return?", ["All customers, with their paid order totals", "Customers whose paid orders total over 1000", "Every paid order with an amount over 1000", "An error, since WHERE and HAVING clash"], 1, "Both filters combined."),
    q(C, "Can HAVING reference an aggregate that isn't in SELECT?", ["No", "Yes", "Only COUNT", "Only in MySQL"], 1, "e.g. HAVING AVG(x) > 5."),
    q(C, "What happens if you use HAVING without GROUP BY?", ["An error, every time, in every database", "The whole table is treated as one group", "It behaves exactly like a WHERE clause", "Nothing — the HAVING clause is ignored"], 1, "Valid but rare."),
    q(C, "Which query is invalid?", ["SELECT dept, AVG(salary) FROM e GROUP BY dept", "SELECT dept FROM e WHERE AVG(salary) > 50000 GROUP BY dept", "SELECT dept FROM e GROUP BY dept HAVING AVG(salary) > 50000", "SELECT COUNT(*) FROM e"], 1, "Aggregates aren't allowed in WHERE."),

    q(D, "What makes a window function different from GROUP BY?", ["Nothing — it's just a different syntax", "It computes over a set of rows but keeps every row in the result", "It deletes rows that fall outside the window frame", "It only sorts rows; it can't compute aggregates"], 1, "OVER (...)"),
    q(D, "What does ROW_NUMBER() OVER (ORDER BY amount DESC) do?", ["Counts the rows that have the same amount", "Numbers rows 1, 2, 3... in amount order, highest first", "Ranks the rows, giving ties the same number", "Sums the amounts in descending order"], 1, "Unique numbers."),
    q(D, "How do RANK and DENSE_RANK differ with ties (scores 100, 100, 90)?", ["They're the same: 1, 1, 2 for both", "RANK: 1, 1, 3. DENSE_RANK: 1, 1, 2", "RANK: 1, 2, 3. DENSE_RANK: 1, 1, 2", "RANK: 1, 1, 2. DENSE_RANK: 1, 1, 3"], 1, "RANK leaves gaps."),
    q(D, "What does PARTITION BY do in OVER (PARTITION BY dept ORDER BY salary DESC)?", ["Filters rows to a single department at a time", "Restarts the window calculation for each department", "Groups rows by department and collapses them", "Sorts the final output by department name"], 1, "Per-group windows."),
    q(D, "How do you get the top earner per department?", ["MAX(salary) in a WHERE clause per department", "ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) = 1 in an outer query", "GROUP BY salary, dept and keep the first row returned for each department", "ORDER BY salary DESC LIMIT 1, run once inside each department's subquery"], 1, "Filter the window result in a CTE."),
    q(D, "What does SUM(amount) OVER (ORDER BY sale_date) compute?", ["The total of all amounts on every row", "A running total by date", "The average amount up to each date", "A count of sales on each date"], 1, "Cumulative sum."),
    q(D, "What does LAG(amount) OVER (ORDER BY sale_date) return?", ["The next row's amount", "The previous row's amount", "The total", "NULL always"], 1, "LEAD gives the next row."),
    q(D, "How do you compute day-over-day change?", ["amount - LEAD(amount) OVER (ORDER BY day)", "amount - LAG(amount) OVER (ORDER BY day)", "SUM(amount) OVER (ORDER BY day) - amount", "RANK() OVER (ORDER BY amount) - 1"], 1, "Compare with the previous row."),
    q(D, "What does AVG(amount) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) compute?", ["Weekly total", "A 7-day moving average", "Monthly average", "Running total"], 1, "Window frame."),
    q(D, "Can you use a window function directly in WHERE?", ["Yes — any window function works in WHERE", "No — compute it in a subquery/CTE, then filter (or use QUALIFY where supported)", "Only RANK can be used directly in a WHERE clause, not other window functions", "Only in MySQL, which evaluates window functions before WHERE is applied"], 1, "Windows run after WHERE."),
    q(D, "What does SUM(amount) OVER (PARTITION BY customer_id) add to each row?", ["A running total for the customer by date", "The customer's total across all their rows", "A rank of the row within the customer", "Nothing, since there's no ORDER BY"], 1, "Great for % of customer total."),
    q(D, "How do you deduplicate keeping the latest row per id?", ["SELECT DISTINCT on every column of the table", "ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC) = 1", "GROUP BY id with MAX(updated_at) and all other columns", "RANK() OVER (ORDER BY updated_at DESC) = 1 across the table"], 1, "Common data engineering pattern."),

    q(E, "Why is SELECT name, COUNT(*) FROM customers GROUP BY country an error in most databases?", ["COUNT(*) can't be used with a GROUP BY", "name isn't grouped or aggregated", "A WHERE clause is required before GROUP BY", "There's a typo in the column name country"], 1, "Each group has many names."),
    q(E, "Averages of averages give the wrong overall average. Why?", ["Rounding errors build up in each group average", "Groups differ in size; use SUM/COUNT over all rows", "NULLs are counted as zero in the group averages", "A bug in how databases compute nested averages"], 1, "Weighted correctly."),
    q(E, "COUNT(*) after a LEFT JOIN counts customers with no orders as 1 order. Fix?", ["Use COUNT(*) on the customers table instead", "Use COUNT(o.id), which ignores NULLs", "Use SUM(1) so empty matches count zero", "Use an INNER JOIN, which keeps them all"], 1, "Count a right-side column."),
    q(E, "A total is inflated after joining orders to order_items before SUM(order.shipping). Why?", ["A bug in SUM when used after a join", "Fan-out repeats shipping per item; aggregate first", "NULL shipping values are counted twice in the total", "Missing indexes cause rows to be read twice"], 1, "Mind the grain."),
    q(E, "Why might SUM return NULL instead of 0 in a report?", ["A bug in the report's SUM function", "No rows matched (or all were NULL) — use COALESCE(SUM(x), 0)", "Integer overflow when the total grows too large for the type", "A missing index on the summed column in the table"], 1, "Handle empty groups."),
    q(E, "ROW_NUMBER returns different results each run for tied rows. Why?", ["A bug in how ROW_NUMBER is implemented", "Ties aren't ordered; add a tie-breaker to ORDER BY", "NULLs are numbered randomly on each run", "Query results are cached between runs"], 1, "Make ordering unique."),
    q(E, "Grouping by a timestamp with seconds gives far too many groups. Fix?", ["Add a HAVING clause on the timestamp", "Truncate to the grain, e.g. DATE_TRUNC('day', ts)", "Use SELECT DISTINCT on the timestamp column", "Add ORDER BY ts before the GROUP BY"], 1, "Group at the right level."),
    q(E, "COUNT(DISTINCT a, b) isn't supported in some databases. Alternative?", ["None — distinct pairs can't be counted", "SELECT COUNT(*) FROM (SELECT DISTINCT a, b ...)", "SUM(DISTINCT a) + SUM(DISTINCT b) gives the same number of pairs", "GROUP BY a, b and read the row count from the client tool"], 1, "Portable approach."),
    q(E, "Which is faster for 'customers with more than 5 orders': HAVING or a window function?", ["A window function, always, in every case", "GROUP BY ... HAVING is usually simplest and efficient", "Neither works for counting rows per customer", "A CROSS JOIN with a count of each customer's orders"], 1, "Use the simplest correct tool."),
    q(E, "What does a running total without ORDER BY in OVER() give?", ["A running total in table order", "The full partition total on every row", "An error, since ORDER BY is required", "Zero on every row of the result"], 1, "ORDER BY defines the frame."),
  ],
};
