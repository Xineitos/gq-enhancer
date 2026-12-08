// Learning-path topics covered by an existing topic — an original JavaScript / React topic,
// or a topic already written in another learning path.
// A linked topic opens the existing lesson and test at its original URL, so
// results keep saving under the same subject + topic_slug and student progress is kept.
//
// Rule: an existing topic is linked at most once per path.

import type { PathId } from "./data";

export interface TopicLink {
  /** "javascript" / "react" for the original topics, or a path id for a topic in another path */
  subject: "javascript" | "react" | PathId;
  slug: string;
}

const js = (slug: string): TopicLink => ({ subject: "javascript", slug });
const react = (slug: string): TopicLink => ({ subject: "react", slug });
/** A topic that lives in another learning path (lesson written once, progress shared). */
const path = (subject: PathId, slug: string): TopicLink => ({ subject, slug });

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
    // JavaScript — covered by topics written for Full Stack and .NET
    "Type Conversion & Equality": path("full-stack-engineer", "type-conversion-and-syntax"),
    "Array Methods": path("full-stack-engineer", "arrays-and-higher-order-functions"),
    "Regular Expressions": path("full-stack-engineer", "execution-flow-and-regex"),
    "this Keyword": path("dotnet-engineer", "this-keyword-and-context"),
  },
  "full-stack-engineer": {
    "Async & Promises": js("async-promises"),
    "Closures & Scope": js("syntax-compilation"),
    "JSX & Rendering": react("rendering-tracing"),
    "Event Handling": react("event-handling"),
    "Performance Optimization": react("use-callback"),
    "Context & Refs": react("context-providers"),
    // Java — shared with Java Engineer
    "OOP & Inheritance": path("java-engineer", "object-oriented-programming"),
    "Control Flow & Enums": path("java-engineer", "control-flow-and-enums"),
    "Strings & Collections": path("java-engineer", "collections-and-streams"),
    "Concurrency & Threading": path("java-engineer", "multithreading"),
    // Unix — shared with Java Engineer
    "Text Processing & Pipelines": path("java-engineer", "text-manipulation-commands"),
    "File Operations & Permissions": path("java-engineer", "file-operations"),
    "Process & Network Management": path("java-engineer", "process-management"),
    "Shell Scripting & Environment": path("java-engineer", "shell-scripting-basics"),
  },
  "data-engineer-aws": {
    // ETL Testing + Data Modeling — shared with Data Engineer
    "Source-to-Target Validation": path("data-engineer", "source-to-target-validation"),
    "Data Quality Rules": path("data-engineer", "data-quality-rules"),
    "Incremental Loads & CDC": path("data-engineer", "incremental-loads-and-cdc"),
    "Dimensional Modeling": path("data-engineer", "dimensional-modeling"),
  },
  "dotnet-engineer": {
    "Execution Flow & Recursion": js("execution-flow"),
    "Async, Promises & Event Loop": js("async-promises"),
    "Closures & Scope": js("syntax-compilation"),
    "Destructuring": js("destructuring"),
    "Classes & Inheritance": js("classes"),
    "Modules & Dynamic Imports": js("modules"),
    // SQL — shared with Data Engineer - AWS
    "SQL Fundamentals & Basic Queries": path("data-engineer-aws", "sql-fundamentals"),
    "Joins & Table Relationships": path("data-engineer-aws", "joins"),
    "Aggregation & Grouping": path("data-engineer-aws", "aggregation-and-grouping"),
    // JavaScript — shared with Full Stack Engineer
    "Arrays & Higher-Order Functions": path("full-stack-engineer", "arrays-and-higher-order-functions"),
    "Type System & Equality": path("full-stack-engineer", "type-conversion-and-syntax"),
    "Regular Expressions": path("full-stack-engineer", "execution-flow-and-regex"),
  },
  sdet: {
    // Java — shared with Java Engineer
    "Strings and Basic Operations": path("java-engineer", "syntax-and-basic-operations"),
    "Control Flow and Enums": path("java-engineer", "control-flow-and-enums"),
    "Access Modifiers and Inheritance": path("java-engineer", "object-oriented-programming"),
    "Interfaces and Default Methods": path("java-engineer", "interfaces-and-default-methods"),
    "Generics": path("java-engineer", "generics"),
    "Collections Framework": path("java-engineer", "collections-and-streams"),
    "Threads and Concurrency": path("java-engineer", "multithreading"),
  },
  "sql-server-dba": {
    // Data Architecture — shared with Data Engineer
    "Dimensional Modeling (Star/Snowflake)": path("data-engineer", "dimensional-modeling"),
    "Lakehouse & Warehouse Patterns": path("data-engineer", "lakehouse-and-warehouse-patterns"),
    "Data Governance & Lineage": path("data-engineer", "data-governance-and-lineage"),
    // SQL + AWS — shared with Data Engineer - AWS
    "SQL Fundamentals": path("data-engineer-aws", "sql-fundamentals"),
    "Joins": path("data-engineer-aws", "joins"),
    "Aggregation & Grouping": path("data-engineer-aws", "aggregation-and-grouping"),
    "IAM & Security": path("data-engineer-aws", "iam-and-security"),
    "Compute Services": path("data-engineer-aws", "compute-services"),
    "Storage Services": path("data-engineer-aws", "storage-services"),
    // Java — shared with Java Engineer
    "Core Language Features": path("java-engineer", "syntax-and-basic-operations"),
    "Collections & Streams": path("java-engineer", "collections-and-streams"),
    "OOP & Advanced Concepts": path("java-engineer", "object-oriented-programming"),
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
