// Learning-path topics that are covered by an existing (real) JavaScript / React topic.
// A linked topic opens the existing lesson, practice and test at its original URL, so
// results keep saving under the same subject + topic_slug and student progress is kept.
//
// Rule: an existing topic is linked at most once per path.

import type { PathId } from "./data";

export interface TopicLink {
  subject: "javascript" | "react";
  slug: string;
}

const js = (slug: string): TopicLink => ({ subject: "javascript", slug });
const react = (slug: string): TopicLink => ({ subject: "react", slug });

/** path id → topic title (exactly as in data.ts) → existing topic */
export const TOPIC_LINKS: Partial<Record<PathId, Record<string, TopicLink>>> = {
  "ui-engineer": {
    // JavaScript
    "Syntax & Compilation": js("syntax-compilation"),
    "Execution Flow": js("execution-flow"),
    "Async & Promises": js("async-promises"),
    "Destructuring": js("destructuring"),
    "Classes": js("classes"),
    "Modules": js("modules"),
    // React
    "JSX & Rendering": react("rendering-tracing"),
    "Component State & useState": react("functional-state"),
    "Effects & Lifecycle": react("use-effect"),
    "Event Handling": react("event-handling"),
    "useCallback & useMemo": react("use-callback"),
    "useContext": react("context-providers"),
    "Custom Hooks": react("custom-hooks"),
    "Error Boundaries": react("error-boundaries"),
  },
  "full-stack-engineer": {
    "Async & Promises": js("async-promises"),
    "Closures & Scope": js("syntax-compilation"),
    "JSX & Rendering": react("rendering-tracing"),
    "Event Handling": react("event-handling"),
    "Performance Optimization": react("use-callback"),
    "Context & Refs": react("context-providers"),
  },
  "dotnet-engineer": {
    "Execution Flow & Recursion": js("execution-flow"),
    "Async, Promises & Event Loop": js("async-promises"),
    "Closures & Scope": js("syntax-compilation"),
    "Destructuring": js("destructuring"),
    "Classes & Inheritance": js("classes"),
    "Modules & Dynamic Imports": js("modules"),
  },
};

/**
 * Existing JavaScript / React topics that don't map one-to-one to a GQ topic but belong to a
 * GQ learning area. They are shown as extra (ready) cards inside that area.
 * path id → learning area name (exactly as in data.ts) → existing topics
 */
export const AREA_EXTRAS: Partial<Record<PathId, Record<string, TopicLink[]>>> = {
  "ui-engineer": {
    "React Fundamentals": [react("component-identity"), react("key-remounting"), react("render-effect-order")],
    "Advanced React Patterns": [react("suspense")],
    "Modern JavaScript Features": [
      js("spread-rest"),
      js("error-handling"),
      js("generators"),
      js("map-set"),
      js("weakmap-weakset"),
      js("tagged-templates"),
    ],
  },
};
