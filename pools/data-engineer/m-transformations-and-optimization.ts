import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "How M Queries Are Built";
const B = "Query Folding";
const C = "Keeping Folding Alive";
const D = "Parameters and Custom Functions";
const E = "Error Handling and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "m-transformations-and-optimization",
  idPrefix: "de.m",
  questions: [
    q(A, "What language does Power Query use?", ["DAX (Data Analysis Expressions)", "M (Power Query Formula Language)", "T-SQL (Transact-SQL dialect)", "Python (via a scripting step)"], 1, "Each applied step is M code."),
    q(A, "What is an applied step?", ["A visual that shows the result of a query step", "One transformation in a query, recorded as an M expression", "A relationship created between two loaded queries", "A measure calculated after the query has loaded"], 1, "Shown in the Applied Steps pane."),
    q(A, "What structure does a typical M query use?", ["SELECT ... FROM, with each step as a subquery", "let ... in, where each step references the previous one", "if ... then ... else, with steps as branches", "function main(), with each step as a statement"], 1, "The in clause returns the final step."),
    q(A, "What does this query return?", ["Source", "Filtered", "Both", "An error"], 1, "The in clause names the result.", `let
    Source = Sql.Database("srv", "db"),
    Sales = Source{[Schema = "dbo", Item = "Sales"]}[Data],
    Filtered = Table.SelectRows(Sales, each [Amount] > 0)
in
    Filtered`),
    q(A, "What does each [Amount] > 0 mean in Table.SelectRows?", ["A loop variable declaration for the rows", "Shorthand for (_) => _[Amount] > 0 applied to each row", "A rename of the Amount column for the filter", "A join condition matching Amount to another table"], 1, "each defines a row function."),
    q(A, "Is M case-sensitive?", ["No — M ignores case in names and functions", "Yes — Table.SelectRows and table.selectrows differ", "Only for text values, not for function names", "Only in Desktop, not in Power Query Online"], 1, "Function and column names are case-sensitive."),
    q(A, "Where can you see and edit the M of a whole query?", ["Model view", "The Advanced Editor", "Report view", "Performance Analyzer"], 1, "Home → Advanced Editor."),
    q(A, "What is the difference between Merge and Append queries?", ["They're the same operation with different names", "Merge joins tables on keys (adds columns); Append stacks rows", "Append joins tables on keys; Merge stacks rows", "Merge stacks rows; Append adds calculated columns"], 1, "Like JOIN vs UNION ALL."),
    q(A, "Why set data types explicitly in Power Query?", ["It's only a style convention that keeps queries readable", "Types affect sorting, calculations, relationships and compression", "Power BI refuses to load any column that has no type set", "Types control the colours and formats used in visuals"], 1, "Avoid 'any' types."),
    q(A, "What does Unpivot Columns do?", ["Deletes the selected columns from the table", "Turns columns (e.g. Jan, Feb, Mar) into attribute/value rows", "Creates a pivot table from attribute/value rows", "Sorts the columns by name before loading"], 1, "Great for wide spreadsheets."),

    q(B, "What is query folding?", ["Compressing source files before they're loaded into Power BI Desktop", "Translating steps into a native source query so the source does the work", "Folding several visuals into one container to save report page space", "Hiding applied steps that have already run once so refreshes skip them"], 1, "Less data moved, faster refresh."),
    q(B, "Why does query folding matter?", ["It doesn't — every step runs locally in the mashup engine either way", "Filtering and aggregation run at the source, cutting data moved and refresh time", "It improves visual formatting, themes and colours across the whole report", "DAX measures only work on queries that fold, so models fail without it"], 1, "Big performance win."),
    q(B, "How can you check whether a step folds?", ["You can't — folding is hidden from the user", "Right-click the step → View Native Query (or check indicators)", "Open Model view and check the relationship lines", "Publish it and check the refresh history page"], 1, "Greyed out often means no folding."),
    q(B, "Which sources typically support folding?", ["CSV files on a shared drive", "Relational databases like SQL Server", "Excel workbooks in SharePoint", "JSON files from a web API"], 1, "Files can't run queries."),
    q(B, "Which step usually folds to SQL?", ["Adding an index column", "Filtering rows and removing columns", "Calling a custom M function per row", "Table.Buffer"], 1, "Becomes WHERE and SELECT."),
    q(B, "Is incremental refresh dependent on folding?", ["No — incremental refresh works the same without folding", "Yes — the date filter should fold so only the needed rows are queried", "Only in Desktop; the service ignores folding for refreshes", "Only for file sources like CSV, not for databases"], 1, "Otherwise it re-reads everything."),
    q(B, "Does a native SQL query typed into the source connector fold further steps?", ["Always — every later step is merged into the typed SQL statement", "Often not — later steps may not fold (unless EnableFolding is used)", "Yes, always, as long as the typed SQL is valid for the source", "Only filter steps fold on top of it; other step types never fold"], 1, "Prefer navigating to tables."),
    q(B, "What do the step folding indicators in Power Query Online show?", ["Errors raised in each step during refresh", "Whether each step folds, doesn't fold, or might fold", "Row counts returned by each step", "Timings for each step's execution"], 1, "Helps find the first non-folding step."),

    q(C, "Where should filters and column removal go in a query?", ["At the end, after all other transformations", "As early as possible, before steps that break folding", "In DAX measures, after the data has loaded", "Anywhere — the order of steps never matters"], 1, "Keep folding steps first."),
    q(C, "What usually happens to folding after a step that can't fold?", ["Folding resumes with the next step that supports it", "Every later step runs locally in the mashup engine", "The query fails until the step is removed", "Nothing — folding isn't affected by step order"], 1, "Order matters."),
    q(C, "Which step commonly breaks folding?", ["Filtering rows on a simple column value", "Adding an index column or certain custom functions", "Removing unused columns early in the query", "Renaming columns to friendlier display names"], 1, "Move them later."),
    q(C, "Why avoid changing types on huge text columns early when it doesn't fold?", ["It's fine — type changes always fold to the source", "It can force all rows to be pulled locally before filtering", "Types don't matter for text columns in Power Query", "It speeds things up because text compresses better"], 1, "Filter first."),
    q(C, "Merging two tables from the same SQL database — does it fold?", ["Never", "Usually, into a SQL JOIN", "Only append", "Only with Table.Buffer"], 1, "Different sources won't fold together."),
    q(C, "Merging a SQL table with an Excel file — does it fold?", ["Yes — Power Query pushes the Excel data into SQL", "No — the sources differ, so the join runs locally", "Partially, always folding the Excel side of the join", "Only the filters fold; the join is always local"], 1, "Cross-source joins happen in the engine."),
    q(C, "What's a good alternative when a complex transformation won't fold?", ["Give up and load the whole table into the model", "Push it to a database view or upstream ETL", "Split it into more steps until it folds", "Rewrite it as DAX calculated columns"], 1, "Let the source do heavy work."),
    q(C, "What does Table.Buffer do?", ["Forces the query to fold to the source database", "Loads a table into memory, stopping folding but avoiding repeat evaluation", "Deletes data that has already been processed by earlier steps", "Sorts the table so that later merges run faster"], 1, "Use deliberately."),

    q(D, "Why use parameters in Power Query?", ["Power BI requires a parameter in every query", "Reuse values like server names or dates, and switch environments", "They make DAX measures calculate noticeably faster", "They encrypt connection details for security"], 1, "e.g. a ServerName parameter."),
    q(D, "Which parameters are required for incremental refresh?", ["Start and End (Date)", "RangeStart and RangeEnd (DateTime)", "MinDate and MaxDate (DateTime)", "From and To (DateTimeZone)"], 1, "Exact names and type matter."),
    q(D, "What is a custom function in M?", ["A DAX measure saved so it can be reused across reports", "A reusable query that takes inputs, e.g. (fileName) => ...", "A custom visual imported into the report from AppSource", "A relationship defined in M instead of in Model view"], 1, "Invoke it per row or file."),
    q(D, "What does this define?", ["A table with an amount column and a tax column", "A function that adds tax to an amount", "A parameter holding the current tax rate", "An error, because functions need a name"], 1, "M functions use the => syntax.", `(amount as number) as number => amount * 1.2`),
    q(D, "What's the classic use of a custom function with a folder source?", ["Building visuals for each file in the folder", "Applying the same transformation to every file before combining", "Securing each file in the folder with its own credentials", "Creating relationships between the files in the folder"], 1, "Combine Files does this automatically."),
    q(D, "Why can invoking a custom function per row be slow on a database source?", ["It isn't — custom functions always fold into a single query", "It often breaks folding and may run many separate queries", "M is always slow, whatever source the function reads from", "It caches every result in memory until the refresh fails"], 1, "Prefer set-based steps."),
    q(D, "How do parameters help with dev/test/prod in Power BI deployment pipelines?", ["They don't — each stage needs its own query copy", "Parameter values can be changed per stage without editing queries", "They create the workspaces for each stage automatically", "They copy the data between stages when deploying"], 1, "Deployment rules."),
    q(D, "What type should RangeStart and RangeEnd be?", ["Text", "Date/Time", "Date", "Number"], 1, "DateTime, even if the column is a date."),

    q(E, "What does try ... otherwise do in M?", ["Retries the query a set number of times", "Returns a fallback value if an expression errors", "Logs each error to a table for review", "Deletes rows where any column has an error"], 1, "e.g. try Number.From([x]) otherwise null."),
    q(E, "Why might Remove Errors be risky?", ["It's slow, since it scans every column twice", "It silently drops rows, hiding data quality problems", "It's required before loading, so it can't be skipped", "It always breaks folding on every source"], 1, "Investigate or route errors."),
    q(E, "A query breaks when a source column is renamed. Why?", ["A bug in Power Query's column tracking", "Steps reference columns by name (e.g. in Changed Type)", "Query folding stops when a column is renamed", "DAX measures lock the source column names"], 1, "Brittle steps; handle schema changes."),
    q(E, "Why disable load on staging queries?", ["It hides sensitive staging data from the report's end users", "They're only used by other queries and shouldn't use model memory", "Power BI requires it before any two queries can be merged together", "It lets the staging queries fold to the source more reliably"], 1, "Untick Enable load."),
    q(E, "What's a common cause of a 'Formula.Firewall' error?", ["Expired or incorrect credentials for one of the sources", "Combining data from sources with different privacy levels in one query", "Too many rows being returned by a single query step", "A missing DAX measure that the query depends on"], 1, "Restructure queries or set privacy levels."),
    q(E, "Why do date values sometimes load wrong from CSVs?", ["A bug in Power Query's CSV connector", "The conversion locale differs from the file's date format", "Query folding converting dates on the server", "DAX reformatting the dates after loading"], 1, "Use Change Type with Locale."),
    q(E, "Why should you avoid many 'Changed Type' steps scattered through a query?", ["It's a style rule that keeps queries tidy", "Each adds work and can break folding; set types once deliberately", "Power BI requires a Changed Type step after each transformation", "They're free, since type changes never cost refresh time"], 1, "Tidy queries refresh faster."),
    q(E, "A refresh pulls 50 million rows but only the last year is needed. Best fix?", ["Add more RAM to the gateway machine so the refresh copes", "Filter by date early so it folds (or use incremental refresh)", "Filter the rows in a DAX measure after the data has loaded", "Hide the older rows in each report visual with a filter"], 1, "Reduce data at the source."),
    q(E, "What does 'Keep Rows → Keep Top Rows' fold to on SQL?", ["Nothing, since keeping rows never folds", "A TOP / LIMIT clause", "A JOIN against a numbers table", "A GROUP BY on the key column"], 1, "Folds on most databases."),
    q(E, "Why might a dataflow be used instead of repeating Power Query logic in many reports?", ["Power BI requires a dataflow for each report", "Centralise and reuse transformations in the service", "Dataflows make DAX measures calculate faster", "They only add security, not any reuse"], 1, "One place to maintain."),
    q(E, "Group By in Power Query on a SQL source usually folds to...", ["ORDER BY", "GROUP BY", "JOIN", "Nothing"], 1, "Aggregations push down."),
    q(E, "Where should complex business logic ideally live?", ["Copied into every report that needs it", "Upstream (warehouse/views) or in shared dataflows/semantic models", "In visual-level filters and calculations on each page", "In tooltips, so it's only computed when needed"], 1, "Single source of truth."),
    q(A, "What does Promote Headers do?", ["Sorts the table by its first column", "Uses the first row as column names", "Removes the first row of the table", "Adds a new row of generic headers"], 1, "Common with CSV and Excel files."),
    q(B, "Does a step that folds still run in Power Query's engine?", ["Yes, fully, after the source returns the data", "No — the source executes it as part of the native query", "Only in Desktop; the service runs it locally", "Only for file sources, which can't fold"], 1, "The source returns already-filtered data."),
    q(C, "Removing columns early in a non-folding source (like CSV) still helps because...", ["It doesn't — only folding sources benefit", "Less data flows through every later step", "It enables folding on the CSV source", "It's required before any other step can run"], 1, "Trim early regardless."),
    q(D, "How do you call a custom function for every row of a table?", ["A DAX measure using SUMX", "Add Column → Invoke Custom Function", "Model view → New column", "A slicer bound to the function"], 1, "Creates a new column with each result."),
  ],
};
