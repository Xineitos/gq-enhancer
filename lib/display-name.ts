import { getSubjectMeta } from "@/lib/subjects";

// Readable names for course / subject ids, so internal slugs ("full-stack-engineer", "combined")
// never show in the UI. Learning paths and JavaScript / React come from lib/subjects; "combined" is
// the original fixed master test that covers both JavaScript and React.
const EXTRA: Record<string, string> = { combined: "JavaScript + React (Full GQ)" };

export function courseName(id: string | null | undefined): string {
  if (!id) return "Other";
  return getSubjectMeta(id)?.label ?? EXTRA[id] ?? id.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}
