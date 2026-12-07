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
    q(A, "What is semantic HTML?", ["HTML with inline styles", "Using elements that describe the meaning of content, like <nav> or <button>", "HTML without CSS", "Only <div> and <span>"], 1, "Meaning, not appearance."),
    q(A, "Which element is non-semantic?", ["<article>", "<div>", "<header>", "<nav>"], 1, "<div> and <span> say nothing about content."),
    q(A, "Why does semantic HTML matter?", ["It's required to render", "Better accessibility, SEO and maintainability", "Faster CSS", "Smaller images"], 1, "Assistive tech relies on it."),
    q(A, "What is <span> typically used for?", ["Page sections", "Inline grouping for styling when no semantic element fits", "Navigation", "Buttons"], 1, "Inline, non-semantic."),
    q(A, "How do screen readers use semantic elements?", ["They ignore them", "They announce roles and let users jump between landmarks and headings", "They read CSS", "They skip them"], 1, "Navigation shortcuts."),
    q(A, "What's the semantic element for emphasised text?", ["<i>", "<em>", "<span>", "<b>"], 1, "<strong> for strong importance."),
    q(A, "What's the difference between <strong> and <b>?", ["None", "<strong> conveys importance; <b> is stylistic bold", "<b> is semantic", "<strong> is deprecated"], 1, "Meaning vs look."),
    q(A, "What does 'div soup' refer to?", ["Fast pages", "Markup built from nested <div>s with no semantic meaning", "A CSS bug", "A framework"], 1, "Hard to navigate and maintain."),
    q(A, "Which element marks up a date or time machine-readably?", ["<date>", "<time datetime=\"2026-12-07\">", "<span>", "<clock>"], 1, "Helps parsers and assistive tech."),
    q(A, "Which element represents a self-contained figure with a caption?", ["<div>", "<figure> with <figcaption>", "<img> only", "<section>"], 1, "Images, charts, code samples."),

    q(B, "What does <header> represent?", ["Only the top of the page", "Introductory content for its nearest section or the page", "The <head> element", "Navigation only"], 1, "Can appear in articles too."),
    q(B, "What is <nav> for?", ["Any list of links", "Major navigation blocks", "Footers", "Buttons"], 1, "Not every group of links."),
    q(B, "How many <main> elements should be visible on a page?", ["Any number", "One", "Two", "None"], 1, "The primary content."),
    q(B, "What does <footer> usually contain?", ["The main content", "Information about its section: copyright, links, author", "Navigation only", "Scripts"], 1, "Page or section footer."),
    q(B, "What is <aside> for?", ["Main content", "Content tangentially related, like a sidebar or callout", "Headers", "Forms"], 1, "Complementary landmark."),
    q(B, "What does <article> represent?", ["Any box", "Self-contained content that makes sense on its own, like a blog post or card", "A sidebar", "A heading"], 1, "Could be syndicated."),
    q(B, "What does <section> represent?", ["Any div", "A thematic grouping of content, usually with a heading", "A sidebar", "A link list"], 1, "Give it a heading."),
    q(B, "What's a landmark?", ["An image", "A region (header, nav, main, footer...) assistive tech lets users jump to", "A heading", "A link"], 1, "Navigation by region."),
    q(B, "Which landmark role does <main> map to?", ["banner", "main", "contentinfo", "complementary"], 1, "header → banner, footer → contentinfo."),
    q(B, "What role does a page-level <footer> map to?", ["banner", "contentinfo", "navigation", "main"], 1, "Only when not inside article/section."),
    q(B, "If a page has two <nav> elements, what should you add?", ["Nothing", "An aria-label to distinguish them, e.g. \"Primary\" and \"Footer\"", "A div", "IDs only"], 1, "Unique landmark names."),

    q(C, "How many <h1> elements are recommended per page?", ["None", "Typically one, describing the page", "Six", "One per section always"], 1, "Clear top-level topic."),
    q(C, "Why shouldn't you skip from <h1> to <h4>?", ["Browsers reject it", "It breaks the logical outline screen reader users navigate", "SEO penalty only", "It's slower"], 1, "Keep levels sequential."),
    q(C, "How do screen reader users often scan a page?", ["Reading every word", "Jumping through headings", "Using CSS", "Clicking images"], 1, "Headings are a table of contents."),
    q(C, "You want smaller text for a subsection title. What should you do?", ["Use <h5> for size", "Use the correct heading level and style its size with CSS", "Use <b>", "Use <span>"], 1, "Level = structure, CSS = look."),
    q(C, "Is using <h3> just because it looks right acceptable?", ["Yes", "No — pick levels by hierarchy, not appearance", "Only in footers", "Only for mobile"], 1, "Structure first."),
    q(C, "What should a <section> usually have?", ["An image", "A heading describing its content", "A footer", "A form"], 1, "Otherwise maybe it's a div."),
    q(C, "Which element is NOT a heading?", ["<h2>", "<header>", "<h6>", "<h1>"], 1, "<header> is a landmark."),
    q(C, "What does a good document outline look like?", ["All <h1>", "h1 → h2 → h3 nested logically by topic", "Random levels", "Only <h2>"], 1, "Like a table of contents."),
    q(C, "Can headings be visually hidden but still available to screen readers?", ["No", "Yes — with a visually-hidden (sr-only) CSS class", "Only with display:none", "Only <h1>"], 1, "display:none hides from assistive tech too."),

    q(D, "Which element should trigger an action like 'Save'?", ["<div onclick>", "<button>", "<a href=\"#\">", "<span>"], 1, "Keyboard and role built in."),
    q(D, "Which element should navigate to another page?", ["<button>", "<a href=\"/pricing\">", "<div>", "<span onclick>"], 1, "Links go places; buttons do things."),
    q(D, "What does a <button> give you for free that a <div> doesn't?", ["Colour", "Focusability, keyboard activation (Enter/Space) and a button role", "Animations", "Nothing"], 1, "Native behaviour."),
    q(D, "Which element should group related form fields with a caption?", ["<div>", "<fieldset> with <legend>", "<section>", "<table>"], 1, "e.g. radio groups."),
    q(D, "How do you associate a label with an input?", ["Put text nearby", "<label for=\"email\"> matching the input's id (or wrap the input)", "Use placeholder", "Use title"], 1, "Clicking the label focuses the input."),
    q(D, "When is <table> appropriate?", ["For page layout", "For tabular data with rows and columns", "Never", "For forms"], 1, "Use CSS for layout."),
    q(D, "What should table header cells use?", ["<td>", "<th> (with scope where helpful)", "<b>", "<head>"], 1, "Screen readers announce headers."),
    q(D, "Which element is right for a list of steps in order?", ["<ul>", "<ol>", "<dl>", "<div>"], 1, "Ordered list."),
    q(D, "Which element pairs terms with descriptions?", ["<ul>", "<dl> with <dt> and <dd>", "<table>", "<ol>"], 1, "Description list."),
    q(D, "What's the default type of a <button> inside a <form>?", ["button", "submit", "reset", "none"], 1, "Set type=\"button\" for non-submit buttons."),
    q(D, "Which element shows a native expandable disclosure widget?", ["<div>", "<details> with <summary>", "<dialog>", "<menu>"], 1, "No JavaScript needed."),

    q(E, "What's wrong with <div onclick=\"save()\">Save</div>?", ["Nothing", "Not focusable or keyboard-operable and has no button role", "Invalid HTML", "It's slow"], 1, "Use <button>."),
    q(E, "What's wrong with <a href=\"#\" onclick=\"openModal()\">?", ["Nothing", "It's an action, not navigation — use a <button>", "Invalid", "It's slow"], 1, "Links should have real destinations."),
    q(E, "Why is placeholder text not a replacement for a <label>?", ["It is", "It disappears when typing, has poor contrast and isn't reliably announced", "Labels are deprecated", "Placeholders are faster"], 1, "Always use labels."),
    q(E, "What should an <img> that conveys information have?", ["Nothing", "Descriptive alt text", "A title only", "A caption only"], 1, "alt describes the image's purpose."),
    q(E, "What should a purely decorative image have?", ["Detailed alt", "alt=\"\" so screen readers skip it", "No alt attribute", "title text"], 1, "Empty alt, not missing alt."),
    q(E, "Using <br><br> to create spacing between paragraphs is...", ["Best practice", "Poor — use <p> elements and CSS margins", "Required", "Semantic"], 1, "Structure vs presentation."),
    q(E, "Why avoid using <table> for page layout?", ["It's slow", "It confuses assistive tech and makes responsive layouts hard", "It's invalid", "Browsers block it"], 1, "Use Flexbox or Grid."),
    q(E, "A page has five <main> elements visible. What's the problem?", ["None", "Only one main landmark should be visible; it confuses navigation", "It's faster", "SEO boost"], 1, "One main per page."),
    q(E, "Is ARIA needed to give a <nav> element its navigation role?", ["Yes", "No — it's implicit", "Only on mobile", "Only with JavaScript"], 1, "Native semantics first."),
  ],
};
