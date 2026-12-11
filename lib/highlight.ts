// Syntax highlighting for lesson and test code (Prism). Colours live in app/globals.css
// under .code-theme: VS Code "Light+" in light mode and "Dark+" in dark mode.
import Prism from "@/lib/prism-setup";
import "prismjs/components/prism-css";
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
import { detectDisplayLang, RUNNABLE_GRAMMAR, type DisplayLang, type RunnableLang } from "@/lib/code-lang";

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** HTML for the code with <span class="token …"> wrappers (Prism escapes the source). */
export function highlightAs(code: string, lang: DisplayLang | null): string {
  if (!lang) return escapeHtml(code);
  // Server rendering of client components can end up with two Prism copies, and the language
  // files register on the global one, so use whichever copy has the grammar.
  const global = (globalThis as unknown as { Prism?: typeof Prism }).Prism;
  const prism = global?.languages?.[lang] ? global : Prism;
  const grammar = prism.languages[lang];
  return grammar ? prism.highlight(code, grammar, lang) : escapeHtml(code);
}

export function highlight(code: string, lang: RunnableLang): string {
  return highlightAs(code, RUNNABLE_GRAMMAR[lang]);
}

/** Guesses the language, then highlights. */
export function highlightAuto(code: string): string {
  return highlightAs(code, detectDisplayLang(code));
}
