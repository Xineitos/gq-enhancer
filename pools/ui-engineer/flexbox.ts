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
    q(A, "What does display: flex do?", ["Hides the element", "Makes the element a flex container; its direct children become flex items", "Makes items inline", "Creates a grid"], 1, "Only direct children are affected."),
    q(A, "What is the default flex-direction?", ["column", "row", "row-reverse", "wrap"], 1, "Items lay out left to right (in LTR)."),
    q(A, "What is the main axis with flex-direction: row?", ["Vertical", "Horizontal", "Diagonal", "None"], 1, "The cross axis is vertical."),
    q(A, "What is the main axis with flex-direction: column?", ["Horizontal", "Vertical", "Both", "None"], 1, "Axes swap."),
    q(A, "Are grandchildren of a flex container flex items?", ["Yes", "No — only direct children", "Only divs", "Only with wrap"], 1, "Nest another flex container if needed."),
    q(A, "What does flex-direction: row-reverse do?", ["Stacks vertically", "Lays items out right to left along the row", "Wraps items", "Nothing"], 1, "Visual order only."),
    q(A, "What does gap: 1rem do in a flex container?", ["Adds padding", "Adds space between flex items", "Adds margin outside", "Nothing in flex"], 1, "Supported in flexbox now."),
    q(A, "What's the difference between display: flex and display: inline-flex?", ["None", "inline-flex makes the container itself inline-level", "inline-flex wraps", "flex is inline"], 1, "Children behave the same."),
    q(A, "Is Flexbox one-dimensional or two-dimensional?", ["Two-dimensional", "One-dimensional — it lays out along one axis at a time", "Three-dimensional", "None"], 1, "Grid is two-dimensional."),

    q(B, "Which property aligns items along the main axis?", ["align-items", "justify-content", "align-content", "place-self"], 1, "justify = main axis."),
    q(B, "Which property aligns items along the cross axis?", ["justify-content", "align-items", "flex-wrap", "order"], 1, "align = cross axis."),
    q(B, "How do you centre a single child horizontally and vertically?", ["margin: auto only", "display: flex; justify-content: center; align-items: center", "text-align: center", "float: center"], 1, "Classic centring."),
    q(B, "What does justify-content: space-between do?", ["Equal space around each item", "First and last items at the edges, equal space between the rest", "Centres items", "Stacks items"], 1, "No space at the ends."),
    q(B, "What does justify-content: space-evenly do?", ["Space only between", "Equal space between items and at both ends", "Space only at ends", "Nothing"], 1, "All gaps equal."),
    q(B, "What does justify-content: space-around do?", ["All gaps equal", "Each item gets equal space on both sides, so end gaps are half the inner gaps", "No end gaps", "Centres"], 1, "Half-size edges."),
    q(B, "What is the default align-items value?", ["center", "stretch", "flex-start", "baseline"], 1, "Items stretch to fill the cross axis."),
    q(B, "What does align-self do?", ["Aligns the container", "Overrides align-items for one item", "Sets order", "Wraps"], 1, "Per-item alignment."),
    q(B, "With flex-direction: column, which property centres items horizontally?", ["justify-content", "align-items", "text-align", "flex-wrap"], 1, "Horizontal is now the cross axis."),
    q(B, "What does margin-left: auto on the last item in a row do?", ["Nothing", "Pushes that item to the far right", "Centres it", "Hides it"], 1, "Auto margins absorb free space."),
    q(B, "What does align-items: baseline do?", ["Centres", "Aligns items by their text baselines", "Stretches", "Wraps"], 1, "Useful with mixed font sizes."),

    q(C, "What is the default flex-wrap?", ["wrap", "nowrap", "wrap-reverse", "auto"], 1, "Items squeeze onto one line."),
    q(C, "What does flex-wrap: wrap do?", ["Hides overflow", "Lets items move onto new lines when they don't fit", "Reverses items", "Stacks vertically always"], 1, "Multi-line flex."),
    q(C, "When does align-content have an effect?", ["Always", "Only when there are multiple lines (wrapping) and extra cross-axis space", "Never", "Only with column"], 1, "Aligns the lines."),
    q(C, "What's the difference between align-items and align-content?", ["None", "align-items aligns items within a line; align-content aligns the lines within the container", "Reversed", "align-content is for grid only"], 1, "Lines vs items."),
    q(C, "What does flex-flow: row wrap mean?", ["Error", "Shorthand for flex-direction: row and flex-wrap: wrap", "Wrap only", "Row only"], 1, "Shorthand."),
    q(C, "Cards should wrap onto new rows on small screens. What's needed?", ["float: left", "flex-wrap: wrap plus a flex-basis/min width on cards", "nowrap", "display: block"], 1, "Responsive wrapping."),
    q(C, "Why might items overflow the container instead of wrapping?", ["Bug", "flex-wrap defaults to nowrap", "gap is set", "align-items"], 1, "Turn wrapping on."),

    q(D, "What does flex-grow: 1 on an item do?", ["Shrinks it", "Lets it take a share of the available extra space", "Fixes its width", "Hides it"], 1, "Proportional growth."),
    q(D, "Two items have flex-grow 1 and 2. How is extra space shared?", ["Equally", "The second gets twice as much extra space as the first", "All to the first", "None"], 1, "Ratios of free space."),
    q(D, "What does flex-shrink: 0 do?", ["Grows the item", "Prevents the item from shrinking below its basis", "Hides it", "Wraps it"], 1, "Good for fixed sidebars."),
    q(D, "What is flex-basis?", ["The item's colour", "The item's starting size along the main axis before growing or shrinking", "The gap", "The order"], 1, "Like width in a row."),
    q(D, "What does flex: 1 expand to?", ["flex: 1 1 auto", "flex: 1 1 0%", "flex: 0 0 auto", "flex: 1 0 auto"], 1, "Equal-width items regardless of content."),
    q(D, "What's the default flex value for an item?", ["1 1 0", "0 1 auto", "1 0 auto", "0 0 auto"], 1, "Don't grow, can shrink, size by content."),
    q(D, "What does flex: none mean?", ["Hidden", "0 0 auto — neither grow nor shrink", "1 1 0", "Error"], 1, "Rigid item."),
    q(D, "What does order: -1 do on one item?", ["Hides it", "Moves it visually before items with order 0", "Reverses all", "Nothing"], 1, "Visual only."),
    q(D, "Why should order be used carefully?", ["It's slow", "Visual order differs from DOM order, confusing keyboard and screen reader users", "It's deprecated", "Only for grid"], 1, "Accessibility."),
    q(D, "A sidebar should stay 250px and main content fill the rest. Which CSS works?", ["Both flex: 1", "Sidebar flex: 0 0 250px; main flex: 1", "Sidebar width: 100%", "main flex: none"], 1, "Fixed + flexible."),

    q(E, "A long word or URL makes a flex item overflow. Common fix?", ["flex-wrap", "min-width: 0 on the item (plus overflow-wrap)", "order", "align-items"], 1, "Flex items default to min-width: auto."),
    q(E, "Why doesn't justify-content: center vertically centre in a row container?", ["Bug", "In a row, justify-content works horizontally; use align-items for vertical", "It needs wrap", "It needs gap"], 1, "Know your axes."),
    q(E, "align-items: center does nothing on a short container. Why?", ["Bug", "The container has no extra height to centre within", "Needs wrap", "Needs order"], 1, "Give the container height."),
    q(E, "Setting width: 33.33% on three flex items with gap causes wrapping. Why?", ["Bug", "Widths plus gaps exceed 100% — use flex: 1 or calc()", "gap is ignored", "Needs nowrap"], 1, "Account for gaps."),
    q(E, "Images in a flex row get squashed. Why?", ["Bug", "Default flex-shrink lets them shrink — set flex-shrink: 0 or min-width", "Needs wrap", "align-items"], 1, "Protect intrinsic sizes."),
    q(E, "When is Grid usually better than Flexbox?", ["Never", "For two-dimensional layouts that align rows and columns together", "For a single row of buttons", "For centring one item"], 1, "Pick by dimension."),
    q(E, "Using float for layout in modern CSS is...", ["Best practice", "Outdated — use Flexbox or Grid", "Required", "Faster"], 1, "Floats are for wrapping text around images."),
    q(E, "Child items ignore display: flex on the grandparent. Why?", ["Bug", "Flex applies only to direct children of the container", "Needs wrap", "Needs gap"], 1, "Make the parent a flex container."),
    q(E, "Equal-height cards in a row happen automatically because...", ["Magic", "align-items defaults to stretch", "flex-wrap", "gap"], 1, "Stretch fills the cross axis."),
    q(E, "What does flex: 1 on all children of a nav do?", ["Nothing", "Makes them share the width equally", "Stacks them", "Hides them"], 1, "Equal distribution."),
    q(A, "Which property sets the main axis direction?", ["flex-wrap", "flex-direction", "justify-content", "order"], 1, "row or column."),
    q(B, "What does justify-content: flex-end do in a row?", ["Centres", "Packs items toward the end of the main axis", "Stretches", "Wraps"], 1, "Right side in LTR."),
    q(D, "What happens to extra space if no item has flex-grow?", ["Items stretch", "It stays empty (distributed by justify-content)", "Error", "Items wrap"], 1, "Default flex-grow is 0."),
  ],
};
