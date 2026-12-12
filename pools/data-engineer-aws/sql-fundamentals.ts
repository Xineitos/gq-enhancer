import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "SELECT, WHERE and ORDER BY";
const B = "Filtering Operators";
const C = "NULL Handling";
const D = "Subqueries and CASE";
const E = "Logical Order of Execution and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer-aws",
  topicSlug: "sql-fundamentals",
  idPrefix: "dea.sql",
  questions: [
    q(A, "What does SELECT name, city FROM customers return?", ["All columns from the customers table", "The name and city columns for every row", "One row with the first name and city", "Only distinct names, with their cities"], 1, "Projection of chosen columns."),
    q(A, "Why avoid SELECT * in production queries?", ["It's invalid in most production databases", "It reads unneeded columns and breaks when the schema changes", "It's slower to type than listing the columns you need", "It returns fewer rows than naming the columns would"], 1, "List the columns you need."),
    q(A, "What does WHERE do?", ["Sorts the rows before they're returned", "Filters rows before they're returned", "Groups rows that share a value", "Renames columns in the result"], 1, "Row-level filter."),
    q(A, "What does ORDER BY total DESC do?", ["Sorts rows by total, lowest first", "Sorts rows by total, highest first", "Filters rows to the highest total", "Groups rows by their total value"], 1, "ASC is the default."),
    q(A, "Without ORDER BY, is the row order guaranteed?", ["Yes", "No", "Only for primary keys", "Only in small tables"], 1, "Never rely on implicit order."),
    q(A, "What does SELECT DISTINCT city do?", ["Counts cities", "Returns each city once", "Sorts cities", "Deletes duplicates"], 1, "Removes duplicate result rows."),
    q(A, "What does LIMIT 10 (or TOP 10) do?", ["Skips the first 10 rows", "Returns at most 10 rows", "Sorts only the first 10 rows", "Groups rows into sets of 10"], 1, "Combine with ORDER BY for 'top N'."),
    q(A, "What does an alias like SELECT price * qty AS line_total do?", ["Creates a new column in the table", "Names the computed column in the result", "Filters rows where the value is set", "Sorts rows by the computed value"], 1, "Result-only name."),
    q(A, "What does ORDER BY country, city do?", ["Sorts by city only, ignoring country", "Sorts by country, then by city within each country", "Sorts by city, then by country within each city", "Raises an error for two ORDER BY columns"], 1, "Multi-column sort."),
    q(A, "How do you skip the first 20 rows and return the next 10 in PostgreSQL?", ["LIMIT 20, 10 always", "LIMIT 10 OFFSET 20", "TOP 10 SKIP 20", "OFFSET 10 LIMIT 20"], 1, "Pagination."),

    q(B, "What does WHERE price BETWEEN 10 AND 20 include?", ["Prices strictly between 10 and 20", "Prices from 10 to 20 inclusive", "Only prices of exactly 10 or 20", "Prices above 20 and below 10"], 1, "Inclusive at both ends."),
    q(B, "What does WHERE country IN ('UK', 'FR') do?", ["Raises an error, since IN needs a subquery", "Matches rows where country is UK or FR", "Matches rows where country is both at once", "Excludes rows where country is UK or FR"], 1, "Shorthand for OR."),
    q(B, "What does LIKE 'J%' match?", ["Exactly J", "Values starting with J", "Values ending with J", "Values containing %"], 1, "% = any characters."),
    q(B, "What does LIKE '_at' match?", ["Any value of any length ending in 'at'", "Three-letter values ending in 'at', e.g. cat", "Only the exact two-letter value 'at'", "Values that contain a literal underscore"], 1, "_ = exactly one character."),
    q(B, "Which operator has higher precedence: AND or OR?", ["OR", "AND", "Same", "Depends"], 1, "Use parentheses to be clear."),
    q(B, "What does WHERE status = 'A' OR status = 'B' AND amount > 100 actually mean?", ["(A or B) and amount > 100", "A, or (B and amount > 100)", "Error", "Neither"], 1, "AND binds first."),
    q(B, "What does NOT IN ('X') do?", ["Includes only the rows where the value is X", "Excludes rows where the value is X", "Matches the rows where the value is NULL", "Raises an error with a single-item list"], 1, "Careful with NULLs in the list."),
    q(B, "What does <> mean?", ["Less than", "Not equal to", "Equal", "Between"], 1, "!= in many databases too."),
    q(B, "Is LIKE case-sensitive?", ["Always, in every database engine", "It depends on the database and collation", "Never, in any database engine", "Only in MySQL, not in other databases"], 1, "PostgreSQL has ILIKE."),
    q(B, "What does WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01' select?", ["Only Jan 1", "All orders in 2026", "2027 orders", "Nothing"], 1, "Half-open date ranges are safest."),

    q(C, "What does NULL represent?", ["Zero", "A missing or unknown value", "An empty string always", "False"], 1, "Not a value at all."),
    q(C, "What does WHERE email = NULL return?", ["Rows where email is NULL", "No rows — comparisons with NULL are unknown", "All rows, since NULL matches anything", "An error, every time, in every database"], 1, "Use IS NULL."),
    q(C, "How do you find rows with a missing email?", ["email = NULL", "email IS NULL", "email == NULL", "ISNULL = email"], 1, "IS NULL / IS NOT NULL."),
    q(C, "What does COALESCE(phone, 'n/a') return when phone is NULL?", ["NULL", "'n/a'", "Error", "''"], 1, "First non-null argument."),
    q(C, "What does 5 + NULL evaluate to?", ["5", "NULL", "0", "Error"], 1, "NULL propagates."),
    q(C, "What does COUNT(email) count?", ["All rows", "Rows where email is not NULL", "Distinct emails only", "NULL rows"], 1, "COUNT(*) counts all rows."),
    q(C, "Does AVG(score) include NULL scores?", ["Yes — NULLs are counted as 0", "No — NULLs are ignored", "Only the first NULL is counted", "It raises an error on NULLs"], 1, "Aggregates skip NULLs (except COUNT(*))."),
    q(C, "What does WHERE id NOT IN (SELECT manager_id FROM staff) return if manager_id contains a NULL?", ["The expected rows, ignoring the NULL value", "No rows — NOT IN with a NULL makes every comparison unknown", "All rows, since NULL never equals any id in the table", "An error, since NOT IN can't handle NULL values in subqueries"], 1, "Use NOT EXISTS."),
    q(C, "What does NULLIF(a, b) return when a = b?", ["a", "NULL", "b", "0"], 1, "Handy to avoid divide-by-zero: x / NULLIF(y, 0)."),
    q(C, "How are NULLs sorted with ORDER BY?", ["Always last, in every single database engine", "It depends on the database; NULLS FIRST/LAST controls it", "Always first, in every single database engine", "Excluded from the sorted result set entirely"], 1, "Be explicit."),

    q(D, "What does a scalar subquery return?", ["A table", "A single value", "Multiple columns", "Nothing"], 1, "e.g. (SELECT AVG(price) FROM products)."),
    q(D, "Which query finds products priced above the average?", ["SELECT * FROM products WHERE price > AVG(price) GROUP BY price", "SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products)", "SELECT * FROM products HAVING price > AVG(price) ORDER BY price", "SELECT * FROM products WHERE AVG(price) < (SELECT price FROM products)"], 1, "Aggregate in a subquery."),
    q(D, "What does EXISTS (subquery) check?", ["The number of rows the subquery returns", "Whether the subquery returns at least one row", "Whether two values are exactly equal", "Whether the subquery returns any NULLs"], 1, "Stops at the first match."),
    q(D, "What is a correlated subquery?", ["A subquery that runs once for the whole query", "A subquery referencing outer columns, evaluated per outer row", "A join written in the form of a nested subquery", "A CTE that's referenced more than once in a query"], 1, "Can be slow on big tables."),
    q(D, "What does CASE WHEN amount > 100 THEN 'big' ELSE 'small' END do?", ["Filters out rows where amount is 100 or less", "Returns a label per row based on the condition", "Groups rows into big and small groups", "Raises an error without a WHERE clause"], 1, "Conditional expression."),
    q(D, "What does CASE return when no WHEN matches and there's no ELSE?", ["0", "NULL", "Error", "''"], 1, "Add ELSE for a default."),
    q(D, "What is a CTE (WITH clause)?", ["A table that's stored permanently in the database", "A named, temporary result set used within one query", "An index created to speed up a single query", "A view that's stored forever in the schema"], 1, "Improves readability."),
    q(D, "Which is usually clearer for multi-step logic: nested subqueries or CTEs?", ["Nested subqueries", "CTEs", "Same", "Neither"], 1, "Read top to bottom."),
    q(D, "What does SUM(CASE WHEN status = 'PAID' THEN amount ELSE 0 END) compute?", ["The count of the paid orders", "Total amount of paid orders", "The total of all order amounts", "An error, since CASE can't be summed"], 1, "Conditional aggregation."),
    q(D, "What does IN (SELECT id FROM vip) do?", ["Joins the vip table into the result", "Filters to rows whose id appears in the subquery result", "Counts the rows that appear in the vip table", "Sorts rows so vip ids come first"], 1, "Semi-join."),

    q(E, "What is the logical order of execution of a SELECT?", ["SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT", "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT", "FROM → SELECT → WHERE → GROUP BY → ORDER BY → HAVING → LIMIT", "WHERE → FROM → GROUP BY → SELECT → HAVING → LIMIT → ORDER BY"], 1, "Explains alias rules."),
    q(E, "Why can't you use a SELECT alias in WHERE?", ["A long-standing bug in most SQL engines", "WHERE runs before SELECT, so the alias isn't defined yet", "Aliases are only valid inside subqueries", "Only MySQL blocks it; other databases allow it"], 1, "Repeat the expression or use a CTE."),
    q(E, "Can you use a SELECT alias in ORDER BY?", ["No — aliases only work in WHERE", "Yes — ORDER BY runs after SELECT", "Only numeric aliases are allowed", "Only inside subqueries, not outer queries"], 1, "Logical order again."),
    q(E, "Why can't you write WHERE COUNT(*) > 5?", ["It's a typo — it should be COUNT(1)", "Aggregates aren't available in WHERE — use HAVING", "COUNT(*) is invalid outside of a SELECT list", "COUNT needs DISTINCT when used in a filter"], 1, "WHERE filters rows, HAVING filters groups."),
    q(E, "What's wrong with WHERE YEAR(order_date) = 2026 on a large indexed table?", ["Nothing — the index handles functions", "The function can block index use; use a date range", "YEAR is invalid on date columns, so the query fails", "It returns rows from 2027 because of time zones"], 1, "Sargable predicates."),
    q(E, "Why use single quotes for text literals?", ["It's only a style preference, nothing more", "Single quotes mark strings; double quotes, identifiers", "Single quotes are only required in MySQL", "There's no difference between the two styles"], 1, "Standard SQL."),
    q(E, "What risk does building SQL by concatenating user input create?", ["Slowness", "SQL injection", "Deadlocks", "None"], 1, "Use parameterised queries."),
    q(E, "What does SELECT COUNT(DISTINCT customer_id) count?", ["All rows, including duplicates", "Unique non-null customer ids", "Only rows where the id is NULL", "Each customer twice, once per join"], 1, "Distinct non-null values."),
    q(E, "Why might '10' < '9' be true?", ["A bug in the database's comparison logic", "They're compared as strings, character by character", "A rounding error when converting to numbers", "It's never true in any database"], 1, "Store numbers as numbers."),
    q(E, "What does ORDER BY 2 mean?", ["Sort by the literal value 2 on every row", "Sort by the second column in the SELECT list", "Limit the results to the first 2 rows", "An error, since ORDER BY needs a name"], 1, "Works but is fragile."),
  ],
};
