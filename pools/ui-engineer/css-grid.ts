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
    q(A, "What does display: grid do?", ["Turns the element into an HTML table", "Makes it a grid for its direct children", "Floats all children into columns", "Hides any overflowing children"], 1, "Two-dimensional layout."),
    q(A, "What does grid-template-columns: 200px 1fr create?", ["Two rows, 200px and 1fr tall", "A 200px column plus one filling the rest", "Three columns, the first 200px", "Two equal columns of 200px each"], 1, "fr = fraction of free space."),
    q(A, "What does the fr unit represent?", ["A multiple of the root font size", "A share of the grid's free space", "A device pixel at 1x density", "A percent of the viewport width"], 1, "Distributed after fixed tracks."),
    q(A, "What does repeat(3, 1fr) create?", ["One column, 3fr wide", "Three equal columns", "Three equal rows", "Three 1px columns"], 1, "Shorthand for 1fr 1fr 1fr."),
    q(A, "What does grid-template-columns: 1fr 2fr do?", ["Two equal columns", "The second is twice as wide", "Two rows of 1fr and 2fr", "It's invalid syntax"], 1, "Proportional."),
    q(A, "What does gap: 16px do in a grid?", ["Padding inside each cell", "Space between tracks", "Margin around the grid", "A border between cells"], 1, "row-gap and column-gap shorthand."),
    q(A, "What does minmax(200px, 1fr) mean for a track?", ["Exactly 200px, always", "At least 200px, at most 1fr", "Two hundred columns", "Between 1fr and 200px"], 1, "Flexible with a minimum."),
    q(A, "What are implicit grid tracks?", ["The tracks you declare up front", "Tracks auto-created for extra items", "Tracks hidden with display: none", "Tracks that fail to parse"], 1, "Sized by grid-auto-rows."),
    q(A, "What does grid-auto-rows: 150px do?", ["Sets each column's width", "Auto-made rows get 150px", "Hides rows beyond 150px", "Sets the gap to 150px"], 1, "Implicit rows."),
    q(A, "What does grid-auto-flow: dense do?", ["Removes every gap between items", "Backfills earlier holes with items", "Stacks items in one column", "Hides items that don't fit"], 1, "May change visual order."),

    q(B, "How are grid lines numbered for 3 columns?", ["1–3", "1–4", "0–3", "0–2"], 1, "n columns have n + 1 lines."),
    q(B, "What does grid-column: 1 / 3 do?", ["Spans three whole columns", "Line 1 to 3 — two columns", "Starts at column 3", "It's invalid syntax"], 1, "Start / end lines."),
    q(B, "What does grid-column: 1 / -1 do?", ["Exactly one column wide", "Spans the full explicit grid", "Hides the item entirely", "It's invalid syntax"], 1, "-1 is the last line."),
    q(B, "What does grid-column: span 2 do?", ["Starts the item at line 2", "Spans 2 columns from its spot", "Hides the item at span 2", "Makes the item two rows tall"], 1, "span keyword."),
    q(B, "What does grid-row: 2 / 4 do?", ["Two columns wide", "Row lines 2 to 4 — two rows", "Only row 4", "It's invalid syntax"], 1, "Rows work the same."),
    q(B, "Can grid items overlap?", ["No — cells hold one item each", "Yes — same cells, layered by z-index", "Only in flex layouts", "Only with position: absolute"], 1, "Useful for layered designs."),
    q(B, "What does grid-area: 1 / 1 / 3 / 3 mean?", ["It's invalid — grid-area takes a name only", "row-start / col-start / row-end / col-end", "col-start / row-start / col-end / row-end", "Four separate columns of one cell each"], 1, "Order: rows first."),
    q(B, "What does justify-items: center do in a grid?", ["Centres the whole grid", "Centres items across their cells", "Centres items vertically", "Nothing for grid items"], 1, "align-items for vertical."),
    q(B, "What does place-items: center do?", ["It's invalid syntax", "Centres items both ways in cells", "Centres the container itself", "Makes the items wrap"], 1, "Shorthand for align and justify."),

    q(C, "What does grid-template-areas define?", ["Colours for each region", "A map of named regions", "Animations between cells", "Fonts used per area"], 1, "ASCII-art layout."),
    q(C, "How do you assign an item to the 'sidebar' area?", ["class=\"sidebar\"", "grid-area: sidebar", "area: sidebar", "grid-name: sidebar"], 1, "Match the template name."),
    q(C, "In grid-template-areas, what does a dot (.) mean?", ["An error", "An empty cell", "A wildcard", "A separator"], 1, "Leaves a gap."),
    q(C, "What does this create?", ["Three rows of equal height, one per string", "Header on top, sidebar + main, footer below", "A single column holding four stacked areas", "It's invalid — the strings must all differ"], 1, "Named areas spanning cells.", `.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}`),
    q(C, "What rule must named areas follow?", ["Any shape you like", "Each must be a rectangle", "Single cells only", "Only full rows"], 1, "L-shapes are invalid."),
    q(C, "Why are template areas great for responsive design?", ["Named areas render faster than line numbers", "Redefine the strings per breakpoint", "They hide unused items on small screens", "Grid requires them for any media query"], 1, "Change layout without touching HTML."),
    q(C, "Each row string in grid-template-areas must have...", ["Any number of cells", "The same cell count as others", "Exactly one cell each", "Only dots for empty cells"], 1, "Rows must match."),
    q(C, "What does grid-template combine?", ["Colours and backgrounds", "Rows, columns and areas", "Gaps only, both ways", "Font sizes per area"], 1, "Shorthand."),

    q(D, "What does repeat(auto-fill, minmax(200px, 1fr)) do?", ["Always exactly three columns", "As many 200px+ columns as fit", "A single column that grows", "It's invalid syntax"], 1, "Responsive without media queries."),
    q(D, "What's the difference between auto-fill and auto-fit?", ["None — they're aliases", "auto-fit collapses empty tracks", "auto-fill collapses empty tracks", "auto-fit is invalid syntax"], 1, "Visible with few items."),
    q(D, "With only 2 cards in a wide container, which makes them stretch to fill the row?", ["auto-fill", "auto-fit", "Both", "Neither"], 1, "Empty tracks collapse."),
    q(D, "Why use minmax() inside repeat(auto-fit, ...)?", ["It's required by repeat()", "A minimum width, so columns wrap", "It speeds up the layout", "It sets the column colour"], 1, "Responsive cards."),
    q(D, "What's a common way to make a card grid responsive without media queries?", ["Floats with set widths", "repeat(auto-fit, minmax(250px, 1fr))", "Tables with fixed cells", "position: absolute on each card"], 1, "The RAM pattern."),
    q(D, "On a small screen, repeat(auto-fit, minmax(300px, 1fr)) in a 250px container causes...", ["A perfect single-column fit", "Overflow — 300px won't fit", "Items get hidden off-screen", "Nothing changes at all"], 1, "Use min(300px, 100%)."),
    q(D, "What does minmax(min(250px, 100%), 1fr) fix?", ["Nothing — it's the same", "Overflow in containers < 250px", "Adds gaps between items", "Removes the extra columns"], 1, "Robust min."),
    q(D, "Can grid tracks be resized with media queries?", ["No — tracks are fixed", "Yes — redefine them at breakpoints", "Only the row tracks", "Only named areas can change"], 1, "Common approach."),
    q(D, "What does subgrid allow?", ["Flexbox nested inside grid", "A child grid using parent tracks", "Grids hidden until needed", "Animating between grids"], 1, "Aligns card internals across cards."),

    q(E, "When is Grid usually a better choice than Flexbox?", ["A single row of buttons", "2D layouts in rows and columns", "Centring a single icon", "Never — flex does it all"], 1, "Grid for 2D."),
    q(E, "When is Flexbox usually a better choice?", ["Full page layouts", "One-dimensional flow, like a nav", "Overlapping items on purpose", "Never — grid does it all"], 1, "Flex for 1D."),
    q(E, "Can you nest Flexbox inside a Grid item?", ["No — they conflict", "Yes — it's very common", "Only grid inside flex", "Only with subgrid"], 1, "Use each where it fits."),
    q(E, "Why might 1fr columns overflow with long unbreakable content?", ["A browser bug in how fr units are computed", "1fr's min is auto — use minmax(0, 1fr)", "The gap pushes the content out of the track", "Named areas force a minimum column width"], 1, "Like min-width: 0 in flex."),
    q(E, "Using grid placement to reorder content visually can...", ["Never matter — it's purely visual", "Make focus order differ from visual", "Speed up the page's layout pass", "Break the CSS cascade for children"], 1, "Keep DOM order logical."),
    q(E, "A typo in grid-template-areas (mismatched cell counts) causes...", ["Only a console warning", "The whole declaration is ignored", "A partial layout is drawn", "A browser error popup"], 1, "Check strings carefully."),
    q(E, "Why does an item placed at grid-column: 5 create extra columns in a 3-column grid?", ["It's a browser bug", "Implicit tracks are added", "The item gets hidden", "It throws an error"], 1, "Implicit grid."),
    q(E, "Is display: grid on the parent enough to make grandchildren grid items?", ["Yes — grid is inherited", "No — only direct children", "Only with grid areas", "Only with spans"], 1, "Direct children."),
    q(E, "What's the difference between justify-content and justify-items in a grid?", ["None — they're aliases", "content moves tracks; items moves items in cells", "content moves items; items moves tracks", "They only apply in flexbox"], 1, "Tracks vs items."),
    q(E, "Which DevTools feature helps debug grids?", ["The console only", "Grid overlays with lines", "The network tab", "A Lighthouse audit"], 1, "Browsers show grid overlays."),
    q(E, "A 12-column layout is defined as...", ["grid-columns: 12 on the container", "grid-template-columns: repeat(12, 1fr)", "grid-template-columns: 12fr auto", "grid: repeat(12) on the container"], 1, "Common design system grid."),
    q(E, "What does height: 100% often fail to do on grid children without a defined container height?", ["Nothing — it always fills the cell", "Fill height without a sized parent", "Wrap its content onto a new line", "Overlap the item in the next row"], 1, "Percentages need a reference."),
    q(A, "What does grid-template-rows: auto 1fr auto create?", ["Three equal rows, each 1fr tall", "Content-sized header/footer, filled middle", "Three columns: auto, 1fr and auto", "It's invalid — auto can't be a row size"], 1, "Classic sticky-footer layout."),
    q(B, "What does grid-row: span 3 do?", ["Starts at row line 3", "Makes the item 3 rows tall", "Hides it for 3 rows", "Spans three columns"], 1, "Span rows."),
  ],
};
