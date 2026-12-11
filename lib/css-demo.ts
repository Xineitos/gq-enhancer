// Builds sample HTML for a CSS-only lesson snippet so its rules have something to style in the
// preview. It reads the selectors (".nav .login", ".page > header", "h1"…) and nests elements the
// same way; flex and grid containers get enough items to show the layout. Students see and can
// edit this HTML in the playground's HTML tab.

interface Node {
  key: string; // compound selector, e.g. ".nav", "header", "div"
  tag: string;
  classes: string[];
  children: Node[];
  decls: string; // all declarations seen for this compound (lower-case)
}

const SKIP = new Set(["html", "body", "*", ":root"]);

/** "a.b:hover" → { tag: "a", classes: ["b"] } (pseudo-classes and attributes dropped). */
function parseCompound(c: string): { tag: string; classes: string[]; key: string } | null {
  const clean = c.replace(/::?[\w-]+(\([^)]*\))?/g, "").replace(/\[[^\]]*\]/g, "").trim();
  if (!clean || SKIP.has(clean)) return null;
  const tag = clean.match(/^[a-z][\w-]*/i)?.[0]?.toLowerCase() ?? "";
  const classes = [...clean.matchAll(/\.([\w-]+)/g)].map((m) => m[1]);
  if (!tag && !classes.length) return null;
  return { tag, classes, key: (tag || "") + classes.map((x) => "." + x).join("") };
}

/** Top-level and nested (@media, @container) rules as [selector, declarations]. */
function rules(css: string): [string, string][] {
  const out: [string, string][] = [];
  const src = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const re = /([^{}]+)\{([^{}]*)\}/g;
  for (const m of src.matchAll(re)) {
    const sel = m[1].trim().replace(/^@[^{]*$/, "");
    if (!sel || sel.startsWith("@")) continue;
    out.push([sel.split("\n").pop()!.trim(), m[2].toLowerCase()]);
  }
  return out;
}

function label(n: Node): string {
  const name = n.classes[0] === "btn" ? "button" : n.classes[0] ?? n.tag;
  const words = name.replace(/[-_]/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function guessTag(classes: string[]): string {
  const c = classes.join(" ");
  if (/\b(btn|button)\b/.test(c)) return "button";
  if (/\b(login|link)\b/.test(c)) return "a";
  if (/\btitle\b/.test(c)) return "div";
  if (/\b(nav)\b/.test(c)) return "nav";
  if (/\b(img|image|avatar|photo)\b/.test(c)) return "img";
  if (/\barticle\b/.test(c)) return "article";
  return "div";
}

function itemCount(decls: string): number {
  const cols = decls.match(/grid-template-columns\s*:\s*([^;]+)/)?.[1];
  if (cols) {
    const rep = cols.match(/repeat\(\s*(\d+)/);
    if (rep) return Math.min(8, Math.max(Number(rep[1]), 2) * (decls.includes("grid-template-rows") ? 1 : 2));
    if (/auto-(fit|fill)/.test(cols)) return 6;
    const tracks = cols.split(/\s+(?![^(]*\))/).filter(Boolean).length;
    return Math.min(8, Math.max(tracks, 2) * 2);
  }
  if (/flex-wrap\s*:\s*wrap/.test(decls)) return 10;
  return 3;
}

const LONG_TITLE = "Wireless noise-cancelling headphones with a very long product name that cannot fit on one line of this card";
const TEXT = "Some text to show how this element flows and wraps inside the layout.";

function render(n: Node, depth: number): string {
  const pad = "  ".repeat(depth);
  const tag = n.tag || guessTag(n.classes);
  const cls = n.classes.length ? ` class="${n.classes.join(" ")}"` : "";
  if (tag === "img") return `${pad}<img${cls} src="photo.jpg" alt="${label(n)}" width="160" height="100">`;

  const display = n.decls.match(/display\s*:\s*([\w-]+)/)?.[1] ?? "";
  const hasTracks = /grid-template-(columns|areas)\s*:/.test(n.decls);
  const isLayout = /flex|grid/.test(display) || hasTracks;
  const styles: string[] = [];
  if (!display && hasTracks) styles.push("display:grid;gap:8px");

  // ".columns > div": one bare child stands for a row of them.
  const bareOnly = n.children.length === 1 && !n.children[0].classes.length && !n.children[0].children.length;
  let kids: string[];
  if (bareOnly) {
    const c = n.children[0];
    kids = [1, 2, 3].map((i) => `${pad}  <${c.tag || "div"} data-box>Column ${i}</${c.tag || "div"}>`);
    if (!isLayout) styles.push("display:flex;gap:8px");
  } else {
    kids = n.children.map((c) => render(c, depth + 1));
    // Generic items go first so named children (.login, .footer) keep their place at the end.
    if (isLayout) {
      const fill: string[] = [];
      for (let i = kids.length; i < itemCount(n.decls); i++) fill.push(`${pad}  <div data-box>Item ${fill.length + 1}</div>`);
      kids = [...fill, ...kids];
    }
  }
  if (/flex-direction\s*:\s*column/.test(n.decls) && !/height\s*:/.test(n.decls)) styles.push("min-height:200px");
  const style = styles.length ? ` style="${styles.join(";")}"` : "";

  if (!kids.length) {
    let text = label(n);
    if (/\btitle\b/.test(n.classes.join(" "))) text = LONG_TITLE;
    else if (/^(p|article)$/.test(tag) || n.classes.some((c) => /article|content|text|body/.test(c))) text = `${label(n)}. ${TEXT} ${TEXT}`;
    else if (tag === "h1") text = "Page heading";
    const box = /^(button|a|h1|h2|h3|p)$/.test(tag) ? "" : " data-box";
    const href = tag === "a" ? ` href="#"` : "";
    return `${pad}<${tag}${cls}${href}${box}${style}>${text}</${tag}>`;
  }
  return `${pad}<${tag}${cls} data-box="container"${style}>\n${kids.join("\n")}\n${pad}</${tag}>`;
}

export function cssDemoHtml(css: string): string {
  // Lines of HTML already in the snippet (e.g. an <img srcset> example) are used as they are.
  const htmlStart = css.search(/^\s*<[a-z!]/im);
  const cssPart = htmlStart >= 0 ? css.slice(0, htmlStart) : css;
  const htmlPart = htmlStart >= 0 ? css.slice(htmlStart).trim() : "";

  const roots: Node[] = [];
  const byPath = new Map<string, Node>();
  const get = (path: string, key: string, tag: string, classes: string[], parent: Node | null): Node => {
    let n = byPath.get(path);
    if (!n) {
      n = { key, tag, classes, children: [], decls: "" };
      byPath.set(path, n);
      (parent ? parent.children : roots).push(n);
    }
    return n;
  };

  for (const [selList, decls] of rules(cssPart)) {
    for (const sel of selList.split(",")) {
      const parts = sel.trim().split(/\s*>\s*|\s+/).filter(Boolean);
      let parent: Node | null = null;
      let path = "";
      let last: Node | null = null;
      for (const part of parts) {
        const c = parseCompound(part);
        if (!c) continue;
        path += " " + c.key;
        // A bare tag under a parent ("div" in ".columns > div") stands for several children.
        last = get(path, c.key, c.tag, c.classes, parent);
        parent = last;
      }
      if (last) last.decls += decls;
    }
  }

  // ".card-wrapper" + ".card": put the card inside its wrapper (container queries need that).
  for (const w of [...roots]) {
    const base = w.classes[0]?.match(/^(.+)-(wrapper|container|outer)$/)?.[1];
    const inner = base ? roots.find((r) => r !== w && r.classes[0] === base) : undefined;
    if (inner) {
      roots.splice(roots.indexOf(inner), 1);
      w.children.push(inner);
    }
  }
  // Tag-only rules (img, h1) already shown by HTML in the snippet aren't repeated.
  if (htmlPart) {
    for (const r of [...roots]) if (!r.classes.length && new RegExp(`<${r.tag}\\b`, "i").test(htmlPart)) roots.splice(roots.indexOf(r), 1);
  }

  // Items placed with grid-column / grid-row / flex but with no container rule of their own get one.
  const loose = roots.filter((n) => /grid-(column|row|area)\s*:/.test(n.decls) && !/display\s*:\s*grid/.test(n.decls));
  const flexItems = roots.filter((n) => /(^|;|\s)flex\s*:/.test(n.decls) && !loose.includes(n));
  const blocks: string[] = [];
  if (loose.length) {
    const items = loose.map((n) => render(n, 2));
    for (let i = 0; i < 5; i++) items.push(`    <div data-box>Item ${i + 1}</div>`);
    blocks.push(`<div data-box="container" style="display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:minmax(60px,auto);gap:8px">\n${items.join("\n")}\n</div>`);
  }
  if (flexItems.length) {
    const items = flexItems.map((n) => render(n, 1));
    if (items.length === 1) items.push(`  <div data-box style="flex:0 0 140px">Price $19.99</div>`); // a sibling to squeeze against
    blocks.push(`<div data-box="container" style="display:flex;gap:8px">\n${items.join("\n")}\n</div>`);
  }
  for (const n of roots) if (!loose.includes(n) && !flexItems.includes(n)) blocks.push(render(n, 0));
  if (htmlPart) blocks.push(htmlPart);
  return blocks.join("\n\n") || `<div data-box>Sample element</div>`;
}

/** Light styling for the generated boxes. :where() keeps it at zero specificity, so the lesson's CSS always wins. */
export const DEMO_STYLE = `<style>
:where([data-box]){box-sizing:border-box;background:#f1f1f1;border:1px solid #d6d6d6;border-radius:6px;padding:8px 10px;min-width:0}
:where([data-box="container"]){background:transparent;border:1px dashed #b5b5b5;padding:8px}
:where([data-box] + [data-box]){margin-top:0}
html.cp-dark :where([data-box]){background:#2a2a2a;border-color:#3d3d3d}
html.cp-dark :where([data-box="container"]){background:transparent;border-color:#4a4a4a}
</style>`;
