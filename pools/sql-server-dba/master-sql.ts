import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Generated from existing master pools of the linked topics (plus new questions for sql-server-dba's own topics).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sql-server-dba",
  "domain": "sql",
  "idPrefix": "dba.m.sql",
  "questions": ([
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Which clause filters rows?",
      "options": [
        "ORDER BY",
        "WHERE",
        "GROUP BY",
        "SELECT"
      ],
      "correct": 1,
      "explanation": "Row filter.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Which clause sorts results?",
      "options": [
        "WHERE",
        "ORDER BY",
        "HAVING",
        "LIMIT"
      ],
      "correct": 1,
      "explanation": "Sorting.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Is result order guaranteed without ORDER BY?",
      "options": [
        "Yes",
        "No",
        "For keys only",
        "For small tables"
      ],
      "correct": 1,
      "explanation": "Never assume.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does SELECT DISTINCT country return?",
      "options": [
        "Counts",
        "Each country once",
        "Sorted list only",
        "Errors"
      ],
      "correct": 1,
      "explanation": "De-duplicates rows.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Why avoid SELECT * in pipelines?",
      "options": ["It's invalid in pipeline code", "Reads extra columns and breaks on schema changes", "It's slower to type than column lists", "It returns fewer rows than named columns"],
      "correct": 1,
      "explanation": "Be explicit.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does BETWEEN 5 AND 10 include?",
      "options": ["6 through 9, excluding both ends", "5 through 10 inclusive", "Only exactly 5 and exactly 10", "Values above 10 only"],
      "correct": 1,
      "explanation": "Inclusive.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does IN ('A', 'B') replace?",
      "options": [
        "AND",
        "Multiple ORs",
        "LIKE",
        "BETWEEN"
      ],
      "correct": 1,
      "explanation": "Shorthand.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does LIKE '%son' match?",
      "options": [
        "Starts with son",
        "Ends with son",
        "Exactly son",
        "Contains %"
      ],
      "correct": 1,
      "explanation": "% wildcard.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does _ match in LIKE?",
      "options": [
        "Any characters",
        "Exactly one character",
        "Underscore only",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Single char.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Which binds tighter: AND or OR?",
      "options": [
        "OR",
        "AND",
        "Same",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Use parentheses.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "How do you find NULL values?",
      "options": [
        "= NULL",
        "IS NULL",
        "== NULL",
        "NULL()"
      ],
      "correct": 1,
      "explanation": "Special operator.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does col = NULL evaluate to?",
      "options": ["TRUE for rows where col is NULL", "UNKNOWN (no rows match)", "FALSE, matching every row", "An error in every database"],
      "correct": 1,
      "explanation": "Three-valued logic.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does COALESCE(a, b, 0) return?",
      "options": ["Always 0, whatever a and b are", "The first non-NULL of a, b, 0", "a, even if a is NULL", "NULL whenever a is NULL"],
      "correct": 1,
      "explanation": "Fallback chain.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does NULL + 10 return?",
      "options": [
        "10",
        "NULL",
        "0",
        "Error"
      ],
      "correct": 1,
      "explanation": "NULL propagates.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "NOT IN with a NULL in the subquery list returns?",
      "options": [
        "Expected rows",
        "No rows",
        "All rows",
        "Error"
      ],
      "correct": 1,
      "explanation": "Use NOT EXISTS.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does NULLIF(x, 0) help avoid?",
      "options": ["Duplicate rows in results", "Division-by-zero errors", "NULLs in the output", "Fan-out in joins"],
      "correct": 1,
      "explanation": "x / NULLIF(y, 0).",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does a CASE expression return without a matching WHEN or ELSE?",
      "options": [
        "0",
        "NULL",
        "Error",
        "''"
      ],
      "correct": 1,
      "explanation": "Add ELSE.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What is a CTE?",
      "options": ["An index on a temporary table", "A named temporary result set in a WITH clause", "A table stored permanently in the schema", "A trigger that runs before the query"],
      "correct": 1,
      "explanation": "Readable steps.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does EXISTS check?",
      "options": ["The number of rows a subquery returns", "Whether a subquery returns any row", "Whether two values are exactly equal", "Whether a subquery returns any NULLs"],
      "correct": 1,
      "explanation": "Semi-join.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What is a correlated subquery?",
      "options": ["A subquery that runs once in total", "It references the outer query, run per outer row", "A join written in nested subquery form", "A CTE that's referenced more than once"],
      "correct": 1,
      "explanation": "Can be slow.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What's the logical order: FROM, WHERE, GROUP BY, HAVING, SELECT, ...?",
      "options": [
        "ORDER BY then LIMIT",
        "LIMIT then ORDER BY",
        "WHERE last",
        "SELECT first"
      ],
      "correct": 0,
      "explanation": "ORDER BY then LIMIT.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Why can't WHERE use a SELECT alias?",
      "options": ["A bug in most SQL engines", "WHERE runs before SELECT", "Aliases are invalid in WHERE", "Only MySQL blocks it"],
      "correct": 1,
      "explanation": "Logical order.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Can ORDER BY use a SELECT alias?",
      "options": [
        "No",
        "Yes",
        "Only numbers",
        "Only CTEs"
      ],
      "correct": 1,
      "explanation": "Runs after SELECT.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Why is WHERE YEAR(dt) = 2026 slow on large tables?",
      "options": ["It isn't — YEAR() always uses the index", "Functions on columns can prevent index/partition use", "YEAR() is invalid on date columns in most engines", "It returns the wrong year because of time zones"],
      "correct": 1,
      "explanation": "Use a date range.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What prevents SQL injection?",
      "options": [
        "Escaping by hand",
        "Parameterised queries",
        "Uppercase SQL",
        "Stored data"
      ],
      "correct": 1,
      "explanation": "Bind parameters.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Why might '10' < '9' be true?",
      "options": ["A bug in the database engine", "String comparison", "A rounding error", "It's never true"],
      "correct": 1,
      "explanation": "Store numbers as numbers.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does LIMIT 5 OFFSET 10 return?",
      "options": [
        "Rows 1–5",
        "Rows 11–15",
        "Rows 5–10",
        "10 rows"
      ],
      "correct": 1,
      "explanation": "Skip 10, take 5.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Half-open date ranges look like?",
      "options": [
        "BETWEEN '2026-01-01' AND '2026-12-31 23:59:59'",
        "dt >= '2026-01-01' AND dt < '2027-01-01'",
        "YEAR(dt) = 2026",
        "dt LIKE '2026%'"
      ],
      "correct": 1,
      "explanation": "Robust for timestamps.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does COUNT(*) count compared with COUNT(col)?",
      "options": ["They're the same count every time", "All rows vs non-NULL col values", "Distinct rows vs all col values", "Columns vs rows in the table"],
      "correct": 1,
      "explanation": "NULL handling.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does UNION do compared with UNION ALL?",
      "options": ["They're the same apart from speed", "UNION removes duplicates; UNION ALL keeps all rows", "UNION ALL removes duplicates; UNION keeps all rows", "Neither removes duplicates unless DISTINCT is added"],
      "correct": 1,
      "explanation": "UNION ALL is cheaper.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does INTERSECT return?",
      "options": ["All rows from both queries", "Rows present in both queries", "Rows in the first query only", "An error unless types differ"],
      "correct": 1,
      "explanation": "Set operation.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does CAST('42' AS INT) do?",
      "options": ["Raises an error for quoted input", "Converts the string to integer", "Rounds the value to the nearest 10", "Formats 42 as a padded string"],
      "correct": 1,
      "explanation": "Explicit conversion.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does TRIM(name) remove?",
      "options": ["All vowels from the name", "Leading and trailing spaces", "Every space in the name", "Upper case from the name"],
      "correct": 1,
      "explanation": "Whitespace.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does UPPER('ab') return?",
      "options": [
        "'ab'",
        "'AB'",
        "'Ab'",
        "Error"
      ],
      "correct": 1,
      "explanation": "Case conversion.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does SUBSTRING('abcdef', 2, 3) return?",
      "options": [
        "'abc'",
        "'bcd'",
        "'cde'",
        "'def'"
      ],
      "correct": 1,
      "explanation": "1-based start, length 3.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Which keyword renames a column in the result?",
      "options": [
        "RENAME",
        "AS",
        "TO",
        "NAME"
      ],
      "correct": 1,
      "explanation": "Alias.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does SELECT 1 FROM t WHERE ... LIMIT 1 often test?",
      "options": ["How fast the table can be read", "Whether any matching row exists", "How many rows match the filter", "The order rows are stored in"],
      "correct": 1,
      "explanation": "Existence check.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Where should row filters go for performance?",
      "options": ["In HAVING, after grouping", "WHERE (as early as possible)", "In ORDER BY, before sorting", "In SELECT, as CASE expressions"],
      "correct": 1,
      "explanation": "Reduce early.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does IS DISTINCT FROM handle better than <>?",
      "options": ["Nothing — they behave the same", "NULLs — treats NULL vs value as different", "Strings with trailing spaces", "Dates stored in other time zones"],
      "correct": 1,
      "explanation": "NULL-safe comparison.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does a scalar subquery return?",
      "options": [
        "Table",
        "One value",
        "Many columns",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Single cell.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Which is generally more readable for multi-step logic?",
      "options": [
        "Nested subqueries",
        "CTEs",
        "Same",
        "Views only"
      ],
      "correct": 1,
      "explanation": "Top-down.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does SUM(CASE WHEN x THEN 1 ELSE 0 END) compute?",
      "options": ["The total of the x column", "Count of rows meeting x", "The average of rows meeting x", "An error, since CASE can't be summed"],
      "correct": 1,
      "explanation": "Conditional count.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does INNER JOIN return?",
      "options": ["All rows from both tables", "Only matching rows from both", "All rows from the left table", "Only the unmatched rows"],
      "correct": 1,
      "explanation": "Intersection.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does LEFT JOIN keep?",
      "options": ["Only the matching rows", "All left rows, with NULLs where no match", "All right rows, with NULLs where none", "Nothing unless the keys are indexed"],
      "correct": 1,
      "explanation": "Preserve left.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "How do you find left rows with no match?",
      "options": ["INNER JOIN ... WHERE right.key IS NULL", "LEFT JOIN ... WHERE right.key IS NULL", "LEFT JOIN ... WHERE right.key IS NOT NULL", "CROSS JOIN ... WHERE right.key IS NULL"],
      "correct": 1,
      "explanation": "Anti-join.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does FULL OUTER JOIN return?",
      "options": ["Only the rows that match", "All rows from both sides", "Only the left table's rows", "Only the right table's rows"],
      "correct": 1,
      "explanation": "Union of both.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does CROSS JOIN produce?",
      "options": ["Only the rows that match", "Every row combination", "Only the left table's rows", "Nothing without an ON clause"],
      "correct": 1,
      "explanation": "Cartesian product.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "10 rows CROSS JOIN 3 rows yields?",
      "options": [
        "13",
        "30",
        "10",
        "3"
      ],
      "correct": 1,
      "explanation": "Multiply.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What is a self-join?",
      "options": ["A join across two databases", "A table joined to itself", "A cross join with no keys", "A union of one table twice"],
      "correct": 1,
      "explanation": "Employees → managers.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why LEFT JOIN in an employee-manager self-join?",
      "options": ["It's faster than an INNER JOIN", "Keep employees without a manager", "SQL requires it for self-joins", "It sorts employees by manager"],
      "correct": 1,
      "explanation": "e.g. CEO.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What happens if you SELECT id when both tables have id?",
      "options": ["It works and returns the left id", "Ambiguous column error", "Both id columns are returned", "It returns NULL for id"],
      "correct": 1,
      "explanation": "Qualify it.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "WHERE right.col = 'x' after a LEFT JOIN does what?",
      "options": ["Nothing — the LEFT JOIN is kept", "Drops unmatched rows, acting like INNER JOIN", "Adds extra rows for every unmatched key", "Raises an error in most SQL dialects"],
      "correct": 1,
      "explanation": "Move to ON.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Where should right-side conditions go to keep unmatched rows?",
      "options": [
        "WHERE",
        "ON",
        "HAVING",
        "ORDER BY"
      ],
      "correct": 1,
      "explanation": "Join condition.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why can joins inflate totals?",
      "options": ["They can't — joins never add rows", "One-to-many matches repeat rows", "Indexes duplicate the joined rows", "NULLs are counted more than once"],
      "correct": 1,
      "explanation": "Fan-out.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Order with 2 items and 3 payments joined together yields how many rows?",
      "options": [
        "5",
        "6",
        "2",
        "3"
      ],
      "correct": 1,
      "explanation": "2 × 3.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Best fix for fan-out when summing two child tables?",
      "options": ["Use SUM(DISTINCT) on both totals", "Pre-aggregate each child, then join", "CROSS JOIN the children, then divide", "Add more joins to balance the rows"],
      "correct": 1,
      "explanation": "Right grain.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why is SUM(DISTINCT x) a bad fan-out fix?",
      "options": ["It's not allowed with SUM in SQL", "Collapses legitimately equal values", "It's slow, though totals stay right", "It's fine — it fixes fan-out fully"],
      "correct": 1,
      "explanation": "Wrong totals.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Do NULL keys match in an equality join?",
      "options": [
        "Yes",
        "No",
        "Only INNER",
        "Only LEFT"
      ],
      "correct": 1,
      "explanation": "NULL ≠ NULL.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What's a semi-join?",
      "options": ["A table that's been split in two", "Rows that have a match, without duplicates (EXISTS/IN)", "A LEFT JOIN keeping only the first match per row", "A CROSS JOIN limited to half of the rows"],
      "correct": 1,
      "explanation": "No fan-out.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Which avoids duplicate customers when checking 'has orders'?",
      "options": [
        "INNER JOIN orders",
        "WHERE EXISTS (...)",
        "CROSS JOIN",
        "FULL JOIN"
      ],
      "correct": 1,
      "explanation": "Semi-join.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What is a broadcast join?",
      "options": ["A cross join run on every node", "Sending a small table to every node so the big one isn't shuffled", "A self join that's spread across nodes in the cluster", "A union of the partial tables held on each node"],
      "correct": 1,
      "explanation": "Spark/Redshift.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why check row counts before and after a join?",
      "options": ["It's only a habit with no benefit", "Reveal fan-out or lost rows", "Engines require counts first", "It makes joins faster"],
      "correct": 1,
      "explanation": "Validate.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Join on name instead of id gives wrong matches because?",
      "options": ["Joins on names are slow", "Names aren't unique", "A bug in text joins", "Name columns have bad types"],
      "correct": 1,
      "explanation": "Join on keys.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What's the risk of mismatched key types (INT vs VARCHAR)?",
      "options": ["None — engines convert both sides safely", "Implicit casts, missed matches and poor performance", "It's faster, since text compares quicker", "SQL requires keys of different types"],
      "correct": 1,
      "explanation": "Align types.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Does MySQL support FULL OUTER JOIN natively?",
      "options": ["Yes, like other databases", "No — emulate with UNION", "Only in version 8.x", "Only with InnoDB tables"],
      "correct": 1,
      "explanation": "Known gap.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does USING (id) do?",
      "options": ["Filters rows on the id column", "Joins on same-named columns", "Sorts the result by id", "Groups rows by id"],
      "correct": 1,
      "explanation": "Shorthand.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Old comma syntax FROM a, b without WHERE produces?",
      "options": [
        "Inner join",
        "Cross join",
        "Error",
        "Left join"
      ],
      "correct": 1,
      "explanation": "Implicit Cartesian.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Which join is useful for reconciling two tables?",
      "options": [
        "INNER",
        "FULL OUTER",
        "CROSS",
        "SELF"
      ],
      "correct": 1,
      "explanation": "See both sides.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why use table aliases?",
      "options": ["SQL requires an alias for each table", "Shorter queries and disambiguation", "Aliased queries run faster", "Aliases hide table names"],
      "correct": 1,
      "explanation": "c.id, o.id.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Duplicate keys in a dimension cause what when joined to a fact?",
      "options": ["Nothing — the first row wins", "Fact rows duplicate", "Queries run faster", "An error is raised"],
      "correct": 1,
      "explanation": "Keys must be unique.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Chaining LEFT JOINs then an INNER JOIN can?",
      "options": ["Nothing — the INNER JOIN adds columns only", "Drop rows the LEFT JOINs preserved", "Speed the query up with no other effect", "Raise a syntax error in most dialects"],
      "correct": 1,
      "explanation": "Order matters.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Using SELECT DISTINCT to hide join duplicates is?",
      "options": [
        "Best practice",
        "Masking a join bug",
        "Required",
        "Faster"
      ],
      "correct": 1,
      "explanation": "Fix the join.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "How do you find duplicate emails with a self-join?",
      "options": ["CROSS JOIN customers to itself, keeping all rows", "Join ON c1.email = c2.email AND c1.id < c2.id", "Join ON c1.id = c2.id AND c1.email <> c2.email", "ORDER BY email and compare adjacent rows by eye"],
      "correct": 1,
      "explanation": "Avoid self-pairs.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Unmatched LEFT JOIN totals show NULL. Display?",
      "options": ["NULL, so readers know data is missing", "COALESCE(total, 0)", "Remove those customers from the report", "An error until the data is fixed"],
      "correct": 1,
      "explanation": "Zero for missing.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why filter big tables before joining?",
      "options": [
        "Style",
        "Less work and memory",
        "Required",
        "Changes results"
      ],
      "correct": 1,
      "explanation": "Reduce early.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does a RIGHT JOIN keep?",
      "options": [
        "Left rows",
        "All right rows",
        "Matches",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Mirror of LEFT.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Can you join on two columns?",
      "options": ["No — joins take only one condition", "Yes — ON a.x = b.x AND a.y = b.y", "Only with USING, not with ON", "Only when joining two views"],
      "correct": 1,
      "explanation": "Composite keys.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "When unsure every row matches, which join reveals gaps?",
      "options": [
        "INNER",
        "LEFT",
        "CROSS",
        "RIGHT always"
      ],
      "correct": 1,
      "explanation": "NULLs show gaps.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What is an equi-join?",
      "options": ["Any join with an ON clause", "A join using equality conditions", "A cross join with no conditions", "A union of two equal tables"],
      "correct": 1,
      "explanation": "Most common.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What's a non-equi join example?",
      "options": ["a.id = b.id AND a.type = b.type", "Joining a date to a range: o.dt BETWEEN p.start AND p.end", "JOIN p USING (start_date, end_date) on matching columns", "NATURAL JOIN p, matching every same-named column"],
      "correct": 1,
      "explanation": "Range joins (e.g. SCD2 lookups).",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why avoid NATURAL JOIN?",
      "options": ["It's slower than every other join type", "It joins on all same-named columns implicitly, which can change silently", "It's invalid syntax in most modern SQL databases and fails to parse", "SQL requires it whenever two tables share column names"],
      "correct": 1,
      "explanation": "Be explicit.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does COUNT(*) count?",
      "options": [
        "Non-null values",
        "All rows",
        "Distinct rows",
        "Columns"
      ],
      "correct": 1,
      "explanation": "Rows.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "SUM over zero rows returns?",
      "options": [
        "0",
        "NULL",
        "Error",
        "1"
      ],
      "correct": 1,
      "explanation": "COALESCE it.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "AVG ignores which values?",
      "options": [
        "Zeros",
        "NULLs",
        "Negatives",
        "None"
      ],
      "correct": 1,
      "explanation": "Non-null average.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Values 4, NULL, 8. AVG?",
      "options": [
        "4",
        "6",
        "NULL",
        "12"
      ],
      "correct": 1,
      "explanation": "(4 + 8) / 2.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does GROUP BY do?",
      "options": ["Sorts rows by the grouped columns", "One output row per group for aggregates", "Filters rows before they're aggregated", "Joins tables that share the grouped column"],
      "correct": 1,
      "explanation": "Aggregation.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Which columns may appear in SELECT with GROUP BY?",
      "options": ["Any column from the table", "Grouped columns and aggregates", "Aggregates only, nothing else", "One column, the grouped one"],
      "correct": 1,
      "explanation": "Otherwise error.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does HAVING filter?",
      "options": ["Individual rows before grouping", "Groups after aggregation", "Columns in the output", "Joins between tables"],
      "correct": 1,
      "explanation": "Aggregate filter.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Which finds customers with over 5 orders?",
      "options": ["WHERE COUNT(*) > 5 GROUP BY customer_id", "GROUP BY customer_id HAVING COUNT(*) > 5", "GROUP BY customer_id WHERE COUNT(*) > 5", "HAVING customer_id > 5 GROUP BY COUNT(*)"],
      "correct": 1,
      "explanation": "HAVING.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Which runs first: WHERE or HAVING?",
      "options": [
        "HAVING",
        "WHERE",
        "Same",
        "Random"
      ],
      "correct": 1,
      "explanation": "WHERE before grouping.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Are NULLs grouped together?",
      "options": ["No — each NULL is its own group", "Yes — one NULL group", "They're excluded from groups", "An error for NULL keys"],
      "correct": 1,
      "explanation": "Single group.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does ROLLUP add?",
      "options": ["Nothing beyond GROUP BY", "Subtotals and a grand total", "Sorting of the groups", "Filtering of empty groups"],
      "correct": 1,
      "explanation": "Hierarchical totals.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Window functions differ from GROUP BY because?",
      "options": [
        "They don't",
        "They keep every row",
        "They delete rows",
        "They sort only"
      ],
      "correct": 1,
      "explanation": "OVER().",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "ROW_NUMBER() OVER (ORDER BY x DESC) gives?",
      "options": ["Ranks, with ties sharing a number", "Unique sequential numbers", "A running sum of x", "A count of rows per x"],
      "correct": 1,
      "explanation": "1, 2, 3...",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "RANK vs DENSE_RANK for 50, 50, 40?",
      "options": ["Same for both: 1, 1, 2", "RANK 1,1,3; DENSE_RANK 1,1,2", "RANK 1,2,3; DENSE_RANK 1,1,2", "RANK 1,1,2; DENSE_RANK 1,1,3"],
      "correct": 1,
      "explanation": "Gaps vs no gaps.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does PARTITION BY do in a window?",
      "options": ["Filters rows to one group at a time", "Restarts the calculation per group", "Collapses each group into one row", "Sorts the final output by group"],
      "correct": 1,
      "explanation": "Per-group windows.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Top earner per department pattern?",
      "options": ["MAX(salary) in the WHERE clause for each department", "ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) = 1", "RANK() OVER (ORDER BY salary DESC) = 1 across all departments", "GROUP BY salary, dept and keep the first row returned for each"],
      "correct": 1,
      "explanation": "Filter in outer query.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "SUM(x) OVER (ORDER BY dt) computes?",
      "options": [
        "Total",
        "Running total",
        "Average",
        "Count"
      ],
      "correct": 1,
      "explanation": "Cumulative.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "LAG(x) returns?",
      "options": ["The next row's value", "Previous row's value", "The partition's total", "The row's rank"],
      "correct": 1,
      "explanation": "LEAD is next.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Day-over-day change formula?",
      "options": ["x - LEAD(x) OVER (ORDER BY day)", "x - LAG(x) OVER (ORDER BY day)", "SUM(x) OVER (ORDER BY day) - x", "x - FIRST_VALUE(x) OVER (ORDER BY day)"],
      "correct": 1,
      "explanation": "Compare rows.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "7-day moving average frame?",
      "options": ["ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW", "ROWS BETWEEN 6 PRECEDING AND CURRENT ROW", "ROWS BETWEEN 7 PRECEDING AND 7 FOLLOWING", "ROWS BETWEEN CURRENT ROW AND 6 FOLLOWING"],
      "correct": 1,
      "explanation": "Window frame.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Can window functions be used in WHERE?",
      "options": ["Yes, like any other function", "No — filter in an outer query (or QUALIFY)", "Only RANK, not other window functions", "Only in MySQL, before WHERE runs"],
      "correct": 1,
      "explanation": "Run after WHERE.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Deduplicate keeping latest per id?",
      "options": ["SELECT DISTINCT on every column of the table", "ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC) = 1", "RANK() OVER (ORDER BY updated_at DESC) = 1 across the whole table", "GROUP BY id with MAX(updated_at) and every other column listed"],
      "correct": 1,
      "explanation": "Common pattern.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "SUM(x) OVER (PARTITION BY c) adds?",
      "options": ["A running total within the group", "Each group's total on every row", "A rank of the row within the group", "Nothing without an ORDER BY"],
      "correct": 1,
      "explanation": "For % of group.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Why is averaging averages misleading?",
      "options": ["Rounding errors in each average", "Groups differ in size; use SUM/COUNT", "NULLs are counted as zero", "A bug in nested aggregates"],
      "correct": 1,
      "explanation": "Weighting.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "COUNT(*) after LEFT JOIN counts empty customers as 1. Fix?",
      "options": [
        "COUNT(*)",
        "COUNT(o.id)",
        "SUM",
        "INNER JOIN always"
      ],
      "correct": 1,
      "explanation": "Count a right-side column.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "ROW_NUMBER varies between runs for ties. Fix?",
      "options": ["Nothing — it's random by design", "Add a tie-breaker to ORDER BY", "Switch to RANK instead", "Add DISTINCT to the query"],
      "correct": 1,
      "explanation": "Deterministic ordering.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Grouping by timestamps to the second creates too many groups. Fix?",
      "options": ["Add a HAVING clause on the timestamp", "DATE_TRUNC to the needed grain", "SELECT DISTINCT on the timestamp", "ORDER BY the timestamp first"],
      "correct": 1,
      "explanation": "Right grain.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "COUNT(DISTINCT a, b) unsupported. Alternative?",
      "options": ["None — pairs can't be counted", "COUNT(*) over SELECT DISTINCT a, b", "SUM(DISTINCT a) + SUM(DISTINCT b)", "COUNT(DISTINCT a) * COUNT(DISTINCT b)"],
      "correct": 1,
      "explanation": "Portable.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "A running total OVER() without ORDER BY gives?",
      "options": ["A running total in table order", "Partition total on every row", "An error without ORDER BY", "Zero on every row"],
      "correct": 1,
      "explanation": "ORDER BY defines frame.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does NTILE(4) OVER (ORDER BY x) do?",
      "options": ["Ranks rows from 1 to 4 by x", "Splits rows into 4 roughly equal buckets", "Sums x across 4 neighbouring rows", "Keeps only the top 4 rows by x"],
      "correct": 1,
      "explanation": "Quartiles.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does FIRST_VALUE(x) OVER (PARTITION BY g ORDER BY dt) return?",
      "options": ["The last value in each group by date", "The first value in each group by date", "The number of rows in each group", "The total of x within each group"],
      "correct": 1,
      "explanation": "Window value function.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Total sales per year query?",
      "options": ["SUM(amount) with no GROUP BY at all", "GROUP BY year with SUM(amount)", "ORDER BY year with SUM(amount)", "COUNT(year) grouped by amount"],
      "correct": 1,
      "explanation": "Group by year.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Why put row conditions in WHERE rather than HAVING?",
      "options": ["It's only a style preference", "Fewer rows to group — faster and clearer", "HAVING can't filter on plain columns", "SQL requires all filters in WHERE"],
      "correct": 1,
      "explanation": "Filter early.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does COUNT(DISTINCT col) ignore?",
      "options": [
        "Duplicates only",
        "Duplicates and NULLs",
        "Nothing",
        "Zeros"
      ],
      "correct": 1,
      "explanation": "Unique non-null.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does GROUPING SETS allow?",
      "options": ["Joining several tables in one step", "Several grouping combinations in one query", "Sorting by several columns at once", "Filtering several groups in one clause"],
      "correct": 1,
      "explanation": "Flexible subtotals.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "MIN on a text column returns?",
      "options": ["An error for text columns", "The alphabetically first value", "The shortest string in the column", "NULL unless the column is numeric"],
      "correct": 1,
      "explanation": "Works on text.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Which aggregate concatenates strings across rows?",
      "options": ["SUM, with a separator argument", "STRING_AGG / LISTAGG", "COUNT, with DISTINCT", "MAX, over concatenated text"],
      "correct": 1,
      "explanation": "Name varies.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "HAVING SUM(amount) > 1000 with WHERE status = 'PAID' returns?",
      "options": ["All customers with their paid totals", "Customers whose paid orders exceed 1000", "Every paid order over 1000 in amount", "An error, since WHERE and HAVING clash"],
      "correct": 1,
      "explanation": "Both filters.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Integer AVG truncation fix?",
      "options": ["Nothing — AVG is always exact", "Cast to DECIMAL before averaging", "Use SUM instead of AVG", "Use COUNT instead of AVG"],
      "correct": 1,
      "explanation": "Avoid integer division.",
      "subject": "data-engineer-aws"
    },

    // 2026-12-12: replacement set.
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which order_ids does this query return?","options":["1, 3 and 4","1 and 4","1, 4 and 5","1, 2, 3 and 4"],"correct":0,"explanation":"AND binds tighter than OR, so this reads (PAID AND EU) OR UK: order 1 matches the first part, and both UK orders (3 and 4) match the second whatever their status.","code":"WITH orders(order_id, status, region, amount) AS (VALUES\n       (1, 'PAID', 'EU', 50),\n       (2, 'PAID', 'US', 80),\n       (3, 'REFUNDED', 'UK', 20),\n       (4, 'PAID', 'UK', 10),\n       (5, 'PENDING', 'EU', 90))\nSELECT order_id\nFROM orders\nWHERE status = 'PAID' AND region = 'EU' OR region = 'UK'\nORDER BY order_id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"created_at is a timestamp. The analyst wants every event from 1 to 7 December. What does this count?","options":["5","6","3","4"],"correct":2,"explanation":"The upper bound means midnight at the start of 7 December, so both events later that day are missed — the BETWEEN-on-timestamps trap. Only events 1, 2 and 3 are counted.","code":"WITH events(event_id, created_at) AS (VALUES\n       (1, '2026-12-01 08:00:00'),\n       (2, '2026-12-03 14:20:00'),\n       (3, '2026-12-06 23:59:00'),\n       (4, '2026-12-07 09:15:00'),\n       (5, '2026-12-07 18:40:00'),\n       (6, '2026-12-08 07:00:00'))\nSELECT COUNT(*) AS n\nFROM events\nWHERE created_at BETWEEN '2026-12-01' AND '2026-12-07';"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"How many rows does this query return?","options":["2","0","3","1"],"correct":1,"explanation":"Because the subquery contains a NULL, \"customer_id NOT IN (20, NULL)\" is never true (at best unknown), so no row passes — the NOT IN trap from the lesson.","code":"WITH orders(order_id, customer_id) AS (VALUES\n       (1, 10),\n       (2, 20),\n       (3, 30),\n       (4, NULL)),\nblocked(customer_id) AS (VALUES\n       (20),\n       (NULL))\nSELECT order_id\nFROM orders\nWHERE customer_id NOT IN (SELECT customer_id FROM blocked);"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Same data, rewritten with NOT EXISTS. Which order_ids come back?","options":["1 and 3","No rows","1, 2, 3 and 4","1, 3 and 4"],"correct":3,"explanation":"NOT EXISTS only drops an order when a matching blocked row exists. Order 2 matches 20. Order 4's NULL never equals anything, so no blocked row matches and it is kept.","code":"WITH orders(order_id, customer_id) AS (VALUES\n       (1, 10),\n       (2, 20),\n       (3, 30),\n       (4, NULL)),\nblocked(customer_id) AS (VALUES (20), (NULL))\nSELECT o.order_id\nFROM orders o\nWHERE NOT EXISTS (SELECT 1 FROM blocked b\n                  WHERE b.customer_id = o.customer_id)\nORDER BY o.order_id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"A developer \"fixes\" the NOT IN query by ignoring NULLs in the blocked list. Which order_ids are returned now?","options":["1, 3 and 4","No rows","1 and 3","3 only"],"correct":2,"explanation":"The list is now just (20), so orders 1 and 3 pass. Order 4 still fails: comparing its NULL customer_id with 20 is unknown, and unknown rows are filtered out.","code":"WITH orders(order_id, customer_id) AS (VALUES\n       (1, 10),\n       (2, 20),\n       (3, 30),\n       (4, NULL)),\nblocked(customer_id) AS (VALUES (20), (NULL))\nSELECT order_id\nFROM orders\nWHERE customer_id NOT IN (SELECT customer_id FROM blocked\n                          WHERE customer_id IS NOT NULL)\nORDER BY order_id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"What are eq_null, is_null and not_a?","options":["0, 2 and 1","2, 2 and 3","0, 2 and 3","2, 2 and 1"],"correct":0,"explanation":"= NULL is never true, so 0. IS NULL finds the two NULLs. <> 'a@x.com' is unknown for NULLs, so only the empty string (id 3) counts.","code":"WITH customers(id, email) AS (VALUES\n       (1, 'a@x.com'),\n       (2, NULL),\n       (3, ''),\n       (4, NULL))\nSELECT\n  (SELECT COUNT(*) FROM customers WHERE email = NULL)       AS eq_null,\n  (SELECT COUNT(*) FROM customers WHERE email IS NULL)      AS is_null,\n  (SELECT COUNT(*) FROM customers WHERE email <> 'a@x.com') AS not_a;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"What phone value is returned for ids 1, 2, 3 and 4 (in that order)?","options":["555-9, 777, none, 555-4","555-1, 777, NULL, 555-4","NULL, 777, none, NULL","555-1, 777, none, 555-4"],"correct":3,"explanation":"COALESCE returns the first non-NULL argument from left to right: home for 1, mobile for 2, the 'none' fallback for 3 and work for 4.","code":"WITH contacts(id, mobile, home, work) AS (VALUES\n       (1, NULL,  '555-1', '555-9'),\n       (2, '777', NULL,    NULL),\n       (3, NULL,  NULL,    NULL),\n       (4, NULL,  NULL,    '555-4'))\nSELECT id,\n       COALESCE(mobile, home, work, 'none') AS phone\nFROM contacts\nORDER BY id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"On PostgreSQL (case-sensitive LIKE), which codes does this return?","options":["AB_9 only","AB1, AB12 and AB_9","AB1, AB12, AB_9 and ab1","AB, AB1, AB12 and AB_9"],"correct":1,"explanation":"_ needs exactly one character after AB and % then allows any number more. 'AB' has nothing after it, 'XAB1' doesn't start with AB, and 'ab1' fails a case-sensitive match.","code":"WITH products(code) AS (VALUES\n       ('AB1'),\n       ('AB12'),\n       ('XAB1'),\n       ('AB'),\n       ('ab1'),\n       ('AB_9'))\nSELECT code\nFROM products\nWHERE code LIKE 'AB_%';"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"On Athena, where comparisons are case-sensitive, which customers are returned?","options":["a only","a and c","a and d","a, b and d"],"correct":0,"explanation":"The value must end in exactly '@gmail.com'. 'd@mygmail.com' has 'y' before 'gmail.com', not '@'; '.com.au' and '.co' don't end right; and 'GMAIL' fails a case-sensitive match.","code":"WITH customers(id, email) AS (VALUES\n       ('a', 'a@gmail.com'),\n       ('b', 'b@gmail.com.au'),\n       ('c', 'c@GMAIL.com'),\n       ('d', 'd@mygmail.com'),\n       ('e', 'e@gmail.co'))\nSELECT id\nFROM customers\nWHERE email LIKE '%@gmail.com'\nORDER BY id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which ids does this return?","options":["1, 2 and 3","1, 2 and 4","1 and 2","No rows"],"correct":2,"explanation":"BETWEEN includes both ends, so 10 and 100 qualify; 100.5 and 9.99 don't. 'paid' doesn't equal 'PAID' in a case-sensitive comparison, so row 3 is out.","code":"WITH orders(id, status, amount) AS (VALUES\n       (1, 'PAID', 10),\n       (2, 'SHIPPED', 100),\n       (3, 'paid', 50),\n       (4, 'PAID', 100.5),\n       (5, 'CANCELLED', 60),\n       (6, 'SHIPPED', 9.99))\nSELECT id\nFROM orders\nWHERE status IN ('PAID', 'SHIPPED')\n  AND amount BETWEEN 10 AND 100\nORDER BY id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"How many rows does this query return?","options":["2","4","3","6"],"correct":1,"explanation":"DISTINCT removes duplicate rows across all selected columns: (EU, PAID), (EU, SHIPPED), (UK, PAID) and (UK, REFUNDED) remain.","code":"WITH orders(order_id, region, status) AS (VALUES\n       (1, 'EU', 'PAID'),\n       (2, 'EU', 'PAID'),\n       (3, 'EU', 'SHIPPED'),\n       (4, 'UK', 'PAID'),\n       (5, 'UK', 'REFUNDED'),\n       (6, 'UK', 'REFUNDED'))\nSELECT DISTINCT region, status\nFROM orders;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which order_ids does this return, in order?","options":["2, 5, 3","6, 4, 1","3, 4, 1","3, 5, 2"],"correct":3,"explanation":"DESC applies only to amount; region uses the default ASC. EU sorts first with amounts 90, 40, 20, and LIMIT 3 keeps exactly those rows.","code":"WITH orders(order_id, region, amount) AS (VALUES\n       (1, 'UK', 50),\n       (2, 'EU', 20),\n       (3, 'EU', 90),\n       (4, 'UK', 70),\n       (5, 'EU', 40),\n       (6, 'US', 10))\nSELECT order_id\nFROM orders\nORDER BY region, amount DESC\nLIMIT 3;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which ids does this return?","options":["4 and 5","3, 4 and 5","4 only","1, 2 and 3"],"correct":2,"explanation":"The single-value subquery returns the average, 200 / 5 = 40. Only 100 is strictly greater; 40 is equal, so order 5 is excluded.","code":"WITH orders(id, amount) AS (VALUES\n       (1, 10),\n       (2, 20),\n       (3, 30),\n       (4, 100),\n       (5, 40))\nSELECT id\nFROM orders\nWHERE amount > (SELECT AVG(amount) FROM orders)\nORDER BY id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"This correlated subquery compares each order with an average. Which ids are returned?","options":["2 and 3","3, 4 and 5","2, 3 and 6","3 only"],"correct":0,"explanation":"The subquery refers to the outer row, so each order is compared with its own customer's average: A = 20 (order 2 wins), B = 70 (order 3), C = 5 (nothing is greater than itself).","code":"WITH orders(id, customer, amount) AS (VALUES\n       (1, 'A', 10),\n       (2, 'A', 30),\n       (3, 'B', 100),\n       (4, 'B', 50),\n       (5, 'B', 60),\n       (6, 'C', 5))\nSELECT o.id\nFROM orders o\nWHERE o.amount > (SELECT AVG(i.amount) FROM orders i\n                  WHERE i.customer = o.customer)\nORDER BY o.id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"What size_band does this give for amounts 50, 150, 500, 750 and 99?","options":["small, medium, large, large, small","small, medium, medium, large, small","small, medium, large, large, medium","small, medium, medium, medium, small"],"correct":3,"explanation":"CASE returns the first WHEN that is true. Every amount of 100 or more hits the medium branch first, so 'large' can never be reached — the lesson checks >= 500 before >= 100.","code":"WITH orders(order_id, amount) AS (VALUES\n       (1, 50),\n       (2, 150),\n       (3, 500),\n       (4, 750),\n       (5, 99))\nSELECT order_id,\n       CASE WHEN amount >= 100 THEN 'medium'\n            WHEN amount >= 500 THEN 'large'\n            ELSE 'small' END AS size_band\nFROM orders\nORDER BY order_id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which ids end up in kept?","options":["1, 2, 4 and 5","1 and 4","1, 2 and 4","2 and 5"],"correct":1,"explanation":"For rows 2 and 5, NULL <> 'REFUNDED' is unknown, not true, so they are filtered out along with the refund. Add OR status IS NULL to keep them.","code":"WITH orders(id, status, amount) AS (VALUES\n       (1, 'PAID', 120),\n       (2, NULL, 300),\n       (3, 'REFUNDED', 200),\n       (4, 'SHIPPED', 90),\n       (5, NULL, 40)),\nkept AS (\n    SELECT * FROM orders WHERE status <> 'REFUNDED'\n)\nSELECT id FROM kept ORDER BY id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"What happens when this runs on PostgreSQL?","options":["It fails: the alias isn't visible in WHERE","It runs; WHERE can read SELECT aliases","It fails: the alias isn't visible in ORDER BY","It runs but silently ignores the WHERE"],"correct":0,"explanation":"WHERE is evaluated before SELECT, so the alias gross doesn't exist yet there (an error in most engines). ORDER BY runs after SELECT and could use it.","code":"WITH orders(order_id, amount) AS (VALUES\n       (1, 50),\n       (2, 90),\n       (3, 80),\n       (4, 120))\nSELECT order_id,\n       amount * 1.2 AS gross\nFROM orders\nWHERE gross > 100\nORDER BY gross DESC;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"The alias problem is fixed with a CTE. Which order_ids come back, in order?","options":["2, 4","4 only","4, 2","4, 2, 3"],"correct":2,"explanation":"Gross values are 60, 108, 96 and 144. Only 144 (order 4) and 108 (order 2) exceed 100, sorted largest first.","code":"WITH orders(order_id, amount) AS (VALUES\n       (1, 50),\n       (2, 90),\n       (3, 80),\n       (4, 120)),\ng AS (\n    SELECT order_id, amount * 1.2 AS gross FROM orders\n)\nSELECT order_id\nFROM g\nWHERE gross > 100\nORDER BY gross DESC;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which regions does this return?","options":["AP, AP","AP, EU","EU, UK","AP only"],"correct":1,"explanation":"DISTINCT runs before ORDER BY and LIMIT, so the sorted unique list AP, EU, UK, US is cut to its first two values.","code":"WITH orders(order_id, region) AS (VALUES\n       (1, 'EU'),\n       (2, 'UK'),\n       (3, 'EU'),\n       (4, 'US'),\n       (5, 'AP'),\n       (6, 'AP'))\nSELECT DISTINCT region\nFROM orders\nORDER BY region\nLIMIT 2;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which order_ids does this return?","options":["2 and 5","No rows","3 and 5","3 and 4"],"correct":3,"explanation":"WHERE filters first (orders 1, 3, 4), then ORDER BY sorts them and LIMIT takes the top two: 75 and 60. LIMIT is applied last, not before the filter.","code":"WITH orders(order_id, status, amount) AS (VALUES\n       (1, 'PAID', 40),\n       (2, 'PENDING', 99),\n       (3, 'PAID', 75),\n       (4, 'PAID', 60),\n       (5, 'REFUNDED', 80))\nSELECT order_id\nFROM orders\nWHERE status = 'PAID'\nORDER BY amount DESC\nLIMIT 2;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which names does this return?","options":["Ana, Ana","Ana and Ben","Ana","Ana, Ben and Cleo"],"correct":2,"explanation":"EXISTS only checks whether at least one matching row exists, so Ana appears once even with two big orders. Cleo's NULL amount isn't > 100, and Ben's 50 isn't either.","code":"WITH customers(customer_id, name) AS (VALUES\n       (1, 'Ana'), (2, 'Ben'), (3, 'Cleo'), (4, 'Dev')),\norders(order_id, customer_id, amount) AS (VALUES\n       (10, 1, 150),\n       (11, 1, 200),\n       (12, 2, 50),\n       (13, 3, NULL))\nSELECT c.name\nFROM customers c\nWHERE EXISTS (SELECT 1 FROM orders o\n              WHERE o.customer_id = c.customer_id\n                AND o.amount > 100);"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"What price_type is produced for discounts 5, NULL, 0 and 10 (in that order)?","options":["discounted, full price, full price, discounted","discounted, missing, full price, discounted","discounted, NULL, full price, discounted","discounted, missing, missing, discounted"],"correct":0,"explanation":"discount = NULL is never true, and NULL > 0 is unknown, so the NULL row falls through to ELSE. 'missing' is never produced; it needs WHEN discount IS NULL.","code":"WITH orders(order_id, discount) AS (VALUES\n       (1, 5),\n       (2, NULL),\n       (3, 0),\n       (4, 10))\nSELECT order_id,\n       CASE WHEN discount = NULL THEN 'missing'\n            WHEN discount > 0 THEN 'discounted'\n            ELSE 'full price' END AS price_type\nFROM orders\nORDER BY order_id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"What are a and b?","options":["3 and 3","1 and 1","3 and 1","1 and 3"],"correct":3,"explanation":"region <> 'EU' is unknown for the two NULLs, so only UK counts (1). COALESCE turns NULL into 'UNKNOWN' first, so those rows now pass (3).","code":"WITH orders(order_id, region) AS (VALUES\n       (1, 'EU'),\n       (2, NULL),\n       (3, 'UK'),\n       (4, NULL),\n       (5, 'EU'))\nSELECT\n  (SELECT COUNT(*) FROM orders\n   WHERE region <> 'EU')                     AS a,\n  (SELECT COUNT(*) FROM orders\n   WHERE COALESCE(region, 'UNKNOWN') <> 'EU') AS b;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which names does this return?","options":["Ana, Ana","Ana","Ana and Cleo","Ana, Ana and Cleo"],"correct":1,"explanation":"IN tests membership, so Ana appears once even though two of her orders match. Cleo's 'refunded' doesn't equal 'REFUNDED' in a case-sensitive comparison.","code":"WITH customers(customer_id, name) AS (VALUES\n       (1, 'Ana'), (2, 'Ben'), (3, 'Cleo')),\norders(order_id, customer_id, status) AS (VALUES\n       (10, 1, 'REFUNDED'),\n       (11, 1, 'REFUNDED'),\n       (12, 2, 'PAID'),\n       (13, 3, 'refunded'))\nSELECT name\nFROM customers\nWHERE customer_id IN (SELECT customer_id FROM orders\n                      WHERE status = 'REFUNDED')\nORDER BY name;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which order_ids does this return?","options":["1 and 5","1, 2 and 5","1, 4 and 5","1, 2, 3 and 5"],"correct":0,"explanation":"The parentheses make PAID apply to both alternatives: orders 1 and 5 are PAID in EU/UK. Order 2 has amount > 90 but isn't PAID, so it fails the AND.","code":"WITH orders(order_id, status, region, amount) AS (VALUES\n       (1, 'PAID', 'EU', 20),\n       (2, 'PENDING', 'UK', 95),\n       (3, 'PAID', 'US', 30),\n       (4, 'REFUNDED', 'EU', 10),\n       (5, 'PAID', 'UK', 60))\nSELECT order_id\nFROM orders\nWHERE status = 'PAID'\n  AND (region IN ('EU', 'UK') OR amount > 90)\nORDER BY order_id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which product_ids have never been sold?","options":["No products","2 only","2 and 4","2, 3 and 4"],"correct":2,"explanation":"Products 1 and 3 have matching sales; 2 and 4 don't. Unlike NOT IN, a NULL in sales doesn't wipe out the result for NOT EXISTS.","code":"WITH products(product_id) AS (VALUES (1), (2), (3), (4)),\nsales(sale_id, product_id) AS (VALUES\n       (100, 1),\n       (101, 1),\n       (102, 3),\n       (103, NULL))\nSELECT p.product_id\nFROM products p\nWHERE NOT EXISTS (\n    SELECT 1 FROM sales s\n    WHERE s.product_id = p.product_id\n)\nORDER BY p.product_id;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which order_ids are returned, in order?","options":["1, 3, 4","1, 3","3, 1","It fails: net is not visible in ORDER BY"],"correct":1,"explanation":"Repeating the expression in WHERE works; ORDER BY runs after SELECT and may use the alias. Net values 180, 72, 135, 108; three pass, sorted 180, 135, 108, and LIMIT 2 keeps orders 1 and 3.","code":"WITH orders(order_id, amount) AS (VALUES\n       (1, 200),\n       (2, 80),\n       (3, 150),\n       (4, 120))\nSELECT order_id,\n       amount * 0.9 AS net\nFROM orders\nWHERE amount * 0.9 >= 100\nORDER BY net DESC\nLIMIT 2;"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"How many rows does this count?","options":["4","5","2","3"],"correct":3,"explanation":">= the start and < the day after the end keeps events 2, 3 and 4 — the whole of 1–7 December, including late on the 7th, and nothing from the 8th.","code":"WITH events(event_id, created_at) AS (VALUES\n       (1, '2026-11-30 23:59:00'),\n       (2, '2026-12-01 00:00:00'),\n       (3, '2026-12-04 12:00:00'),\n       (4, '2026-12-07 23:59:00'),\n       (5, '2026-12-08 00:00:00'),\n       (6, '2026-12-08 00:01:00'))\nSELECT COUNT(*) AS n\nFROM events\nWHERE created_at >= '2026-12-01'\n  AND created_at <  '2026-12-08';"},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"A pipeline needs every event from 1 to 7 December inclusive, and created_at is a timestamp. Which filter is right?","options":["created_at BETWEEN '2026-12-01' AND '2026-12-07'","created_at BETWEEN '2026-12-01' AND '2026-12-08'","created_at >= '2026-12-01' AND created_at < '2026-12-08'","created_at > '2026-12-01' AND created_at <= '2026-12-07'"],"correct":2,"explanation":"The lesson's fix for the BETWEEN-on-timestamps trap is >= start and < the next day. BETWEEN up to the 7th misses most of that day; BETWEEN up to the 8th includes midnight on the 8th."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"An Athena query reads one column of a 200-column table with SELECT * ... LIMIT 10. What is the best change?","options":["List only the needed columns in SELECT","Increase the LIMIT so the scan is worth it","Add ORDER BY so Athena reads fewer columns","Add DISTINCT so duplicate rows aren't scanned"],"correct":0,"explanation":"SELECT * scans every column, which costs money in Athena and Redshift. Naming only the columns you need is what the lesson recommends."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"A job takes \"the latest record\" with SELECT ... LIMIT 1 and no ORDER BY. It returns different rows on different runs. Why?","options":["LIMIT 1 picks a random row by design","LIMIT is applied before WHERE filters rows","The table needs DISTINCT to keep a fixed order","Row order isn't guaranteed without ORDER BY"],"correct":3,"explanation":"Relying on row order without ORDER BY is one of the lesson's traps; only ORDER BY (here on a date, DESC) defines which row is first."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which statement about NULL is false?","options":["customer_id = NULL never matches any row","status <> 'PAID' is true when status is NULL","COALESCE returns its first non-NULL argument","IS NULL is the right way to find missing values"],"correct":1,"explanation":"Any comparison with NULL, including <>, is unknown rather than true, so rows with a NULL status are filtered out by status <> 'PAID'."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"A report of orders from non-blocked customers suddenly returns zero rows after a NULL landed in blocked_customers. What is the best fix?","options":["Rewrite the NOT IN filter as NOT EXISTS","Add DISTINCT to the outer query","Replace NOT IN with IN and negate the result","Wrap the subquery in COALESCE(..., 0)"],"correct":0,"explanation":"NOT IN against a list that contains NULL returns no rows. NOT EXISTS with a correlated condition is the lesson's safer alternative."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"SELECT amount * 1.2 AS gross ... WHERE gross > 100 fails. Which fix does the lesson suggest?","options":["Move the condition to ORDER BY gross > 100","Rename the alias so it doesn't clash","Repeat the expression in WHERE or use a CTE","Use LIMIT instead of WHERE for the filter"],"correct":2,"explanation":"WHERE runs before SELECT, so the alias doesn't exist yet. Repeating amount * 1.2 in WHERE, or defining gross in a CTE and filtering outside it, both work."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"On Redshift, WHERE name LIKE 'ana%' misses 'Ana Silva' and 'ANABEL'. Which filter finds all names starting with \"ana\" in any case?","options":["WHERE name LIKE 'Ana%'","WHERE LOWER(name) LIKE 'ana%'","WHERE name LIKE '%ana%'","WHERE name LIKE 'ana_%'"],"correct":1,"explanation":"LIKE is case-sensitive in Redshift, PostgreSQL and Athena. Lower-casing the column first (or ILIKE where supported) makes the match case-insensitive."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which of these queries uses a correlated subquery?","options":["WHERE amount > (SELECT AVG(amount) FROM orders)","WHERE id IN (SELECT id FROM vip_customers)","FROM (SELECT * FROM orders WHERE amount > 0) t","WHERE EXISTS (SELECT 1 FROM r WHERE r.id = o.id)"],"correct":3,"explanation":"A correlated subquery refers to the outer row — here o.id. The others run independently of the outer query (a single value, a list and a derived table)."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which statement about the logical order of a query is false?","options":["WHERE is evaluated before SELECT","ORDER BY is evaluated after SELECT","LIMIT is applied before ORDER BY","DISTINCT is applied before ORDER BY"],"correct":2,"explanation":"The order is FROM/JOIN, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT — LIMIT is last, so it takes the first rows after sorting."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"A rule says \"amount from 10 up to, but not including, 100\". Which filter implements it?","options":["amount >= 10 AND amount < 100","amount BETWEEN 10 AND 100","amount BETWEEN 10 AND 99","amount > 10 AND amount <= 100"],"correct":0,"explanation":"BETWEEN is inclusive on both ends, so it would include 100. BETWEEN 10 AND 99 would miss values like 99.5; >= and < match the rule exactly."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"An analyst wants PAID orders from EU or UK and wrote status = 'PAID' AND region = 'EU' OR region = 'UK'. Which rewrite is correct?","options":["status = 'PAID' OR region IN ('EU', 'UK')","(status = 'PAID' AND region = 'EU') OR region = 'UK'","status = 'PAID' AND region = 'EU' AND region = 'UK'","status = 'PAID' AND region IN ('EU', 'UK')"],"correct":3,"explanation":"AND binds tighter than OR, so the original keeps UK orders of any status. IN ('EU', 'UK') groups the two regions so PAID applies to both."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"An Athena query over S3 data must find records whose customer ID is missing. Which filter does it?","options":["WHERE customer_id = NULL","WHERE customer_id IS NULL","WHERE customer_id <> NULL","WHERE customer_id NOT IN (NULL)"],"correct":1,"explanation":"Comparisons with NULL are unknown and filter every row out; only IS NULL tests for a missing value."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Why would you rewrite three nested subqueries as CTEs?","options":["Named steps make complex logic read top to bottom","CTEs are always stored, so they run faster","CTEs remove NULLs from intermediate results","Subqueries can't be used inside FROM clauses"],"correct":0,"explanation":"The lesson: a CTE (WITH ... AS) names a subquery so complex logic reads top to bottom. It is about readability, not storage or NULL handling."},
    {"topic":"sql-fundamentals","subject":"data-engineer-aws","section":"SQL Fundamentals","question":"Which statement about filtering operators is false?","options":["IN ('PAID', 'SHIPPED') matches either value","LIKE '_b%' needs b as the second character","BETWEEN 10 AND 100 excludes 10 and 100","% in LIKE matches any number of characters"],"correct":2,"explanation":"BETWEEN is inclusive on both ends, so 10 and 100 both match. _ is exactly one character, so '_b%' does need b second."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Which order_ids does this query return?","options":["10 and 11","10, 11 and 12","10, 11, 12 and 13","10, 11 and 13"],"correct":0,"explanation":"INNER JOIN keeps only rows matched on both sides. Order 12's customer 4 doesn't exist and order 13's NULL key never matches, so both silently disappear.","code":"WITH customers(customer_id, name) AS (VALUES\n       (1, 'Ana'), (2, 'Ben'), (3, 'Cleo')),\norders(order_id, customer_id, amount) AS (VALUES\n       (10, 1, 50),\n       (11, 1, 70),\n       (12, 4, 90),\n       (13, NULL, 20))\nSELECT o.order_id\nFROM orders o\nINNER JOIN customers c ON c.customer_id = o.customer_id\nORDER BY o.order_id;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"How many rows does this query return?","options":["3","5","4","6"],"correct":2,"explanation":"Ana matches two orders (2 rows), Ben one (1 row) and Cleo none, so she is kept once with a NULL order_id. Order 13 has no customer and isn't kept by a LEFT JOIN from customers.","code":"WITH customers(customer_id, name) AS (VALUES\n       (1, 'Ana'), (2, 'Ben'), (3, 'Cleo')),\norders(order_id, customer_id) AS (VALUES\n       (10, 1),\n       (11, 1),\n       (12, 2),\n       (13, 9))\nSELECT c.customer_id, c.name, o.order_id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"The analyst wants customers who have never ordered. Which customer_ids does this return?","options":["3 only","2, 3 and 4","3 and 4","2 and 4"],"correct":1,"explanation":"The anti-join tests a nullable column instead of the key: customer 3 has no order, but 2 and 4 also pass because their matched orders have a NULL status. Test o.order_id IS NULL instead.","code":"WITH customers(customer_id) AS (VALUES (1), (2), (3), (4)),\norders(order_id, customer_id, status) AS (VALUES\n       (10, 1, 'PAID'),\n       (11, 2, NULL),\n       (12, 2, 'PAID'),\n       (13, 4, NULL))\nSELECT DISTINCT c.customer_id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.status IS NULL\nORDER BY c.customer_id;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"How many rows does this query return?","options":["3","4","2","1"],"correct":3,"explanation":"The WHERE filter on the right table removes every row where o.status is NULL or not PAID, so the LEFT JOIN behaves like an INNER JOIN and only Ana's paid order is left.","code":"WITH customers(customer_id, name) AS (VALUES\n       (1, 'Ana'), (2, 'Ben'), (3, 'Cleo')),\norders(order_id, customer_id, status) AS (VALUES\n       (10, 1, 'PAID'),\n       (11, 1, 'REFUNDED'),\n       (12, 2, 'PENDING'))\nSELECT c.name, o.order_id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.status = 'PAID';"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"The filter is moved into ON. How many rows come back now?","options":["1","4","3","2"],"correct":2,"explanation":"In ON, the condition only decides which orders match. Every customer is still kept: Ana with order 10, Ben and Cleo with NULL order_id.","code":"WITH customers(customer_id, name) AS (VALUES\n       (1, 'Ana'), (2, 'Ben'), (3, 'Cleo')),\norders(order_id, customer_id, status) AS (VALUES\n       (10, 1, 'PAID'),\n       (11, 1, 'REFUNDED'),\n       (12, 2, 'PENDING'))\nSELECT c.name, o.order_id\nFROM customers c\nLEFT JOIN orders o\n       ON o.customer_id = c.customer_id AND o.status = 'PAID';"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"What change value does this give for ids 3 and 4?","options":["3 removed, 4 added","3 added, 4 removed","3 both, 4 both","3 removed, 4 missing from the result"],"correct":0,"explanation":"FULL OUTER JOIN keeps unmatched rows from both sides. Id 3 exists only yesterday (t.id is NULL: removed); id 4 only today (y.id is NULL: added).","code":"WITH today(id) AS (VALUES (1), (2), (4)),\nyesterday(id) AS (VALUES (1), (2), (3))\nSELECT COALESCE(t.id, y.id) AS id,\n       CASE WHEN y.id IS NULL THEN 'added'\n            WHEN t.id IS NULL THEN 'removed'\n            ELSE 'both' END AS change\nFROM today t\nFULL OUTER JOIN yesterday y ON y.id = t.id\nORDER BY 1;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"The snapshot query selects t.id instead of COALESCE(t.id, y.id). What is shown for the removed record?","options":["3 | removed","The removed row is not returned","3 | changed","NULL | removed"],"correct":3,"explanation":"For a row that exists only in yesterday, every column from today, including t.id, is NULL. That's why the lesson uses COALESCE(t.id, y.id) for the key.","code":"WITH today(id, price) AS (VALUES (1, 10), (2, 25), (4, 8)),\nyesterday(id, price) AS (VALUES (1, 10), (2, 20), (3, 15))\nSELECT t.id,\n       CASE WHEN y.id IS NULL THEN 'added'\n            WHEN t.id IS NULL THEN 'removed'\n            WHEN t.price <> y.price THEN 'changed'\n            ELSE 'same' END AS change\nFROM today t\nFULL OUTER JOIN yesterday y ON y.id = t.id\nORDER BY change;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Which ids are labelled 'changed'?","options":["2, 3 and 4","2 only","2 and 5","2, 4 and 5"],"correct":1,"explanation":"Only id 2's price differs. Id 5's NULL price makes <> unknown, so it falls through to 'same' — a NULL trap that hides a real change. Ids 3 and 4 are removed and added.","code":"WITH today(id, price) AS (VALUES (1, 10), (2, 25), (4, 8), (5, NULL)),\nyesterday(id, price) AS (VALUES (1, 10), (2, 20), (3, 15), (5, 7))\nSELECT COALESCE(t.id, y.id) AS id,\n       CASE WHEN y.id IS NULL THEN 'added'\n            WHEN t.id IS NULL THEN 'removed'\n            WHEN t.price <> y.price THEN 'changed'\n            ELSE 'same' END AS change\nFROM today t\nFULL OUTER JOIN yesterday y ON y.id = t.id\nORDER BY 1;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"How many rows does this return?","options":["21","18","30","7"],"correct":0,"explanation":"The date filter keeps 7 days (BETWEEN includes both ends), and CROSS JOIN pairs each with all 3 stores: 3 × 7 = 21 rows.","code":"WITH stores(store_id) AS (VALUES ('S1'), ('S2'), ('S3')),\ndim_date(date) AS (VALUES\n       ('2026-11-30'), ('2026-12-01'), ('2026-12-02'),\n       ('2026-12-03'), ('2026-12-04'), ('2026-12-05'),\n       ('2026-12-06'), ('2026-12-07'), ('2026-12-08'),\n       ('2026-12-09'))\nSELECT s.store_id, d.date\nFROM stores s\nCROSS JOIN dim_date d\nWHERE d.date BETWEEN '2026-12-01' AND '2026-12-07';"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"What is units for store S2 on 2026-12-02?","options":["NULL","The row isn't returned","0","4"],"correct":2,"explanation":"The CROSS JOIN builds every store × date, so the S2 / 12-02 row exists even without a sale. The LEFT JOIN finds no match and COALESCE fills the gap with 0.","code":"WITH stores(store_id) AS (VALUES ('S1'), ('S2')),\ndim_date(date) AS (VALUES ('2026-12-01'), ('2026-12-02')),\nsales(store_id, date, units) AS (VALUES\n       ('S1', '2026-12-01', 5),\n       ('S1', '2026-12-02', 3),\n       ('S2', '2026-12-01', 4))\nSELECT s.store_id, d.date, COALESCE(x.units, 0) AS units\nFROM stores s\nCROSS JOIN dim_date d\nLEFT JOIN sales x\n       ON x.store_id = s.store_id AND x.date = d.date\nORDER BY s.store_id, d.date;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Which manager value is shown for Mia, the CEO?","options":["Mia","NULL","Mia isn't in the result","Raj"],"correct":1,"explanation":"A self-join with two aliases. Mia's manager_id is NULL, so no manager row matches; the LEFT JOIN keeps her with a NULL manager.","code":"WITH employees(employee_id, name, manager_id) AS (VALUES\n       (1, 'Mia', NULL),\n       (2, 'Raj', 1),\n       (3, 'Tom', 1),\n       (4, 'Zoe', 2))\nSELECT e.name AS employee,\n       m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON m.employee_id = e.manager_id\nORDER BY e.employee_id;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"The self-join is changed to INNER JOIN. Which employees are returned?","options":["Mia, Raj, Tom, Zoe and Lea","Raj, Tom, Zoe and Lea","Mia, Raj, Tom and Zoe","Raj, Tom and Zoe"],"correct":3,"explanation":"INNER JOIN drops rows without a match: Mia has a NULL manager_id and Lea's manager 9 doesn't exist.","code":"WITH employees(employee_id, name, manager_id) AS (VALUES\n       (1, 'Mia', NULL),\n       (2, 'Raj', 1),\n       (3, 'Tom', 1),\n       (4, 'Zoe', 2),\n       (5, 'Lea', 9))\nSELECT e.name AS employee,\n       m.name AS manager\nFROM employees e\nINNER JOIN employees m ON m.employee_id = e.manager_id\nORDER BY e.employee_id;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Which employees earn more than their own manager?","options":["Tom only","Tom, Zoe and Mia","Tom and Zoe","Tom, Zoe and Ivy"],"correct":2,"explanation":"Each employee row is compared with its manager's row: Tom 210 > Mia 200, Zoe 130 > Raj 120. Ivy's 110 is below Raj, and Mia has no manager to compare with.","code":"WITH employees(employee_id, name, manager_id, salary) AS (VALUES\n       (1, 'Mia', NULL, 200),\n       (2, 'Raj', 1, 120),\n       (3, 'Tom', 1, 210),\n       (4, 'Zoe', 2, 130),\n       (5, 'Ivy', 2, 110))\nSELECT e.name\nFROM employees e\nJOIN employees m ON m.employee_id = e.manager_id\nWHERE e.salary > m.salary\nORDER BY e.name;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"The analyst expects revenue 300. What does this return?","options":["500","300","600","900"],"correct":0,"explanation":"customer_id isn't unique in addresses, so order 10 appears three times (300) and order 11 once (200): 500. Row multiplication inflates the SUM.","code":"WITH orders(order_id, customer_id, amount) AS (VALUES\n       (10, 1, 100),\n       (11, 2, 200)),\naddresses(customer_id, city) AS (VALUES\n       (1, 'Lisbon'),\n       (1, 'Porto'),\n       (1, 'Faro'),\n       (2, 'Madrid'))\nSELECT SUM(o.amount) AS revenue\nFROM orders o\nJOIN addresses a ON a.customer_id = o.customer_id;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"What does this count?","options":["3","2","0","1"],"correct":3,"explanation":"NULL never equals NULL, so the NULL keys on both sides never match. Only k = 1 pairs up.","code":"WITH a(k, v) AS (VALUES\n       (1, 'x'),\n       (NULL, 'y'),\n       (2, 'z')),\nb(k, w) AS (VALUES\n       (1, 'p'),\n       (NULL, 'q'),\n       (NULL, 'r'))\nSELECT COUNT(*) AS matched\nFROM a\nJOIN b ON b.k = a.k;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"The analyst forgot the join condition. How many rows does this return?","options":["3","9","4","12"],"correct":1,"explanation":"Without a condition linking the tables, every order is paired with every customer (an accidental cross join). Three orders pass the filter: 3 × 3 = 9 rows.","code":"WITH orders(order_id, customer_id, amount) AS (VALUES\n       (10, 1, 40),\n       (11, 2, 75),\n       (12, 3, 90),\n       (13, 1, 60)),\ncustomers(customer_id, name) AS (VALUES\n       (1, 'Ana'), (2, 'Ben'), (3, 'Cleo'))\nSELECT o.order_id, c.name\nFROM orders o, customers c\nWHERE o.amount > 50;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"What are before_join and after_join?","options":["5 and 4","5 and 5","5 and 3","5 and 6"],"correct":0,"explanation":"Two orders are lost (customer 4 missing, NULL key) and one is duplicated (customer 1 has two rows): 5 - 2 + 1 = 4. Equal-looking totals can hide both problems.","code":"WITH orders(order_id, customer_id) AS (VALUES\n       (10, 1), (11, 2), (12, 3), (13, 4), (14, NULL)),\ncustomers(customer_id, segment) AS (VALUES\n       (1, 'retail'),\n       (1, 'online'),\n       (2, 'retail'),\n       (3, 'retail'))\nSELECT\n  (SELECT COUNT(*) FROM orders) AS before_join,\n  (SELECT COUNT(*) FROM orders o\n   JOIN customers c ON c.customer_id = o.customer_id) AS after_join;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Which names does this return?","options":["Ana, Ben and Cleo","Ana and Ben","Ana only","Ana and Cleo"],"correct":2,"explanation":"The LEFT JOIN keeps Ben and Cleo, but the following INNER JOIN needs a payment for o.order_id. Ben's order is unpaid and Cleo's order_id is NULL, so both are dropped.","code":"WITH customers(customer_id, name) AS (VALUES\n       (1, 'Ana'), (2, 'Ben'), (3, 'Cleo')),\norders(order_id, customer_id) AS (VALUES (10, 1), (11, 2)),\npayments(payment_id, order_id) AS (VALUES (100, 10))\nSELECT c.name\nFROM customers c\nLEFT JOIN orders o   ON o.customer_id = c.customer_id\nINNER JOIN payments p ON p.order_id = o.order_id\nORDER BY c.name;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"The ON clause filters the left table. How many rows come back?","options":["3 rows, only UK customers","4 rows, customer 2 with NULL order","4 rows, all with an order_id","3 rows, all with an order_id"],"correct":1,"explanation":"A LEFT JOIN keeps every left row whatever the ON clause says. Customer 2 fails the ON condition, so it is kept with a NULL order; customers 1 and 3 give 1 + 2 rows.","code":"WITH customers(customer_id, country) AS (VALUES\n       (1, 'UK'), (2, 'PT'), (3, 'UK')),\norders(order_id, customer_id) AS (VALUES\n       (10, 1),\n       (11, 2),\n       (12, 3),\n       (13, 3))\nSELECT c.customer_id, o.order_id\nFROM customers c\nLEFT JOIN orders o\n       ON o.customer_id = c.customer_id AND c.country = 'UK';"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"How many rows, and how many with colour 'red'?","options":["7 rows, 1 of them red","12 rows, 1 of them red","4 rows, 1 of them red","12 rows, 3 of them red"],"correct":3,"explanation":"CROSS JOIN returns every combination: 3 sizes × 4 colours = 12, and red appears once with each size.","code":"WITH sizes(size) AS (VALUES\n       ('S'),\n       ('M'),\n       ('L')),\ncolours(colour) AS (VALUES\n       ('red'),\n       ('blue'),\n       ('green'),\n       ('black'))\nSELECT s.size, c.colour\nFROM sizes s\nCROSS JOIN colours c;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"How many rows does this return?","options":["4","5","7","3"],"correct":2,"explanation":"Key 1 is duplicated on both sides, so its rows multiply: 2 × 3 = 6. Key 2 gives 1 × 1 = 1. Total 7.","code":"WITH a(k, v) AS (VALUES\n       (1, 'a1'),\n       (1, 'a2'),\n       (2, 'a3')),\nb(k, w) AS (VALUES\n       (1, 'b1'),\n       (1, 'b2'),\n       (1, 'b3'),\n       (2, 'b4'))\nSELECT a.v, b.w\nFROM a\nJOIN b ON b.k = a.k;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"This RIGHT JOIN lists customers. Which names have a NULL order_id?","options":["Ben and Dev","None: RIGHT JOIN keeps only matches","Order 12's row, with a NULL name","Ana and Cleo"],"correct":0,"explanation":"RIGHT JOIN keeps every row of the right table (customers), the mirror of customers LEFT JOIN orders. Ben and Dev have no orders; order 12 is dropped.","code":"WITH customers(customer_id, name) AS (VALUES\n       (1, 'Ana'), (2, 'Ben'), (3, 'Cleo'), (4, 'Dev')),\norders(order_id, customer_id) AS (VALUES\n       (10, 1),\n       (11, 3),\n       (12, 5))\nSELECT c.name, o.order_id\nFROM orders o\nRIGHT JOIN customers c ON c.customer_id = o.customer_id\nORDER BY c.customer_id;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"What does this return for customers 1, 2 and 3 (order_count)?","options":["2, 1 and 1","2, 1 and NULL","3, 3 and 3","2, 1 and 0"],"correct":3,"explanation":"Customer 3 still has one joined row (with a NULL order_id), so COUNT(*) is 1 but COUNT(o.order_id) skips the NULL and gives 0.","code":"WITH customers(customer_id) AS (VALUES (1), (2), (3)),\norders(order_id, customer_id) AS (VALUES\n       (10, 1),\n       (11, 1),\n       (12, 2))\nSELECT c.customer_id,\n       COUNT(*)          AS all_rows,\n       COUNT(o.order_id) AS order_count\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nGROUP BY c.customer_id\nORDER BY c.customer_id;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Which ids does this return?","options":["4 only","2 and 5","2, 4 and 5","1 and 3"],"correct":1,"explanation":"This is the anti-join pattern with yesterday on the left: rows with no match in today (2 and 5) are records removed since yesterday. Id 4 is only in today.","code":"WITH yesterday(id, name) AS (VALUES\n       (1, 'Ana'),\n       (2, 'Ben'),\n       (3, 'Cleo'),\n       (5, 'Eva')),\ntoday(id, name) AS (VALUES\n       (1, 'Ana'),\n       (3, 'Cleo'),\n       (4, 'Dev'))\nSELECT y.id\nFROM yesterday y\nLEFT JOIN today t ON t.id = y.id\nWHERE t.id IS NULL\nORDER BY y.id;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"The analyst checks key uniqueness before joining. Which customer_ids does it flag?","options":["2 and 3","3 only","2 only","2, 3 and 4"],"correct":0,"explanation":"Grouping by the key and keeping groups with more than one row finds every duplicated key, even rows that are exact copies (3) or differ only in other columns (2).","code":"WITH customers(customer_id, name) AS (VALUES\n       (1, 'Ana'),\n       (2, 'Ben'),\n       (2, 'Ben B.'),\n       (3, 'Cleo'),\n       (3, 'Cleo'),\n       (4, NULL))\nSELECT customer_id, COUNT(*) AS n\nFROM customers\nGROUP BY customer_id\nHAVING COUNT(*) > 1\nORDER BY customer_id;"},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Which statement about joins is false?","options":["LEFT JOIN keeps every row from the left table","INNER JOIN drops orders whose customer is missing","Two NULL join keys match each other in a join","FULL OUTER JOIN keeps unmatched rows from both sides"],"correct":2,"explanation":"NULL never equals NULL, so rows with NULL join keys never match — not even NULL to NULL."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"A report needs every order with the customer name where it's known. Which join is right?","options":["orders INNER JOIN customers","orders LEFT JOIN customers","orders CROSS JOIN customers","customers LEFT JOIN orders"],"correct":1,"explanation":"Every order must stay, so orders is the left table of a LEFT JOIN; unknown customers get NULL names. INNER would hide orders with missing customers."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Why is joining a VARCHAR customer key to an INTEGER customer key a problem?","options":["The database refuses to run the join at all","It always turns the join into a CROSS JOIN","It changes the join into a LEFT JOIN","It forces a slow conversion or gives wrong matches"],"correct":3,"explanation":"The lesson's trap: mismatched key types force a conversion (slow on large tables) or produce wrong matches. Join on matching data types."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"A Redshift join of two very large tables is slow, and the plan shows data shuffled across the cluster. What does the lesson suggest?","options":["Change the INNER JOIN to a FULL OUTER JOIN","Join on the key cast to VARCHAR on both sides","Use distribution keys on the join columns","Replace the join with a CROSS JOIN and a WHERE"],"correct":2,"explanation":"With matching distribution keys, joined rows sit on the same node, so Redshift doesn't have to shuffle data across the cluster."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Revenue doubled after a join to customer_contacts was added to a report. What is the most likely cause?","options":["customer_id isn't unique in customer_contacts","The join should have been a LEFT JOIN","NULL customer_ids matched each other","The ON clause filtered too many rows"],"correct":0,"explanation":"Joining on a non-unique key multiplies rows, so each order is summed once per contact. Check key uniqueness before joining."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"After a new join was added, a step's output grew from 1,000 rows to 1,000,000 rows. What is the likely cause?","options":["A LEFT JOIN was used instead of INNER","The join key contained NULL values","The tables were joined on matching types","The join condition was left out"],"correct":3,"explanation":"Without a join condition every row pairs with every other row: 1,000 × 1,000 = 1,000,000 — an accidental cross join."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"An INNER JOIN of orders to customers hides orders whose customer is missing. Which query surfaces those orders?","options":["customers LEFT JOIN orders WHERE o.order_id IS NULL","orders LEFT JOIN customers WHERE c.customer_id IS NULL","orders INNER JOIN customers WHERE c.name IS NULL","orders CROSS JOIN customers WHERE c.customer_id IS NULL"],"correct":1,"explanation":"Keep every order on the left, then keep rows where the customer side is NULL — the anti-join pattern. The first option finds customers without orders instead."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"customers LEFT JOIN orders ... WHERE o.status = 'PAID' drops customers without paid orders. Which fix keeps them?","options":["Move o.status = 'PAID' into the ON clause","Change it to a RIGHT JOIN","Add OR o.status = 'PAID' to the WHERE clause","Change it to an INNER JOIN"],"correct":0,"explanation":"A WHERE filter on the right table turns a LEFT JOIN back into an INNER JOIN. In ON, it only limits which orders match, and every customer is kept."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Which practice does the lesson NOT recommend for large joins?","options":["Join on columns with matching data types","Filter rows early, before the join","Join first and filter at the very end","Check row counts before and after the join"],"correct":2,"explanation":"Filtering early reduces the rows that must be joined (and shuffled). The other three are all recommended in the lesson."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"An employee–manager report is missing the CEO. The query joins employees e to employees m with INNER JOIN. What is the fix?","options":["Join on m.manager_id = e.employee_id instead","Use LEFT JOIN so employees without a manager stay","Use one alias for both copies of the table","Add WHERE e.manager_id IS NOT NULL"],"correct":1,"explanation":"The CEO has no manager, so an INNER self-join drops that row. A LEFT JOIN keeps it with a NULL manager, as in the lesson."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"A daily store report has no row for days with zero sales. Which approach fills the gaps?","options":["LEFT JOIN sales to stores only","INNER JOIN sales to dim_date","FULL OUTER JOIN stores to dim_date on store_id","CROSS JOIN stores and dates, then LEFT JOIN sales"],"correct":3,"explanation":"CROSS JOIN builds every store × date combination, and a LEFT JOIN to sales keeps the combinations with no sales (use COALESCE for zero)."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"How should \"orders o RIGHT JOIN customers c\" usually be rewritten for readability?","options":["orders o LEFT JOIN customers c","orders o FULL OUTER JOIN customers c","customers c LEFT JOIN orders o","customers c INNER JOIN orders o"],"correct":2,"explanation":"RIGHT JOIN is the mirror of LEFT JOIN: swap the tables and keep every customer as the left side."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"Which snapshot-comparison job needs a FULL OUTER JOIN rather than a LEFT JOIN?","options":["Listing records added, removed and present in both","Listing records present in today's snapshot only","Listing records present in both snapshots","Listing records removed since yesterday only"],"correct":0,"explanation":"Added rows exist only in today, removed rows only in yesterday. Only FULL OUTER JOIN keeps unmatched rows from both sides at once."},
    {"topic":"joins","subject":"data-engineer-aws","section":"Joins","question":"This time the WHERE filter is on the left table. How many rows come back?","options":["3 rows, all with an order_id","5 rows, one with a NULL order_id","2 rows, customers 1 and 3 only","4 rows, one with a NULL order_id"],"correct":3,"explanation":"Filtering the left table in WHERE just removes customer 2; it doesn't undo the LEFT JOIN. Customer 1 gives 1 row, customer 3 gives 2, and customer 4 is kept with a NULL order.","code":"WITH customers(customer_id, country) AS (VALUES\n       (1, 'UK'), (2, 'PT'), (3, 'UK'), (4, 'UK')),\norders(order_id, customer_id) AS (VALUES\n       (10, 1),\n       (11, 2),\n       (12, 3),\n       (13, 3))\nSELECT c.customer_id, o.order_id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE c.country = 'UK';"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What are total_rows, with_discount and customers?","options":["6, 4 and 3","6, 6 and 4","6, 3 and 3","6, 4 and 4"],"correct":0,"explanation":"COUNT(*) counts every row. COUNT(discount) skips the two NULLs (0 is a value, so it counts). COUNT(DISTINCT customer_id) counts 10, 20 and 30 — the NULL is ignored.","code":"WITH orders(order_id, customer_id, discount) AS (VALUES\n       (1, 10, 5),\n       (2, 10, NULL),\n       (3, 20, 0),\n       (4, NULL, 2),\n       (5, 30, NULL),\n       (6, 20, 3))\nSELECT COUNT(*)                    AS total_rows,\n       COUNT(discount)             AS with_discount,\n       COUNT(DISTINCT customer_id) AS customers\nFROM orders;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What are avg_given and avg_all?","options":["5 and 5","10 and 10","10 and 5","15 and 5"],"correct":2,"explanation":"AVG ignores NULLs, so avg_given is 30 / 3 = 10 (the 0 still counts). COALESCE turns NULLs into 0 first, giving 30 / 6 = 5.","code":"WITH orders(order_id, discount) AS (VALUES\n       (1, 10),\n       (2, NULL),\n       (3, 20),\n       (4, NULL),\n       (5, 0),\n       (6, NULL))\nSELECT AVG(discount)              AS avg_given,\n       AVG(COALESCE(discount, 0)) AS avg_all\nFROM orders;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"How many rows does this return, and what is n for the NULL region?","options":["5 rows; three NULL groups with n = 1","3 rows; the NULL group has n = 3","2 rows; NULL rows are dropped","3 rows; the NULL group has n = 0"],"correct":1,"explanation":"GROUP BY puts all NULL values together in one group, so there are three groups (EU, UK, NULL) and the NULL group counts its three rows.","code":"WITH orders(order_id, region) AS (VALUES\n       (1, 'EU'),\n       (2, NULL),\n       (3, 'UK'),\n       (4, NULL),\n       (5, 'EU'),\n       (6, NULL))\nSELECT region, COUNT(*) AS n\nFROM orders\nGROUP BY region\nORDER BY n DESC;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Which customer_ids does this return?","options":["A and B","A, B and C","No customers","B only"],"correct":3,"explanation":"WHERE removes November rows before grouping, leaving A = 2, B = 3, C = 1. HAVING then keeps groups with more than 2 orders: only B.","code":"WITH orders(order_id, customer_id, order_date) AS (VALUES\n       (1, 'A', '2026-11-28'), (2, 'A', '2026-12-02'),\n       (3, 'A', '2026-12-05'), (4, 'B', '2026-12-01'),\n       (5, 'B', '2026-12-03'), (6, 'B', '2026-12-04'),\n       (7, 'C', '2026-11-20'), (8, 'C', '2026-11-25'),\n       (9, 'C', '2026-12-06'))\nSELECT customer_id, COUNT(*) AS order_count\nFROM orders\nWHERE order_date >= '2026-12-01'\nGROUP BY customer_id\nHAVING COUNT(*) > 2;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What is spent for the only customer returned?","options":["950","1200","1100","1100 and 1200 (two customers)"],"correct":2,"explanation":"WHERE drops the 1200 row before grouping, so C vanishes entirely. Then A = 1100 and B = 950; only A passes HAVING SUM > 1000.","code":"WITH orders(order_id, customer_id, amount) AS (VALUES\n       (1, 'A', 400),\n       (2, 'A', 700),\n       (3, 'B', 900),\n       (4, 'B', 50),\n       (5, 'C', 1200))\nSELECT customer_id, SUM(amount) AS spent\nFROM orders\nWHERE amount < 1000\nGROUP BY customer_id\nHAVING SUM(amount) > 1000;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What happens when this query runs?","options":["It fails: aggregates aren't allowed in WHERE","It returns customers A and B","It returns customer B only","It returns every customer, unfiltered"],"correct":0,"explanation":"WHERE filters rows before grouping, so it can't use an aggregate. The condition belongs in HAVING SUM(amount) > 100.","code":"WITH orders(order_id, customer_id, amount) AS (VALUES\n       (1, 'A', 40),\n       (2, 'A', 90),\n       (3, 'B', 300),\n       (4, 'C', 20))\nSELECT customer_id, SUM(amount) AS spent\nFROM orders\nWHERE SUM(amount) > 100\nGROUP BY customer_id;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What happens when this runs on Redshift or PostgreSQL?","options":["Two rows, with the first name per region","Four rows, one per customer","Two rows, with customer_name as NULL","An error: customer_name isn't grouped"],"correct":3,"explanation":"Every SELECT column must be in GROUP BY or inside an aggregate. customer_name is neither, so standard SQL rejects the query.","code":"WITH orders(order_id, region, customer_name, amount) AS (VALUES\n       (1, 'EU', 'Ana', 40),\n       (2, 'EU', 'Ben', 90),\n       (3, 'UK', 'Cleo', 300),\n       (4, 'UK', 'Dev', 20))\nSELECT region,\n       customer_name,\n       SUM(amount) AS revenue\nFROM orders\nGROUP BY region;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Which order_ids does this return?","options":["1 and 5","2 and 4","2 only","3 and 4"],"correct":1,"explanation":"ROW_NUMBER restarts per customer; with ORDER BY order_date DESC, rn = 1 is each customer's most recent order: 2 for A and 4 for B.","code":"WITH orders(order_id, customer_id, order_date) AS (VALUES\n       (1, 'A', '2026-12-01'),\n       (2, 'A', '2026-12-09'),\n       (3, 'A', '2026-12-05'),\n       (4, 'B', '2026-12-03'),\n       (5, 'B', '2026-12-02'))\nSELECT order_id FROM (\n    SELECT o.*,\n           ROW_NUMBER() OVER (PARTITION BY customer_id\n                              ORDER BY order_date DESC) AS rn\n    FROM orders o\n) t\nWHERE rn = 1\nORDER BY order_id;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"The developer forgot DESC. What does the query now return?","options":["Orders 1 and 5, each customer's first order","Orders 2 and 4, each customer's latest order","Order 1 only, the earliest order overall","An error: ORDER BY needs ASC or DESC"],"correct":0,"explanation":"ORDER BY defaults to ascending, so rn = 1 is now the earliest order per customer — a silent bug rather than an error.","code":"WITH orders(order_id, customer_id, order_date) AS (VALUES\n       (1, 'A', '2026-12-01'),\n       (2, 'A', '2026-12-09'),\n       (3, 'A', '2026-12-05'),\n       (4, 'B', '2026-12-03'),\n       (5, 'B', '2026-12-02'))\nSELECT order_id FROM (\n    SELECT o.*,\n           ROW_NUMBER() OVER (PARTITION BY customer_id\n                              ORDER BY order_date) AS rn\n    FROM orders o\n) t\nWHERE rn = 1\nORDER BY order_id;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What are rn, rk and drk for product P4?","options":["4, 3 and 3","4, 4 and 4","4, 4 and 3","3, 4 and 3"],"correct":2,"explanation":"P2 and P3 tie for second. ROW_NUMBER still counts on (4), RANK leaves a gap after the tie (1, 2, 2, 4) and DENSE_RANK doesn't (1, 2, 2, 3).","code":"WITH sales(product_id, revenue) AS (VALUES\n       ('P1', 500),\n       ('P2', 300),\n       ('P3', 300),\n       ('P4', 200),\n       ('P5', 100))\nSELECT product_id,\n       ROW_NUMBER() OVER (ORDER BY revenue DESC) AS rn,\n       RANK()       OVER (ORDER BY revenue DESC) AS rk,\n       DENSE_RANK() OVER (ORDER BY revenue DESC) AS drk\nFROM sales\nORDER BY revenue DESC, product_id;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"How many rows does this top-2 query return?","options":["4","5","6","7"],"correct":1,"explanation":"EU ranks are 1, 2, 2, 3 — the tie at 700 gives two rows with rank 2 — so EU returns 3 rows. UK returns its top 2. Total 5.","code":"WITH product_sales(region, product_id, revenue) AS (VALUES\n       ('EU', 'P1', 900), ('EU', 'P2', 700),\n       ('EU', 'P3', 700), ('EU', 'P4', 500),\n       ('UK', 'P1', 400), ('UK', 'P2', 300),\n       ('UK', 'P3', 200))\nSELECT * FROM (\n    SELECT region, product_id, revenue,\n           DENSE_RANK() OVER (PARTITION BY region\n                              ORDER BY revenue DESC) AS rnk\n    FROM product_sales\n) t\nWHERE rnk <= 2;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"The goal is exactly one latest order per customer. How many rows come back?","options":["2","1","5","3"],"correct":3,"explanation":"Orders 1 and 2 tie on the latest date, so RANK gives both rank 1 and customer A returns two rows. ROW_NUMBER would guarantee one row per customer.","code":"WITH orders(order_id, customer_id, order_date) AS (VALUES\n       (1, 'A', '2026-12-09'),\n       (2, 'A', '2026-12-09'),\n       (3, 'A', '2026-12-05'),\n       (4, 'B', '2026-12-03'),\n       (5, 'B', '2026-12-02'))\nSELECT order_id FROM (\n    SELECT o.*,\n           RANK() OVER (PARTITION BY customer_id\n                        ORDER BY order_date DESC) AS rk\n    FROM orders o\n) t\nWHERE rk = 1;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What is running_total on 2026-12-03?","options":["120","570","370","250"],"correct":2,"explanation":"SUM() OVER (ORDER BY order_date) adds each day to all earlier days: 100 + 150 + 120 = 370 on the 3rd. Every row is kept.","code":"WITH daily_sales(order_date, daily_revenue) AS (VALUES\n       ('2026-12-01', 100),\n       ('2026-12-02', 150),\n       ('2026-12-03', 120),\n       ('2026-12-04', 200))\nSELECT order_date,\n       daily_revenue,\n       SUM(daily_revenue) OVER (ORDER BY order_date) AS running_total\nFROM daily_sales\nORDER BY order_date;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What is change_vs_prev for 2026-12-01 and for 2026-12-03?","options":["NULL and -30","0 and -30","100 and 30","50 and -30"],"correct":0,"explanation":"LAG reads the previous row. The first day has no previous row, so LAG returns NULL and the subtraction is NULL; on the 3rd it's 120 - 150 = -30.","code":"WITH daily_sales(order_date, daily_revenue) AS (VALUES\n       ('2026-12-01', 100),\n       ('2026-12-02', 150),\n       ('2026-12-03', 120),\n       ('2026-12-04', 200))\nSELECT order_date,\n       daily_revenue - LAG(daily_revenue) OVER (ORDER BY order_date)\n         AS change_vs_prev\nFROM daily_sales\nORDER BY order_date;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What is next_order for order 3?","options":["2026-12-09","2026-12-04","2026-12-11","NULL"],"correct":3,"explanation":"LEAD reads the next row within the same partition. Order 3 is customer A's last order, so there is no next row; B's dates belong to another partition.","code":"WITH orders(order_id, customer_id, order_date) AS (VALUES\n       (1, 'A', '2026-12-01'),\n       (2, 'A', '2026-12-04'),\n       (3, 'A', '2026-12-08'),\n       (4, 'B', '2026-12-09'),\n       (5, 'B', '2026-12-11'))\nSELECT order_id,\n       LEAD(order_date) OVER (PARTITION BY customer_id\n                              ORDER BY order_date) AS next_order\nFROM orders\nORDER BY order_id;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What happens when this runs?","options":["It returns orders 2 and 4","It fails: no window functions in WHERE","It returns orders 1 and 3","It returns all four orders with rn = 1"],"correct":1,"explanation":"Window functions can't be used directly in WHERE. Compute rn in a subquery or CTE and filter rn = 1 outside it, as the lesson shows.","code":"WITH orders(order_id, customer_id, order_date) AS (VALUES\n       (1, 'A', '2026-12-01'),\n       (2, 'A', '2026-12-04'),\n       (3, 'B', '2026-12-02'),\n       (4, 'B', '2026-12-06'))\nSELECT order_id,\n       ROW_NUMBER() OVER (PARTITION BY customer_id\n                          ORDER BY order_date DESC) AS rn\nFROM orders\nWHERE ROW_NUMBER() OVER (PARTITION BY customer_id\n                         ORDER BY order_date DESC) = 1;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What is region_running for order 5?","options":["150","280","20","270"],"correct":0,"explanation":"PARTITION BY restarts the running total per region. EU rows are 1, 3 and 5: 100 + 30 + 20 = 150. UK amounts aren't included.","code":"WITH orders(order_id, region, amount) AS (VALUES\n       (1, 'EU', 100),\n       (2, 'UK', 50),\n       (3, 'EU', 30),\n       (4, 'UK', 70),\n       (5, 'EU', 20),\n       (6, 'UK', 10))\nSELECT order_id,\n       SUM(amount) OVER (PARTITION BY region\n                         ORDER BY order_id) AS region_running\nFROM orders\nORDER BY order_id;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"How many rows does each query return: q1 (GROUP BY) and q2 (window)?","options":["3 and 3","6 and 3","3 and 6","6 and 6"],"correct":2,"explanation":"GROUP BY collapses rows into one per customer (3). A window function calculates across related rows but keeps every row (6).","code":"WITH orders(order_id, customer_id, amount) AS (VALUES\n       (1, 'A', 10), (2, 'A', 20), (3, 'B', 30),\n       (4, 'B', 40), (5, 'B', 50), (6, 'C', 60))\nSELECT\n  (SELECT COUNT(*) FROM (\n     SELECT customer_id, SUM(amount) AS total\n     FROM orders GROUP BY customer_id)) AS q1,\n  (SELECT COUNT(*) FROM (\n     SELECT order_id, SUM(amount) OVER (PARTITION BY customer_id) AS total\n     FROM orders)) AS q2;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What is pct for order 2?","options":["5","10","50","33.3"],"correct":1,"explanation":"The window sums each customer's amounts while keeping every order row. Customer A's total is 100, so order 2's share is 100 × 10 / 100 = 10.","code":"WITH orders(order_id, customer_id, amount) AS (VALUES\n       (1, 'A', 30),\n       (2, 'A', 10),\n       (3, 'A', 60),\n       (4, 'B', 50),\n       (5, 'B', 50))\nSELECT order_id,\n       100.0 * amount\n         / SUM(amount) OVER (PARTITION BY customer_id) AS pct\nFROM orders\nORDER BY order_id;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What are lo, hi and avg_amt?","options":["NULL, 70 and 24","10, 70 and 24","NULL, NULL and NULL","10, 70 and 40"],"correct":3,"explanation":"All aggregates except COUNT(*) ignore NULLs. MIN and MAX look only at 40, 10 and 70, and AVG is 120 / 3 = 40, not 120 / 5.","code":"WITH orders(order_id, amount) AS (VALUES\n       (1, 40),\n       (2, NULL),\n       (3, 10),\n       (4, NULL),\n       (5, 70))\nSELECT MIN(amount) AS lo,\n       MAX(amount) AS hi,\n       AVG(amount) AS avg_amt\nFROM orders;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What are orders and buyers for region EU?","options":["4 and 3","3 and 2","4 and 2","4 and 4"],"correct":2,"explanation":"COUNT(*) counts all four EU rows. COUNT(DISTINCT customer_id) counts unique non-NULL values: A and B. Customer A buying in UK too doesn't matter within the EU group.","code":"WITH orders(order_id, region, customer_id) AS (VALUES\n       (1, 'EU', 'A'),\n       (2, 'EU', 'A'),\n       (3, 'EU', 'B'),\n       (4, 'EU', NULL),\n       (5, 'UK', 'A'),\n       (6, 'UK', 'C'))\nSELECT region,\n       COUNT(*)                    AS orders,\n       COUNT(DISTINCT customer_id) AS buyers\nFROM orders\nGROUP BY region;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"How many rows does this return?","options":["5","3","7","2"],"correct":0,"explanation":"GROUP BY gives one row per distinct (region, order_date) combination: EU/01, EU/02, UK/01, UK/02 and US/02.","code":"WITH orders(order_id, region, order_date, amount) AS (VALUES\n       (1, 'EU', '2026-12-01', 10),\n       (2, 'EU', '2026-12-01', 20),\n       (3, 'EU', '2026-12-02', 30),\n       (4, 'UK', '2026-12-01', 40),\n       (5, 'UK', '2026-12-02', 50),\n       (6, 'UK', '2026-12-02', 60),\n       (7, 'US', '2026-12-02', 70))\nSELECT region, order_date, SUM(amount) AS revenue, COUNT(*) AS orders\nFROM orders\nGROUP BY region, order_date;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Which customer_ids does this return?","options":["A and B","A, B and C","A only","B only"],"correct":3,"explanation":"COUNT(discount) skips NULLs: A = 1, B = 2, C = 0. Only B has at least two discounted orders, even though A has three orders.","code":"WITH orders(order_id, customer_id, discount) AS (VALUES\n       (1, 'A', 5),\n       (2, 'A', NULL),\n       (3, 'A', NULL),\n       (4, 'B', 2),\n       (5, 'B', 3),\n       (6, 'C', NULL))\nSELECT customer_id\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(discount) >= 2\nORDER BY customer_id;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What is avg_disc for region EU?","options":["4.5","9","6","NULL"],"correct":1,"explanation":"AVG ignores NULLs, so it averages only the two EU rows that have a discount: (6 + 12) / 2 = 9.","code":"WITH orders(order_id, region, discount) AS (VALUES\n       (1, 'EU', 6),\n       (2, 'EU', NULL),\n       (3, 'EU', 12),\n       (4, 'EU', NULL),\n       (5, 'UK', 4),\n       (6, 'UK', 8))\nSELECT region,\n       AVG(discount) AS avg_disc\nFROM orders\nGROUP BY region\nORDER BY region;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"What is change for UK on 2026-12-02?","options":["-20","-70","NULL","20"],"correct":0,"explanation":"With PARTITION BY region, LAG reads the previous row of the same region: UK's 80 on the 1st, so 60 - 80 = -20.","code":"WITH daily(region, day, revenue) AS (VALUES\n       ('EU', '2026-12-01', 100),\n       ('UK', '2026-12-01', 80),\n       ('EU', '2026-12-02', 130),\n       ('UK', '2026-12-02', 60),\n       ('EU', '2026-12-03', 90))\nSELECT region, day,\n       revenue - LAG(revenue) OVER (PARTITION BY region\n                                    ORDER BY day) AS change\nFROM daily\nORDER BY region, day;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"The table holds several loads of each record. Which load_ids are kept?","options":["L1, L3 and L4","L2 and L5","L2, L3 and L5","L5 only"],"correct":2,"explanation":"Partitioning by id and ordering by loaded_at DESC numbers each record's loads from newest; rn = 1 keeps the latest load of every id, including id 2's single load.","code":"WITH staging(id, load_id, loaded_at) AS (VALUES\n       (1, 'L1', '2026-12-01 08:00'),\n       (1, 'L2', '2026-12-02 08:00'),\n       (2, 'L3', '2026-12-01 08:00'),\n       (3, 'L4', '2026-12-02 08:00'),\n       (3, 'L5', '2026-12-03 08:00'))\nSELECT load_id FROM (\n    SELECT s.*,\n           ROW_NUMBER() OVER (PARTITION BY id\n                              ORDER BY loaded_at DESC) AS rn\n    FROM staging s\n) t\nWHERE rn = 1\nORDER BY load_id;"},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Which statement about aggregate functions is false?","options":["COUNT(*) counts every row, NULLs included","COUNT(discount) counts rows where it's NULL too","AVG(discount) averages only non-NULL discounts","COUNT(DISTINCT customer_id) ignores NULLs"],"correct":1,"explanation":"COUNT(column) silently skips NULLs; only COUNT(*) counts every row."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"WHERE SUM(amount) > 1000 raises an error. What is the right fix?","options":["Move SUM(amount) > 1000 into the ON clause","Wrap SUM(amount) in COALESCE","Replace SUM with a window SUM() OVER ()","Use HAVING SUM(amount) > 1000 after GROUP BY"],"correct":3,"explanation":"WHERE filters rows before grouping and can't use aggregates. HAVING filters groups after aggregation."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"For \"customers with more than 5 orders this month\", where should each condition go?","options":["Both conditions in HAVING","Both conditions in WHERE","Month in WHERE, count in HAVING","Month in HAVING, count in WHERE"],"correct":2,"explanation":"The date is a row condition, so it belongs in WHERE (before grouping, and faster). The order count is a group condition, so it belongs in HAVING."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"A report must show exactly one row per customer — their latest order — even when two orders share a timestamp. Which function?","options":["ROW_NUMBER()","RANK()","DENSE_RANK()","LAG()"],"correct":0,"explanation":"ROW_NUMBER gives unique sequential numbers, so rn = 1 is always a single row. RANK and DENSE_RANK give ties the same number and return several rows."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Top 3 products per region: tied products should share a rank, with no gaps after ties. Which function fits?","options":["ROW_NUMBER()","RANK()","LEAD()","DENSE_RANK()"],"correct":3,"explanation":"DENSE_RANK gives ties the same rank and continues without gaps (1, 1, 2), as in the lesson's top-3 example. RANK would skip numbers after a tie."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Finance says orders without a discount count as a 0 discount. What gives the right average?","options":["AVG(discount)","AVG(COALESCE(discount, 0))","SUM(discount) / COUNT(discount)","AVG(DISTINCT discount)"],"correct":1,"explanation":"AVG ignores NULLs, so it averages only discounted orders. Turning NULL into 0 with COALESCE includes every order in the average."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Why is it better to filter rows in WHERE than in HAVING when either would work?","options":["Fewer rows have to be grouped","HAVING can't compare plain columns","WHERE also removes NULL groups","HAVING runs after ORDER BY"],"correct":0,"explanation":"WHERE filters before grouping, so fewer rows are grouped and the query is faster; HAVING is for conditions on aggregates."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Each order row must also show its customer's total spend, without losing any order rows. Which expression fits?","options":["SUM(amount) with GROUP BY customer_id","SUM(amount) OVER (ORDER BY customer_id)","SUM(amount) OVER (PARTITION BY customer_id)","ROW_NUMBER() OVER (PARTITION BY customer_id)"],"correct":2,"explanation":"A window SUM partitioned by customer calculates the total across the customer's rows while keeping every row. GROUP BY would collapse them; ORDER BY alone gives a running total."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Why can't you write WHERE rn = 1 when rn is a ROW_NUMBER() computed in the same SELECT?","options":["ROW_NUMBER needs a GROUP BY first","WHERE is evaluated before SELECT computes rn","rn is always NULL until ORDER BY runs","WHERE only accepts columns from indexes"],"correct":1,"explanation":"Window functions are computed with SELECT, after WHERE. Wrap the query in a subquery or CTE and filter rn = 1 outside it."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Redshift reports \"column customer_name must appear in the GROUP BY clause or be used in an aggregate function\". Which fix is valid?","options":["Move customer_name into the HAVING clause","Add DISTINCT to the SELECT","Move the condition into WHERE","Add customer_name to GROUP BY"],"correct":3,"explanation":"Every SELECT column must be grouped or aggregated. Adding it to GROUP BY (or aggregating it, e.g. MAX(customer_name)) fixes the error."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"A dashboard tile labelled \"unique customers\" shows 12,400, but only 3,100 customers exist. Which expression was probably used?","options":["COUNT(DISTINCT customer_id)","MAX(customer_id)","COUNT(customer_id)","COUNT(DISTINCT order_id) / 4"],"correct":2,"explanation":"COUNT(customer_id) counts every non-NULL row, so repeat customers are counted once per order. COUNT(DISTINCT customer_id) counts each customer once."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"A leaderboard shows ranks 1, 1, 3, 4. Which function produced it?","options":["RANK()","ROW_NUMBER()","DENSE_RANK()","LEAD()"],"correct":0,"explanation":"RANK leaves a gap after ties (1, 1, 3). DENSE_RANK would give 1, 1, 2, 3, and ROW_NUMBER never repeats a number."},
    {"topic":"aggregation-and-grouping","subject":"data-engineer-aws","section":"Aggregation & Grouping","question":"Which statement about window functions is false?","options":["They keep every row of the input","PARTITION BY restarts the calculation per group","LAG reads the value from the previous row","They can be used directly in a WHERE clause"],"correct":3,"explanation":"Window functions can't be used directly in WHERE; wrap them in a subquery or CTE. The other statements are all in the lesson."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
