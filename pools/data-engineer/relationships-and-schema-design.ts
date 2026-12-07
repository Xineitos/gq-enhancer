import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Star vs Snowflake";
const B = "Cardinality";
const C = "Cross-Filter Direction";
const D = "Active vs Inactive Relationships and Ambiguity";
const E = "Optimising the Model and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "relationships-and-schema-design",
  idPrefix: "de.rel",
  questions: [
    q(A, "What is a star schema?", ["One flat table", "A central fact table connected directly to dimension tables", "Dimensions linked in chains", "Only fact tables"], 1, "The recommended shape for Power BI."),
    q(A, "What does a fact table contain?", ["Descriptive attributes", "Measurable events (amounts, quantities) plus keys to dimensions", "Only dates", "Only text"], 1, "e.g. Sales lines."),
    q(A, "What does a dimension table contain?", ["Transactions", "Descriptive attributes used to filter and group, like Product or Customer", "Only numbers", "Logs"], 1, "The 'by' in 'sales by region'."),
    q(A, "What is a snowflake schema?", ["A flat table", "Dimensions normalised into further related tables (e.g. Product → Subcategory → Category)", "Two fact tables", "A date table"], 1, "More joins."),
    q(A, "Why does Power BI generally prefer star over snowflake?", ["Smaller files only", "Simpler model, fewer relationships, faster and easier DAX", "Required", "Better colours"], 1, "Flatten snowflaked dimensions in Power Query."),
    q(A, "How do you turn a snowflaked Product → Category chain into a star?", ["Delete Category", "Merge Category columns into the Product dimension in Power Query", "Add a bridge table", "Use bidirectional filters"], 1, "Denormalise dimensions."),
    q(A, "Why shouldn't you load one giant flat table with everything?", ["You must", "It repeats attribute values, bloats the model and makes some analysis harder", "It's faster always", "Power BI can't load it"], 1, "Star schemas compress better."),
    q(A, "Which table usually has the most rows?", ["Product", "The fact table", "Date", "Customer"], 1, "One row per event."),
    q(A, "What is a date (calendar) table?", ["A fact table", "A dimension with one row per date, used for time intelligence", "A log", "A parameter"], 1, "Mark it as a date table."),
    q(A, "Which column typically links a fact to a dimension?", ["A description", "A key column (e.g. ProductKey)", "A measure", "A calculated column only"], 1, "Many-to-one from fact to dimension."),

    q(B, "What is the most common relationship cardinality in a star schema?", ["One-to-one", "Many-to-one (fact to dimension)", "Many-to-many", "None"], 1, "Many sales rows per product."),
    q(B, "What does 'one' side of a relationship require?", ["Duplicates", "Unique values in that column", "Nulls", "Text only"], 1, "Otherwise Power BI can't create one-to-many."),
    q(B, "When is a one-to-one relationship a hint to change the model?", ["Never", "Often — the two tables could usually be merged", "Always required", "Only for dates"], 1, "One-to-one adds complexity for little benefit."),
    q(B, "What does a many-to-many relationship mean?", ["An error", "Neither column has unique values", "One table is empty", "A date table"], 1, "Use carefully, often via a bridge table."),
    q(B, "What is a bridge (factless) table used for?", ["Speed", "Resolving many-to-many relationships, e.g. customers to accounts", "Dates", "Security"], 1, "Each pair gets a row."),
    q(B, "A relationship can't be created because the dimension key has duplicates. Fix?", ["Use many-to-many blindly", "Clean the dimension so the key is unique", "Delete the fact", "Use a measure"], 1, "Fix the data."),
    q(B, "Fact rows whose key is missing from the dimension appear under what in visuals?", ["They vanish", "A (Blank) member", "An error", "The first product"], 1, "Referential integrity issue."),
    q(B, "Which side of a one-to-many relationship filters the other by default?", ["The many side", "The one side filters the many side", "Neither", "Both always"], 1, "Dimension filters the fact."),

    q(C, "What is the default cross-filter direction for a many-to-one relationship?", ["Both", "Single — from the dimension (one) to the fact (many)", "None", "Random"], 1, "Filters flow downhill."),
    q(C, "What does 'Both' (bidirectional) filtering do?", ["Nothing", "Lets filters flow in both directions across the relationship", "Disables filtering", "Doubles values"], 1, "Use sparingly."),
    q(C, "Why is bidirectional filtering risky?", ["It's slow to type", "It can create ambiguous filter paths and unexpected results, and hurts performance", "It's not supported", "It deletes data"], 1, "Prefer single direction."),
    q(C, "A slicer on Sales doesn't filter the Product slicer. Why?", ["Bug", "Filters flow from Product to Sales by default, not the other way", "Missing date table", "DAX error"], 1, "Expected with single direction."),
    q(C, "How can you make a measure filter in the other direction just for one calculation?", ["Change all relationships", "CALCULATE with CROSSFILTER(..., BOTH)", "Use a calculated column", "Use SUMX"], 1, "Scoped bidirectional filtering."),
    q(C, "Which scenario is a typical valid use of bidirectional filtering?", ["Every relationship", "Many-to-many via a bridge table, carefully", "Date tables", "All dimensions"], 1, "Keep it targeted."),
    q(C, "Do filters on one dimension affect another dimension in a star schema?", ["Directly", "Only through the fact table, and only if filters can flow that way", "Never", "Always both ways"], 1, "Dimensions connect via facts."),
    q(C, "What does 'Apply security filter in both directions' relate to?", ["Visual formatting", "Row-level security propagating across bidirectional relationships", "Refresh", "Gateways"], 1, "Only relevant with RLS."),

    q(D, "How many active relationships can exist between two tables?", ["Unlimited", "One — others must be inactive", "Two", "None"], 1, "Inactive ones are shown dashed."),
    q(D, "Sales has OrderDate and ShipDate, both related to Date. What happens?", ["Both active", "One relationship is active, the other inactive", "Error", "Power BI merges them"], 1, "Avoids ambiguity."),
    q(D, "How do you use an inactive relationship in a measure?", ["You can't", "CALCULATE([Sales], USERELATIONSHIP(Sales[ShipDate], 'Date'[Date]))", "RELATED", "FILTER only"], 1, "Activates it for that calculation."),
    q(D, "What is an ambiguous path?", ["A typo", "More than one active filter path between two tables", "A missing key", "A slow query"], 1, "Power BI prevents activating it."),
    q(D, "What's an alternative to role-playing a Date table with inactive relationships?", ["None", "Duplicate the date table (Order Date, Ship Date) with their own active relationships", "Delete ShipDate", "Use many-to-many"], 1, "Simpler for report users."),
    q(D, "Why can't you activate a relationship that creates a second path?", ["Licensing", "It would make filter propagation ambiguous", "Size", "Refresh"], 1, "Design one path."),
    q(D, "How are inactive relationships drawn in model view?", ["Red", "As dashed lines", "Bold", "Hidden"], 1, "Active ones are solid."),
    q(D, "What does USERELATIONSHIP require?", ["Nothing", "An existing (inactive) relationship between the columns", "A calculated table", "Bidirectional filtering"], 1, "It can't invent relationships."),

    q(E, "Why remove unused columns from the model?", ["Style", "They take memory and slow refresh and queries", "Required", "They break DAX"], 1, "Import only what reports need."),
    q(E, "Why hide foreign key columns in the fact table from report view?", ["They're secret", "Users should filter with dimension attributes, not fact keys", "Required", "Speed only"], 1, "Cleaner field list."),
    q(E, "Which columns compress worst in VertiPaq?", ["Low-cardinality text", "High-cardinality columns such as unique IDs or timestamps to the second", "Booleans", "Small integers"], 1, "Split date and time, round values."),
    q(E, "Why split a DateTime column into separate Date and Time columns?", ["Style", "Reduces cardinality, improving compression, and enables a date relationship", "Required", "For RLS"], 1, "Fewer unique values."),
    q(E, "Why should you mark a table as a date table?", ["Colour", "So time intelligence functions work correctly with your own calendar", "Required for all models", "Speed"], 1, "Also disables auto date/time for it."),
    q(E, "What's the downside of auto date/time?", ["None", "It creates hidden date tables for every date column, bloating the model", "It deletes dates", "It's slow to refresh only"], 1, "Turn it off and use a proper date table."),
    q(E, "A measure gives the same total for every product. Likely cause?", ["DAX bug", "No (or inactive) relationship between Product and Sales", "Too many rows", "Wrong colour"], 1, "Filters can't reach the fact."),
    q(E, "Which data type is best for relationship keys?", ["Long text", "Integer", "Decimal", "Date/time with seconds"], 1, "Compact and fast."),
    q(E, "Two fact tables (Sales, Budget) at different grains. How should they relate?", ["Directly to each other", "Through shared (conformed) dimensions like Date and Product", "Many-to-many directly", "Merge them"], 1, "Facts connect via dimensions."),
    q(E, "Why avoid relating two fact tables directly?", ["It's fine", "It creates many-to-many relationships and confusing filters", "Licensing", "Size"], 1, "Use dimensions in between."),
    q(E, "What's referential integrity in a model?", ["Encryption", "Every fact key has a matching row in the dimension", "Unique fact rows", "Sorted tables"], 1, "Otherwise blanks appear."),
    q(E, "Which view do you use to create and edit relationships?", ["Report view", "Model view", "Power Query only", "Service only"], 1, "Drag between columns."),
    q(B, "Which cardinality does Power BI show as 1 and * on a relationship line?", ["Many-to-many", "One-to-many", "One-to-one", "None"], 1, "1 on the dimension, * on the fact."),
    q(C, "Why can bidirectional filters slow a model down?", ["They don't", "More filter propagation work on every query", "They duplicate data", "They disable compression"], 1, "Performance and ambiguity."),
    q(D, "Which DAX function temporarily activates a dashed relationship?", ["RELATED", "USERELATIONSHIP", "CROSSFILTER", "TREATAS"], 1, "Used inside CALCULATE."),
    q(E, "What does TREATAS let you do without a physical relationship?", ["Nothing", "Apply values from one table as filters on columns in another (a virtual relationship)", "Merge tables", "Create keys"], 1, "Useful for disconnected tables."),
  ],
};
