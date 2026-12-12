import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "WCAG and the First Rule of ARIA";
const B = "Roles, States and Properties";
const C = "Accessible Names and Screen Readers";
const D = "Live Regions: Announcing Updates";
const F = "Keyboard Navigation";
const G = "Focus Management";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "ui-engineer",
  topicSlug: "accessibility-and-aria",
  idPrefix: "ui.a11y",
  questions: [
    q(A, "What is WCAG?", ["A CSS framework focused on accessible UI", "The W3C accessibility guidelines standard", "A browser extension that audits pages", "A screen reader built into Windows"], 1, "Published by the W3C."),
    q(A, "What do the WCAG principles POUR stand for?", ["Fast, Open, Usable, Robust", "Perceivable, Operable, Understandable, Robust", "Predictable, Optimised, Usable, Responsive", "Public, Open, User-first, Ready"], 1, "Four principles."),
    q(A, "Which WCAG conformance level do most organisations target?", ["A", "AA", "AAA", "B"], 1, "AA is the common legal benchmark."),
    q(A, "What is the first rule of ARIA?", ["Use ARIA on every interactive element", "Skip ARIA when native HTML does the job", "Always add a role to each element", "ARIA replaces semantic HTML entirely"], 1, "Native first."),
    q(A, "What's the minimum contrast ratio for normal body text at WCAG AA?", ["2:1", "4.5:1", "7:1", "10:1"], 1, "3:1 for large text."),
    q(A, "Does ARIA change how an element behaves (e.g. keyboard support)?", ["Yes — roles add keyboard support", "No — it only changes what AT is told", "Only role=\"button\" adds behaviour", "Only in Chromium-based browsers"], 1, "ARIA is semantics only."),
    q(A, "Why can bad ARIA be worse than no ARIA?", ["It can't — extra info never hurts", "It can announce wrong roles or states", "It slows down page rendering", "It breaks the CSS on the element"], 1, "No ARIA is better than bad ARIA."),

    q(B, "What does role=\"dialog\" tell assistive tech?", ["It's a link to another page", "The element is a dialog window", "The element is hidden from AT", "It's a section heading"], 1, "Pair with aria-modal and a label."),
    q(B, "What does aria-expanded=\"false\" on a menu button communicate?", ["The button is currently disabled", "The controlled content is collapsed", "The menu has been removed", "Nothing — it's only for styling"], 1, "Update it when toggled."),
    q(B, "What does aria-hidden=\"true\" do?", ["Hides it visually on screen", "Removes it from the a11y tree", "Disables clicks on it", "Deletes it from the DOM"], 1, "Still visible on screen."),
    q(B, "What's the difference between a role, a state and a property?", ["None — they're all the same", "Role: what; state: changes; property: static", "State is static; property changes over time", "Only roles exist in ARIA"], 1, "ARIA vocabulary."),
    q(B, "What does aria-controls=\"menu1\" indicate?", ["Styling from this element applies to menu1", "It controls the element with id menu1", "Focus moves to menu1 when Tab is pressed", "A tooltip with menu1's text is shown"], 1, "Relationship."),
    q(B, "What does aria-current=\"page\" do on a nav link?", ["Disables the link", "Marks the current page's link", "Hides the link from AT", "Bolds the link text"], 1, "Announced as 'current page'."),
    q(B, "What does aria-disabled=\"true\" do compared with the disabled attribute?", ["It's exactly the same thing", "Announces disabled, but stays focusable", "It removes the element from the page", "It's invalid ARIA, so it's ignored"], 1, "You must block actions yourself."),
    q(B, "Which role would you add to a <div> made into a toggle button (if you can't use <button>)?", ["role=\"link\" with an href attribute", "role=\"button\", aria-pressed, tabindex, keys", "role=\"switch\" with aria-checked only", "No role — a click handler is enough"], 1, "Lots of work — prefer <button>."),

    q(C, "What is an accessible name?", ["The element's id attribute", "The text AT announces for it", "The element's class name", "The component's file name"], 1, "Computed from content, labels or ARIA."),
    q(C, "What's the accessible name of an icon-only button with no text?", ["Its icon's file name", "Nothing — add an aria-label", "The word \"button\"", "Its CSS class name"], 1, "e.g. aria-label=\"Close\"."),
    q(C, "What does aria-labelledby do?", ["It adds a hover tooltip", "Names it from other elements' text", "It hides the visible labels", "It styles the referenced labels"], 1, "Reference by id."),
    q(C, "What does aria-describedby add?", ["The element's accessible name", "Extra text, like help or errors", "A role for the element", "Keyboard focus to the element"], 1, "Announced after the name."),
    q(C, "Which wins if both exist: aria-labelledby, aria-label or a <label>?", ["<label> always wins over ARIA", "aria-labelledby, aria-label, then labels", "aria-label always wins over the rest", "Whichever is written first in the markup"], 1, "Accessible name computation order."),
    q(C, "Name a screen reader.", ["Lighthouse", "NVDA or VoiceOver", "ESLint", "axe-core"], 1, "Test with real ones."),
    q(C, "How should a form error be linked to its input?", ["Red text below the field is enough", "aria-describedby to the error + aria-invalid", "A title tooltip shown on hover over it", "aria-label replaced with the error text"], 1, "Errors must be announced."),
    q(C, "Is colour alone enough to show a field is invalid?", ["Yes — red is universal", "No — add text or an icon", "Only if it's bright red", "Only with a red border"], 1, "Colour-blind users may miss it."),

    q(D, "What is a live region?", ["An embedded video player", "An area whose updates get announced", "A landmark around main content", "A form that submits on its own"], 1, "aria-live."),
    q(D, "What's the difference between aria-live=\"polite\" and \"assertive\"?", ["None — they're aliases", "Polite waits; assertive interrupts", "Assertive is the quieter one", "Polite isn't a valid value"], 1, "Use assertive sparingly."),
    q(D, "Which role is an implicit polite live region for status messages?", ["alert", "status", "dialog", "log only"], 1, "role=\"status\"."),
    q(D, "Which role is assertive, for important errors?", ["status", "alert", "note", "banner"], 1, "role=\"alert\"."),
    q(D, "Why must a live region exist in the DOM before content changes?", ["It's purely a convention with no real effect", "Readers watch existing regions; new ones get missed", "It makes the announced updates render faster", "It's needed so search engines index the updates"], 1, "Render it empty first."),
    q(D, "What should announce 'Item added to cart' without moving focus?", ["An alert() box", "A polite live region", "A page reload", "A console message"], 1, "Non-disruptive feedback."),
    q(D, "Why not mark the whole page as aria-live?", ["It's fine — more info is better", "Every change would be announced", "It's invalid on the body element", "It hides the content visually"], 1, "Keep regions small."),

    q(F, "Which key moves focus to the next interactive element?", ["Enter", "Tab", "Space", "Escape"], 1, "Shift+Tab moves back."),
    q(F, "Which keys activate a native button?", ["Only Enter", "Enter and Space", "Only Space", "Tab"], 1, "Links use Enter."),
    q(F, "What does tabindex=\"0\" do?", ["Removes it from focus", "Adds it to the tab order", "Makes it focus first", "Disables the element"], 1, "For custom widgets."),
    q(F, "What does tabindex=\"-1\" do?", ["Puts it first in tab order", "Focusable by script, not Tab", "Disables the element", "Hides it from readers"], 1, "Used for focus management."),
    q(F, "Why avoid positive tabindex values like tabindex=\"5\"?", ["They're invalid HTML", "They scramble the focus order", "They slow down tabbing", "They hide the elements"], 1, "Fix DOM order instead."),
    q(F, "Which key should close a modal dialog?", ["Tab", "Escape", "Enter", "Space"], 1, "Expected convention."),
    q(F, "What is a skip link?", ["A broken link that needs fixing", "A link jumping past nav to main", "A \"skip\" button in a video player", "A server-side redirect to the app"], 1, "Often visible on focus."),
    q(F, "What's the 'roving tabindex' pattern for?", ["Validating form fields", "Arrow keys within one Tab stop", "Styling visited links", "Lazy-loading images"], 1, "One tab stop per widget."),

    q(G, "Why should you never remove focus outlines without a replacement?", ["They're only cosmetic", "Keyboard users get lost", "It slows the page down", "It breaks the CSS"], 1, "Use :focus-visible styles."),
    q(G, "What does :focus-visible do?", ["Always shows focus rings", "Shows focus mainly for keyboard", "Hides all focus styles", "Animates the focus ring"], 1, "Best of both."),
    q(G, "When a modal opens, where should focus go?", ["Stay on the page behind", "Into the dialog", "Onto the footer", "Nowhere in particular"], 1, "Move focus in."),
    q(G, "When a modal closes, where should focus go?", ["To the top of the page", "Back to the opener", "To the page footer", "Nowhere in particular"], 1, "Restore context."),
    q(G, "What is a focus trap in a modal?", ["A bug that locks the keyboard", "Tab cycles within the open dialog", "A CSS hover effect on the modal", "An entry animation for the modal"], 1, "Native <dialog> with showModal helps."),
    q(G, "After deleting an item from a list, where should focus go?", ["Nowhere — it's fine to drop it", "A nearby item or the list heading", "The browser's address bar", "The page footer"], 1, "Don't lose focus to <body>."),
    q(G, "In a single-page app, what should happen to focus on route change?", ["Nothing — keep the old focus", "Move it to the new page's heading", "Do a full page reload", "Focus the footer links"], 1, "Mimic page loads."),

    q(E, "A clickable <div> with role=\"button\" but no keyboard handler. Problem?", ["None — the role is enough", "Keyboard users can't activate it", "It's invalid HTML markup", "It renders more slowly"], 1, "Use <button>."),
    q(E, "aria-hidden=\"true\" on a focusable button. Problem?", ["None — it's still clickable", "Tab reaches an element AT hides", "It hides the button visually", "It's invalid CSS on a button"], 1, "Never hide focusable content."),
    q(E, "Which tool helps catch accessibility issues automatically?", ["Prettier formatting", "axe or Lighthouse audits", "Webpack's bundle checks", "Jest snapshot tests"], 1, "Automated tools catch ~30–40%."),
    q(E, "Can automated tools alone prove a site is accessible?", ["Yes — a clean report is proof", "No — manual testing is still needed", "Only Lighthouse can prove it", "Only axe can prove it"], 1, "Combine both."),
    q(E, "A carousel auto-advances every 3 seconds with no pause control. Which WCAG area does it fail?", ["Contrast (Perceivable)", "Operable — allow pausing", "Language (Understandable)", "Headings (Robust)"], 1, "Provide pause/stop."),
  ],
};
