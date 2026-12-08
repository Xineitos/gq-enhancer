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
      "options": [
        "Invalid",
        "Reads extra columns and breaks on schema changes",
        "Slower to type",
        "Fewer rows"
      ],
      "correct": 1,
      "explanation": "Be explicit.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does BETWEEN 5 AND 10 include?",
      "options": [
        "6–9",
        "5 through 10 inclusive",
        "Only 5 and 10",
        "Above 10"
      ],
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
      "options": [
        "TRUE",
        "UNKNOWN (no rows match)",
        "FALSE always",
        "Error"
      ],
      "correct": 1,
      "explanation": "Three-valued logic.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does COALESCE(a, b, 0) return?",
      "options": [
        "Always 0",
        "The first non-NULL of a, b, 0",
        "a always",
        "NULL"
      ],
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
      "options": [
        "Duplicates",
        "Division-by-zero errors",
        "NULLs",
        "Joins"
      ],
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
      "options": [
        "Index",
        "A named temporary result set in a WITH clause",
        "Stored table",
        "Trigger"
      ],
      "correct": 1,
      "explanation": "Readable steps.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does EXISTS check?",
      "options": [
        "Count",
        "Whether a subquery returns any row",
        "Equality",
        "NULLs"
      ],
      "correct": 1,
      "explanation": "Semi-join.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What is a correlated subquery?",
      "options": [
        "Runs once",
        "References the outer query, evaluated per outer row",
        "A join",
        "A CTE"
      ],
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
      "options": [
        "Bug",
        "WHERE runs before SELECT",
        "Aliases invalid",
        "Only MySQL"
      ],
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
      "options": [
        "It isn't",
        "Functions on columns can prevent index/partition use",
        "YEAR invalid",
        "Wrong year"
      ],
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
      "options": [
        "Bug",
        "String comparison",
        "Math",
        "Never"
      ],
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
      "options": [
        "Same",
        "All rows vs non-NULL col values",
        "Distinct",
        "Columns"
      ],
      "correct": 1,
      "explanation": "NULL handling.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does UNION do compared with UNION ALL?",
      "options": [
        "Same",
        "UNION removes duplicates; UNION ALL keeps all rows",
        "UNION ALL removes",
        "Neither"
      ],
      "correct": 1,
      "explanation": "UNION ALL is cheaper.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does INTERSECT return?",
      "options": [
        "All rows",
        "Rows present in both queries",
        "Rows in first only",
        "Errors"
      ],
      "correct": 1,
      "explanation": "Set operation.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does CAST('42' AS INT) do?",
      "options": [
        "Error",
        "Converts the string to integer",
        "Rounds",
        "Formats"
      ],
      "correct": 1,
      "explanation": "Explicit conversion.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does TRIM(name) remove?",
      "options": [
        "Vowels",
        "Leading and trailing spaces",
        "All spaces",
        "Case"
      ],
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
      "options": [
        "Speed",
        "Whether any matching row exists",
        "Count",
        "Order"
      ],
      "correct": 1,
      "explanation": "Existence check.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "Where should row filters go for performance?",
      "options": [
        "HAVING",
        "WHERE (as early as possible)",
        "ORDER BY",
        "SELECT"
      ],
      "correct": 1,
      "explanation": "Reduce early.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "sql-fundamentals",
      "section": "SQL Fundamentals",
      "question": "What does IS DISTINCT FROM handle better than <>?",
      "options": [
        "Nothing",
        "NULLs — treats NULL vs value as different",
        "Strings",
        "Dates"
      ],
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
      "options": [
        "Total",
        "Count of rows meeting x",
        "Average",
        "Error"
      ],
      "correct": 1,
      "explanation": "Conditional count.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does INNER JOIN return?",
      "options": [
        "All rows",
        "Only matching rows from both",
        "Left rows",
        "Unmatched"
      ],
      "correct": 1,
      "explanation": "Intersection.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does LEFT JOIN keep?",
      "options": [
        "Matches only",
        "All left rows, with NULLs where no match",
        "Right rows",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Preserve left.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "How do you find left rows with no match?",
      "options": [
        "INNER JOIN",
        "LEFT JOIN ... WHERE right.key IS NULL",
        "CROSS JOIN",
        "UNION"
      ],
      "correct": 1,
      "explanation": "Anti-join.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does FULL OUTER JOIN return?",
      "options": [
        "Matches",
        "All rows from both sides",
        "Left only",
        "Right only"
      ],
      "correct": 1,
      "explanation": "Union of both.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does CROSS JOIN produce?",
      "options": [
        "Matches",
        "Every row combination",
        "Left rows",
        "Nothing"
      ],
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
      "options": [
        "Two DBs",
        "A table joined to itself",
        "A cross join",
        "A union"
      ],
      "correct": 1,
      "explanation": "Employees → managers.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why LEFT JOIN in an employee-manager self-join?",
      "options": [
        "Speed",
        "Keep employees without a manager",
        "Required",
        "Sort"
      ],
      "correct": 1,
      "explanation": "e.g. CEO.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What happens if you SELECT id when both tables have id?",
      "options": [
        "Works",
        "Ambiguous column error",
        "Both returned",
        "NULL"
      ],
      "correct": 1,
      "explanation": "Qualify it.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "WHERE right.col = 'x' after a LEFT JOIN does what?",
      "options": [
        "Nothing",
        "Drops unmatched rows, acting like INNER JOIN",
        "Adds rows",
        "Errors"
      ],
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
      "options": [
        "They can't",
        "One-to-many matches repeat rows",
        "Indexes",
        "NULLs"
      ],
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
      "options": [
        "SUM(DISTINCT)",
        "Pre-aggregate each child, then join",
        "CROSS JOIN",
        "More joins"
      ],
      "correct": 1,
      "explanation": "Right grain.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why is SUM(DISTINCT x) a bad fan-out fix?",
      "options": [
        "Not allowed",
        "Collapses legitimately equal values",
        "Slow",
        "Fine"
      ],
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
      "options": [
        "Half table",
        "Return rows that have a match without duplicating (EXISTS/IN)",
        "Left join",
        "Cross join"
      ],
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
      "options": [
        "Cross join",
        "Sending a small table to every node to avoid shuffling a big one",
        "Self join",
        "Union"
      ],
      "correct": 1,
      "explanation": "Spark/Redshift.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why check row counts before and after a join?",
      "options": [
        "Habit",
        "Reveal fan-out or lost rows",
        "Required",
        "Speed"
      ],
      "correct": 1,
      "explanation": "Validate.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Join on name instead of id gives wrong matches because?",
      "options": [
        "Slow",
        "Names aren't unique",
        "Bug",
        "Types"
      ],
      "correct": 1,
      "explanation": "Join on keys.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What's the risk of mismatched key types (INT vs VARCHAR)?",
      "options": [
        "None",
        "Implicit casts, missed matches and poor performance",
        "Faster",
        "Required"
      ],
      "correct": 1,
      "explanation": "Align types.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Does MySQL support FULL OUTER JOIN natively?",
      "options": [
        "Yes",
        "No — emulate with UNION",
        "Only 8.x",
        "Only InnoDB"
      ],
      "correct": 1,
      "explanation": "Known gap.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What does USING (id) do?",
      "options": [
        "Filters",
        "Joins on same-named columns",
        "Sorts",
        "Groups"
      ],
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
      "options": [
        "Required",
        "Shorter queries and disambiguation",
        "Faster",
        "Security"
      ],
      "correct": 1,
      "explanation": "c.id, o.id.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Duplicate keys in a dimension cause what when joined to a fact?",
      "options": [
        "Nothing",
        "Fact rows duplicate",
        "Faster",
        "Errors"
      ],
      "correct": 1,
      "explanation": "Keys must be unique.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Chaining LEFT JOINs then an INNER JOIN can?",
      "options": [
        "Nothing",
        "Drop rows the LEFT JOINs preserved",
        "Speed up",
        "Error"
      ],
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
      "options": [
        "CROSS JOIN",
        "Join ON c1.email = c2.email AND c1.id < c2.id",
        "ORDER BY",
        "GROUP BY only"
      ],
      "correct": 1,
      "explanation": "Avoid self-pairs.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Unmatched LEFT JOIN totals show NULL. Display?",
      "options": [
        "NULL",
        "COALESCE(total, 0)",
        "Remove",
        "Error"
      ],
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
      "options": [
        "No",
        "Yes — ON a.x = b.x AND a.y = b.y",
        "Only USING",
        "Only views"
      ],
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
      "options": [
        "Any join",
        "A join using equality conditions",
        "A cross join",
        "A union"
      ],
      "correct": 1,
      "explanation": "Most common.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "What's a non-equi join example?",
      "options": [
        "a.id = b.id",
        "Joining a date to a range: o.dt BETWEEN p.start AND p.end",
        "USING",
        "NATURAL"
      ],
      "correct": 1,
      "explanation": "Range joins (e.g. SCD2 lookups).",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "joins",
      "section": "Joins",
      "question": "Why avoid NATURAL JOIN?",
      "options": [
        "Fast",
        "It joins on all same-named columns implicitly, which can change silently",
        "Invalid",
        "Required"
      ],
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
      "options": [
        "Sorts",
        "One output row per group for aggregates",
        "Filters",
        "Joins"
      ],
      "correct": 1,
      "explanation": "Aggregation.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Which columns may appear in SELECT with GROUP BY?",
      "options": [
        "Any",
        "Grouped columns and aggregates",
        "Aggregates only",
        "One"
      ],
      "correct": 1,
      "explanation": "Otherwise error.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does HAVING filter?",
      "options": [
        "Rows",
        "Groups after aggregation",
        "Columns",
        "Joins"
      ],
      "correct": 1,
      "explanation": "Aggregate filter.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Which finds customers with over 5 orders?",
      "options": [
        "WHERE COUNT(*) > 5",
        "GROUP BY customer_id HAVING COUNT(*) > 5",
        "ORDER BY 5",
        "LIMIT 5"
      ],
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
      "options": [
        "No",
        "Yes — one NULL group",
        "Excluded",
        "Error"
      ],
      "correct": 1,
      "explanation": "Single group.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does ROLLUP add?",
      "options": [
        "Nothing",
        "Subtotals and a grand total",
        "Sorting",
        "Filtering"
      ],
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
      "options": [
        "Ranks with ties",
        "Unique sequential numbers",
        "Sums",
        "Counts"
      ],
      "correct": 1,
      "explanation": "1, 2, 3...",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "RANK vs DENSE_RANK for 50, 50, 40?",
      "options": [
        "Same",
        "RANK 1,1,3; DENSE_RANK 1,1,2",
        "RANK 1,2,3",
        "DENSE 1,2,3"
      ],
      "correct": 1,
      "explanation": "Gaps vs no gaps.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does PARTITION BY do in a window?",
      "options": [
        "Filters",
        "Restarts the calculation per group",
        "Collapses rows",
        "Sorts output"
      ],
      "correct": 1,
      "explanation": "Per-group windows.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Top earner per department pattern?",
      "options": [
        "MAX in WHERE",
        "ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) = 1",
        "GROUP BY salary",
        "LIMIT 1"
      ],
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
      "options": [
        "Next row",
        "Previous row's value",
        "Total",
        "Rank"
      ],
      "correct": 1,
      "explanation": "LEAD is next.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Day-over-day change formula?",
      "options": [
        "x - 1",
        "x - LAG(x) OVER (ORDER BY day)",
        "SUM(x)",
        "RANK()"
      ],
      "correct": 1,
      "explanation": "Compare rows.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "7-day moving average frame?",
      "options": [
        "ROWS UNBOUNDED",
        "ROWS BETWEEN 6 PRECEDING AND CURRENT ROW",
        "RANGE 7",
        "PARTITION 7"
      ],
      "correct": 1,
      "explanation": "Window frame.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Can window functions be used in WHERE?",
      "options": [
        "Yes",
        "No — filter in an outer query (or QUALIFY)",
        "Only RANK",
        "Only MySQL"
      ],
      "correct": 1,
      "explanation": "Run after WHERE.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Deduplicate keeping latest per id?",
      "options": [
        "DISTINCT",
        "ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC) = 1",
        "GROUP BY *",
        "MAX(*)"
      ],
      "correct": 1,
      "explanation": "Common pattern.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "SUM(x) OVER (PARTITION BY c) adds?",
      "options": [
        "Running total",
        "Each group's total on every row",
        "Rank",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "For % of group.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Why is averaging averages misleading?",
      "options": [
        "Rounding",
        "Groups differ in size; use SUM/COUNT",
        "NULLs",
        "Bug"
      ],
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
      "options": [
        "Nothing",
        "Add a tie-breaker to ORDER BY",
        "Use RANK",
        "Use DISTINCT"
      ],
      "correct": 1,
      "explanation": "Deterministic ordering.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Grouping by timestamps to the second creates too many groups. Fix?",
      "options": [
        "HAVING",
        "DATE_TRUNC to the needed grain",
        "DISTINCT",
        "ORDER BY"
      ],
      "correct": 1,
      "explanation": "Right grain.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "COUNT(DISTINCT a, b) unsupported. Alternative?",
      "options": [
        "None",
        "COUNT(*) over SELECT DISTINCT a, b",
        "SUM(a, b)",
        "GROUP BY only"
      ],
      "correct": 1,
      "explanation": "Portable.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "A running total OVER() without ORDER BY gives?",
      "options": [
        "Running total",
        "Partition total on every row",
        "Error",
        "Zero"
      ],
      "correct": 1,
      "explanation": "ORDER BY defines frame.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does NTILE(4) OVER (ORDER BY x) do?",
      "options": [
        "Ranks",
        "Splits rows into 4 roughly equal buckets",
        "Sums",
        "Filters"
      ],
      "correct": 1,
      "explanation": "Quartiles.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "What does FIRST_VALUE(x) OVER (PARTITION BY g ORDER BY dt) return?",
      "options": [
        "Last value",
        "The first value in each group by date",
        "Count",
        "Sum"
      ],
      "correct": 1,
      "explanation": "Window value function.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Total sales per year query?",
      "options": [
        "SUM without GROUP BY",
        "GROUP BY year with SUM(amount)",
        "ORDER BY year",
        "COUNT(year)"
      ],
      "correct": 1,
      "explanation": "Group by year.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Why put row conditions in WHERE rather than HAVING?",
      "options": [
        "Style",
        "Fewer rows to group — faster and clearer",
        "HAVING can't",
        "Required"
      ],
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
      "options": [
        "Joins",
        "Several grouping combinations in one query",
        "Sorting",
        "Filtering"
      ],
      "correct": 1,
      "explanation": "Flexible subtotals.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "MIN on a text column returns?",
      "options": [
        "Error",
        "The alphabetically first value",
        "Shortest string",
        "NULL"
      ],
      "correct": 1,
      "explanation": "Works on text.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Which aggregate concatenates strings across rows?",
      "options": [
        "SUM",
        "STRING_AGG / LISTAGG",
        "COUNT",
        "MAX"
      ],
      "correct": 1,
      "explanation": "Name varies.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "HAVING SUM(amount) > 1000 with WHERE status = 'PAID' returns?",
      "options": [
        "All customers",
        "Customers whose paid orders exceed 1000",
        "Paid orders",
        "Error"
      ],
      "correct": 1,
      "explanation": "Both filters.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "aggregation-and-grouping",
      "section": "Aggregation & Grouping",
      "question": "Integer AVG truncation fix?",
      "options": [
        "Nothing",
        "Cast to DECIMAL before averaging",
        "Use SUM",
        "Use COUNT"
      ],
      "correct": 1,
      "explanation": "Avoid integer division.",
      "subject": "data-engineer-aws"
    }
  ]
};
