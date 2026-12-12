// Simple line icons for learning paths and skill domains, picked from the name. Generic symbols
// (not brand logos) so they sit well together in any path colour, light or dark.

const PATHS: Record<string, React.ReactNode> = {
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  braces: <path d="M8 4c-2 0-3 1-3 3v2c0 1.5-.7 2.5-2 3 1.3.5 2 1.5 2 3v2c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2c0 1.5.7 2.5 2 3-1.3.5-2 1.5-2 3v2c0 2-1 3-3 3" />,
  coffee: (
    <>
      <path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3" />
    </>
  ),
  atom: (
    <>
      <circle cx="12" cy="12" r="1.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9l3 3-3 3M13 15h4" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  cloud: <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5a4.75 4.75 0 0 1-.5 9.5z" />,
  chart: <path d="M4 20h16M7 20v-6M12 20V6M17 20v-9" />,
  check: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V3h6v1M9 12l2 2 4-4M9 17h6" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10" cy="7" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.5 5.7 3.5 9s-1 6.3-3.5 9c-2.5-2.7-3.5-5.7-3.5-9s1-6.3 3.5-9z" />
    </>
  ),
  flow: (
    <>
      <rect x="3" y="4" width="6" height="5" rx="1" />
      <rect x="15" y="4" width="6" height="5" rx="1" />
      <rect x="9" y="15" width="6" height="5" rx="1" />
      <path d="M9 6.5h6M6 9v3.5h6V15M18 9v3.5h-6" />
    </>
  ),
  leaf: <path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15zM5 19l8-8" />,
  box: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
    </>
  ),
  gauge: (
    <>
      <path d="M4 17a8 8 0 1 1 16 0" />
      <path d="M12 17l4-5M12 17h.01" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16.5 14.5c2.4.2 4 1.9 4.5 4.5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M7.5 14h3M13.5 14h3M7.5 17.5h3" />
    </>
  ),
  message: (
    <>
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M8 9h8M8 12h5" />
    </>
  ),
  bank: <path d="M3 9l9-5 9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18" />,
  shield: <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM9 12l2 2 4-4" />,
  pulse: <path d="M3 12h4l3-7 4 14 3-7h4" />,
  bug: (
    <>
      <rect x="7" y="8" width="10" height="12" rx="5" />
      <path d="M9.5 8a2.5 2.5 0 0 1 5 0M3 13h4M17 13h4M4 8l3 2M20 8l-3 2M4 19l3-2M20 19l-3-2" />
    </>
  ),
  rocket: (
    <>
      <path d="M12 3c3.5 2 5 5.5 5 9.5L14.5 15h-5L7 12.5C7 8.5 8.5 5 12 3z" />
      <circle cx="12" cy="9.5" r="1.5" />
      <path d="M9.5 15L8 20l4-2 4 2-1.5-5" />
    </>
  ),
  layers: <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5" />,
  sparkles: <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />,
  book: <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7" />,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
};

export type IconName = keyof typeof PATHS;

// Checked in order: the first rule whose pattern matches the name wins.
const RULES: [RegExp, IconName][] = [
  [/^AI\b|capstone|career/i, "sparkles"],
  [/react/i, "atom"],
  [/\bjava\b(?!script)|java engineer/i, "coffee"],
  [/spring/i, "leaf"],
  [/python/i, "braces"],
  [/unix|shell|linux|scripting/i, "terminal"],
  [/aws|azure|cloud/i, "cloud"],
  [/kubernetes|container|ci\/cd/i, "box"],
  [/sql|database|entity framework|dba/i, "database"],
  [/debug/i, "bug"],
  [/power bi|dashboard|metrics|notebook/i, "chart"],
  [/html|css|design system|ui engineer/i, "palette"],
  [/http|rest|api/i, "globe"],
  [/workflow|orchestration|process|requirements/i, "flow"],
  [/performance|scaling|load|jmeter/i, "gauge"],
  [/people|talent|hr\b|stakeholder|leadership/i, "people"],
  [/planning|estimation|agile|project manager/i, "calendar"],
  [/messag|kafka|\bmq\b|msmq|queue|event streaming/i, "message"],
  [/bank|payment|financ|fintech|settlement/i, "bank"],
  [/security|compliance|governance/i, "shield"],
  [/observab|monitor|datadog|alert|apm|logs/i, "pulse"],
  [/architecture|state management|full stack/i, "layers"],
  [/release|production|readiness|sdlc|deliver/i, "rocket"],
  [/test|qa\b|selenium|cucumber|bdd|etl/i, "check"],
  [/data engineer/i, "database"],
  [/c#|\.net|asp\.net|javascript|language|code/i, "code"],
  [/foundation|baseline/i, "book"],
];

export function iconFor(name: string): IconName {
  return RULES.find(([re]) => re.test(name))?.[1] ?? "book";
}

export function TopicIcon({ name, icon, className = "w-5 h-5" }: { name?: string; icon?: IconName; className?: string }) {
  const key = icon ?? iconFor(name ?? "");
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {PATHS[key]}
    </svg>
  );
}

/** Icon for a whole learning path, by id. */
const PATH_ICONS: Record<string, IconName> = {
  "dotnet-engineer": "code",
  "data-engineer": "database",
  "data-engineer-aws": "cloud",
  "full-stack-engineer": "layers",
  "java-engineer": "coffee",
  sdet: "check",
  "sql-server-dba": "database",
  "technical-project-manager": "calendar",
  "ui-engineer": "palette",
  "jmeter-performance": "gauge",
  "datadog-observability": "pulse",
  "messaging-queues": "message",
  "fintech-banking": "bank",
  "sdlc-delivery": "rocket",
};

export function pathIcon(pathId: string, label: string): IconName {
  return PATH_ICONS[pathId] ?? iconFor(label);
}
