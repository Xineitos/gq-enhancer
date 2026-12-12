import type { MasterPool } from "../types";

// Generated from existing master pools of the linked topics (plus new questions for sql-server-dba's own topics).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sql-server-dba",
  "domain": "sql",
  "idPrefix": "dba.m.sql",
  "questions": [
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
    }
  ]
};
