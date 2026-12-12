import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Container, Items and the Two Axes";
const B = "Alignment Values";
const C = "Wrapping and align-content";
const D = "flex-grow, flex-shrink, flex-basis and order";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "ui-engineer",
  topicSlug: "flexbox",
  idPrefix: "ui.flex",
  questions: [
    q(A, "What does display: flex do?", ["Hides the element from the normal layout", "Makes it a flex container for its children", "Makes every child element inline-level", "Turns it into a two-dimensional grid"], 1, "Only direct children are affected."),
    q(A, "What is the default flex-direction?", ["column", "row", "row-reverse", "wrap"], 1, "Items lay out left to right (in LTR)."),
    q(A, "What is the main axis with flex-direction: row?", ["Vertical", "Horizontal", "Diagonal", "None"], 1, "The cross axis is vertical."),
    q(A, "What is the main axis with flex-direction: column?", ["Horizontal", "Vertical", "Both", "None"], 1, "Axes swap."),
    q(A, "Are grandchildren of a flex container flex items?", ["Yes — flex is inherited", "No — only direct children", "Only div grandchildren", "Only when wrap is on"], 1, "Nest another flex container if needed."),
    q(A, "What does flex-direction: row-reverse do?", ["Stacks the items vertically", "Lays the row out right to left", "Wraps the items in reverse", "Nothing on a row container"], 1, "Visual order only."),
    q(A, "What does gap: 1rem do in a flex container?", ["Adds padding inside each item", "Adds space between items", "Adds margin outside the container", "Nothing — gap is grid-only"], 1, "Supported in flexbox now."),
    q(A, "What's the difference between display: flex and display: inline-flex?", ["None — they're aliases", "inline-flex makes the box itself inline", "inline-flex makes the items wrap", "flex is the inline-level one"], 1, "Children behave the same."),
    q(A, "Is Flexbox one-dimensional or two-dimensional?", ["Two-dimensional, like grid", "One-dimensional — one axis at a time", "Three-dimensional with z-index", "Neither — it's a flow layout"], 1, "Grid is two-dimensional."),

    q(B, "Which property aligns items along the main axis?", ["align-items", "justify-content", "align-content", "place-self"], 1, "justify = main axis."),
    q(B, "Which property aligns items along the cross axis?", ["justify-content", "align-items", "flex-wrap", "order"], 1, "align = cross axis."),
    q(B, "How do you centre a single child horizontally and vertically?", ["margin: auto on the child on its own", "flex + justify-content + align-items: center", "text-align: center plus line-height on parent", "vertical-align: middle on the child element"], 1, "Classic centring."),
    q(B, "What does justify-content: space-between do?", ["Equal space around every single item", "Ends at the edges, equal gaps between", "Items packed together in the centre", "Equal gaps, including at both ends"], 1, "No space at the ends."),
    q(B, "What does justify-content: space-evenly do?", ["Space only between the items", "Equal space between and at both ends", "Space only at the two ends", "Nothing in a row container"], 1, "All gaps equal."),
    q(B, "What does justify-content: space-around do?", ["Every gap, including the ends, is equal", "Equal space per side, so end gaps are half", "No space at all at the two outer ends", "Items packed together into the centre"], 1, "Half-size edges."),
    q(B, "What is the default align-items value?", ["center", "stretch", "flex-start", "baseline"], 1, "Items stretch to fill the cross axis."),
    q(B, "What does align-self do?", ["Aligns the container itself", "Overrides align-items for one item", "Sets that item's order", "Wraps that one item"], 1, "Per-item alignment."),
    q(B, "With flex-direction: column, which property centres items horizontally?", ["justify-content", "align-items", "text-align", "flex-wrap"], 1, "Horizontal is now the cross axis."),
    q(B, "What does margin-left: auto on the last item in a row do?", ["Nothing in a flex row", "Pushes it to the far right", "Centres that one item", "Hides the overflow"], 1, "Auto margins absorb free space."),
    q(B, "What does align-items: baseline do?", ["Centres the items", "Aligns by text baseline", "Stretches the items", "Wraps the items"], 1, "Useful with mixed font sizes."),

    q(C, "What is the default flex-wrap?", ["wrap", "nowrap", "wrap-reverse", "auto"], 1, "Items squeeze onto one line."),
    q(C, "What does flex-wrap: wrap do?", ["Hides any overflow", "Lets items move to new lines", "Reverses the item order", "Always stacks them vertically"], 1, "Multi-line flex."),
    q(C, "When does align-content have an effect?", ["Always, on any single-line flex container", "With multiple lines and spare cross space", "Never — it's a grid-only property", "Only when flex-direction is column"], 1, "Aligns the lines."),
    q(C, "What's the difference between align-items and align-content?", ["None — they're aliases", "Items within a line vs lines in the box", "Lines in the box vs items in a line", "align-content is grid-only"], 1, "Lines vs items."),
    q(C, "What does flex-flow: row wrap mean?", ["It's invalid shorthand", "Short for direction row + wrap", "Sets wrap only", "Sets row only"], 1, "Shorthand."),
    q(C, "Cards should wrap onto new rows on small screens. What's needed?", ["float: left on each card with a width", "flex-wrap: wrap plus a min card width", "flex-wrap: nowrap with a larger gap", "display: block on each of the cards"], 1, "Responsive wrapping."),
    q(C, "Why might items overflow the container instead of wrapping?", ["A browser bug", "nowrap is the default", "gap is set too large", "align-items is wrong"], 1, "Turn wrapping on."),

    q(D, "What does flex-grow: 1 on an item do?", ["Shrinks the item down", "Takes a share of spare space", "Fixes the item's width", "Hides the item"], 1, "Proportional growth."),
    q(D, "Two items have flex-grow 1 and 2. How is extra space shared?", ["Equally between them", "The second gets twice as much", "All of it to the first", "None — it stays empty"], 1, "Ratios of free space."),
    q(D, "What does flex-shrink: 0 do?", ["Grows the item", "Stops it shrinking", "Hides the item", "Wraps the item"], 1, "Good for fixed sidebars."),
    q(D, "What is flex-basis?", ["The item's colour or background", "Its starting main-axis size", "The gap placed after the item", "Its visual order in the row"], 1, "Like width in a row."),
    q(D, "What does flex: 1 expand to?", ["flex: 1 1 auto", "flex: 1 1 0%", "flex: 0 0 auto", "flex: 1 0 auto"], 1, "Equal-width items regardless of content."),
    q(D, "What's the default flex value for an item?", ["1 1 0", "0 1 auto", "1 0 auto", "0 0 auto"], 1, "Don't grow, can shrink, size by content."),
    q(D, "What does flex: none mean?", ["The item is hidden", "0 0 auto — fixed size", "1 1 0 — fully flexible", "It's invalid syntax"], 1, "Rigid item."),
    q(D, "What does order: -1 do on one item?", ["Hides the item", "Moves it before order-0 items", "Reverses all the items", "Nothing, as -1 is invalid"], 1, "Visual only."),
    q(D, "Why should order be used carefully?", ["It's slow to render", "Visual and DOM order differ", "It's been deprecated", "It's for grid only"], 1, "Accessibility."),
    q(D, "A sidebar should stay 250px and main content fill the rest. Which CSS works?", ["flex: 1 on both elements", "Sidebar 0 0 250px; main flex: 1", "Sidebar width: 100%; main auto", "Sidebar flex: 1; main flex: none"], 1, "Fixed + flexible."),

    q(E, "A long word or URL makes a flex item overflow. Common fix?", ["flex-wrap: wrap on the parent", "min-width: 0 on the item", "order: 1 on the item", "align-items: start on parent"], 1, "Flex items default to min-width: auto."),
    q(E, "Why doesn't justify-content: center vertically centre in a row container?", ["It's a known browser rendering bug", "In a row it's horizontal; use align-items", "It only works once flex-wrap is set", "It needs a gap value to take effect"], 1, "Know your axes."),
    q(E, "align-items: center does nothing on a short container. Why?", ["It's a known browser bug", "No spare height to centre in", "It needs flex-wrap to be set", "It needs an order on each item"], 1, "Give the container height."),
    q(E, "Setting width: 33.33% on three flex items with gap causes wrapping. Why?", ["It's a known browser bug", "Widths plus gaps exceed 100%", "gap is ignored for percentages", "It only happens without nowrap"], 1, "Account for gaps."),
    q(E, "Images in a flex row get squashed. Why?", ["It's a known browser bug", "Default flex-shrink — set it to 0", "It only happens without flex-wrap", "align-items: stretch squashes them"], 1, "Protect intrinsic sizes."),
    q(E, "When is Grid usually better than Flexbox?", ["Never — flexbox covers every case", "Two-dimensional rows and columns", "A single row of toolbar buttons", "Centring a single item in a box"], 1, "Pick by dimension."),
    q(E, "Using float for layout in modern CSS is...", ["Still best practice", "Outdated — use flex/grid", "Required for old layouts", "Faster than flexbox"], 1, "Floats are for wrapping text around images."),
    q(E, "Child items ignore display: flex on the grandparent. Why?", ["A browser bug", "Only direct children flex", "It needs flex-wrap", "It needs a gap"], 1, "Make the parent a flex container."),
    q(E, "Equal-height cards in a row happen automatically because...", ["It's just luck", "align-items stretches", "flex-wrap does it", "gap does it"], 1, "Stretch fills the cross axis."),
    q(E, "What does flex: 1 on all children of a nav do?", ["Nothing visible", "Shares width equally", "Stacks them vertically", "Hides the overflow"], 1, "Equal distribution."),
    q(A, "Which property sets the main axis direction?", ["flex-wrap", "flex-direction", "justify-content", "order"], 1, "row or column."),
    q(B, "What does justify-content: flex-end do in a row?", ["Centres the items", "Packs items at the end", "Stretches the items", "Wraps the items"], 1, "Right side in LTR."),
    q(D, "What happens to extra space if no item has flex-grow?", ["Items stretch to fill", "It stays empty", "It throws an error", "Items wrap instead"], 1, "Default flex-grow is 0."),
  ],
};
