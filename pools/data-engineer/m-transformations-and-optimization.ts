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
    q(A, "What language does Power Query use?", ["DAX", "M (Power Query Formula Language)", "SQL", "Python"], 1, "Each applied step is M code."),
    q(A, "What is an applied step?", ["A visual", "One transformation in a query, recorded as an M expression", "A relationship", "A measure"], 1, "Shown in the Applied Steps pane."),
    q(A, "What structure does a typical M query use?", ["SELECT ... FROM", "let ... in, where each step references the previous one", "if ... then", "function main()"], 1, "The in clause returns the final step."),
    q(A, "What does this query return?", ["Source", "Filtered", "Both", "An error"], 1, "The in clause names the result.", `let
    Source = Sql.Database("srv", "db"),
    Sales = Source{[Schema = "dbo", Item = "Sales"]}[Data],
    Filtered = Table.SelectRows(Sales, each [Amount] > 0)
in
    Filtered`),
    q(A, "What does each [Amount] > 0 mean in Table.SelectRows?", ["A loop variable declaration", "Shorthand for a function (_) => _[Amount] > 0 applied to each row", "A column rename", "A join"], 1, "each defines a row function."),
    q(A, "Is M case-sensitive?", ["No", "Yes — Table.SelectRows and table.selectrows differ", "Only for text values", "Only in Desktop"], 1, "Function and column names are case-sensitive."),
    q(A, "Where can you see and edit the M of a whole query?", ["Model view", "The Advanced Editor", "Report view", "Performance Analyzer"], 1, "Home → Advanced Editor."),
    q(A, "What is the difference between Merge and Append queries?", ["Same", "Merge joins tables on keys (adds columns); Append stacks rows", "Append joins", "Merge stacks rows"], 1, "Like JOIN vs UNION ALL."),
    q(A, "Why set data types explicitly in Power Query?", ["Style", "Correct types affect sorting, calculations, relationships and compression", "Required to load", "For colours"], 1, "Avoid 'any' types."),
    q(A, "What does Unpivot Columns do?", ["Deletes columns", "Turns columns (e.g. Jan, Feb, Mar) into attribute/value rows", "Creates a pivot", "Sorts"], 1, "Great for wide spreadsheets."),

    q(B, "What is query folding?", ["Compressing files", "Translating Power Query steps into a native source query (e.g. SQL) so the source does the work", "Folding visuals", "Hiding steps"], 1, "Less data moved, faster refresh."),
    q(B, "Why does query folding matter?", ["It doesn't", "Filtering and aggregation happen at the source, reducing data transferred and refresh time", "Better colours", "Required for DAX"], 1, "Big performance win."),
    q(B, "How can you check whether a step folds?", ["You can't", "Right-click the step → View Native Query (or check folding indicators)", "Model view", "Publish it"], 1, "Greyed out often means no folding."),
    q(B, "Which sources typically support folding?", ["CSV files", "Relational databases like SQL Server", "Excel files", "JSON files"], 1, "Files can't run queries."),
    q(B, "Which step usually folds to SQL?", ["Adding an index column", "Filtering rows and removing columns", "Calling a custom M function per row", "Table.Buffer"], 1, "Becomes WHERE and SELECT."),
    q(B, "Is incremental refresh dependent on folding?", ["No", "Yes — the date filter should fold so only the needed partition's rows are queried", "Only in Desktop", "Only for files"], 1, "Otherwise it re-reads everything."),
    q(B, "Does a native SQL query typed into the source connector fold further steps?", ["Always", "Often not — later steps may not fold (unless EnableFolding is used)", "Yes always", "Only filters"], 1, "Prefer navigating to tables."),
    q(B, "What do the step folding indicators in Power Query Online show?", ["Errors", "Whether each step folds, doesn't fold, or might fold", "Row counts", "Timings"], 1, "Helps find the first non-folding step."),

    q(C, "Where should filters and column removal go in a query?", ["At the end", "As early as possible, before steps that break folding", "In DAX", "Anywhere"], 1, "Keep folding steps first."),
    q(C, "What usually happens to folding after a step that can't fold?", ["Folding resumes", "Every later step runs locally in the mashup engine", "The query fails", "Nothing"], 1, "Order matters."),
    q(C, "Which step commonly breaks folding?", ["Filter rows", "Adding an index column or using certain custom functions", "Remove columns", "Rename columns"], 1, "Move them later."),
    q(C, "Why avoid changing types on huge text columns early when it doesn't fold?", ["It's fine", "It can force all rows to be pulled locally before filtering", "Types don't matter", "It speeds things up"], 1, "Filter first."),
    q(C, "Merging two tables from the same SQL database — does it fold?", ["Never", "Usually, into a SQL JOIN", "Only append", "Only with Table.Buffer"], 1, "Different sources won't fold together."),
    q(C, "Merging a SQL table with an Excel file — does it fold?", ["Yes", "No — the sources are different, so the join runs locally", "Partially always", "Only filters"], 1, "Cross-source joins happen in the engine."),
    q(C, "What's a good alternative when a complex transformation won't fold?", ["Give up", "Push it to a database view or upstream ETL", "Use more steps", "Use DAX columns"], 1, "Let the source do heavy work."),
    q(C, "What does Table.Buffer do?", ["Folds the query", "Loads a table into memory, which stops folding but can avoid repeated evaluation", "Deletes data", "Sorts"], 1, "Use deliberately."),

    q(D, "Why use parameters in Power Query?", ["Required", "Reuse values like server names or dates, and switch environments easily", "Faster DAX", "Security"], 1, "e.g. a ServerName parameter."),
    q(D, "Which parameters are required for incremental refresh?", ["Start and End", "RangeStart and RangeEnd (DateTime)", "MinDate and MaxDate", "From and To"], 1, "Exact names and type matter."),
    q(D, "What is a custom function in M?", ["A DAX measure", "A reusable query that takes inputs, e.g. (fileName) => ...", "A visual", "A relationship"], 1, "Invoke it per row or file."),
    q(D, "What does this define?", ["A table", "A function that adds tax to an amount", "A parameter", "An error"], 1, "M functions use the => syntax.", `(amount as number) as number => amount * 1.2`),
    q(D, "What's the classic use of a custom function with a folder source?", ["Visuals", "Applying the same transformation to every file in a folder before combining", "Security", "Relationships"], 1, "Combine Files does this automatically."),
    q(D, "Why can invoking a custom function per row be slow on a database source?", ["It isn't", "It often breaks folding and may run many separate queries", "M is slow always", "It caches"], 1, "Prefer set-based steps."),
    q(D, "How do parameters help with dev/test/prod in Power BI deployment pipelines?", ["They don't", "Parameter values can be changed per stage without editing queries", "They create workspaces", "They copy data"], 1, "Deployment rules."),
    q(D, "What type should RangeStart and RangeEnd be?", ["Text", "Date/Time", "Date", "Number"], 1, "DateTime, even if the column is a date."),

    q(E, "What does try ... otherwise do in M?", ["Retries a query", "Returns a fallback value if an expression errors", "Logs errors", "Deletes rows"], 1, "e.g. try Number.From([x]) otherwise null."),
    q(E, "Why might Remove Errors be risky?", ["It's slow", "It silently drops rows, hiding data quality problems", "It's required", "It breaks folding always"], 1, "Investigate or route errors."),
    q(E, "A query breaks when a source column is renamed. Why?", ["Bug", "Steps reference columns by name (e.g. in Changed Type)", "Folding", "DAX"], 1, "Brittle steps; handle schema changes."),
    q(E, "Why disable load on staging queries?", ["Security", "They're only used by other queries and shouldn't take up model memory", "Required", "To fold"], 1, "Untick Enable load."),
    q(E, "What's a common cause of a 'Formula.Firewall' error?", ["Bad credentials", "Combining data from sources with different privacy levels in one query", "Too many rows", "Missing DAX"], 1, "Restructure queries or set privacy levels."),
    q(E, "Why do date values sometimes load wrong from CSVs?", ["Bug", "The locale used for type conversion differs from the file's date format", "Folding", "DAX"], 1, "Use Change Type with Locale."),
    q(E, "Why should you avoid many 'Changed Type' steps scattered through a query?", ["Style", "Each adds work and can break folding; set types once deliberately", "Required", "They're free"], 1, "Tidy queries refresh faster."),
    q(E, "A refresh pulls 50 million rows but only the last year is needed. Best fix?", ["More RAM", "Filter by date early so it folds (or use incremental refresh)", "DAX filter", "Hide rows"], 1, "Reduce data at the source."),
    q(E, "What does 'Keep Rows → Keep Top Rows' fold to on SQL?", ["Nothing", "A TOP / LIMIT clause", "A JOIN", "A GROUP BY"], 1, "Folds on most databases."),
    q(E, "Why might a dataflow be used instead of repeating Power Query logic in many reports?", ["Required", "Centralise and reuse transformations in the service", "Faster DAX", "Security only"], 1, "One place to maintain."),
    q(E, "Group By in Power Query on a SQL source usually folds to...", ["ORDER BY", "GROUP BY", "JOIN", "Nothing"], 1, "Aggregations push down."),
    q(E, "Where should complex business logic ideally live?", ["In every report", "Upstream (warehouse/views) or in shared dataflows/semantic models", "In visuals", "In tooltips"], 1, "Single source of truth."),
    q(A, "What does Promote Headers do?", ["Sorts", "Uses the first row as column names", "Removes the first row", "Adds a header row"], 1, "Common with CSV and Excel files."),
    q(B, "Does a step that folds still run in Power Query's engine?", ["Yes, fully", "No — it's executed by the source as part of the native query", "Only in Desktop", "Only for files"], 1, "The source returns already-filtered data."),
    q(C, "Removing columns early in a non-folding source (like CSV) still helps because...", ["It doesn't", "Less data flows through every later step", "It enables folding", "It's required"], 1, "Trim early regardless."),
    q(D, "How do you call a custom function for every row of a table?", ["DAX", "Add Column → Invoke Custom Function", "Model view", "A slicer"], 1, "Creates a new column with each result."),
  ],
};
