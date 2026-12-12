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
    q(A, "What does an INNER JOIN return?", ["All rows from both tables, matched or not", "Only rows with a match in both tables", "Only rows from the left table", "Only the rows that don't match"], 1, "The intersection on the join condition."),
    q(A, "Customers has 5 rows; 3 have orders. How many customers appear in customers INNER JOIN orders (one order each)?", ["5", "3", "8", "0"], 1, "Unmatched customers drop out."),
    q(A, "What does the ON clause specify?", ["How the joined rows are sorted", "The condition used to match rows between tables", "Which groups are kept after aggregation", "Which columns appear in the output"], 1, "e.g. ON o.customer_id = c.id."),
    q(A, "Is JOIN without a keyword the same as INNER JOIN?", ["No", "Yes", "Only in Oracle", "It's a CROSS JOIN"], 1, "INNER is the default."),
    q(A, "Why use table aliases like c and o?", ["SQL requires an alias for every table", "Shorter queries and disambiguating same-named columns", "Aliased queries execute noticeably faster", "Aliases hide table names from users"], 1, "c.id vs o.id."),
    q(A, "What happens if both tables have an id column and you SELECT id?", ["It works and returns the left table's id", "Ambiguous column error — qualify it as c.id", "It returns both id columns side by side", "It returns NULL for the id column"], 1, "Qualify columns."),
    q(A, "Can you join on more than one column?", ["No — joins accept only one condition", "Yes — ON a.x = b.x AND a.y = b.y", "Only with USING, not with ON", "Only when joining exactly two tables"], 1, "Composite keys."),
    q(A, "How many tables can a single query join?", ["Two at most in any query", "Many — chain additional JOINs", "Three, unless subqueries are used", "One, plus any subqueries"], 1, "Each join adds an ON."),
    q(A, "Which query lists each order with its customer name?", ["SELECT o.id, c.name FROM orders o JOIN customers c ON o.id = c.id", "SELECT o.id, c.name FROM orders o JOIN customers c ON o.customer_id = c.id", "SELECT o.id, c.name FROM orders o, customers c WHERE c.name IS NOT NULL", "SELECT o.id, c.name FROM orders o LEFT JOIN customers c ON c.id IS NULL"], 1, "Join on the foreign key."),
    q(A, "What does USING (customer_id) do?", ["Filters both tables on customer_id", "Joins on a same-named column in both tables", "Sorts the joined rows by customer_id", "Groups the joined rows by customer_id"], 1, "Shorthand for ON a.customer_id = b.customer_id."),

    q(B, "What does a LEFT JOIN return?", ["Only rows that match in both tables", "All left rows, plus matches from the right (NULLs when none)", "All right rows, plus matches from the left (NULLs when none)", "Only the left rows that have no match on the right"], 1, "Keeps the left side."),
    q(B, "How do you find customers with no orders?", ["INNER JOIN orders o ... WHERE o.id IS NULL", "LEFT JOIN orders o ... WHERE o.id IS NULL", "LEFT JOIN orders o ... WHERE o.id IS NOT NULL", "RIGHT JOIN orders o ... WHERE c.id IS NOT NULL"], 1, "Anti-join pattern."),
    q(B, "What does a RIGHT JOIN do?", ["The same as an INNER JOIN", "Keeps all rows from the right table", "Keeps all rows from the left table", "Raises an error in most databases"], 1, "Usually rewritten as a LEFT JOIN with tables swapped."),
    q(B, "What does a FULL OUTER JOIN return?", ["Only the rows that match in both tables", "All rows from both tables, matched where possible, NULLs elsewhere", "All rows from the left table, with NULLs for unmatched right rows", "All rows from the right table, with NULLs for unmatched left rows"], 1, "Useful for reconciliations."),
    q(B, "In a LEFT JOIN, what values appear in right-table columns for unmatched left rows?", ["0", "NULL", "Empty strings", "The left values"], 1, "No match → NULLs."),
    q(B, "Customers 5 rows, 3 with one order each. How many rows does customers LEFT JOIN orders return?", ["3", "5", "8", "15"], 1, "All customers kept."),
    q(B, "Which join compares two tables to find rows missing on either side?", ["INNER JOIN filtered where values differ", "FULL OUTER JOIN filtered where either side is NULL", "CROSS JOIN filtered where keys don't match", "SELF JOIN on the key, filtered for NULLs"], 1, "Reconciliation diff."),
    q(B, "Why can a WHERE filter on the right table turn a LEFT JOIN into an INNER JOIN?", ["It can't — WHERE never changes join type", "WHERE r.col = 'x' removes rows where r.col is NULL — the unmatched rows", "An optimiser bug converts the join when a WHERE clause is present", "Only in MySQL, which treats LEFT JOIN as INNER when filtered"], 1, "Put the filter in the ON clause."),
    q(B, "Where should a condition on the right table go to keep unmatched left rows?", ["In the WHERE clause after the join", "In the ON clause of the LEFT JOIN", "In a HAVING clause after grouping", "In the ORDER BY clause at the end"], 1, "ON filters the right side before joining."),
    q(B, "Does MySQL support FULL OUTER JOIN directly?", ["Yes — exactly like other databases", "No — emulate it with LEFT UNION RIGHT JOIN", "Only in version 5.x and earlier", "Only when both columns are indexed"], 1, "A known gap."),

    q(C, "What does a CROSS JOIN produce?", ["Only the rows that match on a key", "Every combination of rows from both tables (Cartesian product)", "Only the rows from the left table, repeated once", "Nothing, unless an ON condition is given"], 1, "m × n rows."),
    q(C, "Table A has 4 rows and B has 5. How many rows in A CROSS JOIN B?", ["9", "20", "4", "5"], 1, "4 × 5."),
    q(C, "When is a CROSS JOIN useful?", ["Never — CROSS JOINs are always a mistake", "Generating combinations, e.g. store × date grids", "Removing duplicates when two tables overlap", "Sorting rows when no ORDER BY is allowed"], 1, "Intentional Cartesian products."),
    q(C, "What is a self-join?", ["Joining tables from two different databases", "Joining a table to itself, e.g. employees to managers", "A cross join between two copies of one table", "A union of a table with an older copy of itself"], 1, "Use different aliases."),
    q(C, "Which query lists employees with their manager's name?", ["SELECT e.name, m.name FROM employees e LEFT JOIN employees m ON e.id = m.manager_id", "SELECT e.name, m.name FROM employees e LEFT JOIN employees m ON e.manager_id = m.id", "SELECT e.name, m.name FROM employees e CROSS JOIN employees m WHERE m.id IS NULL", "SELECT e.name, m.name FROM employees e, employees m GROUP BY e.manager_id"], 1, "LEFT keeps the CEO with no manager."),
    q(C, "Why use LEFT JOIN rather than INNER in the manager self-join?", ["LEFT JOIN runs faster on self-joins", "Employees without a manager (e.g. the CEO) would otherwise disappear", "SQL requires LEFT JOIN when a table is joined to itself", "It sorts employees by manager in the result"], 1, "Preserve all employees."),
    q(C, "What happens with FROM a, b and no WHERE condition?", ["An error, since no join condition is given", "An implicit CROSS JOIN", "An INNER JOIN on matching column names", "Only the rows from table a"], 1, "Old comma syntax."),
    q(C, "How can a self-join find duplicate customers by email?", ["It can't — self-joins only work on ids", "Join c1 to c2 ON c1.email = c2.email AND c1.id < c2.id", "CROSS JOIN customers to itself and keep every row", "ORDER BY email and compare rows by eye"], 1, "id < id avoids pairing a row with itself."),

    q(D, "Why can joins multiply rows?", ["They can't — joins never add rows", "A row matches several rows on the other side", "Indexes on the join column duplicate rows", "Sorting the joined result adds rows"], 1, "Join fan-out."),
    q(D, "An order has 3 items and 2 payments. Joining orders → items → payments gives how many rows for that order?", ["5", "6", "3", "2"], 1, "3 × 2 — sums will be inflated."),
    q(D, "How do you avoid double counting when combining two one-to-many tables?", ["Join everything first, then SUM the columns", "Aggregate each child table first (in CTEs), then join the results", "Use SELECT DISTINCT on every query that joins child tables", "Use a CROSS JOIN so every combination is counted once"], 1, "Pre-aggregate."),
    q(D, "Why is SUM(DISTINCT amount) a poor fix for fan-out?", ["It's not allowed with SUM in most SQL", "Equal amounts get collapsed, giving wrong totals", "It's slow, though the totals are correct", "It's fine — it always fixes fan-out"], 1, "Fix the join, not the symptom."),
    q(D, "What helps joins perform well on large tables?", ["Adding more columns to the joined tables", "Indexes or sort keys on join columns, and filtering early", "Using SELECT * so the optimiser can choose columns", "Using CROSS JOINs and filtering the results afterwards"], 1, "Reduce rows before joining."),
    q(D, "Why should join columns have matching data types?", ["It's a style rule for readable SQL", "Implicit casts can block index use and cause mismatches", "SQL always refuses joins between different types", "Mismatched types are a security risk only"], 1, "e.g. INT vs VARCHAR ids."),
    q(D, "What is a semi-join?", ["A table that has been split in half", "Rows from one table that have a match in another, without duplicates (EXISTS/IN)", "A LEFT JOIN that keeps only the first match for every row in the left table", "A CROSS JOIN limited to half of the rows from the second table"], 1, "No fan-out."),
    q(D, "Which is safer for 'customers who have ordered' without duplicates?", ["INNER JOIN orders o ON o.customer_id = c.id", "WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)", "LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL", "FULL JOIN orders o ON o.customer_id = c.id WHERE c.id IS NOT NULL"], 1, "Semi-join avoids repeats."),
    q(D, "In distributed engines (Spark, Redshift), what is a broadcast join?", ["A cross join that runs on every node at the same time", "Sending a small table to every node to avoid a shuffle", "A self join whose work is spread across several nodes", "A union of the partial tables held on each node"], 1, "Fast for small dimensions."),
    q(D, "Why check row counts before and after adding a join?", ["It's only a habit with no real benefit", "A rise shows fan-out; a drop shows lost rows", "Engines require counts before joins", "It makes the join run faster"], 1, "Validate joins."),

    q(E, "A join on name instead of id returns wrong matches. Why?", ["Joins on names are slower than on ids", "Names aren't unique, so different people match", "A bug in the join on text columns", "Name columns have the wrong data type"], 1, "Join on keys."),
    q(E, "A join condition is accidentally ON a.id = a.id. Result?", ["An error, since a table can't match itself", "Effectively a cross join — every row matches", "No rows, since the condition is circular", "The correct result, as if joined on b.id"], 1, "Check aliases."),
    q(E, "Joining on columns with trailing spaces or different case misses matches. Fix?", ["Ignore it — a few misses are expected", "Normalise the values (TRIM/UPPER) or clean them upstream", "Switch to a CROSS JOIN so every row matches", "Use a LEFT JOIN so the missing rows come back"], 1, "Clean keys."),
    q(E, "Why does WHERE c.region = 'EU' OR o.id IS NULL behave differently from putting conditions in ON?", ["It doesn't — both give identical results", "WHERE filters after the join; ON controls which rows match", "It's a syntax difference with no effect on rows", "Only speed differs, not the rows returned"], 1, "Placement matters for outer joins."),
    q(E, "A LEFT JOIN result shows NULL totals for some customers. What should the report show?", ["NULL, so readers know data is missing", "Often 0 via COALESCE(total, 0)", "Remove those customers from the report", "An error until the data is fixed"], 1, "Present missing as zero when appropriate."),
    q(E, "NULL keys in both tables — do they match in an equality join?", ["Yes — NULLs always match each other", "No — NULL = NULL is unknown", "Only in an INNER JOIN", "Only in a LEFT JOIN"], 1, "NULLs never join."),
    q(E, "Why is joining a fact to a dimension with duplicate keys dangerous?", ["It isn't — the first dimension row always wins", "Each fact row duplicates per matching dimension row", "It's only slower, but the results stay the same", "It raises a duplicate-key error during the join"], 1, "Dimension keys must be unique."),
    q(E, "What's the risk of chaining many LEFT JOINs then an INNER JOIN at the end?", ["None — the INNER JOIN only adds columns", "The INNER JOIN can drop rows the LEFT JOINs kept", "It slows the query but keeps every row", "It's a syntax error in most SQL dialects"], 1, "Order and type matter."),
    q(E, "A query uses SELECT DISTINCT to hide duplicate rows from a join. Better approach?", ["Keep it — DISTINCT is the standard fix", "Fix the join logic or grain instead", "Add DISTINCT to every subquery as well", "Use UNION, which removes duplicates too"], 1, "DISTINCT masks bugs."),
    q(E, "Which join type should you choose when unsure whether every row has a match?", ["INNER, then check the row counts later", "LEFT JOIN, so unmatched rows show as NULLs", "CROSS JOIN, then filter the matches", "RIGHT JOIN, since it keeps every row"], 1, "Avoid silent data loss."),
    q(B, "What does LEFT OUTER JOIN mean compared with LEFT JOIN?", ["It returns different results", "The same thing — OUTER is optional", "It's a full outer join", "It's an inner join with NULLs"], 1, "Just a longer keyword."),
    q(D, "Why filter large tables before joining (e.g. in a CTE)?", ["It's only a style convention", "Fewer rows to match: less work and memory", "SQL requires filtering before joins", "It changes the results of the join"], 1, "Reduce early."),
  ],
};
