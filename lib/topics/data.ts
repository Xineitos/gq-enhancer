import { learningPaths, type PathId } from "@/lib/paths/data";

export type Subject = "javascript" | "react" | PathId;

export interface Topic {
  slug: string;
  title: string;
  subject: Subject;
  description: string;
  /** GQ Learning Path topics only: skill domain, learning area and "What GQ expects". */
  domain?: string;
  area?: string;
  expects?: string;
  /** GQ has no bank questions for this topic yet. */
  notCovered?: boolean;
}

export const jsTopics: Topic[] = [
  { slug: "async-promises", title: "Async / Promises", subject: "javascript", description: "Understand asynchronous JavaScript, Promises, and async/await patterns." },
  { slug: "classes", title: "Classes", subject: "javascript", description: "ES6 class syntax, inheritance, constructors, and static methods." },
  { slug: "destructuring", title: "Destructuring", subject: "javascript", description: "Extract values from arrays and objects with destructuring syntax." },
  { slug: "error-handling", title: "Error Handling", subject: "javascript", description: "Handle errors with try/catch/finally and custom error types." },
  { slug: "execution-flow", title: "Execution Flow", subject: "javascript", description: "The event loop, call stack, and how JavaScript executes code." },
  { slug: "generators", title: "Generators", subject: "javascript", description: "Generator functions, the yield keyword, and iterator protocol." },
  { slug: "map-set", title: "Map / Set", subject: "javascript", description: "Map and Set data structures, their methods, and use cases." },
  { slug: "modules", title: "Modules", subject: "javascript", description: "ES modules, import/export syntax, and module evaluation order." },
  { slug: "spread-rest", title: "Spread / Rest", subject: "javascript", description: "Spread and rest syntax in arrays, objects, and function parameters." },
  { slug: "syntax-compilation", title: "Syntax / Compilation", subject: "javascript", description: "var, let, const, hoisting, closures, scope, and the temporal dead zone." },
  { slug: "tagged-templates", title: "Tagged Templates", subject: "javascript", description: "Template literal tags, the raw property, and custom tag functions." },
  { slug: "weakmap-weakset", title: "WeakMap / WeakSet", subject: "javascript", description: "Weak references, garbage collection, and when to use weak collections." },
];

export const reactTopics: Topic[] = [
  { slug: "component-identity", title: "Component Identity", subject: "react", description: "How React determines if two components are the same across renders." },
  { slug: "rendering-tracing", title: "Rendering & Tracing", subject: "react", description: "How React renders, what triggers re-renders, and tracing output." },
  { slug: "custom-hooks", title: "Custom Hooks", subject: "react", description: "Building reusable hooks to encapsulate stateful logic." },
  { slug: "event-handling", title: "Event Handling", subject: "react", description: "Synthetic events and state updates from user interactions." },
  { slug: "use-callback", title: "useCallback", subject: "react", description: "Memoizing callbacks, referential equality, and dependency arrays." },
  { slug: "error-boundaries", title: "Error Boundaries", subject: "react", description: "Catching render errors with error boundary components." },
  { slug: "suspense", title: "Suspense", subject: "react", description: "Lazy loading components and showing fallbacks while loading." },
  { slug: "use-effect", title: "useEffect", subject: "react", description: "Side effects, cleanup functions, stable props, and dependency arrays." },
  { slug: "functional-state", title: "Functional State Updates", subject: "react", description: "Using updater functions for safe batched state updates." },
  { slug: "key-remounting", title: "Key-based Remounting", subject: "react", description: "Using the key prop to force remounts and reset component state." },
  { slug: "render-effect-order", title: "Render & Effect Order", subject: "react", description: "The order React renders components and when effects run." },
  { slug: "context-providers", title: "Context & Providers", subject: "react", description: "createContext, Provider values, and overriding context defaults." },
];

// GQ Learning Path topics are routable but are NOT part of the main lists (jsTopics / reactTopics),
// so they never show on the dashboard, topics page, profile, or master tests.
export const pathTopics: Topic[] = learningPaths.flatMap((p) =>
  p.topics.map((t) => ({
    slug: t.slug,
    title: t.title,
    subject: p.id,
    description: t.expects,
    domain: t.domain,
    area: t.area,
    expects: t.expects,
    notCovered: t.notCovered,
  }))
);

export const allTopics: Topic[] = [...jsTopics, ...reactTopics, ...pathTopics];

export function getTopicBySlug(subject: Subject, slug: string): Topic | undefined {
  return allTopics.find((t) => t.subject === subject && t.slug === slug);
}

export function getTopicsBySubject(subject: Subject): Topic[] {
  return allTopics.filter((t) => t.subject === subject);
}
