import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "INNER JOIN";
const B = "LEFT, RIGHT and FULL OUTER JOIN";
const C = "CROSS JOIN and Self-Joins";
const D = "Row Multiplication, Filters and Performance";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer-aws",
  topicSlug: "joins",
  idPrefix: "dea.join",
  questions: [
    q(A, "What does an INNER JOIN return?", ["All rows from both tables", "Only rows with a match in both tables", "Only left rows", "Unmatched rows"], 1, "The intersection on the join condition."),
    q(A, "Customers has 5 rows; 3 have orders. How many customers appear in customers INNER JOIN orders (one order each)?", ["5", "3", "8", "0"], 1, "Unmatched customers drop out."),
    q(A, "What does the ON clause specify?", ["Sorting", "The condition used to match rows between tables", "Filtering groups", "Columns to return"], 1, "e.g. ON o.customer_id = c.id."),
    q(A, "Is JOIN without a keyword the same as INNER JOIN?", ["No", "Yes", "Only in Oracle", "It's a CROSS JOIN"], 1, "INNER is the default."),
    q(A, "Why use table aliases like c and o?", ["Required", "Shorter, clearer queries and disambiguating columns with the same name", "Faster execution", "Security"], 1, "c.id vs o.id."),
    q(A, "What happens if both tables have an id column and you SELECT id?", ["Works", "Ambiguous column error — qualify it as c.id", "Returns both", "Returns null"], 1, "Qualify columns."),
    q(A, "Can you join on more than one column?", ["No", "Yes — ON a.x = b.x AND a.y = b.y", "Only with USING", "Only two tables"], 1, "Composite keys."),
    q(A, "How many tables can a single query join?", ["Two", "Many — chain additional JOINs", "Three", "One"], 1, "Each join adds an ON."),
    q(A, "Which query lists each order with its customer name?", ["SELECT * FROM orders, customers", "SELECT o.id, c.name FROM orders o JOIN customers c ON o.customer_id = c.id", "SELECT name FROM orders", "SELECT o.* FROM orders o WHERE c.name"], 1, "Join on the foreign key."),
    q(A, "What does USING (customer_id) do?", ["Filters", "Joins on a column with the same name in both tables", "Sorts", "Groups"], 1, "Shorthand for ON a.customer_id = b.customer_id."),

    q(B, "What does a LEFT JOIN return?", ["Only matches", "All rows from the left table, plus matches from the right (NULLs when none)", "All right rows", "Unmatched only"], 1, "Keeps the left side."),
    q(B, "How do you find customers with no orders?", ["INNER JOIN orders", "LEFT JOIN orders o ... WHERE o.id IS NULL", "RIGHT JOIN only", "CROSS JOIN"], 1, "Anti-join pattern."),
    q(B, "What does a RIGHT JOIN do?", ["Same as INNER", "Keeps all rows from the right table", "Keeps left rows", "Errors"], 1, "Usually rewritten as a LEFT JOIN with tables swapped."),
    q(B, "What does a FULL OUTER JOIN return?", ["Only matches", "All rows from both tables, matched where possible, NULLs elsewhere", "Left only", "Right only"], 1, "Useful for reconciliations."),
    q(B, "In a LEFT JOIN, what values appear in right-table columns for unmatched left rows?", ["0", "NULL", "Empty strings", "The left values"], 1, "No match → NULLs."),
    q(B, "Customers 5 rows, 3 with one order each. How many rows does customers LEFT JOIN orders return?", ["3", "5", "8", "15"], 1, "All customers kept."),
    q(B, "Which join compares two tables to find rows missing on either side?", ["INNER", "FULL OUTER JOIN filtered where either side is NULL", "CROSS", "SELF"], 1, "Reconciliation diff."),
    q(B, "Why can a WHERE filter on the right table turn a LEFT JOIN into an INNER JOIN?", ["It can't", "WHERE r.col = 'x' removes rows where r.col is NULL — the unmatched rows", "Optimiser bug", "Only in MySQL"], 1, "Put the filter in the ON clause."),
    q(B, "Where should a condition on the right table go to keep unmatched left rows?", ["WHERE", "The ON clause of the LEFT JOIN", "HAVING", "ORDER BY"], 1, "ON filters the right side before joining."),
    q(B, "Does MySQL support FULL OUTER JOIN directly?", ["Yes", "No — emulate it with LEFT JOIN UNION RIGHT JOIN", "Only in 5.x", "Only with indexes"], 1, "A known gap."),

    q(C, "What does a CROSS JOIN produce?", ["Matching rows", "Every combination of rows from both tables (Cartesian product)", "Left rows only", "Nothing"], 1, "m × n rows."),
    q(C, "Table A has 4 rows and B has 5. How many rows in A CROSS JOIN B?", ["9", "20", "4", "5"], 1, "4 × 5."),
    q(C, "When is a CROSS JOIN useful?", ["Never", "Generating combinations, e.g. every store × every date for a calendar grid", "Removing duplicates", "Sorting"], 1, "Intentional Cartesian products."),
    q(C, "What is a self-join?", ["Joining two databases", "Joining a table to itself, e.g. employees to their managers", "A cross join", "A union"], 1, "Use different aliases."),
    q(C, "Which query lists employees with their manager's name?", ["SELECT name FROM employees", "SELECT e.name, m.name FROM employees e LEFT JOIN employees m ON e.manager_id = m.id", "SELECT * FROM employees CROSS JOIN managers", "GROUP BY manager_id"], 1, "LEFT keeps the CEO with no manager."),
    q(C, "Why use LEFT JOIN rather than INNER in the manager self-join?", ["Speed", "Employees without a manager (e.g. the CEO) would otherwise disappear", "Required", "Sorting"], 1, "Preserve all employees."),
    q(C, "What happens with FROM a, b and no WHERE condition?", ["Error", "An implicit CROSS JOIN", "An INNER JOIN", "Only a"], 1, "Old comma syntax."),
    q(C, "How can a self-join find duplicate customers by email?", ["It can't", "Join customers c1 to c2 ON c1.email = c2.email AND c1.id < c2.id", "CROSS JOIN only", "ORDER BY email"], 1, "id < id avoids pairing a row with itself."),

    q(D, "Why can joins multiply rows?", ["They can't", "A row matches several rows on the other side (one-to-many)", "Indexes", "Sorting"], 1, "Join fan-out."),
    q(D, "An order has 3 items and 2 payments. Joining orders → items → payments gives how many rows for that order?", ["5", "6", "3", "2"], 1, "3 × 2 — sums will be inflated."),
    q(D, "How do you avoid double counting when combining two one-to-many tables?", ["Join everything then SUM", "Aggregate each child table first (in CTEs), then join the results", "Use DISTINCT always", "Use CROSS JOIN"], 1, "Pre-aggregate."),
    q(D, "Why is SUM(DISTINCT amount) a poor fix for fan-out?", ["It's not allowed", "Legitimately equal amounts get collapsed, giving wrong totals", "It's slow", "It's fine"], 1, "Fix the join, not the symptom."),
    q(D, "What helps joins perform well on large tables?", ["More columns", "Indexes (or sort/distribution keys) on join columns and filtering early", "SELECT *", "CROSS JOINs"], 1, "Reduce rows before joining."),
    q(D, "Why should join columns have matching data types?", ["Style", "Implicit conversions can prevent index use and cause mismatches", "Required always", "Security"], 1, "e.g. INT vs VARCHAR ids."),
    q(D, "What is a semi-join?", ["A half table", "Returning rows from one table that have a match in another, without duplicating them (EXISTS/IN)", "A left join", "A cross join"], 1, "No fan-out."),
    q(D, "Which is safer for 'customers who have ordered' without duplicates?", ["INNER JOIN orders", "WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)", "CROSS JOIN", "FULL JOIN"], 1, "Semi-join avoids repeats."),
    q(D, "In distributed engines (Spark, Redshift), what is a broadcast join?", ["A cross join", "Sending a small table to every node so the big table doesn't need shuffling", "A self join", "A union"], 1, "Fast for small dimensions."),
    q(D, "Why check row counts before and after adding a join?", ["Habit only", "An unexpected increase reveals fan-out; a decrease reveals lost unmatched rows", "Required", "Speed"], 1, "Validate joins."),

    q(E, "A join on name instead of id returns wrong matches. Why?", ["Names are slow", "Names aren't unique, so different people match", "Bug", "Types"], 1, "Join on keys."),
    q(E, "A join condition is accidentally ON a.id = a.id. Result?", ["Error", "Effectively a cross join — every row matches", "No rows", "Correct"], 1, "Check aliases."),
    q(E, "Joining on columns with trailing spaces or different case misses matches. Fix?", ["Ignore", "Normalise the values (TRIM/UPPER) or clean them upstream", "CROSS JOIN", "Use LEFT JOIN"], 1, "Clean keys."),
    q(E, "Why does WHERE c.region = 'EU' OR o.id IS NULL behave differently from putting conditions in ON?", ["It doesn't", "WHERE filters after the join; ON controls which rows match", "Syntax", "Speed only"], 1, "Placement matters for outer joins."),
    q(E, "A LEFT JOIN result shows NULL totals for some customers. What should the report show?", ["NULL", "Often 0 via COALESCE(total, 0)", "Remove them", "Error"], 1, "Present missing as zero when appropriate."),
    q(E, "NULL keys in both tables — do they match in an equality join?", ["Yes", "No — NULL = NULL is unknown", "Only in INNER", "Only in LEFT"], 1, "NULLs never join."),
    q(E, "Why is joining a fact to a dimension with duplicate keys dangerous?", ["It isn't", "Every fact row duplicates for each matching dimension row", "Slow only", "Errors"], 1, "Dimension keys must be unique."),
    q(E, "What's the risk of chaining many LEFT JOINs then an INNER JOIN at the end?", ["None", "The INNER JOIN can drop rows the LEFT JOINs meant to keep", "Speed", "Syntax"], 1, "Order and type matter."),
    q(E, "A query uses SELECT DISTINCT to hide duplicate rows from a join. Better approach?", ["Keep it", "Fix the join logic or grain so duplicates don't occur", "Add more DISTINCT", "Use UNION"], 1, "DISTINCT masks bugs."),
    q(E, "Which join type should you choose when unsure whether every row has a match?", ["INNER, then check", "LEFT JOIN, so unmatched rows are visible as NULLs", "CROSS", "RIGHT always"], 1, "Avoid silent data loss."),
    q(B, "What does LEFT OUTER JOIN mean compared with LEFT JOIN?", ["Different results", "The same thing — OUTER is optional", "A full join", "An inner join"], 1, "Just a longer keyword."),
    q(D, "Why filter large tables before joining (e.g. in a CTE)?", ["Style", "Fewer rows to match means less work and memory", "Required", "It changes results"], 1, "Reduce early."),
  ],
};
