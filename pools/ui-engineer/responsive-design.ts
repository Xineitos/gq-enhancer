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
    q(A, "What does <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> do?", ["Sets the font", "Makes the layout viewport match the device width so pages aren't zoomed out", "Disables zoom", "Loads CSS"], 1, "Essential for mobile."),
    q(A, "What happens on mobile without a viewport meta tag?", ["Nothing", "The page renders at a desktop width (~980px) and is shrunk to fit", "It crashes", "It uses print styles"], 1, "Media queries won't behave as expected."),
    q(A, "Why avoid user-scalable=no or maximum-scale=1?", ["They're slow", "They stop users zooming, which harms accessibility", "They're invalid", "They break CSS"], 1, "Let users zoom."),
    q(A, "Where does the viewport meta tag go?", ["In <body>", "In the <head>", "In CSS", "In JavaScript"], 1, "Meta tags live in head."),
    q(A, "What does initial-scale=1 set?", ["Font size", "The zoom level when the page first loads", "The width", "Pixel density"], 1, "1 = no zoom."),
    q(A, "Is a responsive site the same as a separate mobile site (m.example.com)?", ["Yes", "No — one codebase adapts to all screen sizes", "Only on iOS", "Only for apps"], 1, "Responsive design."),

    q(B, "What does mobile-first mean in CSS?", ["Only mobile styles", "Write base styles for small screens, then add min-width media queries for larger ones", "Desktop first", "Hide desktop"], 1, "Progressive enhancement."),
    q(B, "Which media query fits a mobile-first approach?", ["@media (max-width: 768px)", "@media (min-width: 768px)", "@media print", "@media (orientation: portrait) only"], 1, "min-width adds styles as screens grow."),
    q(B, "What does @media (min-width: 1024px) { ... } apply to?", ["Screens up to 1024px", "Viewports 1024px wide and wider", "Only 1024px", "Print"], 1, "Larger screens."),
    q(B, "Why is mobile-first often preferred?", ["Required", "Small screens get simpler CSS, and complexity is layered on as space allows", "Faster on desktop only", "SEO only"], 1, "Leaner base styles."),
    q(B, "How should breakpoints be chosen?", ["Exact device widths", "Where the content/layout starts to break", "Random", "Only 768px"], 1, "Content-driven breakpoints."),
    q(B, "What does @media (orientation: landscape) target?", ["Wide images", "Viewports wider than they are tall", "Printers", "Phones only"], 1, "Orientation feature."),
    q(B, "What does @media (hover: hover) detect?", ["Mouse position", "Whether the primary input can hover (e.g. a mouse)", "Touch screens", "Keyboards"], 1, "Avoid hover-only UI on touch."),

    q(C, "What is rem relative to?", ["The parent font size", "The root (html) font size", "The viewport", "Pixels"], 1, "Predictable scaling."),
    q(C, "What is em relative to?", ["Root font size", "The element's own (inherited) font size", "Viewport width", "Pixels"], 1, "Compounds when nested."),
    q(C, "Why prefer rem over px for font sizes?", ["Required", "Text scales with the user's browser font settings", "Faster", "Smaller CSS"], 1, "Accessibility."),
    q(C, "What does 1vw equal?", ["1px", "1% of the viewport width", "1% of the parent", "1rem"], 1, "vh for height."),
    q(C, "Why is 100vh tricky on mobile browsers?", ["It's invalid", "Browser toolbars change the visible height; dvh/svh units handle this", "It's too small", "It's fine"], 1, "Dynamic viewport units."),
    q(C, "What does width: 50% depend on?", ["The viewport", "The containing block's width", "Font size", "The root"], 1, "Percentages are relative to the parent."),
    q(C, "With html { font-size: 16px }, what is 1.5rem?", ["1.5px", "24px", "16px", "15px"], 1, "1.5 × 16."),
    q(C, "Why do nested em font sizes cause surprises?", ["They don't", "Each level multiplies the parent's size (e.g. 1.2em inside 1.2em = 1.44×)", "em is invalid", "They reset"], 1, "Use rem for consistency."),
    q(C, "What does max-width: 70ch on a paragraph do?", ["Sets height", "Limits line length to about 70 characters for readability", "Hides text", "Sets font"], 1, "ch is based on the '0' glyph width."),

    q(D, "What does clamp(1rem, 2.5vw, 2rem) do?", ["Always 2rem", "Scales with the viewport but stays between 1rem and 2rem", "Always 1rem", "Error"], 1, "min, preferred, max."),
    q(D, "What are clamp()'s three arguments?", ["width, height, depth", "minimum, preferred, maximum", "start, end, step", "x, y, z"], 1, "clamp(MIN, VAL, MAX)."),
    q(D, "Why combine rem with vw in clamp's preferred value, e.g. 1rem + 2vw?", ["Required", "So text still scales with user font settings, not only the viewport", "Faster", "Smaller CSS"], 1, "Pure vw ignores zoom preferences."),
    q(D, "What does fluid typography avoid?", ["Fonts", "Jumpy font size changes at fixed breakpoints", "Colours", "Images"], 1, "Smooth scaling."),
    q(D, "Can clamp() be used for spacing as well as fonts?", ["No", "Yes — e.g. padding: clamp(1rem, 4vw, 3rem)", "Only margins", "Only widths"], 1, "Any length."),
    q(D, "What is min(100%, 600px)?", ["Always 600px", "The smaller of the two — full width up to 600px", "Always 100%", "Error"], 1, "Like width + max-width."),
    q(D, "What is max(1rem, 2vw)?", ["Always 1rem", "The larger of the two values", "Always 2vw", "Error"], 1, "Ensures a minimum."),

    q(F, "What does img { max-width: 100%; height: auto; } achieve?", ["Fixed size", "Images shrink to fit their container while keeping aspect ratio", "Images stretch", "Images hide"], 1, "Basic responsive images."),
    q(F, "What does the srcset attribute provide?", ["Alt text", "A list of image files at different widths/densities for the browser to choose from", "CSS", "Lazy loading"], 1, "Saves bandwidth."),
    q(F, "What does the sizes attribute tell the browser?", ["File sizes", "How wide the image will be displayed at different viewport sizes", "Image formats", "Alt text"], 1, "Used with width descriptors in srcset."),
    q(F, "When should you use the <picture> element?", ["Always", "For art direction (different crops) or different formats like AVIF/WebP with fallbacks", "Never", "For icons only"], 1, "<source> elements per condition."),
    q(F, "What does loading=\"lazy\" do on an image?", ["Lowers quality", "Defers loading until the image is near the viewport", "Hides it", "Loads it first"], 1, "Don't lazy-load the hero image."),
    q(F, "Why set width and height attributes on images?", ["Required", "The browser reserves space, preventing layout shift (CLS)", "Faster download", "SEO only"], 1, "Aspect ratio is known early."),
    q(F, "What does object-fit: cover do?", ["Stretches the image", "Fills the box while keeping aspect ratio, cropping overflow", "Shows the whole image with bars", "Hides it"], 1, "contain shows the whole image."),
    q(F, "What does aspect-ratio: 16 / 9 do?", ["Crops images", "Keeps an element's width-to-height ratio as it resizes", "Sets the font", "Nothing"], 1, "Great for video embeds."),

    q(G, "What do container queries respond to?", ["The viewport", "The size of a containing element", "The device type", "User preferences"], 1, "Component-level responsiveness."),
    q(G, "What must you set on the parent to use container queries?", ["display: flex", "container-type: inline-size (or container)", "position: relative", "overflow: hidden"], 1, "Defines a query container."),
    q(G, "Which syntax queries a container?", ["@media (container > 400px)", "@container (min-width: 400px) { ... }", "@query 400px", "@size"], 1, "@container rule."),
    q(G, "Why are container queries useful for reusable components?", ["Speed", "A card can adapt to the space it's placed in (sidebar vs main) regardless of viewport", "Required", "SEO"], 1, "Context-aware components."),
    q(G, "What unit is relative to a query container's width?", ["vw", "cqw", "rem", "em"], 1, "Container query units."),
    q(G, "Can container queries replace all media queries?", ["Yes", "No — page-level layout and user preferences still use media queries", "Only for images", "Only on mobile"], 1, "They complement each other."),

    q(E, "What does @media (prefers-reduced-motion: reduce) let you do?", ["Speed up animations", "Reduce or remove animations for users who request less motion", "Hide images", "Dark mode"], 1, "Vestibular disorders."),
    q(E, "What does @media (prefers-color-scheme: dark) detect?", ["Battery", "The user's OS preference for a dark theme", "Screen size", "Contrast"], 1, "Provide dark styles."),
    q(E, "Why is a fixed width like width: 1200px on a container a problem?", ["It isn't", "It causes horizontal scrolling on smaller screens — use max-width", "It's invalid", "It's slow"], 1, "max-width: 1200px; width: 100%."),
    q(E, "Why test responsive layouts on real devices too?", ["Not needed", "Emulators miss touch behaviour, browser UI and performance differences", "Required by law", "SEO"], 1, "DevTools isn't everything."),
    q(E, "Text is tiny on phones even with responsive CSS. Most likely cause?", ["Fonts", "Missing viewport meta tag", "Too many breakpoints", "rem units"], 1, "Check the meta tag first."),
    q(E, "Why should tap targets be large enough (around 44×44px)?", ["Style", "Small targets are hard to hit on touch screens", "Required by CSS", "SEO"], 1, "Usability and WCAG guidance."),
    q(E, "Hover-only menus on touch devices cause what problem?", ["None", "Users can't reach content that only appears on hover", "Faster", "Better SEO"], 1, "Provide tap/click alternatives."),
  ],
};
