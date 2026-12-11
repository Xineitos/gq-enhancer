// Syntax highlighting for lesson and test code (Prism). Colours live in app/globals.css
// under .code-theme: VS Code "Light+" in light mode and "Dark+" in dark mode.
import Prism from "prismjs";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";
import "prismjs/components/prism-csharp";
import "prismjs/components/prism-groovy";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-yaml";
import "prismjs/components/prism-json";
import "prismjs/components/prism-gherkin";
import "prismjs/components/prism-powershell";
import "prismjs/components/prism-c";
import { detectDisplayLang, type DisplayLang, type RunnableLang } from "@/lib/code-lang";

const RUNNABLE: Record<RunnableLang, DisplayLang> = { js: "javascript", jsx: "jsx", html: "markup", python: "python" };

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** HTML for the code with <span class="token …"> wrappers (Prism escapes the source). */
export function highlightAs(code: string, lang: DisplayLang | null): string {
  if (!lang || !Prism.languages[lang]) return escapeHtml(code);
  return Prism.highlight(code, Prism.languages[lang], lang);
}

export function highlight(code: string, lang: RunnableLang): string {
  return highlightAs(code, RUNNABLE[lang]);
}

/** Guesses the language, then highlights. */
export function highlightAuto(code: string): string {
  return highlightAs(code, detectDisplayLang(code));
}
