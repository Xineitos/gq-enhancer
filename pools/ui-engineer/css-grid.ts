import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Defining Columns and Rows";
const B = "Placing Items with Line Numbers";
const C = "Named Template Areas";
const D = "Responsive Grids: auto-fit vs auto-fill";
const E = "Grid vs Flexbox and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "ui-engineer",
  topicSlug: "css-grid",
  idPrefix: "ui.grid",
  questions: [
    q(A, "What does display: grid do?", ["Creates a table", "Makes the element a grid container for its direct children", "Floats items", "Hides overflow"], 1, "Two-dimensional layout."),
    q(A, "What does grid-template-columns: 200px 1fr create?", ["Two rows", "A 200px column and a column filling the remaining space", "Three columns", "Equal columns"], 1, "fr = fraction of free space."),
    q(A, "What does the fr unit represent?", ["Font size", "A fraction of the available free space in the grid", "Pixels", "Percent of viewport"], 1, "Distributed after fixed tracks."),
    q(A, "What does repeat(3, 1fr) create?", ["One column", "Three equal-width columns", "Three rows", "3fr total"], 1, "Shorthand for 1fr 1fr 1fr."),
    q(A, "What does grid-template-columns: 1fr 2fr do?", ["Equal columns", "The second column is twice as wide as the first", "Two rows", "Error"], 1, "Proportional."),
    q(A, "What does gap: 16px do in a grid?", ["Padding", "Space between rows and columns", "Margin outside", "Border"], 1, "row-gap and column-gap shorthand."),
    q(A, "What does minmax(200px, 1fr) mean for a track?", ["Exactly 200px", "At least 200px, at most 1fr", "200 columns", "Error"], 1, "Flexible with a minimum."),
    q(A, "What are implicit grid tracks?", ["Declared tracks", "Rows or columns the browser creates automatically for extra items", "Hidden tracks", "Errors"], 1, "Sized by grid-auto-rows."),
    q(A, "What does grid-auto-rows: 150px do?", ["Sets column width", "Sizes automatically created rows to 150px", "Hides rows", "Sets the gap"], 1, "Implicit rows."),
    q(A, "What does grid-auto-flow: dense do?", ["Removes gaps between items always", "Backfills earlier holes with later items that fit", "Stacks items", "Hides items"], 1, "May change visual order."),

    q(B, "How are grid lines numbered for 3 columns?", ["1–3", "1–4", "0–3", "0–2"], 1, "n columns have n + 1 lines."),
    q(B, "What does grid-column: 1 / 3 do?", ["Spans 3 columns", "Spans from line 1 to line 3 — two columns", "Starts at column 3", "Error"], 1, "Start / end lines."),
    q(B, "What does grid-column: 1 / -1 do?", ["One column", "Spans the full width of the explicit grid", "Hides the item", "Error"], 1, "-1 is the last line."),
    q(B, "What does grid-column: span 2 do?", ["Starts at line 2", "Makes the item span two columns from its auto position", "Hides it", "Two rows"], 1, "span keyword."),
    q(B, "What does grid-row: 2 / 4 do?", ["Two columns", "Places the item from row line 2 to 4 — two rows tall", "Row 4 only", "Error"], 1, "Rows work the same."),
    q(B, "Can grid items overlap?", ["No", "Yes — when placed on the same cells; use z-index to layer them", "Only in flex", "Only with absolute"], 1, "Useful for layered designs."),
    q(B, "What does grid-area: 1 / 1 / 3 / 3 mean?", ["Error", "row-start / column-start / row-end / column-end", "Four columns", "Columns only"], 1, "Order: rows first."),
    q(B, "What does justify-items: center do in a grid?", ["Centres the grid", "Centres every item horizontally within its cell", "Vertical centre", "Nothing"], 1, "align-items for vertical."),
    q(B, "What does place-items: center do?", ["Error", "Centres items both horizontally and vertically in their cells", "Centres the container", "Wraps"], 1, "Shorthand for align and justify."),

    q(C, "What does grid-template-areas define?", ["Colours", "A visual map of named regions using strings", "Animations", "Fonts"], 1, "ASCII-art layout."),
    q(C, "How do you assign an item to the 'sidebar' area?", ["class=\"sidebar\"", "grid-area: sidebar", "area: sidebar", "grid-name: sidebar"], 1, "Match the template name."),
    q(C, "In grid-template-areas, what does a dot (.) mean?", ["An error", "An empty cell", "A wildcard", "A separator"], 1, "Leaves a gap."),
    q(C, "What does this create?", ["Three rows of equal parts", "A header across the top, sidebar and main in the middle, footer across the bottom", "One column", "Error"], 1, "Named areas spanning cells.", `.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}`),
    q(C, "What rule must named areas follow?", ["Any shape", "Each area must form a rectangle", "Only single cells", "Only rows"], 1, "L-shapes are invalid."),
    q(C, "Why are template areas great for responsive design?", ["Speed", "You can rearrange the layout in a media query by redefining the strings", "They hide items", "They're required"], 1, "Change layout without touching HTML."),
    q(C, "Each row string in grid-template-areas must have...", ["Any number of cells", "The same number of cells as the other rows", "One cell", "Only dots"], 1, "Rows must match."),
    q(C, "What does grid-template combine?", ["Colours", "Rows, columns and areas in one shorthand", "Gaps only", "Fonts"], 1, "Shorthand."),

    q(D, "What does repeat(auto-fill, minmax(200px, 1fr)) do?", ["Fixed 3 columns", "Creates as many 200px+ columns as fit, keeping empty tracks", "One column", "Error"], 1, "Responsive without media queries."),
    q(D, "What's the difference between auto-fill and auto-fit?", ["None", "auto-fit collapses empty tracks so items stretch; auto-fill keeps empty tracks", "Reversed", "auto-fit is invalid"], 1, "Visible with few items."),
    q(D, "With only 2 cards in a wide container, which makes them stretch to fill the row?", ["auto-fill", "auto-fit", "Both", "Neither"], 1, "Empty tracks collapse."),
    q(D, "Why use minmax() inside repeat(auto-fit, ...)?", ["Required", "Sets a minimum card width so columns wrap instead of shrinking too small", "Speed", "Colour"], 1, "Responsive cards."),
    q(D, "What's a common way to make a card grid responsive without media queries?", ["Floats", "grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))", "Tables", "position: absolute"], 1, "The RAM pattern."),
    q(D, "On a small screen, repeat(auto-fit, minmax(300px, 1fr)) in a 250px container causes...", ["Perfect fit", "Overflow — the minimum 300px is wider than the container", "Hidden items", "Nothing"], 1, "Use min(300px, 100%)."),
    q(D, "What does minmax(min(250px, 100%), 1fr) fix?", ["Nothing", "Prevents overflow when the container is narrower than 250px", "Adds gaps", "Removes columns"], 1, "Robust min."),
    q(D, "Can grid tracks be resized with media queries?", ["No", "Yes — redefine grid-template-columns at breakpoints", "Only rows", "Only areas"], 1, "Common approach."),
    q(D, "What does subgrid allow?", ["Nested flex", "A nested grid to use its parent grid's tracks for alignment", "Hidden grids", "Animations"], 1, "Aligns card internals across cards."),

    q(E, "When is Grid usually a better choice than Flexbox?", ["One row of buttons", "Two-dimensional page or card layouts aligned in rows and columns", "Centring an icon", "Never"], 1, "Grid for 2D."),
    q(E, "When is Flexbox usually a better choice?", ["Full page layouts", "One-dimensional content flow, like a nav bar or button group", "Overlapping items", "Never"], 1, "Flex for 1D."),
    q(E, "Can you nest Flexbox inside a Grid item?", ["No", "Yes — combining them is common", "Only Grid in Flex", "Only with subgrid"], 1, "Use each where it fits."),
    q(E, "Why might 1fr columns overflow with long unbreakable content?", ["Bug", "1fr has an implicit min of auto (content size) — use minmax(0, 1fr)", "Gap", "Areas"], 1, "Like min-width: 0 in flex."),
    q(E, "Using grid placement to reorder content visually can...", ["Never matter", "Make keyboard/screen reader order differ from visual order", "Speed things up", "Break CSS"], 1, "Keep DOM order logical."),
    q(E, "A typo in grid-template-areas (mismatched cell counts) causes...", ["A warning only", "The whole declaration to be invalid and ignored", "Partial layout", "An error popup"], 1, "Check strings carefully."),
    q(E, "Why does an item placed at grid-column: 5 create extra columns in a 3-column grid?", ["Bug", "Grid creates implicit tracks to place it", "It's hidden", "It errors"], 1, "Implicit grid."),
    q(E, "Is display: grid on the parent enough to make grandchildren grid items?", ["Yes", "No — only direct children (unless using subgrid or display: contents)", "Only with areas", "Only spans"], 1, "Direct children."),
    q(E, "What's the difference between justify-content and justify-items in a grid?", ["None", "justify-content aligns the whole grid tracks in the container; justify-items aligns items within cells", "Reversed", "Only flex"], 1, "Tracks vs items."),
    q(E, "Which DevTools feature helps debug grids?", ["Console only", "Grid overlays showing lines, numbers and area names", "Network tab", "Lighthouse"], 1, "Browsers show grid overlays."),
    q(E, "A 12-column layout is defined as...", ["grid-columns: 12", "grid-template-columns: repeat(12, 1fr)", "columns: 12", "grid: 12"], 1, "Common design system grid."),
    q(E, "What does height: 100% often fail to do on grid children without a defined container height?", ["Nothing", "Fill height — the container needs a height or the rows need sizing", "Wrap", "Overlap"], 1, "Percentages need a reference."),
    q(A, "What does grid-template-rows: auto 1fr auto create?", ["Three equal rows", "Header and footer sized to content, with the middle row filling remaining space", "Three columns", "Error"], 1, "Classic sticky-footer layout."),
    q(B, "What does grid-row: span 3 do?", ["Starts at row 3", "Makes the item three rows tall", "Hides it", "Three columns"], 1, "Span rows."),
  ],
};
