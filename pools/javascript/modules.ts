import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Named Exports";
const B = "Default Exports";
const C = "Module Evaluation";
const D = "Dynamic Import";
const E = "Re-exports and Barrel Files";

export const pool: TopicPool = {
  kind: "topic",
  subject: "javascript",
  topicSlug: "modules",
  idPrefix: "js.mod",
  questions: [
    q(A, "How do you write a named export?", ["export default function add() {}", "export function add() {}", "module.exports = add", "exports add"], 1, "Named exports use the name."),
    q(A, "How do you import a named export add?", ["import add from './math.js'", "import { add } from './math.js'", "require(add)", "import * add"], 1, "Curly braces for named."),
    q(A, "How many named exports can a module have?", ["One", "Any number", "Two", "None"], 1, "Plus at most one default."),
    q(A, "How do you rename an import?", ["import add as sum", "import { add as sum } from './math.js'", "import { sum = add }", "rename(add)"], 1, "as keyword."),
    q(A, "What does import * as math from './math.js' give you?", ["The default only", "A namespace object with all named exports as properties", "An array", "Error"], 1, "math.add()."),
    q(A, "What happens if you import { subtract } but the module doesn't export it?", ["undefined silently", "A SyntaxError at module link time (in native ESM)", "It's created", "Nothing"], 1, "Named imports are checked."),
    q(A, "Can you export a variable after declaring it?", ["No", "Yes — export { add, PI };", "Only functions", "Only defaults"], 1, "Export list."),
    q(A, "Why do many teams prefer named exports?", ["Required", "Consistent names across imports, better refactoring and autocomplete", "Smaller files", "Faster runtime"], 1, "Names stay in sync."),
    q(A, "Are imported bindings live or copies?", ["Copies", "Live read-only bindings — updates in the exporting module are visible", "Deep clones", "Random"], 1, "You can't reassign them."),
    q(A, "What happens if you assign to an imported binding (add = 5)?", ["Works", "TypeError — imports are read-only", "Exports change", "Nothing"], 1, "Mutate via exported functions instead."),

    q(B, "How do you write a default export?", ["export add", "export default function add() {}", "export { default }", "default export add"], 1, "One per module."),
    q(B, "How do you import a default export?", ["import { App } from './App.js'", "import App from './App.js' (any name)", "import default App", "require.default"], 1, "No braces."),
    q(B, "How many default exports can a module have?", ["Many", "One", "Two", "None"], 1, "At most one."),
    q(B, "Can a module have both default and named exports?", ["No", "Yes — import App, { helper } from './App.js'", "Only in Node", "Only with *"], 1, "Mixed import."),
    q(B, "Why can default exports lead to inconsistent naming?", ["They can't", "Each importer picks any name, so the same thing gets different names", "They're slow", "They're invalid"], 1, "A common argument for named exports."),
    q(B, "What does export default 42; export?", ["Nothing", "The value 42 as the default", "A variable named default", "Error"], 1, "Defaults can be expressions."),
    q(B, "How do you import the default export together with a namespace?", ["Not possible", "import App, * as rest from './x.js'", "import * as App", "import { App, * }"], 1, "Combined syntax."),
    q(B, "Next.js page and layout files expect which export style?", ["Named only", "A default export of the component", "No exports", "CommonJS"], 1, "Framework convention."),

    q(C, "How many times is a module's top-level code evaluated when imported by many files?", ["Once per import", "Once — it's cached and shared", "Never", "Twice"], 1, "Module singletons."),
    q(C, "Two files import config.js which creates an object. Do they get the same object?", ["No", "Yes — the same module instance", "Only in Node", "Only with *"], 1, "Shared state."),
    q(C, "Are ES modules in strict mode by default?", ["No", "Yes", "Only with 'use strict'", "Only in browsers"], 1, "Always strict."),
    q(C, "What is this at the top level of an ES module?", ["window", "undefined", "module", "exports"], 1, "Not the global object."),
    q(C, "Do top-level variables in a module become globals?", ["Yes", "No — they're scoped to the module", "Only var", "Only functions"], 1, "Module scope."),
    q(C, "When are import declarations processed?", ["When reached at runtime", "Before the module's code runs (hoisted, during linking)", "Lazily", "After exports"], 1, "Static structure."),
    q(C, "Can import statements appear inside an if block?", ["Yes", "No — static imports must be top level; use import() for conditions", "Only in Node", "Only with await"], 1, "Static vs dynamic."),
    q(C, "What does a circular import (a imports b, b imports a) risk?", ["Nothing", "Accessing a binding before it's initialised (TDZ errors or undefined)", "Infinite download", "Syntax error"], 1, "Avoid or restructure."),
    q(C, "How do you load an ES module in an HTML page?", ["<script src>", "<script type=\"module\" src=\"main.js\">", "<module>", "<link rel=module>"], 1, "Deferred by default."),
    q(C, "Is a module script deferred by default?", ["No", "Yes — it runs after the HTML is parsed", "Only async", "Only inline"], 1, "Like defer."),
    q(C, "Can top-level await be used in ES modules?", ["No", "Yes — it pauses evaluation of that module (and its importers)", "Only in Node 10", "Only in functions"], 1, "Modules only."),

    q(D, "What does import('./chart.js') return?", ["The module", "A promise resolving to the module namespace object", "A string", "undefined"], 1, "Dynamic import."),
    q(D, "Why use dynamic import?", ["Required", "Load code on demand (code splitting) to reduce initial bundle size", "Faster static imports", "Security"], 1, "Lazy loading."),
    q(D, "How do you access the default export from a dynamic import?", ["mod()", "const { default: Chart } = await import('./chart.js')", "import.default", "mod.export"], 1, "It's the default property."),
    q(D, "Can dynamic import be used inside a condition or event handler?", ["No", "Yes", "Only at top level", "Only in Node"], 1, "That's its purpose."),
    q(D, "What does React.lazy(() => import('./Settings')) rely on?", ["require", "Dynamic import returning a module with a default export", "Static import", "fetch"], 1, "Use with Suspense."),
    q(D, "Does a dynamically imported module execute again if imported twice?", ["Yes", "No — it's cached after the first load", "Only in dev", "Always"], 1, "Same module instance."),
    q(D, "What happens if a dynamic import fails to load (network error)?", ["Silent", "The promise rejects — handle it with catch or an error boundary", "Retries forever", "Loads a default"], 1, "Handle failures."),
    q(D, "What does a bundler typically do with import('./x.js')?", ["Inlines it", "Creates a separate chunk loaded on demand", "Ignores it", "Errors"], 1, "Code splitting."),
    q(D, "Can the specifier in import() be a variable?", ["No", "Yes, though bundlers handle fully dynamic paths less well", "Only strings", "Only in Node"], 1, "Prefer predictable paths."),

    q(E, "What does export { add } from './math.js'; do?", ["Imports add locally", "Re-exports add without importing it into this module's scope", "Errors", "Deletes add"], 1, "Pass-through export."),
    q(E, "What does export * from './math.js'; re-export?", ["Everything including default", "All named exports (not the default)", "Only the default", "Nothing"], 1, "Defaults need explicit re-export."),
    q(E, "How do you re-export a module's default under a name?", ["export default from", "export { default as Button } from './Button.js'", "export * as default", "Not possible"], 1, "Named re-export of default."),
    q(E, "What is a barrel file?", ["A test file", "An index file that re-exports from many modules for a single import path", "A config file", "A CSS file"], 1, "e.g. components/index.ts."),
    q(E, "What's a benefit of barrel files?", ["Faster runtime always", "Cleaner imports: import { Button, Card } from './components'", "Smaller bundles always", "Required"], 1, "Convenience."),
    q(E, "What's a downside of large barrel files?", ["None", "They can slow builds/tests and hurt tree-shaking or cause circular imports", "They're invalid", "They break TypeScript"], 1, "Use them carefully."),
    q(E, "What does export * as utils from './utils.js' create?", ["Many exports", "A single named export utils containing the namespace", "A default export", "Error"], 1, "ES2020 syntax."),
    q(E, "What is tree-shaking?", ["Deleting files", "Removing unused exports from the final bundle", "Sorting imports", "Minifying CSS"], 1, "Works best with static ES module imports."),
    q(E, "Why can CommonJS (require) hinder tree-shaking?", ["It can't", "Its imports are dynamic and harder to analyse statically", "It's faster", "It's newer"], 1, "ESM is static."),
    q(E, "What's the CommonJS equivalent of export default?", ["exports.default only", "module.exports = value", "require.default", "export ="], 1, "Node's original module system."),
    q(A, "What file extension or setting makes Node treat files as ES modules?", [".js always", ".mjs files, or \"type\": \"module\" in package.json", ".cjs", "None"], 1, ".cjs forces CommonJS."),
    q(D, "Where is dynamic import commonly used in React apps?", ["Styling", "Route-level code splitting with React.lazy", "State", "Context"], 1, "Load pages on demand."),
  ],
};
