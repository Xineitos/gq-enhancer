import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Semantic vs Non-Semantic Elements";
const B = "Landmark Elements";
const C = "Headings and Document Outline";
const D = "Choosing the Right Element";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "ui-engineer",
  topicSlug: "semantic-html",
  idPrefix: "ui.sem",
  questions: [
    q(A, "What is semantic HTML?", ["HTML written with inline style attributes", "Elements that describe meaning, like <nav>", "HTML that's written without any CSS", "Markup made of only <div> and <span>"], 1, "Meaning, not appearance."),
    q(A, "Which element is non-semantic?", ["<article>", "<div>", "<header>", "<nav>"], 1, "<div> and <span> say nothing about content."),
    q(A, "Why does semantic HTML matter?", ["Browsers need it to render", "Accessibility, SEO, upkeep", "It makes the CSS faster", "It shrinks image sizes"], 1, "Assistive tech relies on it."),
    q(A, "What is <span> typically used for?", ["Major page sections", "Inline styling hooks", "Navigation menus", "Clickable buttons"], 1, "Inline, non-semantic."),
    q(A, "How do screen readers use semantic elements?", ["They ignore them completely", "They announce roles and landmarks", "They read the CSS for meaning", "They skip them to save time"], 1, "Navigation shortcuts."),
    q(A, "What's the semantic element for emphasised text?", ["<i>", "<em>", "<span>", "<b>"], 1, "<strong> for strong importance."),
    q(A, "What's the difference between <strong> and <b>?", ["None — they render and mean the same", "<strong> = importance; <b> = style", "<b> is the semantic one; <strong> isn't", "<strong> is deprecated in favour of <b>"], 1, "Meaning vs look."),
    q(A, "What does 'div soup' refer to?", ["Very fast-loading pages", "Nested <div>s with no meaning", "A CSS specificity bug", "A UI framework for divs"], 1, "Hard to navigate and maintain."),
    q(A, "Which element marks up a date or time machine-readably?", ["<date value=\"2026-12-07\">", "<time datetime=\"2026-12-07\">", "<span data-date=\"2026-12-07\">", "<clock>2026-12-07</clock>"], 1, "Helps parsers and assistive tech."),
    q(A, "Which element represents a self-contained figure with a caption?", ["<div> with a <p>", "<figure> + <figcaption>", "<img> with a title", "<section> with an <h2>"], 1, "Images, charts, code samples."),

    q(B, "What does <header> represent?", ["Only the very top of the page", "Intro content for its section", "The same thing as <head>", "Navigation links only"], 1, "Can appear in articles too."),
    q(B, "What is <nav> for?", ["Any list of links", "Major navigation blocks", "Footers", "Buttons"], 1, "Not every group of links."),
    q(B, "How many <main> elements should be visible on a page?", ["Any number", "One", "Two", "None"], 1, "The primary content."),
    q(B, "What does <footer> usually contain?", ["The page's main content", "Section info: ©, links, author", "Primary navigation only", "Script tags for the page"], 1, "Page or section footer."),
    q(B, "What is <aside> for?", ["The main page content", "Related side content", "The page header", "Form controls"], 1, "Complementary landmark."),
    q(B, "What does <article> represent?", ["Any styled box on the page", "Standalone content, like a post", "A sidebar of related links", "A heading and its subtitle"], 1, "Could be syndicated."),
    q(B, "What does <section> represent?", ["Any generic wrapper div", "A themed group with a heading", "A sidebar of related content", "A list of navigation links"], 1, "Give it a heading."),
    q(B, "What's a landmark?", ["An image map region", "A region AT can jump to", "A heading element", "An anchor link"], 1, "Navigation by region."),
    q(B, "Which landmark role does <main> map to?", ["banner", "main", "contentinfo", "complementary"], 1, "header → banner, footer → contentinfo."),
    q(B, "What role does a page-level <footer> map to?", ["banner", "contentinfo", "navigation", "main"], 1, "Only when not inside article/section."),
    q(B, "If a page has two <nav> elements, what should you add?", ["Nothing — it's fine as is", "aria-labels, e.g. \"Primary\"", "A wrapping div for each", "Unique IDs, and that's all"], 1, "Unique landmark names."),

    q(C, "How many <h1> elements are recommended per page?", ["None at all", "Usually one", "Six, one per level", "One per section, always"], 1, "Clear top-level topic."),
    q(C, "Why shouldn't you skip from <h1> to <h4>?", ["Browsers reject the page", "It breaks the outline", "Only an SEO penalty", "It renders slower"], 1, "Keep levels sequential."),
    q(C, "How do screen reader users often scan a page?", ["Reading every word", "Jumping through headings", "Using CSS", "Clicking images"], 1, "Headings are a table of contents."),
    q(C, "You want smaller text for a subsection title. What should you do?", ["Use <h5> for its smaller size", "Right level, sized with CSS", "Use <b> for a bold title", "Use a <span> with a class"], 1, "Level = structure, CSS = look."),
    q(C, "Is using <h3> just because it looks right acceptable?", ["Yes — looks are what count", "No — choose by hierarchy", "Only inside footers", "Only on mobile layouts"], 1, "Structure first."),
    q(C, "What should a <section> usually have?", ["An image", "A heading", "A footer", "A form"], 1, "Otherwise maybe it's a div."),
    q(C, "Which element is NOT a heading?", ["<h2>", "<header>", "<h6>", "<h1>"], 1, "<header> is a landmark."),
    q(C, "What does a good document outline look like?", ["Every heading as <h1>", "h1 → h2 → h3, nested", "Levels in any order", "Only <h2> headings"], 1, "Like a table of contents."),
    q(C, "Can headings be visually hidden but still available to screen readers?", ["No — hidden means hidden", "Yes — a visually-hidden class", "Only with display: none", "Only for the <h1>"], 1, "display:none hides from assistive tech too."),

    q(D, "Which element should trigger an action like 'Save'?", ["<div onclick>", "<button>", "<a href=\"#\">", "<span>"], 1, "Keyboard and role built in."),
    q(D, "Which element should navigate to another page?", ["<button>", "<a href=\"/pricing\">", "<div>", "<span onclick>"], 1, "Links go places; buttons do things."),
    q(D, "What does a <button> give you for free that a <div> doesn't?", ["A default colour", "Focus, keys and a role", "Built-in animations", "Nothing at all"], 1, "Native behaviour."),
    q(D, "Which element should group related form fields with a caption?", ["<div> with a heading", "<fieldset> + <legend>", "<section> + <h2>", "<table> + <caption>"], 1, "e.g. radio groups."),
    q(D, "How do you associate a label with an input?", ["Put the text next to it", "<label for> matching its id", "Use a placeholder attribute", "Use a title attribute"], 1, "Clicking the label focuses the input."),
    q(D, "When is <table> appropriate?", ["For page layout grids", "For tabular data", "Never, in modern HTML", "For form layouts"], 1, "Use CSS for layout."),
    q(D, "What should table header cells use?", ["<td> with bold text", "<th>, with scope", "<b> inside a <td>", "<head> in the row"], 1, "Screen readers announce headers."),
    q(D, "Which element is right for a list of steps in order?", ["<ul>", "<ol>", "<dl>", "<div>"], 1, "Ordered list."),
    q(D, "Which element pairs terms with descriptions?", ["<ul> with <li>", "<dl>, <dt>, <dd>", "<table> rows", "<ol> with <li>"], 1, "Description list."),
    q(D, "What's the default type of a <button> inside a <form>?", ["button", "submit", "reset", "none"], 1, "Set type=\"button\" for non-submit buttons."),
    q(D, "Which element shows a native expandable disclosure widget?", ["<div> with JS", "<details> + <summary>", "<dialog> element", "<menu> element"], 1, "No JavaScript needed."),

    q(E, "What's wrong with <div onclick=\"save()\">Save</div>?", ["Nothing — it works", "No focus, keys or role", "It's invalid HTML", "It renders slowly"], 1, "Use <button>."),
    q(E, "What's wrong with <a href=\"#\" onclick=\"openModal()\">?", ["Nothing — it works fine as a link", "It's an action — use <button>", "It's invalid HTML and won't parse", "It's slow because of the # href"], 1, "Links should have real destinations."),
    q(E, "Why is placeholder text not a replacement for a <label>?", ["It is a complete replacement for labels", "It vanishes and isn't reliably read", "Labels are deprecated in modern HTML", "Placeholders load faster than labels"], 1, "Always use labels."),
    q(E, "What should an <img> that conveys information have?", ["Nothing", "Descriptive alt text", "A title only", "A caption only"], 1, "alt describes the image's purpose."),
    q(E, "What should a purely decorative image have?", ["A detailed alt text", "alt=\"\" so it's skipped", "No alt attribute at all", "A title attribute instead"], 1, "Empty alt, not missing alt."),
    q(E, "Using <br><br> to create spacing between paragraphs is...", ["Best practice for spacing", "Poor — use <p> and CSS", "Required for paragraphs", "Semantic line spacing"], 1, "Structure vs presentation."),
    q(E, "Why avoid using <table> for page layout?", ["Tables render slowly", "Confuses AT; hard to adapt", "It's invalid HTML5", "Browsers block it"], 1, "Use Flexbox or Grid."),
    q(E, "A page has five <main> elements visible. What's the problem?", ["None — it's allowed", "Only one should be visible", "It's faster to render", "It boosts SEO"], 1, "One main per page."),
    q(E, "Is ARIA needed to give a <nav> element its navigation role?", ["Yes", "No — it's implicit", "Only on mobile", "Only with JavaScript"], 1, "Native semantics first."),
  ],
};
