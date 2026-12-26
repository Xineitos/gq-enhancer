"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const TABS = [
  { href: "/admin", label: "Overview", exact: true },
  { href: "/admin/users", label: "Students" },
  { href: "/admin/admins", label: "Admins" },
  { href: "/admin/activity", label: "Activity" },
  { href: "/admin/attention", label: "Needs attention", badge: true },
  { href: "/admin/learning-paths", label: "Manage paths" },
  { href: "/admin/custom-master-paths", label: "Custom master paths" },
  { href: "/admin/question-bank", label: "Question bank" },
];

/**
 * Tabs across every admin page, so each section is one click from anywhere in admin.
 * On screens narrower than the row it scrolls sideways (no scrollbar, tabs snap into place) and
 * the right edge fades out, so it's clear there are more tabs to swipe to.
 */
export default function AdminNav({ attention }: { attention: number }) {
  const path = usePathname();
  const current = useRef<HTMLAnchorElement>(null);

  // Bring the open tab into view when it sits past the edge (e.g. Question bank on a phone).
  useEffect(() => {
    current.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [path]);

  return (
    <nav
      aria-label="Admin"
      className="mb-8 -mx-1 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-lg:[mask-image:linear-gradient(to_right,black_calc(100%-2rem),transparent)]"
    >
      {/* w-max keeps the row on one line; the right padding lets the last tab scroll clear of the fade. */}
      <div className="w-max max-lg:pr-8">
        <div className="inline-flex gap-1 p-1 rounded-track bg-tint">
          {TABS.map((t) => {
            const on = t.exact ? path === t.href : path === t.href || path.startsWith(t.href + "/");
            return (
              <Link
                key={t.href}
                href={t.href}
                ref={on ? current : undefined}
                aria-current={on ? "page" : undefined}
                className={`snap-start shrink-0 inline-flex items-center gap-2 h-9 px-3.5 rounded-control text-[13px] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20 ${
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
      </div>
    </nav>
  );
}
