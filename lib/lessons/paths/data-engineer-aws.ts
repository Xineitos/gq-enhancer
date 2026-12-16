import type { Lesson } from "../types";

// Data Engineer - AWS — Python, SQL and AWS Services.
// ETL Testing and Dimensional Modeling link to the shared Data Engineer lessons.
export const dataEngineerAwsLessons: Lesson[] = [
  // ── Python Programming ──────────────────────────────────────────────────
  {
    slug: "python-fundamentals",
    title: "Python Fundamentals",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Python is the default language of data engineering: Glue jobs, Lambda functions, Airflow DAGs and PySpark transformations are all written in it. Solid fundamentals keep pipelines readable and stop small mistakes from corrupting data. Use case 1: A Lambda function that parses an uploaded CSV, validates each row and writes the good rows to S3. Use case 2: Handling a malformed record without crashing the whole batch, using try/except. Use case 3: Wrapping a database connection in a class with a context manager so it's always closed, even on errors. The GQ tests control flow, exceptions, file I/O and basic OOP.",
      },
      {
        heading: "Variables, Types and Truthiness",
        content:
          "Python is dynamically typed: a variable is a name that points to an object, and the object has the type. Core types are int, float, str, bool and None. Empty values are falsy — 0, 0.0, \"\", None, [], {} and set() all count as False in an if — which is handy but means if value: can't tell 0 apart from None — a real quantity of 0 gets treated as missing. / always returns a float; // is floor division.",
        code: `count = 10            # int
price = 9.99          # float
name = "orders"       # str
active = True         # bool
missing = None

print(7 / 2)    # 3.5
print(7 // 2)   # 3
print(-7 // 2)  # -4  (floors toward negative infinity)

qty = 0
if not qty:
    print("falsy")     # runs — 0 is falsy
if qty is None:
    print("missing")   # doesn't run — use 'is None' to check for None`,
      },
      {
        heading: "Control Flow",
        content:
          "Blocks are defined by indentation. if / elif / else picks a branch; for loops iterate over any iterable (lists, files, dict keys, range()); while repeats while a condition holds. break and continue work as in other languages, and a loop's else block runs only if the loop finished without break.",
        code: `for row in rows:
    if row["status"] == "skip":
        continue
    if row["amount"] < 0:
        print("negative amount, stopping")
        break
    total += row["amount"]
else:
    print("processed every row")   # only if no break happened

for i, value in enumerate(["a", "b"]):   # index + value
    print(i, value)`,
      },
      {
        heading: "Error Handling",
        content:
          "try / except catches exceptions so one bad record doesn't stop the pipeline. Catch specific exceptions rather than a bare except, which would also hide typos and real bugs as if they were bad records. else runs if no exception happened; finally always runs (cleanup). raise re-raises or raises your own exception, and custom exceptions subclass Exception.",
        code: `class InvalidRecord(Exception):
    pass

def parse_amount(raw: str) -> float:
    try:
        value = float(raw)
    except ValueError:
        raise InvalidRecord(f"not a number: {raw!r}")
    if value < 0:
        raise InvalidRecord("amount cannot be negative")
    return value

good, bad = [], []
for raw in ["10.5", "abc", "-3"]:
    try:
        good.append(parse_amount(raw))
    except InvalidRecord as e:
        bad.append((raw, str(e)))     # quarantine instead of crashing
print(good, bad)
# [10.5] [('abc', "not a number: 'abc'"), ('-3', 'amount cannot be negative')]`,
      },
      {
        heading: "File I/O and Context Managers",
        content:
          "open() returns a file object; always use it with a with block, which closes the file automatically even if an error occurs. Mode \"r\" reads, \"w\" overwrites, \"a\" appends, and \"b\" means binary. Iterating over a file reads it line by line without loading it all into memory. The csv and json modules handle those formats correctly (quoting, escaping) — don't split on commas yourself, or a quoted value like \"Smith, John\" becomes two columns.",
        code: `import csv, json

with open("orders.csv", newline="", encoding="utf-8") as f:
    reader = csv.DictReader(f)          # each row is a dict keyed by header
    rows = [r for r in reader if r["status"] == "PAID"]

with open("paid.json", "w", encoding="utf-8") as out:
    json.dump(rows, out, indent=2)

with open("huge.log", encoding="utf-8") as f:
    errors = sum(1 for line in f if "ERROR" in line)   # streams line by line`,
      },
      {
        heading: "Classes and OOP",
        content:
          "A class bundles data and behaviour. __init__ initialises a new object and self refers to the instance. Inheritance reuses and specialises behaviour, and super() calls the parent. @dataclass generates __init__, __repr__ and __eq__ for simple data-holding classes. Implementing __enter__ and __exit__ lets your class be used in a with block.",
        code: `from dataclasses import dataclass

@dataclass
class Order:
    order_id: str
    amount: float
    status: str = "PENDING"

class Extractor:
    def __init__(self, source: str):
        self.source = source
    def extract(self) -> list:
        raise NotImplementedError

class S3Extractor(Extractor):
    def extract(self) -> list:
        return [f"read from {self.source}"]

print(Order("A1", 25.0))        # Order(order_id='A1', amount=25.0, status='PENDING')
print(S3Extractor("s3://raw/orders").extract())`,
      },
      {
        heading: "Common Traps",
        content:
          "Mutable default arguments (def f(items=[])) are created once and shared between calls, so items from one call leak into the next. == compares values while is compares identity — use is only for None. A bare except also swallows KeyboardInterrupt (Ctrl+C can't stop the job) and real bugs (a typo looks like a bad record). Floats are approximate (0.1 + 0.2 != 0.3) — use decimal.Decimal for money. Without encoding=\"utf-8\", Python may use the machine's default encoding (cp1252 on many Windows setups), so a file with £ or é reads fine on one machine and garbled — or with a UnicodeDecodeError — on another.",
        code: `def add_item(item, items=[]):     # BUG: shared list
    items.append(item)
    return items
add_item("a"); print(add_item("b"))   # ['a', 'b']  — surprise!

def add_item_fixed(item, items=None):
    items = [] if items is None else items
    items.append(item)
    return items`,
      },
    ],
  },
  {
    slug: "data-structures",
    title: "Data Structures",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Choosing the right built-in structure makes data code both shorter and dramatically faster. Use case 1: Checking 1 million incoming IDs against a list of 100,000 known customers — a set makes each lookup instant, a list makes the job crawl. Use case 2: Grouping records by region into a dict of lists before writing one file per region. Use case 3: Turning a list of API records into a cleaned list of tuples in one comprehension. The GQ tests list, dict, set and tuple behaviour, comprehensions and mutability.",
      },
      {
        heading: "Lists",
        content:
          "Lists are ordered, mutable and allow duplicates. Index from 0, negative indexes count from the end, and slices [start:stop:step] exclude stop. append adds one item, extend adds many, insert adds at a position, pop removes by index and remove deletes the first matching value. sort() sorts in place and returns None; sorted() returns a new list.",
        code: `nums = [5, 3, 8, 1]
nums.append(9)          # [5, 3, 8, 1, 9]
print(nums[-1])         # 9
print(nums[1:3])        # [3, 8]   (stop is excluded)
print(nums[::-1])       # reversed copy

result = nums.sort()
print(result)           # None — sort() works in place
print(sorted(nums, reverse=True))   # new list: [9, 8, 5, 3, 1]`,
      },
      {
        heading: "Dictionaries",
        content:
          "dicts map unique, hashable keys to values with fast lookups, and keep insertion order (Python 3.7+). d[key] raises KeyError if the key is missing; d.get(key, default) doesn't. Iterate with .items() for key/value pairs. collections.defaultdict and Counter remove most manual \"if key not in dict\" code.",
        code: `from collections import defaultdict, Counter

stock = {"apple": 3, "pear": 0}
print(stock.get("kiwi", 0))     # 0 — no KeyError
# stock["kiwi"]                 # KeyError

for fruit, qty in stock.items():
    print(fruit, qty)

by_region = defaultdict(list)
for row in [{"region": "EU", "id": 1}, {"region": "US", "id": 2}, {"region": "EU", "id": 3}]:
    by_region[row["region"]].append(row["id"])
print(dict(by_region))          # {'EU': [1, 3], 'US': [2]}

print(Counter(["a", "b", "a"]).most_common(1))   # [('a', 2)]`,
      },
      {
        heading: "Sets and Tuples",
        content:
          "Sets are unordered collections of unique, hashable items with very fast membership tests, plus union (|), intersection (&) and difference (-). Tuples are ordered and immutable — good for fixed records and as dict keys or set members (lists can't be: they can change, so their hash could change after they're stored). A single-item tuple needs a trailing comma: (5,).",
        code: `known = {"c1", "c2", "c3"}
incoming = ["c2", "c9", "c3"]
new_ids = set(incoming) - known      # {'c9'}
print("c2" in known)                 # True — fast lookup

point = (10, 20)
x, y = point                         # tuple unpacking
# point[0] = 5                       # TypeError: tuples are immutable
print(type((5)), type((5,)))         # <class 'int'> <class 'tuple'>

locations = {("EU", "Lisbon"): 3}    # tuple as a dict key`,
      },
      {
        heading: "Comprehensions",
        content:
          "Comprehensions build collections in one readable expression: [expr for item in iterable if condition]. There are list, dict and set comprehensions. A generator expression uses parentheses and produces items lazily, which saves memory when you only iterate once (for example inside sum()).",
        code: `orders = [{"id": 1, "amount": 50}, {"id": 2, "amount": 0}, {"id": 3, "amount": 75}]

paid_ids = [o["id"] for o in orders if o["amount"] > 0]      # [1, 3]
by_id = {o["id"]: o["amount"] for o in orders}               # {1: 50, 2: 0, 3: 75}
unique_amounts = {o["amount"] for o in orders}               # set
total = sum(o["amount"] for o in orders)                     # generator: no list built`,
      },
      {
        heading: "Common Traps",
        content:
          "Assignment doesn't copy: b = a makes both names point to the same list. list.copy() is a shallow copy — nested lists are still shared (use copy.deepcopy). Modifying a list while iterating over it skips items — build a new list instead. [[0] * 3] * 3 creates three references to the same inner list. Checking membership in a large list (x in big_list) is slow because Python compares items one by one — convert it to a set first, which jumps straight to the answer.",
        code: `a = [1, 2]
b = a
b.append(3)
print(a)            # [1, 2, 3]  — same object

grid = [[0] * 3] * 3
grid[0][0] = 1
print(grid)         # [[1, 0, 0], [1, 0, 0], [1, 0, 0]] — shared rows
grid = [[0] * 3 for _ in range(3)]   # correct`,
      },
    ],
  },
  {
    slug: "functions-and-generators",
    title: "Functions & Generators",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Reusable functions keep pipeline code testable, generators let you process files far bigger than memory, and decorators add retries or logging without cluttering business logic. Use case 1: Streaming a 50 GB file line by line with a generator instead of loading it all. Use case 2: A @retry decorator that re-runs flaky API calls with backoff. Use case 3: Composing small transformation functions with map, filter and lambdas into a clean processing step. The GQ tests arguments, scope, generators/yield, decorators and functional patterns.",
      },
      {
        heading: "Defining Functions and Arguments",
        content:
          "Functions are defined with def and return None if they don't return anything. Parameters can have defaults, and callers can pass arguments by position or by name. *args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dict. Type hints document intent but aren't enforced at runtime — passing \"500\" where an int is hinted raises no error.",
        code: `def load(table: str, batch_size: int = 1000, *columns, **options) -> int:
    print(table, batch_size, columns, options)
    return batch_size

load("orders")                                  # orders 1000 () {}
load("orders", 500, "id", "amount", mode="append")
# orders 500 ('id', 'amount') {'mode': 'append'}
load(table="users", batch_size=50)              # keyword arguments`,
      },
      {
        heading: "Scope, Closures and Lambdas",
        content:
          "Variables assigned inside a function are local to it. A nested function can read variables from the enclosing function — a closure keeps them alive after the outer function returns. Assigning to an outer variable needs nonlocal (or global). A lambda is a small anonymous single-expression function, often used as a key or callback.",
        code: `def make_multiplier(factor):
    def multiply(x):
        return x * factor       # 'factor' captured from the enclosing scope
    return multiply

to_cents = make_multiplier(100)
print(to_cents(2.5))            # 250.0

rows = [{"name": "b", "n": 2}, {"name": "a", "n": 9}]
rows.sort(key=lambda r: r["n"], reverse=True)    # lambda as a sort key`,
      },
      {
        heading: "Generators and yield",
        content:
          "A function containing yield is a generator: calling it returns an iterator, and the body runs only as values are requested, pausing at each yield. It produces items one at a time instead of building a whole list, so memory stays flat regardless of data size. A generator can be iterated only once. Chaining generators builds lazy pipelines.",
        code: `def read_records(path):
    with open(path, encoding="utf-8") as f:
        for line in f:
            yield line.rstrip("\\n").split(",")    # one row at a time

def only_paid(records):
    for r in records:
        if r[2] == "PAID":
            yield r

def batches(items, size):
    batch = []
    for item in items:
        batch.append(item)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch

for chunk in batches(only_paid(read_records("orders.csv")), 500):
    write_to_s3(chunk)           # nothing is fully loaded into memory`,
      },
      {
        heading: "Decorators",
        content:
          "A decorator is a function that takes a function and returns a new function wrapping it, applied with @name above the definition. It's the standard way to add cross-cutting behaviour such as timing, logging, caching (functools.lru_cache) or retries. Use functools.wraps so the wrapped function keeps its name and docstring — otherwise logs, tracebacks and help() all show \"wrapper\".",
        code: `import functools, time

def retry(times=3, delay=1.0):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except ConnectionError:
                    if attempt == times:
                        raise
                    time.sleep(delay * attempt)    # simple backoff
        return wrapper
    return decorator

@retry(times=3)
def fetch_page(url):
    ...`,
      },
      {
        heading: "Functional Patterns and Common Traps",
        content:
          "map applies a function to every item, filter keeps items where a function is true, and functools.reduce folds items into one value — all lazy except reduce. Comprehensions are often clearer than map/filter with lambdas. Traps: a generator is exhausted after one pass (iterating again yields nothing), lambdas created in a loop all capture the loop variable's final value, and forgetting to call a generator's consumer (no for loop, no list()) means the code never runs.",
        code: `squares = map(lambda x: x * x, [1, 2, 3])
print(list(squares))    # [1, 4, 9]
print(list(squares))    # []  — already exhausted

funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])     # [2, 2, 2] — late binding
funcs = [lambda i=i: i for i in range(3)]
print([f() for f in funcs])     # [0, 1, 2]`,
      },
    ],
  },

  // ── SQL ─────────────────────────────────────────────────────────────────
  {
    slug: "sql-fundamentals",
    title: "SQL Fundamentals",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "SQL is how data engineers explore sources, build transformations and validate results — in Redshift, Athena, RDS and almost every other data system. Use case 1: Pulling yesterday's paid orders out of an RDS database to check a pipeline's input. Use case 2: Querying a data lake in S3 with Athena to find records with missing customer IDs. Use case 3: Writing the SELECT that defines a cleaned staging table. The GQ tests filtering, sorting, NULL handling, subqueries and the logical order of execution.",
      },
      {
        heading: "SELECT, WHERE and ORDER BY",
        content:
          "SELECT chooses columns (avoid SELECT * in production queries — it reads every column, which costs money in Athena (billed per data scanned) and slows column-based engines like Redshift). WHERE filters rows. ORDER BY sorts (ASC is the default), and LIMIT returns the first N rows. DISTINCT removes duplicate rows from the result. AND binds tighter than OR, so use parentheses.",
        code: `SELECT order_id, customer_id, amount
FROM orders
WHERE status = 'PAID'
  AND (region = 'EU' OR region = 'UK')     -- parentheses matter
  AND order_date >= DATE '2026-12-01'
ORDER BY amount DESC
LIMIT 10;

SELECT DISTINCT region FROM orders;`,
      },
      {
        heading: "Filtering Operators",
        content:
          "IN matches a list of values, BETWEEN is inclusive on both ends, and LIKE matches patterns (% = any number of characters, _ = exactly one). Comparisons and LIKE are case-sensitive in many engines (Redshift, PostgreSQL, Athena) — use LOWER() or ILIKE where supported.",
        code: `SELECT * FROM orders WHERE status IN ('PAID', 'SHIPPED');
SELECT * FROM orders WHERE amount BETWEEN 10 AND 100;     -- includes 10 and 100
SELECT * FROM customers WHERE email LIKE '%@gmail.com';
SELECT * FROM customers WHERE LOWER(name) LIKE 'ana%';`,
      },
      {
        heading: "NULL Handling",
        content:
          "NULL means unknown, and any comparison with NULL (=, <>, >) is unknown — not true — so the row is filtered out. Always use IS NULL / IS NOT NULL. COALESCE returns the first non-NULL value. NOT IN with a subquery that contains a NULL returns no rows at all — every customer_id <> NULL check is unknown, so no row passes — use NOT EXISTS instead.",
        code: `SELECT * FROM orders WHERE customer_id = NULL;     -- returns NOTHING
SELECT * FROM orders WHERE customer_id IS NULL;    -- correct

SELECT order_id, COALESCE(discount, 0) AS discount FROM orders;

-- If blocked_customers.customer_id contains a NULL, this returns zero rows:
SELECT * FROM orders WHERE customer_id NOT IN (SELECT customer_id FROM blocked_customers);
-- Safer:
SELECT * FROM orders o
WHERE NOT EXISTS (SELECT 1 FROM blocked_customers b WHERE b.customer_id = o.customer_id);`,
      },
      {
        heading: "Subqueries and CASE",
        content:
          "A subquery is a query inside another: in WHERE (with IN or EXISTS), in FROM (a derived table) or as a single value. A correlated subquery refers to the outer row. CASE adds conditional logic to produce derived columns. CTEs (WITH ... AS) name a subquery so complex logic reads top to bottom.",
        code: `-- Orders bigger than the average order
SELECT * FROM orders
WHERE amount > (SELECT AVG(amount) FROM orders);

WITH recent AS (
    SELECT * FROM orders WHERE order_date >= CURRENT_DATE - 7
)
SELECT order_id,
       CASE WHEN amount >= 500 THEN 'large'
            WHEN amount >= 100 THEN 'medium'
            ELSE 'small' END AS size_band
FROM recent;`,
      },
      {
        heading: "Logical Order of Execution and Common Traps",
        content:
          "A query is written SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY, but it's evaluated as FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT. That's why a column alias defined in SELECT usually can't be used in WHERE, but can be used in ORDER BY. Traps: = NULL, NOT IN with NULLs, BETWEEN on timestamps (BETWEEN '2026-12-01' AND '2026-12-07' misses most of the 7th — use >= and <), and relying on row order without ORDER BY (the engine may return rows in any order, and it can change between runs).",
        code: `SELECT amount * 1.2 AS gross FROM orders
WHERE gross > 100;          -- error in PostgreSQL, SQL Server, Athena and most engines:
                            -- alias not visible in WHERE (DuckDB and SQLite allow it, so it runs in this app's DuckDB runner)
-- Repeat the expression, or wrap the query in a CTE`,
      },
    ],
  },
  {
    slug: "joins",
    title: "Joins",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Real data is spread across tables — orders, customers, products — and joins put it back together. Picking the wrong join silently drops or duplicates rows, and on large datasets a careless join can be the most expensive step in a pipeline. Use case 1: Enriching orders with customer details for a report (INNER or LEFT JOIN). Use case 2: Finding customers who have never placed an order (LEFT JOIN + IS NULL). Use case 3: Comparing yesterday's and today's snapshots to find added, removed and changed records (FULL OUTER JOIN). The GQ tests join types, row counts and join performance on large tables.",
      },
      {
        heading: "INNER JOIN",
        content:
          "Returns only rows that have a match in both tables. Rows without a match on either side disappear — that's correct for \"orders with a known customer\", but it can silently hide data quality problems such as orders whose customer is missing.",
        code: `SELECT o.order_id, c.name, o.amount
FROM orders o
INNER JOIN customers c ON c.customer_id = o.customer_id;
-- Orders whose customer_id has no match are NOT returned`,
      },
      {
        heading: "LEFT, RIGHT and FULL OUTER JOIN",
        content:
          "LEFT JOIN keeps every row from the left table and fills the right side's columns with NULL where there's no match. RIGHT JOIN is the mirror image (usually rewritten as a LEFT JOIN for readability). FULL OUTER JOIN keeps unmatched rows from both sides. LEFT JOIN with WHERE right.key IS NULL is the classic way to find rows with no match (an anti-join).",
        code: `-- Every customer, with their orders if any
SELECT c.customer_id, c.name, o.order_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id;

-- Customers who have never ordered
SELECT c.customer_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;

-- Snapshot comparison: rows added, removed or present in both
SELECT COALESCE(t.id, y.id) AS id,
       CASE WHEN y.id IS NULL THEN 'added'
            WHEN t.id IS NULL THEN 'removed'
            ELSE 'both' END AS change
FROM today t
FULL OUTER JOIN yesterday y ON y.id = t.id;`,
      },
      {
        heading: "CROSS JOIN and Self-Joins",
        content:
          "CROSS JOIN returns every combination of rows (a Cartesian product): 1,000 × 1,000 rows = 1,000,000. It's useful for generating combinations, such as every store × every date for a calendar, but disastrous by accident — the result can be too big to finish, and every SUM over it is multiplied. A self-join joins a table to itself with two aliases — for example employees to their managers.",
        code: `-- Every store for every day (to fill gaps with zero sales)
SELECT s.store_id, d.date
FROM stores s
CROSS JOIN dim_date d
WHERE d.date BETWEEN DATE '2026-12-01' AND DATE '2026-12-07';

-- Self-join: employee and manager names
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.employee_id = e.manager_id;`,
      },
      {
        heading: "Row Multiplication, Filters and Performance",
        content:
          "If the join key isn't unique on one side, rows multiply: an order joined to a table with three rows for its customer appears three times, inflating SUMs. Check key uniqueness before joining. A filter on the right table in WHERE turns a LEFT JOIN back into an INNER JOIN — put it in the ON clause to keep unmatched rows. On large tables, join on matching data types (otherwise every row is converted before comparing), filter early (fewer rows to join and move), and in Redshift use distribution keys so joined rows sit on the same node (otherwise data is shuffled across the cluster).",
        code: `-- WRONG: the WHERE filter removes customers with no orders (acts like INNER JOIN)
SELECT c.name, o.order_id FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.status = 'PAID';

-- RIGHT: filter inside ON keeps every customer
SELECT c.name, o.order_id FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id AND o.status = 'PAID';`,
      },
      {
        heading: "Common Traps",
        content:
          "NULL never equals NULL, so rows with NULL join keys never match (even NULL to NULL). Forgetting a join condition creates an accidental cross join. Joining on a non-unique key and then summing double-counts. Joining a string key to an integer key forces a slow conversion or gives wrong matches. Always sanity-check row counts before and after a join.",
      },
    ],
  },
  {
    slug: "aggregation-and-grouping",
    title: "Aggregation & Grouping",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Most data products are summaries: revenue per day, orders per customer, top products per region. Aggregation and window functions are how those summaries are built. Use case 1: Daily revenue by region for a finance dashboard (GROUP BY). Use case 2: Customers with more than 5 orders this month (HAVING). Use case 3: Each customer's most recent order, or a running total of sales over time (window functions). The GQ tests aggregate functions, GROUP BY rules, WHERE vs HAVING and window functions for ranking.",
      },
      {
        heading: "Aggregate Functions",
        content:
          "COUNT, SUM, AVG, MIN and MAX collapse many rows into one value. COUNT(*) counts rows; COUNT(column) counts non-NULL values; COUNT(DISTINCT column) counts unique non-NULL values. All aggregates except COUNT(*) ignore NULLs — so AVG(discount) averages only the rows that have a discount (4 discounts of 10 among 10 orders average 10, not 4).",
        code: `SELECT COUNT(*)                  AS total_rows,
       COUNT(discount)           AS rows_with_discount,   -- NULLs ignored
       COUNT(DISTINCT customer_id) AS unique_customers,
       SUM(amount)               AS revenue,
       AVG(amount)               AS avg_order
FROM orders;`,
      },
      {
        heading: "GROUP BY",
        content:
          "GROUP BY produces one result row per distinct combination of the grouping columns. Every column in SELECT must either be in GROUP BY or be inside an aggregate function. NULL values are grouped together into one group.",
        code: `SELECT region, order_date, SUM(amount) AS revenue, COUNT(*) AS orders
FROM orders
GROUP BY region, order_date
ORDER BY order_date, revenue DESC;

-- Error in standard SQL: customer_name is neither grouped nor aggregated
-- SELECT region, customer_name, SUM(amount) FROM orders GROUP BY region;`,
      },
      {
        heading: "WHERE vs HAVING",
        content:
          "WHERE filters individual rows before grouping and can't use aggregates. HAVING filters groups after aggregation and is where conditions like SUM(...) > 1000 go. Filtering as much as possible in WHERE is also faster, because fewer rows are grouped.",
        code: `SELECT customer_id, COUNT(*) AS order_count, SUM(amount) AS spent
FROM orders
WHERE order_date >= DATE '2026-12-01'      -- row filter, before grouping
GROUP BY customer_id
HAVING COUNT(*) > 5;                        -- group filter, after aggregation`,
      },
      {
        heading: "Window Functions: Ranking and Running Totals",
        content:
          "Window functions calculate across related rows without collapsing them — every row is kept. OVER (PARTITION BY ... ORDER BY ...) defines the window. ROW_NUMBER gives unique sequential numbers, RANK leaves gaps after ties (1, 1, 3) and DENSE_RANK doesn't (1, 1, 2). SUM() OVER (ORDER BY ...) gives running totals, and LAG/LEAD read the previous or next row.",
        code: `-- Each customer's most recent order
SELECT * FROM (
    SELECT o.*,
           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn
    FROM orders o
) t
WHERE rn = 1;

-- Running total and day-over-day change
SELECT order_date,
       daily_revenue,
       SUM(daily_revenue) OVER (ORDER BY order_date) AS running_total,
       daily_revenue - LAG(daily_revenue) OVER (ORDER BY order_date) AS change_vs_prev
FROM daily_sales;

-- Top 3 products per region
SELECT * FROM (
    SELECT region, product_id, revenue,
           DENSE_RANK() OVER (PARTITION BY region ORDER BY revenue DESC) AS rnk
    FROM product_sales
) t WHERE rnk <= 3;`,
      },
      {
        heading: "Common Traps",
        content:
          "Using an aggregate in WHERE (WHERE SUM(amount) > 100) is an error — use HAVING. Window functions can't be used directly in WHERE either; wrap them in a subquery or CTE as shown above. AVG ignores NULLs, which may or may not be what the business means — if NULL means \"no discount\", use AVG(COALESCE(discount, 0)). COUNT(column) silently skips NULLs. Choosing RANK when you need exactly one row per group returns several rows on ties — use ROW_NUMBER.",
      },
    ],
  },

  // ── AWS Services ────────────────────────────────────────────────────────
  {
    slug: "iam-and-security",
    title: "IAM & Security",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Every AWS data pipeline is a chain of services calling each other — Glue reading S3, Lambda writing to Redshift, Step Functions starting jobs. IAM controls every one of those calls, and encryption protects the data along the way. Use case 1: Giving a Glue job a role that can read one raw bucket and write one curated bucket — nothing else. Use case 2: Encrypting a data lake bucket with a KMS key so data is unreadable without both S3 and KMS permissions. Use case 3: Debugging an AccessDenied error by reading the policies involved. The GQ tests roles vs users, policy evaluation, least privilege and encryption at rest and in transit.",
      },
      {
        heading: "Users, Groups, Roles and Policies",
        content:
          "An IAM user is a long-term identity for a person or legacy app (with passwords or access keys). A group holds users so permissions can be managed together. A role is an identity with no long-term credentials — services and people assume it and receive temporary credentials. AWS services (Glue, Lambda, EC2, ECS) should always use roles, never access keys stored in code — keys in code end up in Git and logs and work until someone deletes them, while a role's credentials expire on their own. Permissions come from JSON policies attached to identities or resources.",
      },
      {
        heading: "Policy Structure and Evaluation",
        content:
          "A policy statement has an Effect (Allow or Deny), Actions (s3:GetObject), Resources (ARNs) and optional Conditions. Everything is denied by default; an explicit Allow grants access; an explicit Deny always wins over any Allow. Identity-based policies attach to users/roles; resource-based policies (such as S3 bucket policies) attach to the resource and can grant access across accounts. A role also has a trust policy that says who may assume it.",
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::acme-raw/orders/*"
    },
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject"],
      "Resource": "arn:aws:s3:::acme-curated/orders/*"
    },
    {
      "Effect": "Allow",
      "Action": ["s3:ListBucket"],
      "Resource": ["arn:aws:s3:::acme-raw", "arn:aws:s3:::acme-curated"]
    }
  ]
}`,
      },
      {
        heading: "Least Privilege",
        content:
          "Grant only the actions and resources a job actually needs, not s3:* on *. Note that bucket-level actions (s3:ListBucket) use the bucket ARN, while object actions (s3:GetObject) use bucket/key ARNs. Use separate roles per pipeline so a compromised job can't touch everything, and use tools such as IAM Access Analyzer and last-accessed data to trim unused permissions.",
      },
      {
        heading: "Encryption at Rest and in Transit",
        content:
          "At rest: S3 encrypts new objects by default with SSE-S3; SSE-KMS uses a KMS key you control, adds an audit trail in CloudTrail and requires kms:Decrypt permission to read. Redshift, RDS, DynamoDB and EBS all support KMS encryption. In transit: use TLS (HTTPS endpoints) and enforce it, for example with a bucket policy that denies requests where aws:SecureTransport is false. Store credentials in Secrets Manager or Parameter Store, not in code or environment files, which get copied into Git, logs and images where anyone with access can read them.",
        code: `{
  "Effect": "Deny",
  "Principal": "*",
  "Action": "s3:*",
  "Resource": ["arn:aws:s3:::acme-curated", "arn:aws:s3:::acme-curated/*"],
  "Condition": { "Bool": { "aws:SecureTransport": "false" } }
}`,
      },
      {
        heading: "Securing Pipelines and Common Traps",
        content:
          "Use VPC endpoints so traffic to S3 and other services doesn't cross the public internet, enable CloudTrail for auditing, and use Lake Formation for fine-grained table and column permissions on the lake. Traps: hard-coding access keys in scripts or Git; forgetting kms:Decrypt so a role can list objects but not read them; an explicit Deny in a bucket policy or SCP overriding your Allow; and granting s3:ListBucket on bucket/* instead of the bucket ARN.",
      },
    ],
  },
  {
    slug: "compute-services",
    title: "Compute Services",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "AWS offers several ways to run data processing code, and the right choice depends on how long the job runs, how much data it handles and how much you want to manage. Use case 1: A small transformation triggered each time a file lands in S3 — Lambda. Use case 2: A containerised ingestion service that runs for hours — ECS on Fargate. Use case 3: A nightly Spark job over 5 TB of data — EMR (or Glue). The GQ asks you to pick the right service for a workload and to understand cost trade-offs.",
      },
      {
        heading: "AWS Lambda",
        content:
          "Lambda runs a function in response to an event (S3 upload, SQS message, EventBridge schedule, API call) with no servers to manage, billed per request and per millisecond of run time. Limits shape what it's good for: a maximum of 15 minutes per invocation, up to 10 GB of memory (CPU scales with memory) and limited temporary /tmp storage (512 MB by default, up to 10 GB). Great for short, event-driven tasks; wrong for long or heavy processing.",
        code: `import boto3, csv, io

s3 = boto3.client("s3")

def handler(event, context):
    record = event["Records"][0]["s3"]
    bucket, key = record["bucket"]["name"], record["object"]["key"]
    body = s3.get_object(Bucket=bucket, Key=key)["Body"].read().decode("utf-8")
    reader = csv.DictReader(io.StringIO(body))
    rows = [r for r in reader if r["status"] == "PAID"]
    out = io.StringIO()
    writer = csv.DictWriter(out, fieldnames=reader.fieldnames)
    writer.writeheader(); writer.writerows(rows)  # same columns, only PAID rows
    s3.put_object(Bucket="acme-curated", Key=f"paid/{key}", Body=out.getvalue())
    return {"rows": len(rows)}`,
      },
      {
        heading: "Amazon EC2",
        content:
          "EC2 gives you virtual machines with full control of the OS. Instance families target different needs: general purpose (m), compute optimised (c), memory optimised (r) for in-memory processing, and storage optimised (i/d). Pricing options: On-Demand (flexible), Reserved Instances/Savings Plans (cheaper for steady use), and Spot (up to ~90% cheaper, but AWS can reclaim the instance with a two-minute warning — good for fault-tolerant batch work). You manage patching and scaling yourself.",
      },
      {
        heading: "Amazon ECS and Fargate",
        content:
          "ECS runs Docker containers. With the Fargate launch type you don't manage servers at all — you specify CPU and memory per task and pay for what tasks use. Containers suit long-running ingestion services, custom tools with specific dependencies, and jobs that exceed Lambda's 15-minute limit. Tasks can be triggered on a schedule by EventBridge or started by Step Functions.",
      },
      {
        heading: "Amazon EMR",
        content:
          "EMR runs big-data frameworks — Apache Spark, Hive, Presto/Trino, Hadoop — on a cluster of EC2 instances (or EMR Serverless, which removes cluster management). It's built for large-scale distributed processing of terabytes. Use transient clusters that start, run a job and terminate, and use Spot for task nodes to cut costs. AWS Glue is the serverless alternative for Spark ETL with less tuning control.",
        code: `aws emr create-cluster --name nightly-etl --release-label emr-7.1.0 \\
  --applications Name=Spark --instance-type m5.xlarge --instance-count 5 \\
  --use-default-roles --auto-terminate \\
  --steps Type=Spark,Name=transform,Args=[s3://acme-code/transform.py]`,
      },
      {
        heading: "Choosing a Service and Common Traps",
        content:
          "Short (under 15 minutes), event-driven, small data → Lambda. Long-running or containerised, moderate data → ECS/Fargate. Distributed processing of large data → EMR or Glue. Full control or special hardware → EC2. Traps: forcing big jobs into Lambda and hitting the timeout, leaving EMR clusters running idle, running Spot instances for work that can't tolerate interruption, and paying for large always-on EC2 instances for jobs that run an hour a day.",
      },
    ],
  },
  {
    slug: "storage-services",
    title: "Storage Services",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Storage is the foundation of every AWS data platform, and the choices you make about layout, storage class and lifecycle drive both query speed and the monthly bill. Use case 1: An S3 data lake partitioned by date so Athena scans only the days a query needs. Use case 2: A lifecycle policy that moves raw files to Glacier after 90 days and deletes them after 7 years. Use case 3: Choosing EBS vs EFS for a processing server that needs fast local disk or a shared file system. The GQ tests S3 storage classes, lifecycle policies and when to use S3, EBS or EFS.",
      },
      {
        heading: "Amazon S3",
        content:
          "S3 is object storage: objects (files up to 5 TB) live in buckets and are addressed by a key. It's effectively unlimited, highly durable (11 nines) and the standard storage layer for data lakes. Keys look like paths but there are no real folders — prefixes such as raw/orders/ingest_date=2026-12-07/ organise data and let engines like Athena, Glue and Spark prune partitions. S3 now offers strong read-after-write consistency.",
        code: `s3://acme-lake/raw/orders/ingest_date=2026-12-07/part-0001.json
s3://acme-lake/curated/orders/order_date=2026-12-07/part-0001.parquet

aws s3 cp orders.parquet s3://acme-lake/curated/orders/order_date=2026-12-07/
aws s3 ls s3://acme-lake/curated/orders/ --recursive --summarize`,
      },
      {
        heading: "Storage Classes",
        content:
          "S3 Standard — frequently accessed data. S3 Intelligent-Tiering — moves objects between tiers automatically when access patterns are unknown. S3 Standard-IA and One Zone-IA — infrequently accessed but needed quickly (cheaper storage, retrieval fee). S3 Glacier Instant Retrieval, Flexible Retrieval and Deep Archive — archives that are progressively cheaper with slower retrieval (milliseconds, minutes to hours, and up to 48 hours). IA and Glacier classes have minimum storage durations (30 days for IA, 90–180 for Glacier), so moving short-lived files there can cost more — you're billed for the minimum even if you delete sooner.",
      },
      {
        heading: "Lifecycle Policies and Versioning",
        content:
          "Lifecycle rules transition objects to cheaper classes after a number of days and expire (delete) them when they're no longer needed, per prefix or tag. Versioning keeps previous versions of overwritten or deleted objects, protecting against accidents — pair it with a rule that expires old versions so costs don't grow forever.",
        code: `{
  "Rules": [{
    "ID": "raw-orders-retention",
    "Filter": { "Prefix": "raw/orders/" },
    "Status": "Enabled",
    "Transitions": [
      { "Days": 30,  "StorageClass": "STANDARD_IA" },
      { "Days": 90,  "StorageClass": "GLACIER" }
    ],
    "Expiration": { "Days": 2555 },
    "NoncurrentVersionExpiration": { "NoncurrentDays": 30 }
  }]
}`,
      },
      {
        heading: "EBS and EFS",
        content:
          "EBS is block storage — a virtual disk attached to one EC2 instance in one Availability Zone (gp3 for general use, io2 for high IOPS). Use it for an instance's boot disk, databases on EC2 and fast scratch space; snapshots back it up to S3. EFS is a managed network file system (NFS) that many instances (and Lambda/ECS) can mount at once across AZs and that grows automatically — use it when several servers need the same files. For data lakes and analytics, S3 is almost always the right choice.",
      },
      {
        heading: "Access Patterns and Common Traps",
        content:
          "Store analytics data as compressed columnar files (Parquet) in partitioned prefixes, and aim for files of roughly 128 MB–1 GB — thousands of tiny files make every query slow. Block public access at the account level, so one mistaken bucket policy can't expose data to the whole internet. Traps: partitioning by a high-cardinality column (one prefix per customer), lifecycle-moving objects that are read daily into Glacier (each read then pays a retrieval fee and may wait minutes or hours), keeping unlimited old versions with versioning on, and choosing EBS for data that several machines need to share (use EFS or S3).",
      },
    ],
  },
];
