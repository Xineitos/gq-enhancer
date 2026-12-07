import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Calculated Columns vs Measures";
const B = "Filter Context and CALCULATE";
const C = "Row Context, Iterators and Context Transition";
const D = "Time Intelligence";
const E = "Performance and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "dax-measures-and-context",
  idPrefix: "de.dax",
  questions: [
    q(A, "When is a calculated column computed?", ["At query time", "At data refresh, stored in the model", "Never", "Only in visuals"], 1, "It uses memory."),
    q(A, "When is a measure computed?", ["At refresh", "At query time, in the current filter context", "Once a day", "Only in Power Query"], 1, "Not stored per row."),
    q(A, "Which is right for 'Total Sales' that responds to slicers?", ["Calculated column", "Measure", "Calculated table", "Power Query column"], 1, "Measures aggregate dynamically."),
    q(A, "Which is right for a 'Price Band' attribute used in a slicer?", ["Measure", "Calculated column (or better, a Power Query column)", "Tooltip", "Parameter"], 1, "Slicers need column values."),
    q(A, "Which uses more memory for a large table?", ["Measures", "Calculated columns", "Both equal", "Neither"], 1, "Columns are stored for every row."),
    q(A, "Where is it usually better to add a simple derived column?", ["DAX always", "Power Query or the source, so it compresses well and keeps logic upstream", "In a visual", "In a measure"], 1, "Roche's maxim: as far upstream as possible."),
    q(A, "What does Total Sales = SUM(Sales[Amount]) return in a visual by year?", ["One grand total everywhere", "The sum of Amount for each year's filter context", "An error", "A row count"], 1, "Context determines the result."),
    q(A, "Can a measure be used as a slicer?", ["Yes", "No — slicers need columns", "Only numeric ones", "Only in Premium"], 1, "Use a column or a field parameter."),
    q(A, "What does DIVIDE([Profit], [Sales]) do when Sales is 0?", ["Errors", "Returns BLANK (or an alternate result)", "Returns 0 always", "Returns infinity"], 1, "Safer than /."),

    q(B, "What is filter context?", ["The row being iterated", "The set of filters applied to a calculation from visuals, slicers and CALCULATE", "A table", "A relationship"], 1, "Decides which rows are aggregated."),
    q(B, "What does CALCULATE do?", ["Sums values", "Evaluates an expression in a modified filter context", "Creates columns", "Sorts"], 1, "The most important DAX function."),
    q(B, "What does CALCULATE([Sales], Product[Color] = \"Red\") return in a visual by color?", ["Each color's sales", "Red sales on every row — the filter on Color is replaced", "Blank except Red", "An error"], 1, "Filter arguments overwrite existing filters on that column."),
    q(B, "How do you keep the existing filter and add Red as an intersection?", ["Not possible", "Wrap it in KEEPFILTERS(Product[Color] = \"Red\")", "Use ALL", "Use VALUES"], 1, "KEEPFILTERS intersects instead of replacing."),
    q(B, "What does ALL(Product) do inside CALCULATE?", ["Adds filters", "Removes filters from the Product table", "Selects all rows into a new table permanently", "Sorts"], 1, "Common for % of total."),
    q(B, "Which measure gives each product's share of all products?", ["DIVIDE([Sales], [Sales])", "DIVIDE([Sales], CALCULATE([Sales], ALL(Product)))", "SUM(Sales) / COUNT(Product)", "[Sales] * 100"], 1, "Denominator ignores product filters."),
    q(B, "What does REMOVEFILTERS do?", ["Deletes rows", "Clears filters, like ALL used as a CALCULATE modifier", "Adds filters", "Sorts"], 1, "Clearer name for the same idea."),
    q(B, "What does ALLSELECTED help calculate?", ["Grand totals ignoring slicers", "Totals within the user's current selection (visual totals)", "Row counts", "Dates"], 1, "Respects slicers outside the visual."),
    q(B, "What does FILTER(Sales, Sales[Amount] > 100) return?", ["A number", "A table of Sales rows where Amount > 100", "A column", "True/False"], 1, "A table function, often inside CALCULATE."),
    q(B, "Why prefer CALCULATE([Sales], Sales[Qty] > 5) over FILTER on the whole table?", ["No difference", "Column predicates are more efficient than filtering an entire table", "FILTER is invalid", "It's required"], 1, "Filter columns, not tables."),
    q(B, "What does VALUES(Product[Category]) return?", ["All categories regardless", "The distinct visible categories in the current filter context", "A count", "Text"], 1, "Includes blank if there are missing keys."),

    q(C, "What is row context?", ["Slicers", "The current row while iterating a table (in calculated columns or X functions)", "A filter", "A relationship"], 1, "Row context doesn't filter by itself."),
    q(C, "What does SUMX(Sales, Sales[Qty] * Sales[Price]) do?", ["Sums Qty", "Computes Qty × Price for each row, then sums the results", "Errors", "Multiplies the totals"], 1, "An iterator."),
    q(C, "Why is SUM(Sales[Qty]) * SUM(Sales[Price]) usually wrong for revenue?", ["It's fine", "It multiplies totals instead of summing per-row products", "SUM is invalid", "Price is text"], 1, "Use SUMX."),
    q(C, "What is context transition?", ["Changing visuals", "CALCULATE turning the current row context into an equivalent filter context", "Refreshing data", "Switching tables"], 1, "Happens when a measure is called inside an iterator."),
    q(C, "Why does calling a measure inside a calculated column give per-row results?", ["Magic", "Measures are wrapped in an implicit CALCULATE, causing context transition", "Columns ignore context", "It doesn't"], 1, "The row becomes a filter."),
    q(C, "What does RELATED(Product[Category]) do in a Sales calculated column?", ["Errors", "Fetches the category from the related Product row (many → one)", "Counts products", "Filters"], 1, "Follows the relationship."),
    q(C, "What does RELATEDTABLE(Sales) return in a Product calculated column?", ["One value", "The Sales rows related to the current product", "All sales", "Blank"], 1, "One → many direction."),
    q(C, "Which iterator returns the average of a per-row expression?", ["AVERAGE", "AVERAGEX", "SUMX", "MAXA"], 1, "X functions iterate."),
    q(C, "What does COUNTROWS(FILTER(Customer, [Sales] > 1000)) count?", ["All customers", "Customers whose sales exceed 1000", "Sales rows", "Products"], 1, "Context transition on [Sales] per customer."),
    q(C, "Why are iterators over huge tables with complex expressions slow?", ["They aren't", "They evaluate the expression row by row, which can force the formula engine to work hard", "They cache", "They skip rows"], 1, "Keep iterated expressions simple."),

    q(D, "What does TOTALYTD([Sales], 'Date'[Date]) return?", ["Total of all years", "Year-to-date sales up to the current date in context", "Last year's sales", "Monthly average"], 1, "Requires a proper date table."),
    q(D, "Which measure returns last year's sales for the same period?", ["CALCULATE([Sales], PREVIOUSDAY('Date'[Date]))", "CALCULATE([Sales], SAMEPERIODLASTYEAR('Date'[Date]))", "SUM(Sales) - 1", "YEAR([Sales]) - 1"], 1, "Shifts the dates back one year."),
    q(D, "What does DATEADD('Date'[Date], -1, MONTH) do inside CALCULATE?", ["Adds a month", "Shifts the current dates back one month", "Returns today", "Errors"], 1, "Flexible period shifting."),
    q(D, "Why do time intelligence functions need a contiguous date table?", ["Style", "They shift and accumulate over dates, so every date must exist with no gaps", "Licensing", "Speed only"], 1, "Mark it as a date table."),
    q(D, "How would you compute year-over-year growth %?", ["[Sales] - 1", "DIVIDE([Sales] - [Sales LY], [Sales LY])", "[Sales] / 12", "SAMEPERIODLASTYEAR([Sales])"], 1, "Compare with the prior year measure."),
    q(D, "What does DATESINPERIOD('Date'[Date], MAX('Date'[Date]), -3, MONTH) give?", ["Three dates", "The dates in the 3 months ending at the latest visible date", "Next 3 months", "All dates"], 1, "Rolling windows."),
    q(D, "Which function returns month-to-date totals?", ["TOTALYTD", "TOTALMTD", "TOTALQTD", "MONTH"], 1, "Also DATESMTD."),
    q(D, "Should the fact table's date column be used directly in time intelligence?", ["Yes", "No — use the date table's column", "Only for years", "Only in Premium"], 1, "The date table is complete."),
    q(D, "What does PARALLELPERIOD('Date'[Date], -1, YEAR) return compared with SAMEPERIODLASTYEAR?", ["Identical always", "The whole previous year, regardless of how much of this year is selected", "Next year", "Nothing"], 1, "It shifts full periods."),
    q(D, "How do you get a rolling 12-month total?", ["SUM over a column", "CALCULATE([Sales], DATESINPERIOD('Date'[Date], MAX('Date'[Date]), -12, MONTH))", "TOTALYTD", "AVERAGEX"], 1, "Moving window."),

    q(E, "Why use variables (VAR) in DAX?", ["Required", "Readability and avoiding repeated evaluation of the same expression", "To store data permanently", "To create columns"], 1, "VAR ... RETURN."),
    q(E, "Why does a measure show a different total than the sum of its rows?", ["Bug", "Totals are calculated in the total's filter context, not by adding visible rows", "Rounding", "Refresh"], 1, "Use SUMX over the rows if needed."),
    q(E, "What's wrong with IFERROR around every measure?", ["Nothing", "It hides real problems and can slow calculations", "It's required", "It changes types"], 1, "Use DIVIDE and fix root causes."),
    q(E, "Which tool helps find slow DAX queries in Power BI Desktop?", ["Power Query", "Performance Analyzer (and DAX Studio)", "Model view", "Publish"], 1, "Shows query timings per visual."),
    q(E, "A calculated column uses CALCULATE inside a large fact table and refresh is slow. Why?", ["DAX bug", "Context transition per row is expensive on large tables", "Too many measures", "No date table"], 1, "Push logic upstream or into measures."),
    q(E, "What does BLANK() do in visuals?", ["Shows 0", "Rows with blank measure values are usually hidden", "Errors", "Shows NULL"], 1, "Returning 0 forces rows to appear."),
    q(E, "Why might COUNT(Sales[CustomerID]) differ from DISTINCTCOUNT(Sales[CustomerID])?", ["Same thing", "COUNT counts non-blank rows; DISTINCTCOUNT counts unique customers", "COUNT is distinct", "Bug"], 1, "Pick the right one."),
    q(E, "Implicit measures are created when you drag a numeric column into a visual. Why prefer explicit measures?", ["Faster typing", "Reusable, consistent logic, and required for calculation groups", "Required by Power BI", "Smaller files"], 1, "Define [Total Sales] once."),
    q(E, "What does SELECTEDVALUE(Product[Color], \"Multiple\") return when two colors are selected?", ["The first color", "\"Multiple\"", "Blank", "Error"], 1, "Returns the alternate when not exactly one value."),
    q(E, "Why should DAX filters target dimension columns rather than fact columns where possible?", ["Style", "Dimension filters are smaller and flow through relationships efficiently", "Required", "Facts can't be filtered"], 1, "Model-friendly DAX."),
  ],
};
