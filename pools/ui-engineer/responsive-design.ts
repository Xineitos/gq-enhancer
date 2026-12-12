import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Viewport Meta Tag";
const B = "Mobile-First Media Queries";
const C = "Relative Units";
const D = "Fluid Typography with clamp()";
const F = "Flexible and Responsive Images";
const G = "Container Queries";
const E = "User Preference Media Features and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "ui-engineer",
  topicSlug: "responsive-design",
  idPrefix: "ui.resp",
  questions: [
    q(A, "What does <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> do?", ["Sets the default font for mobile", "Matches the layout width to the device", "Disables pinch zoom on mobile", "Loads the mobile stylesheet"], 1, "Essential for mobile."),
    q(A, "What happens on mobile without a viewport meta tag?", ["Nothing — mobile is the default", "It renders ~980px wide and shrinks", "The page fails to load at all", "The browser uses print styles"], 1, "Media queries won't behave as expected."),
    q(A, "Why avoid user-scalable=no or maximum-scale=1?", ["They slow the page down", "They block zoom, hurting a11y", "They're invalid meta values", "They break media queries"], 1, "Let users zoom."),
    q(A, "Where does the viewport meta tag go?", ["In <body>", "In the <head>", "In CSS", "In JavaScript"], 1, "Meta tags live in head."),
    q(A, "What does initial-scale=1 set?", ["The base font size", "The zoom on first load", "The layout width", "The pixel density"], 1, "1 = no zoom."),
    q(A, "Is a responsive site the same as a separate mobile site (m.example.com)?", ["Yes — both serve mobile users", "No — one codebase adapts to all", "Only on iOS devices", "Only for native apps"], 1, "Responsive design."),

    q(B, "What does mobile-first mean in CSS?", ["Writing only mobile styles", "Small-screen base, then min-width queries", "Desktop base, then max-width queries", "Hiding desktop content on phones"], 1, "Progressive enhancement."),
    q(B, "Which media query fits a mobile-first approach?", ["@media (max-width: 768px)", "@media (min-width: 768px)", "@media print", "@media (orientation: portrait) only"], 1, "min-width adds styles as screens grow."),
    q(B, "What does @media (min-width: 1024px) { ... } apply to?", ["Screens up to 1024px", "Viewports 1024px and up", "Exactly 1024px only", "Print layouts only"], 1, "Larger screens."),
    q(B, "Why is mobile-first often preferred?", ["It's required by browsers", "Small screens get simple CSS first", "It's faster on desktop only", "It only helps SEO"], 1, "Leaner base styles."),
    q(B, "How should breakpoints be chosen?", ["Exact popular device widths", "Where the layout breaks", "At random round numbers", "Only at 768px"], 1, "Content-driven breakpoints."),
    q(B, "What does @media (orientation: landscape) target?", ["Wide images in the page", "Viewports wider than tall", "Printers in landscape", "Phones held sideways only"], 1, "Orientation feature."),
    q(B, "What does @media (hover: hover) detect?", ["The mouse's current position", "If the main input can hover", "Whether there's a touch screen", "Whether a keyboard is attached"], 1, "Avoid hover-only UI on touch."),

    q(C, "What is rem relative to?", ["The parent font size", "The root (html) font size", "The viewport", "Pixels"], 1, "Predictable scaling."),
    q(C, "What is em relative to?", ["The root font size", "Its own font size", "The viewport width", "A fixed 16px"], 1, "Compounds when nested."),
    q(C, "Why prefer rem over px for font sizes?", ["Browsers require rem for fonts", "It follows user font settings", "It renders faster than px", "It makes the CSS file smaller"], 1, "Accessibility."),
    q(C, "What does 1vw equal?", ["1px", "1% of the viewport width", "1% of the parent", "1rem"], 1, "vh for height."),
    q(C, "Why is 100vh tricky on mobile browsers?", ["It's invalid on mobile browsers", "Toolbars change it; use dvh/svh", "It's always slightly too small", "It's fine — it works everywhere"], 1, "Dynamic viewport units."),
    q(C, "What does width: 50% depend on?", ["The viewport's width", "Its containing block", "The font size", "The root element"], 1, "Percentages are relative to the parent."),
    q(C, "With html { font-size: 16px }, what is 1.5rem?", ["1.5px", "24px", "16px", "15px"], 1, "1.5 × 16."),
    q(C, "Why do nested em font sizes cause surprises?", ["They don't — em is a fixed size", "Each level multiplies the parent's", "em is invalid inside nested tags", "They reset to 16px at each level"], 1, "Use rem for consistency."),
    q(C, "What does max-width: 70ch on a paragraph do?", ["Sets the paragraph height", "Caps lines at ~70 characters", "Hides text past 70 chars", "Sets the font to 70ch"], 1, "ch is based on the '0' glyph width."),

    q(D, "What does clamp(1rem, 2.5vw, 2rem) do?", ["Always 2rem on all screens", "Scales, kept within 1–2rem", "Always 1rem, the minimum", "2.5vw with no limits at all"], 1, "min, preferred, max."),
    q(D, "What are clamp()'s three arguments?", ["width, height, depth", "minimum, preferred, maximum", "start, end, step", "x, y, z"], 1, "clamp(MIN, VAL, MAX)."),
    q(D, "Why combine rem with vw in clamp's preferred value, e.g. 1rem + 2vw?", ["clamp requires mixed units", "It still respects user font size", "It renders faster that way", "It makes the CSS smaller"], 1, "Pure vw ignores zoom preferences."),
    q(D, "What does fluid typography avoid?", ["Custom web fonts", "Jumpy size changes at breakpoints", "Colour clashes across themes", "Oversized images on mobile"], 1, "Smooth scaling."),
    q(D, "Can clamp() be used for spacing as well as fonts?", ["No — fonts only", "Yes — padding too", "Only for margins", "Only for widths"], 1, "Any length."),
    q(D, "What is min(100%, 600px)?", ["Always 600px wide", "Full width, up to 600px", "Always 100% wide", "At least 600px wide"], 1, "Like width + max-width."),
    q(D, "What is max(1rem, 2vw)?", ["Always 1rem, the first", "The larger of the two", "Always 2vw, the second", "The smaller of the two"], 1, "Ensures a minimum."),

    q(F, "What does img { max-width: 100%; height: auto; } achieve?", ["A fixed size for every image", "Fits container, keeps ratio", "Stretches to fill its box", "Crops overflow from images"], 1, "Basic responsive images."),
    q(F, "What does the srcset attribute provide?", ["Alt text per size", "Files at different widths", "CSS for each image", "Lazy loading rules"], 1, "Saves bandwidth."),
    q(F, "What does the sizes attribute tell the browser?", ["The files' sizes in KB", "The display width per viewport", "Which formats to load", "Alt text per size"], 1, "Used with width descriptors in srcset."),
    q(F, "When should you use the <picture> element?", ["Always, for every image", "For art direction or AVIF/WebP", "Never — srcset covers it", "Only for icon sprites"], 1, "<source> elements per condition."),
    q(F, "What does loading=\"lazy\" do on an image?", ["Lowers image quality", "Waits until near view", "Hides the image", "Loads it first"], 1, "Don't lazy-load the hero image."),
    q(F, "Why set width and height attributes on images?", ["HTML requires them", "Space is reserved, so no shift", "Images download faster", "It's only for SEO"], 1, "Aspect ratio is known early."),
    q(F, "What does object-fit: cover do?", ["Stretches to fit the box", "Fills the box, cropping", "Fits it with letterboxing", "Hides the image"], 1, "contain shows the whole image."),
    q(F, "What does aspect-ratio: 16 / 9 do?", ["Crops images to 16:9 only", "Keeps its ratio as it resizes", "Sets the font size ratio", "Nothing on block elements"], 1, "Great for video embeds."),

    q(G, "What do container queries respond to?", ["The viewport size", "A container's size", "The device type", "User preferences"], 1, "Component-level responsiveness."),
    q(G, "What must you set on the parent to use container queries?", ["display: flex", "container-type", "position: relative", "overflow: hidden"], 1, "Defines a query container."),
    q(G, "Which syntax queries a container?", ["@media (container > 400px)", "@container (min-width: 400px)", "@query (min-width: 400px)", "@size (min-width: 400px)"], 1, "@container rule."),
    q(G, "Why are container queries useful for reusable components?", ["They render faster", "Cards adapt to their own space", "Components require them", "They help with SEO"], 1, "Context-aware components."),
    q(G, "What unit is relative to a query container's width?", ["vw", "cqw", "rem", "em"], 1, "Container query units."),
    q(G, "Can container queries replace all media queries?", ["Yes — they're a full superset", "No — page layout still uses media", "Only for images", "Only on mobile"], 1, "They complement each other."),

    q(E, "What does @media (prefers-reduced-motion: reduce) let you do?", ["Speed up the animations", "Cut motion for those who ask", "Hide images on slow devices", "Switch to dark mode"], 1, "Vestibular disorders."),
    q(E, "What does @media (prefers-color-scheme: dark) detect?", ["Battery saver mode", "The OS dark theme setting", "The screen's size", "High-contrast mode"], 1, "Provide dark styles."),
    q(E, "Why is a fixed width like width: 1200px on a container a problem?", ["It isn't — it's centred", "Small screens scroll sideways", "It's invalid CSS", "It renders slowly"], 1, "max-width: 1200px; width: 100%."),
    q(E, "Why test responsive layouts on real devices too?", ["It isn't needed", "Emulators miss real quirks", "It's required by law", "It's needed for SEO"], 1, "DevTools isn't everything."),
    q(E, "Text is tiny on phones even with responsive CSS. Most likely cause?", ["Fonts", "Missing viewport meta tag", "Too many breakpoints", "rem units"], 1, "Check the meta tag first."),
    q(E, "Why should tap targets be large enough (around 44×44px)?", ["It's only a style choice", "Small ones are hard to tap", "CSS requires that size", "It improves SEO ranking"], 1, "Usability and WCAG guidance."),
    q(E, "Hover-only menus on touch devices cause what problem?", ["None — taps trigger hover", "Hover-only content is unreachable", "They load faster on touch", "They improve SEO"], 1, "Provide tap/click alternatives."),
  ],
};
