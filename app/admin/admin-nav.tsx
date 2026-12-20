"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/admin", label: "Overview", exact: true },
  { href: "/admin/users", label: "Students" },
  { href: "/admin/activity", label: "Activity" },
  { href: "/admin/attention", label: "Needs attention", badge: true },
  { href: "/admin/learning-paths", label: "Learning paths" },
  { href: "/admin/custom-master-paths", label: "Custom master paths" },
  { href: "/admin/question-bank", label: "Question bank" },
];

/** Tabs across every admin page, so each section is one click from anywhere in admin. */
export default function AdminNav({ attention }: { attention: number }) {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="mb-8 -mx-1 overflow-x-auto">
      <div className="inline-flex gap-1 p-1 rounded-track bg-tint">
        {TABS.map((t) => {
          const on = t.exact ? path === t.href : path === t.href || path.startsWith(t.href + "/");
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={on ? "page" : undefined}
              className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-control text-[13px] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20 ${
                on ? "bg-panel text-ink shadow-sm" : "text-ink-muted hover:text-ink"
              }`}
            >
              {t.label}
              {t.badge && attention > 0 && (
                <span className="min-w-5 h-5 px-1.5 rounded-full bg-danger-tint text-danger text-[11px] font-semibold inline-flex items-center justify-center tabular-nums">
                  {attention}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
