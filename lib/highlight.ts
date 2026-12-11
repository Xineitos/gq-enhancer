// Syntax highlighting for the lesson code editor (Prism). Colours live in app/globals.css
// under .code-theme: VS Code "Light+" in light mode and "Dark+" in dark mode.
import Prism from "prismjs";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-python";
import type { RunnableLang } from "@/lib/code-lang";

const GRAMMAR: Record<RunnableLang, string> = { js: "javascript", jsx: "jsx", html: "markup", python: "python" };

/** HTML for the code with <span class="token …"> wrappers (Prism escapes the source). */
export function highlight(code: string, lang: RunnableLang): string {
  const name = GRAMMAR[lang];
  return Prism.highlight(code, Prism.languages[name], name);
}
