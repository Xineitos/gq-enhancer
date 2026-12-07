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
    q(A, "What is WCAG?", ["A CSS framework", "Web Content Accessibility Guidelines — the standard for accessible web content", "A browser", "A screen reader"], 1, "Published by the W3C."),
    q(A, "What do the WCAG principles POUR stand for?", ["Fast, Open, Usable, Robust", "Perceivable, Operable, Understandable, Robust", "Public, Open, User, Ready", "None"], 1, "Four principles."),
    q(A, "Which WCAG conformance level do most organisations target?", ["A", "AA", "AAA", "B"], 1, "AA is the common legal benchmark."),
    q(A, "What is the first rule of ARIA?", ["Use ARIA everywhere", "Don't use ARIA if a native HTML element or attribute already does the job", "Always add role", "ARIA replaces HTML"], 1, "Native first."),
    q(A, "What's the minimum contrast ratio for normal body text at WCAG AA?", ["2:1", "4.5:1", "7:1", "10:1"], 1, "3:1 for large text."),
    q(A, "Does ARIA change how an element behaves (e.g. keyboard support)?", ["Yes", "No — it only changes what assistive tech is told; you must add behaviour", "Only role=button", "Only in Chrome"], 1, "ARIA is semantics only."),
    q(A, "Why can bad ARIA be worse than no ARIA?", ["It can't", "It can announce wrong roles or states, misleading users", "It slows the page", "It breaks CSS"], 1, "No ARIA is better than bad ARIA."),

    q(B, "What does role=\"dialog\" tell assistive tech?", ["It's a link", "The element is a dialog window", "It's hidden", "It's a heading"], 1, "Pair with aria-modal and a label."),
    q(B, "What does aria-expanded=\"false\" on a menu button communicate?", ["The button is disabled", "The controlled content is currently collapsed", "The menu is deleted", "Nothing"], 1, "Update it when toggled."),
    q(B, "What does aria-hidden=\"true\" do?", ["Hides visually", "Removes the element from the accessibility tree", "Disables clicks", "Deletes it"], 1, "Still visible on screen."),
    q(B, "What's the difference between a role, a state and a property?", ["None", "Role: what it is. State: changing condition (aria-checked). Property: more static traits (aria-label)", "All the same", "Only roles exist"], 1, "ARIA vocabulary."),
    q(B, "What does aria-controls=\"menu1\" indicate?", ["Styling", "This element controls the element with id menu1", "Focus order", "A tooltip"], 1, "Relationship."),
    q(B, "What does aria-current=\"page\" do on a nav link?", ["Disables it", "Indicates the link for the current page", "Hides it", "Bolds it"], 1, "Announced as 'current page'."),
    q(B, "What does aria-disabled=\"true\" do compared with the disabled attribute?", ["Same", "It announces disabled but doesn't prevent interaction or remove focus by itself", "It removes the element", "It's invalid"], 1, "You must block actions yourself."),
    q(B, "Which role would you add to a <div> made into a toggle button (if you can't use <button>)?", ["role=\"link\"", "role=\"button\" plus aria-pressed, tabindex=\"0\" and key handlers", "role=\"heading\"", "No role"], 1, "Lots of work — prefer <button>."),

    q(C, "What is an accessible name?", ["The id", "The text assistive tech announces for an element", "The class", "The file name"], 1, "Computed from content, labels or ARIA."),
    q(C, "What's the accessible name of an icon-only button with no text?", ["Its icon", "Nothing — add aria-label or visually hidden text", "Button", "Its class"], 1, "e.g. aria-label=\"Close\"."),
    q(C, "What does aria-labelledby do?", ["Adds a tooltip", "Uses the text of other element(s) as this element's name", "Hides labels", "Styles labels"], 1, "Reference by id."),
    q(C, "What does aria-describedby add?", ["The name", "Extra descriptive text, e.g. help or error messages", "A role", "Focus"], 1, "Announced after the name."),
    q(C, "Which wins if both exist: aria-labelledby, aria-label or a <label>?", ["<label>", "aria-labelledby, then aria-label, then native labels", "aria-label always", "Random"], 1, "Accessible name computation order."),
    q(C, "Name a screen reader.", ["Lighthouse", "NVDA, JAWS or VoiceOver", "ESLint", "axe"], 1, "Test with real ones."),
    q(C, "How should a form error be linked to its input?", ["Red text only", "aria-describedby pointing to the error message, plus aria-invalid=\"true\"", "A tooltip", "Console log"], 1, "Errors must be announced."),
    q(C, "Is colour alone enough to show a field is invalid?", ["Yes", "No — add text or an icon too", "Only red", "Only with borders"], 1, "Colour-blind users may miss it."),

    q(D, "What is a live region?", ["A video", "An area whose updates are announced by screen readers automatically", "A landmark", "A form"], 1, "aria-live."),
    q(D, "What's the difference between aria-live=\"polite\" and \"assertive\"?", ["None", "Polite waits for the user to pause; assertive interrupts immediately", "Assertive is quieter", "Polite is invalid"], 1, "Use assertive sparingly."),
    q(D, "Which role is an implicit polite live region for status messages?", ["alert", "status", "dialog", "log only"], 1, "role=\"status\"."),
    q(D, "Which role is assertive, for important errors?", ["status", "alert", "note", "banner"], 1, "role=\"alert\"."),
    q(D, "Why must a live region exist in the DOM before content changes?", ["Style", "Screen readers watch existing regions; injecting the region with its text may not be announced", "Speed", "SEO"], 1, "Render it empty first."),
    q(D, "What should announce 'Item added to cart' without moving focus?", ["An alert() box", "A polite live region", "A page reload", "A console message"], 1, "Non-disruptive feedback."),
    q(D, "Why not mark the whole page as aria-live?", ["It's fine", "Every change would be announced, overwhelming users", "It's invalid", "It hides content"], 1, "Keep regions small."),

    q(F, "Which key moves focus to the next interactive element?", ["Enter", "Tab", "Space", "Escape"], 1, "Shift+Tab moves back."),
    q(F, "Which keys activate a native button?", ["Only Enter", "Enter and Space", "Only Space", "Tab"], 1, "Links use Enter."),
    q(F, "What does tabindex=\"0\" do?", ["Removes focus", "Adds the element to the natural tab order", "Makes it first", "Disables it"], 1, "For custom widgets."),
    q(F, "What does tabindex=\"-1\" do?", ["Adds to tab order first", "Makes it focusable by script but not by Tab", "Disables it", "Hides it"], 1, "Used for focus management."),
    q(F, "Why avoid positive tabindex values like tabindex=\"5\"?", ["Invalid", "They create a confusing focus order that doesn't match the page", "They're slow", "They hide elements"], 1, "Fix DOM order instead."),
    q(F, "Which key should close a modal dialog?", ["Tab", "Escape", "Enter", "Space"], 1, "Expected convention."),
    q(F, "What is a skip link?", ["A broken link", "A link at the top that jumps keyboard users past navigation to main content", "A footer link", "A redirect"], 1, "Often visible on focus."),
    q(F, "What's the 'roving tabindex' pattern for?", ["Forms", "Composite widgets (tabs, toolbars) where arrow keys move focus within one Tab stop", "Links", "Images"], 1, "One tab stop per widget."),

    q(G, "Why should you never remove focus outlines without a replacement?", ["They're ugly", "Keyboard users can't see where they are", "It's slower", "It breaks CSS"], 1, "Use :focus-visible styles."),
    q(G, "What does :focus-visible do?", ["Always shows focus", "Shows focus styles mainly for keyboard focus, not mouse clicks", "Hides focus", "Animates focus"], 1, "Best of both."),
    q(G, "When a modal opens, where should focus go?", ["Stay on the page", "Into the dialog (e.g. its first focusable element or heading)", "To the footer", "Nowhere"], 1, "Move focus in."),
    q(G, "When a modal closes, where should focus go?", ["The top of the page", "Back to the element that opened it", "The footer", "Nowhere"], 1, "Restore context."),
    q(G, "What is a focus trap in a modal?", ["A bug", "Keeping Tab focus cycling within the open dialog", "A CSS effect", "An animation"], 1, "Native <dialog> with showModal helps."),
    q(G, "After deleting an item from a list, where should focus go?", ["Nowhere", "A sensible nearby element, like the next item or the list heading", "The browser bar", "The footer"], 1, "Don't lose focus to <body>."),
    q(G, "In a single-page app, what should happen to focus on route change?", ["Nothing", "Move focus to the new page's heading or main content (and announce it)", "Reload", "Focus the footer"], 1, "Mimic page loads."),

    q(E, "A clickable <div> with role=\"button\" but no keyboard handler. Problem?", ["None", "Keyboard users can't activate it", "Invalid HTML", "It's slow"], 1, "Use <button>."),
    q(E, "aria-hidden=\"true\" on a focusable button. Problem?", ["None", "Users can tab to an element screen readers say doesn't exist", "It's hidden visually", "It's invalid CSS"], 1, "Never hide focusable content."),
    q(E, "Which tool helps catch accessibility issues automatically?", ["Prettier", "axe / Lighthouse accessibility audits", "Webpack", "Jest only"], 1, "Automated tools catch ~30–40%."),
    q(E, "Can automated tools alone prove a site is accessible?", ["Yes", "No — manual keyboard and screen reader testing is still needed", "Only Lighthouse", "Only axe"], 1, "Combine both."),
    q(E, "A carousel auto-advances every 3 seconds with no pause control. Which WCAG area does it fail?", ["Contrast", "Operable — users need to pause moving content", "Language", "Headings"], 1, "Provide pause/stop."),
  ],
};
