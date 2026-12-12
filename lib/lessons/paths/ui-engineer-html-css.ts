import type { Lesson } from "../types";

// UI Engineer — HTML Semantics & Accessibility, CSS Layout & Responsive Design
export const uiHtmlCssLessons: Lesson[] = [
  // ── HTML Semantics & Accessibility ──────────────────────────────────────
  {
    slug: "semantic-html",
    title: "Semantic HTML",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Semantic HTML means choosing elements for what they mean, not how they look. Browsers, screen readers, search engines and other developers all rely on that meaning. Use case 1: A screen reader user jumping straight to the main content or the navigation because the page uses <main> and <nav> landmarks. Use case 2: A product page that search engines understand better because its headings and article structure tell them what the page is about and which text is the title. Use case 3: A button that works with the keyboard for free because it's a real <button>, not a <div> with a click handler. The GQ tests which element fits a piece of content and why.",
      },
      {
        heading: "Semantic vs Non-Semantic Elements",
        content:
          "<div> and <span> carry no meaning — they're generic containers for styling. Semantic elements describe their content: <header>, <nav>, <main>, <article>, <button>, <time>. A page built entirely from divs (\"div soup\") looks the same visually but gives assistive technology nothing to work with: a screen reader user hears plain text with no navigation, no main area and no headings to jump to, so they have to listen through the whole page.",
        code: `<!-- Div soup: no meaning -->
<div class="header">
  <div class="nav">...</div>
</div>
<div class="content">...</div>

<!-- Semantic: structure is clear to browsers and screen readers -->
<header>
  <nav>...</nav>
</header>
<main>...</main>`,
      },
      {
        heading: "Landmark Elements",
        content:
          "<header> is introductory content for the page or a section (logo, title). <nav> wraps major navigation links. <main> holds the page's primary content — there should be only one visible <main> per page, because \"skip to main content\" shortcuts jump to it and two would leave users guessing which is the real one. <article> is self-contained content that makes sense on its own (a blog post, a product card, a comment). <section> groups related content and should usually have a heading (if it has nothing to call it, it's probably just a styling wrapper — a <div>). <aside> is tangential content (a sidebar, related links). <footer> holds closing content (copyright, contact links). Screen readers expose <header>, <nav>, <main>, <aside> and <footer> as landmarks users can jump between (a <header> or <footer> only counts when it belongs to the whole page, not when it sits inside an <article> or <section>).",
        code: `<body>
  <header>
    <a href="/"><img src="logo.svg" alt="Shop home"></a>
    <nav aria-label="Main">
      <ul>
        <li><a href="/products">Products</a></li>
        <li><a href="/cart">Cart</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <h1>Wireless Headphones</h1>
      <section>
        <h2>Specifications</h2>
        ...
      </section>
    </article>
    <aside>
      <h2>Related products</h2>
      ...
    </aside>
  </main>

  <footer>© 2026 Shop</footer>
</body>`,
      },
      {
        heading: "Headings and Document Outline",
        content:
          "Headings (<h1>–<h6>) create the page outline that screen reader users navigate by. Use one <h1> for the page's main title and go down levels in order (h2 under h1, h3 under h2) without skipping — a jump from h1 to h4 makes screen reader users think they've missed sections h2 and h3. Choose the heading level for its place in the structure, never for its visual size — use CSS to change the size.",
        code: `<h1>Account settings</h1>
  <h2>Profile</h2>
    <h3>Photo</h3>
  <h2>Security</h2>
    <h3>Password</h3>

<!-- ✗ Skipping from h1 to h4 because h4 "looks the right size" -->`,
      },
      {
        heading: "Choosing the Right Element",
        content:
          "Use <button> for actions (submit, open a menu) and <a href> for navigation to another page or location — they behave differently for keyboards and assistive tech: a button is announced as \"button\" and works with Enter and Space, while a link is announced as \"link\", works with Enter only and can be opened in a new tab. Use lists (<ul>, <ol>) for groups of items, <table> with <th> and <caption> for tabular data (not for layout — screen readers announce layout tables as rows and columns of data), <figure> with <figcaption> for images with captions, <time datetime> for dates, and <label> connected to every form input.",
        code: `<button type="button" onclick="openMenu()">Menu</button>   <!-- action -->
<a href="/orders">View orders</a>                           <!-- navigation -->

<label for="email">Email</label>
<input id="email" type="email" name="email">

<figure>
  <img src="chart.png" alt="Sales rose 20% in Q4">
  <figcaption>Quarterly sales, 2026</figcaption>
</figure>

<p>Delivered on <time datetime="2026-12-07">7 December</time></p>`,
      },
      {
        heading: "Common Traps",
        content:
          "A <div onclick> isn't focusable or keyboard-operable — use <button>. Using <section> as a generic wrapper with no heading (use <div> for pure styling). More than one visible <main>. Using <br> or empty paragraphs for spacing instead of CSS. Using headings or <strong> just to make text bigger or bold — screen readers then list that text as a section title or announce it as important when it's neither. Links with vague text like \"click here\" — link text should make sense out of context.",
      },
    ],
  },
  {
    slug: "accessibility-and-aria",
    title: "Accessibility & ARIA",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Around one in six people has a disability, and many more use keyboards, zoom or screen readers some of the time. Accessibility is also a legal requirement in many countries and a common audit item. Use case 1: A modal dialog that moves keyboard focus inside when it opens and returns it to the trigger button when it closes. Use case 2: A form that announces \"Email is required\" to screen reader users when submission fails. Use case 3: A custom dropdown that works entirely with Tab, arrow keys, Enter and Escape. The GQ tests ARIA roles and states, keyboard navigation, focus management and screen reader support.",
      },
      {
        heading: "WCAG and the First Rule of ARIA",
        content:
          "The Web Content Accessibility Guidelines (WCAG) organise requirements under four principles — content must be Perceivable, Operable, Understandable and Robust (POUR) — with levels A, AA (the usual target) and AAA. ARIA (Accessible Rich Internet Applications) adds roles and attributes that describe UI to assistive technology. The first rule of ARIA: if a native HTML element already does the job, use it instead. ARIA only changes what's announced — it adds no keyboard behaviour or functionality.",
        code: `<!-- ✓ Native: focusable, Enter/Space work, announced as a button -->
<button>Save</button>

<!-- ✗ ARIA imitation: you must add tabindex, key handlers and focus styles yourself -->
<div role="button" tabindex="0" onclick="save()" onkeydown="...">Save</div>`,
      },
      {
        heading: "Roles, States and Properties",
        content:
          "Roles say what something is (role=\"dialog\", \"tablist\", \"tab\", \"alert\", \"navigation\"). States describe its current condition and change as the user interacts (aria-expanded, aria-selected, aria-checked, aria-disabled, aria-invalid). Properties describe relationships and labels (aria-label, aria-labelledby, aria-describedby, aria-controls). Keep states in sync with the UI using JavaScript — HTML won't update them for you, so a menu that opens while aria-expanded stays \"false\" is announced as collapsed.",
        code: `<button aria-expanded="false" aria-controls="faq-1">Shipping options</button>
<div id="faq-1" hidden>We ship worldwide...</div>
<!-- When opened: set aria-expanded="true" and remove hidden -->

<input id="email" aria-invalid="true" aria-describedby="email-error">
<p id="email-error">Enter a valid email address.</p>

<button aria-label="Close dialog">✕</button>   <!-- icon-only button needs a name -->`,
      },
      {
        heading: "Accessible Names and Screen Readers",
        content:
          "Every interactive element needs an accessible name. A <label> gives inputs their name (placeholder text is not a label: it vanishes as soon as the user types and isn't reliably announced as the field's name). Images need alt text that conveys their purpose; decorative images use alt=\"\" so they're skipped. aria-labelledby points to visible text; aria-label provides an invisible name. aria-hidden=\"true\" hides decorative content from screen readers. A visually-hidden CSS class keeps text available to screen readers while hiding it on screen.",
        code: `<img src="avatar.jpg" alt="Ana Lopez">             <!-- informative -->
<img src="divider.svg" alt="">                    <!-- decorative: skipped -->
<span aria-hidden="true">★★★★☆</span>
<span class="visually-hidden">Rated 4 out of 5</span>

.visually-hidden {
  position: absolute; width: 1px; height: 1px;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
}`,
      },
      {
        heading: "Live Regions: Announcing Updates",
        content:
          "Screen readers don't notice content that changes on its own (a cart count updating, a save confirmation, a search result count). An aria-live region announces changes: aria-live=\"polite\" waits until the user is idle; role=\"alert\" (assertive) interrupts for urgent messages like errors. The aria-live region should exist in the page (empty) before its content changes — screen readers watch regions that are already there, so one inserted together with its message is often never announced.",
        code: `<div aria-live="polite" id="status"></div>
<script>
  document.getElementById("status").textContent = "3 results found";   // announced
</script>

<div role="alert">Payment failed. Please check your card details.</div>`,
      },
      {
        heading: "Keyboard Navigation",
        content:
          "Everything must work with a keyboard alone: Tab and Shift+Tab move between interactive elements in DOM order, Enter activates links and buttons, Space activates buttons and checkboxes, arrow keys move within composite widgets (tabs, menus, radio groups) and Escape closes dialogs and menus. tabindex=\"0\" adds a custom element to the tab order; tabindex=\"-1\" makes it focusable by script but not by Tab; positive tabindex values jump ahead of every other element, so Tab no longer follows the page — avoid them. Keep the DOM order matching the visual order, or focus jumps around the screen as the user tabs.",
        code: `<!-- Custom widget: in the tab order + keyboard support -->
<div role="tab" tabindex="0" aria-selected="true">Overview</div>

el.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") activate();
  if (e.key === "ArrowRight") focusNextTab();
});`,
      },
      {
        heading: "Focus Management",
        content:
          "Focus must always be visible and go somewhere sensible. Never remove focus outlines without a replacement (keyboard users would lose track of where they are) — style :focus-visible instead. When a modal opens, move focus into it (to its heading or first control), keep Tab cycling inside it (a focus trap), close it on Escape and return focus to the element that opened it. After deleting an item or navigating in a single-page app, move focus to a logical place so the user isn't lost. The native <dialog> element with showModal() handles much of this for you.",
        code: `button:focus-visible {
  outline: 3px solid #f97316;     /* visible focus for keyboard users */
  outline-offset: 2px;
}

const dialog = document.querySelector("dialog");
const opener = document.activeElement;
dialog.showModal();               // focus moves inside, background is inert
dialog.addEventListener("close", () => opener.focus());   // return focus`,
      },
      {
        heading: "Common Traps",
        content:
          "aria-hidden=\"true\" on an element that can still receive focus creates an invisible, focusable trap — Tab lands on it but the screen reader announces nothing. Adding redundant roles to native elements (<button role=\"button\">) — it adds nothing, and a wrong role overrides the right one. Using placeholder as the only label. Low colour contrast — normal text needs at least 4.5:1 against its background. Conveying meaning by colour alone (a red border with no text). outline: none with no replacement. Forgetting to update aria-expanded when a menu opens.",
      },
    ],
  },

  // ── CSS Layout & Responsive Design ──────────────────────────────────────
  {
    slug: "flexbox",
    title: "Flexbox",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Flexbox is the go-to tool for laying out items in a single row or column — navbars, toolbars, card footers, centering. Use case 1: A navbar with the logo on the left and links pushed to the right. Use case 2: Perfectly centering a loading spinner in its container. Use case 3: A row of buttons that wraps onto the next line on small screens. The GQ tests the axes, justify-content vs align-items, flex-wrap and the flex shorthand.",
      },
      {
        heading: "Container, Items and the Two Axes",
        content:
          "display: flex on a parent makes it a flex container, and its direct children become flex items. flex-direction sets the main axis: row (default, left to right) or column (top to bottom), plus row-reverse and column-reverse. The cross axis is perpendicular to it. justify-content aligns items along the main axis; align-items aligns them along the cross axis — so they swap visual directions when you change flex-direction.",
        code: `.toolbar {
  display: flex;
  flex-direction: row;       /* main axis: horizontal */
  justify-content: space-between;   /* spread along the row */
  align-items: center;       /* vertically centered (cross axis) */
  gap: 12px;                 /* space between items */
}`,
      },
      {
        heading: "Alignment Values",
        content:
          "justify-content: flex-start, flex-end, center, space-between (first and last at the edges, equal gaps between), space-around and space-evenly. align-items: stretch (default — items fill the cross axis), flex-start, flex-end, center and baseline. align-self overrides align-items for a single item. gap sets spacing between items without margins.",
        code: `/* Center anything, horizontally and vertically */
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

/* Push the last link to the right */
.nav { display: flex; gap: 16px; }
.nav .login { margin-left: auto; }   /* auto margin absorbs free space */`,
      },
      {
        heading: "Wrapping and align-content",
        content:
          "By default flex items stay on one line and shrink to fit (flex-wrap: nowrap) — on a narrow screen they get squashed, or spill out of the container once they can't shrink any further. flex-wrap: wrap lets them move onto new lines when they run out of space. In a wrapping container, align-content distributes the lines along the cross axis (it has no effect without flex-wrap: wrap, because the container is then always a single line).",
        code: `.tags {
  display: flex;
  flex-wrap: wrap;        /* items flow onto new lines */
  gap: 8px;
}`,
      },
      {
        heading: "flex-grow, flex-shrink, flex-basis and order",
        content:
          "flex-grow decides how much of the leftover space an item takes (0 by default — it doesn't grow). flex-shrink decides how much it shrinks when space runs out (1 by default). flex-basis is its starting size before growing or shrinking (auto by default). The shorthand flex: 1 means 1 1 0% — grow, shrink and start from zero — which gives equal-width columns (as long as no item holds content wider than its share; see Common Traps). flex: none means don't grow or shrink. order changes the visual order but not the tab or reading order, which still follow the HTML — so keyboard focus can jump around the screen; use it carefully.",
        code: `.sidebar { flex: 0 0 240px; }   /* fixed 240px, never grows or shrinks */
.content { flex: 1; }            /* takes all remaining space */

.columns > div { flex: 1; }      /* three equal-width columns */

.card { display: flex; flex-direction: column; }
.card .footer { margin-top: auto; }   /* footer stuck to the bottom of the card */`,
      },
      {
        heading: "Common Traps",
        content:
          "Expecting justify-content to center vertically in a row — that's align-items. Changing to flex-direction: column and forgetting the two properties swap visual roles. Long text or wide content refusing to shrink, because flex items default to min-width: auto — set min-width: 0 (or overflow: hidden) on the item. Using order to rearrange content, which confuses keyboard and screen reader users because they still get the HTML order. Flex properties only affect direct children, not grandchildren.",
        code: `.item {
  flex: 1;
  min-width: 0;            /* allows the item to shrink below its content width */
}
.item .title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis; /* now the ellipsis actually appears */
}`,
      },
    ],
  },
  {
    slug: "css-grid",
    title: "CSS Grid",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "CSS Grid lays out content in rows and columns at the same time, which makes page layouts and card galleries short and robust. Use case 1: A page layout with a header, sidebar, main area and footer defined in a few lines with named areas. Use case 2: A product gallery that automatically fits as many cards per row as the screen allows — no media queries. Use case 3: A dashboard where one widget spans two columns. The GQ tests fr units, repeat/minmax, item placement, template areas and auto-fit vs auto-fill.",
      },
      {
        heading: "Defining Columns and Rows",
        content:
          "display: grid makes a grid container. grid-template-columns and grid-template-rows define the tracks. The fr unit takes a fraction of the free space — what's left after fixed-size tracks and gaps are taken out. repeat(3, 1fr) means three equal columns. minmax(200px, 1fr) means \"at least 200px, otherwise share the space\". gap sets the space between rows and columns.",
        code: `.layout {
  display: grid;
  grid-template-columns: 240px 1fr;     /* fixed sidebar + flexible content */
  grid-template-rows: auto 1fr auto;    /* header, content, footer */
  gap: 16px;
  min-height: 100vh;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);   /* four equal columns */
}`,
      },
      {
        heading: "Placing Items with Line Numbers",
        content:
          "Grid lines are numbered from 1 at the start; -1 is the last line of the explicit grid. grid-column: 1 / 3 spans from line 1 to line 3 (two columns). span 2 spans two tracks from wherever the item lands. grid-row works the same way vertically.",
        code: `.featured {
  grid-column: 1 / 3;     /* columns 1 and 2 */
}
.banner {
  grid-column: 1 / -1;    /* full width, first line to last line */
}
.tall {
  grid-row: span 2;       /* two rows tall */
}`,
      },
      {
        heading: "Named Template Areas",
        content:
          "grid-template-areas draws the layout as text: each string is a row, each word a cell. Items are assigned to areas with grid-area. A dot (.) leaves a cell empty. Areas must be rectangular — an L-shaped area makes the whole grid-template-areas declaration invalid, so the browser ignores it. Redefining the areas inside a media query rearranges the whole layout without touching the HTML.",
        code: `.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}
.page > header { grid-area: header; }
.page > nav    { grid-area: sidebar; }
.page > main   { grid-area: main; }
.page > footer { grid-area: footer; }

@media (max-width: 700px) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas: "header" "main" "sidebar" "footer";
  }
}`,
      },
      {
        heading: "Responsive Grids: auto-fit vs auto-fill",
        content:
          "repeat(auto-fit, minmax(220px, 1fr)) creates as many columns as fit, each at least 220px — a responsive gallery with no media queries. The difference: auto-fill keeps empty tracks when there are fewer items than columns, so items stay at their minimum size; auto-fit collapses empty tracks so the existing items stretch to fill the row. Items beyond the defined rows go into implicit rows sized by grid-auto-rows.",
        code: `.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  grid-auto-rows: 300px;       /* height of rows created automatically */
  gap: 20px;
}`,
      },
      {
        heading: "Grid vs Flexbox and Common Traps",
        content:
          "Use Grid for two-dimensional layout (rows and columns together, page structure, galleries) and Flexbox for one-dimensional alignment (a row of buttons, a navbar). They work well together — a grid of cards, each using flex inside. Traps: line numbers start at 1, not 0 (grid-column: 0 / 2 is invalid and ignored); -1 refers to the explicit grid only, so 1 / -1 doesn't stretch over columns the browser added automatically; a 1fr track's minimum is auto, so it won't shrink below its content — one long URL stretches its column, squeezing the others or overflowing the grid — use minmax(0, 1fr); and grid properties apply only to direct children.",
        code: `.cols { grid-template-columns: repeat(3, minmax(0, 1fr)); }   /* columns stay equal, whatever the content */`,
      },
    ],
  },
  {
    slug: "responsive-design",
    title: "Responsive Design",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "More than half of web traffic comes from phones, and the same interface also has to work on tablets, laptops and huge monitors. Responsive design makes one codebase adapt to all of them. Use case 1: A checkout form that's a single column on mobile and two columns on desktop. Use case 2: Headings that scale smoothly between screen sizes using clamp() instead of jumping at breakpoints. Use case 3: A product card component that changes layout based on the space it's given (container queries), whether it's in a sidebar or the main grid. The GQ tests mobile-first media queries, relative units, fluid typography, responsive images and container queries.",
      },
      {
        heading: "The Viewport Meta Tag",
        content:
          "Without this tag, mobile browsers render the page at a desktop width (around 980px) and zoom out, so your small-screen media queries never match (the page thinks it's 980px wide) and phone users get a tiny, zoomed-out desktop layout they have to pinch to read. It belongs in the <head> of every responsive page.",
        code: `<meta name="viewport" content="width=device-width, initial-scale=1">`,
      },
      {
        heading: "Mobile-First Media Queries",
        content:
          "Mobile-first means writing the base styles for small screens, then adding complexity for larger screens with min-width media queries. It keeps the mobile CSS simple: phones use the base rules as they are, instead of getting desktop styles and then undoing them. Desktop-first uses max-width queries to undo desktop styles, which tends to pile up overrides — miss one and a desktop style leaks onto phones. Pick breakpoints where your content starts to look wrong, not for specific devices — new screen sizes appear every year, but your content's breaking points don't move.",
        code: `/* Base: mobile — single column */
.products { display: grid; grid-template-columns: 1fr; gap: 16px; }

/* Tablet and up */
@media (min-width: 640px) {
  .products { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .products { grid-template-columns: repeat(4, 1fr); }
}`,
      },
      {
        heading: "Relative Units",
        content:
          "rem is relative to the root font size (usually 16px), so 1.5rem = 24px and everything scales if the user increases their browser font size — prefer it for font sizes and spacing. em is relative to the element's own font size — or, inside font-size itself, the parent's — so nested em font sizes multiply (1.2em inside 1.2em is 1.44× the outer size). % is relative to the parent. vw and vh are 1% of the viewport width and height; on mobile, 100vh can be taller than the visible area because of browser toolbars, so the bottom of a full-height section hides behind them — dvh (dynamic viewport height) tracks the visible area and is often better. ch is the width of the \"0\" character — good for limiting line length.",
        code: `html { font-size: 100%; }          /* respects the user's setting (16px default) */
h1   { font-size: 2rem; }           /* 32px, scales with user settings */
.btn { padding: 0.5em 1em; }        /* padding scales with the button's own font */
.article { max-width: 65ch; }       /* comfortable line length */
.hero { min-height: 100dvh; }       /* full visible height on mobile */`,
      },
      {
        heading: "Fluid Typography with clamp()",
        content:
          "clamp(min, preferred, max) picks the preferred value but never goes below the minimum or above the maximum. Combining rem and vw in the preferred value makes text scale smoothly with the viewport while staying readable — no breakpoints needed.",
        code: `h1 {
  font-size: clamp(1.75rem, 1rem + 3vw, 3rem);
  /* never smaller than 28px, never larger than 48px, fluid in between */
}
.section { padding: clamp(1rem, 4vw, 3rem); }`,
      },
      {
        heading: "Flexible and Responsive Images",
        content:
          "max-width: 100%; height: auto stops images overflowing their container while keeping the aspect ratio. srcset and sizes let the browser download the right resolution for the screen, saving bandwidth on phones. <picture> with <source media> switches to a different image (art direction), such as a tighter crop on mobile. aspect-ratio reserves space and prevents layout shift, and loading=\"lazy\" defers off-screen images.",
        code: `img { max-width: 100%; height: auto; }

<img
  src="shoe-800.jpg"
  srcset="shoe-400.jpg 400w, shoe-800.jpg 800w, shoe-1600.jpg 1600w"
  sizes="(min-width: 1024px) 33vw, 100vw"
  alt="Red running shoe"
  loading="lazy">

<picture>
  <source media="(min-width: 768px)" srcset="hero-wide.jpg">
  <img src="hero-tall.jpg" alt="Runner on a mountain trail">
</picture>`,
      },
      {
        heading: "Container Queries",
        content:
          "Media queries respond to the viewport; container queries respond to the size of a component's container. That lets a card be compact in a narrow sidebar and horizontal in a wide main area, on the same screen. Mark the parent with container-type: inline-size, then use @container. Container query units (cqi, cqw) size things relative to the container.",
        code: `.card-wrapper { container-type: inline-size; }

.card { display: grid; gap: 12px; }          /* stacked by default */

@container (min-width: 420px) {
  .card { grid-template-columns: 160px 1fr; } /* side-by-side when the container is wide */
}`,
      },
      {
        heading: "User Preference Media Features and Common Traps",
        content:
          "Media queries can also respond to user settings and devices: prefers-reduced-motion (turn off animations — motion can make people with vestibular disorders dizzy or sick), prefers-color-scheme (dark mode), hover and pointer (touch vs mouse — make tap targets at least 44px). Traps: forgetting the viewport meta tag; mixing min-width and max-width queries so ranges overlap (both rule sets fight at the shared width) or leave gaps (neither applies); fixed pixel widths that cause horizontal scrolling; 100vh hiding content behind mobile toolbars; nested em sizes compounding unexpectedly; and hiding content on mobile that users still need.",
        code: `@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}

@media (hover: none) {
  .btn { min-height: 44px; }   /* bigger tap targets on touch devices */
}`,
      },
    ],
  },
];
