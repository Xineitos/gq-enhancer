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
    q(A, "What does SELECT name, city FROM customers return?", ["All columns", "The name and city columns for every row", "One row", "Only distinct names"], 1, "Projection of chosen columns."),
    q(A, "Why avoid SELECT * in production queries?", ["It's invalid", "It reads unneeded columns and breaks when the schema changes", "It's slower to type", "It returns fewer rows"], 1, "List the columns you need."),
    q(A, "What does WHERE do?", ["Sorts rows", "Filters rows before they're returned", "Groups rows", "Renames columns"], 1, "Row-level filter."),
    q(A, "What does ORDER BY total DESC do?", ["Ascending sort", "Sorts rows by total, highest first", "Filters", "Groups"], 1, "ASC is the default."),
    q(A, "Without ORDER BY, is the row order guaranteed?", ["Yes", "No", "Only for primary keys", "Only in small tables"], 1, "Never rely on implicit order."),
    q(A, "What does SELECT DISTINCT city do?", ["Counts cities", "Returns each city once", "Sorts cities", "Deletes duplicates"], 1, "Removes duplicate result rows."),
    q(A, "What does LIMIT 10 (or TOP 10) do?", ["Skips 10 rows", "Returns at most 10 rows", "Sorts 10 rows", "Groups by 10"], 1, "Combine with ORDER BY for 'top N'."),
    q(A, "What does an alias like SELECT price * qty AS line_total do?", ["Creates a column in the table", "Names the computed column in the result", "Filters", "Sorts"], 1, "Result-only name."),
    q(A, "What does ORDER BY country, city do?", ["Sorts by city only", "Sorts by country, then by city within each country", "Random", "Error"], 1, "Multi-column sort."),
    q(A, "How do you skip the first 20 rows and return the next 10 in PostgreSQL?", ["LIMIT 20, 10 always", "LIMIT 10 OFFSET 20", "TOP 10 SKIP 20", "OFFSET 10 LIMIT 20"], 1, "Pagination."),

    q(B, "What does WHERE price BETWEEN 10 AND 20 include?", ["10 < price < 20", "Prices from 10 to 20 inclusive", "Only 10 and 20", "Above 20"], 1, "Inclusive at both ends."),
    q(B, "What does WHERE country IN ('UK', 'FR') do?", ["Error", "Matches rows where country is UK or FR", "Matches both at once", "Excludes them"], 1, "Shorthand for OR."),
    q(B, "What does LIKE 'J%' match?", ["Exactly J", "Values starting with J", "Values ending with J", "Values containing %"], 1, "% = any characters."),
    q(B, "What does LIKE '_at' match?", ["Any length", "Three-letter values ending in 'at', e.g. cat, bat", "Only 'at'", "Values with underscores"], 1, "_ = exactly one character."),
    q(B, "Which operator has higher precedence: AND or OR?", ["OR", "AND", "Same", "Depends"], 1, "Use parentheses to be clear."),
    q(B, "What does WHERE status = 'A' OR status = 'B' AND amount > 100 actually mean?", ["(A or B) and amount > 100", "A, or (B and amount > 100)", "Error", "Neither"], 1, "AND binds first."),
    q(B, "What does NOT IN ('X') do?", ["Includes X", "Excludes rows where the value is X", "Matches nulls", "Errors"], 1, "Careful with NULLs in the list."),
    q(B, "What does <> mean?", ["Less than", "Not equal to", "Equal", "Between"], 1, "!= in many databases too."),
    q(B, "Is LIKE case-sensitive?", ["Always", "It depends on the database and collation", "Never", "Only in MySQL"], 1, "PostgreSQL has ILIKE."),
    q(B, "What does WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01' select?", ["Only Jan 1", "All orders in 2026", "2027 orders", "Nothing"], 1, "Half-open date ranges are safest."),

    q(C, "What does NULL represent?", ["Zero", "A missing or unknown value", "An empty string always", "False"], 1, "Not a value at all."),
    q(C, "What does WHERE email = NULL return?", ["Rows with null email", "No rows — comparisons with NULL are unknown", "All rows", "Error always"], 1, "Use IS NULL."),
    q(C, "How do you find rows with a missing email?", ["email = NULL", "email IS NULL", "email == NULL", "ISNULL = email"], 1, "IS NULL / IS NOT NULL."),
    q(C, "What does COALESCE(phone, 'n/a') return when phone is NULL?", ["NULL", "'n/a'", "Error", "''"], 1, "First non-null argument."),
    q(C, "What does 5 + NULL evaluate to?", ["5", "NULL", "0", "Error"], 1, "NULL propagates."),
    q(C, "What does COUNT(email) count?", ["All rows", "Rows where email is not NULL", "Distinct emails only", "NULL rows"], 1, "COUNT(*) counts all rows."),
    q(C, "Does AVG(score) include NULL scores?", ["Yes as 0", "No — NULLs are ignored", "Only first", "Error"], 1, "Aggregates skip NULLs (except COUNT(*))."),
    q(C, "What does WHERE id NOT IN (SELECT manager_id FROM staff) return if manager_id contains a NULL?", ["Expected rows", "No rows — NOT IN with a NULL makes every comparison unknown", "All rows", "Error"], 1, "Use NOT EXISTS."),
    q(C, "What does NULLIF(a, b) return when a = b?", ["a", "NULL", "b", "0"], 1, "Handy to avoid divide-by-zero: x / NULLIF(y, 0)."),
    q(C, "How are NULLs sorted with ORDER BY?", ["Always last", "Depends on the database (often first or last); use NULLS FIRST/LAST where supported", "Always first", "Excluded"], 1, "Be explicit."),

    q(D, "What does a scalar subquery return?", ["A table", "A single value", "Multiple columns", "Nothing"], 1, "e.g. (SELECT AVG(price) FROM products)."),
    q(D, "Which query finds products priced above the average?", ["SELECT * FROM products WHERE price > AVG(price)", "SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products)", "SELECT AVG(price) > price", "HAVING price > AVG"], 1, "Aggregate in a subquery."),
    q(D, "What does EXISTS (subquery) check?", ["The count", "Whether the subquery returns at least one row", "Equality", "Nulls"], 1, "Stops at the first match."),
    q(D, "What is a correlated subquery?", ["A subquery that runs once", "A subquery that references columns from the outer query, evaluated per outer row", "A join", "A CTE"], 1, "Can be slow on big tables."),
    q(D, "What does CASE WHEN amount > 100 THEN 'big' ELSE 'small' END do?", ["Filters", "Returns a label per row based on the condition", "Groups", "Errors"], 1, "Conditional expression."),
    q(D, "What does CASE return when no WHEN matches and there's no ELSE?", ["0", "NULL", "Error", "''"], 1, "Add ELSE for a default."),
    q(D, "What is a CTE (WITH clause)?", ["A table", "A named, temporary result set used within one query", "An index", "A view stored forever"], 1, "Improves readability."),
    q(D, "Which is usually clearer for multi-step logic: nested subqueries or CTEs?", ["Nested subqueries", "CTEs", "Same", "Neither"], 1, "Read top to bottom."),
    q(D, "What does SUM(CASE WHEN status = 'PAID' THEN amount ELSE 0 END) compute?", ["Count of paid", "Total amount of paid orders", "All amounts", "Error"], 1, "Conditional aggregation."),
    q(D, "What does IN (SELECT id FROM vip) do?", ["Joins", "Filters to rows whose id appears in the subquery result", "Counts", "Sorts"], 1, "Semi-join."),

    q(E, "What is the logical order of execution of a SELECT?", ["SELECT, FROM, WHERE", "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT", "WHERE → FROM → SELECT", "ORDER BY first"], 1, "Explains alias rules."),
    q(E, "Why can't you use a SELECT alias in WHERE?", ["Bug", "WHERE is evaluated before SELECT, so the alias doesn't exist yet", "Aliases are invalid", "Only in MySQL"], 1, "Repeat the expression or use a CTE."),
    q(E, "Can you use a SELECT alias in ORDER BY?", ["No", "Yes — ORDER BY runs after SELECT", "Only numbers", "Only in subqueries"], 1, "Logical order again."),
    q(E, "Why can't you write WHERE COUNT(*) > 5?", ["Typo", "Aggregates aren't available in WHERE — use HAVING", "COUNT is invalid", "Needs DISTINCT"], 1, "WHERE filters rows, HAVING filters groups."),
    q(E, "What's wrong with WHERE YEAR(order_date) = 2026 on a large indexed table?", ["Nothing", "Wrapping the column in a function can prevent index use; use a date range", "YEAR is invalid", "It returns 2027"], 1, "Sargable predicates."),
    q(E, "Why use single quotes for text literals?", ["Style", "Single quotes mark strings; double quotes usually mark identifiers", "Required in MySQL only", "No difference"], 1, "Standard SQL."),
    q(E, "What risk does building SQL by concatenating user input create?", ["Slowness", "SQL injection", "Deadlocks", "None"], 1, "Use parameterised queries."),
    q(E, "What does SELECT COUNT(DISTINCT customer_id) count?", ["All rows", "Unique non-null customer ids", "Null ids", "Customers twice"], 1, "Distinct non-null values."),
    q(E, "Why might '10' < '9' be true?", ["Bug", "They're compared as strings, character by character", "Math error", "It's never true"], 1, "Store numbers as numbers."),
    q(E, "What does ORDER BY 2 mean?", ["Sort by the value 2", "Sort by the second column in the SELECT list", "Limit 2", "Error"], 1, "Works but is fragile."),
  ],
};
