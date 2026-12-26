"use client";

import Link from "next/link";
import { useState } from "react";
import type { Overview } from "@/lib/admin/overview";
import Drawer, { Avatar, ScorePill, scoreTone } from "./drawer";

const shortDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

/**
 * Average score by course. Clicking a course opens a side panel with its students (lowest average
 * first); each test they took in the range is a small score pill that opens that exact test.
 */
export default function CourseBars({ courses }: { courses: Overview["byPath"] }) {
  const [open, setOpen] = useState<string | null>(null);
  const course = courses.find((c) => c.id === open);
  return (
    <>
      <ul className="-mx-2">
        {courses.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => setOpen(p.id)}
              className="group w-full grid grid-cols-[minmax(0,1fr)_48px] gap-4 items-center px-2 py-2.5 rounded-zone text-left hover:bg-subtle transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
            >
              <span className="min-w-0">
                {/* Phones: the counts drop under the course name instead of squeezing it. */}
                <span className="flex flex-wrap justify-between gap-x-2 gap-y-0.5 mb-2 text-[13px]">
                  <span className="min-w-0 font-medium text-ink [overflow-wrap:anywhere] sm:truncate" title={p.label}>{p.label}</span>
                  <span className="shrink-0 text-[12px] text-ink-muted">
                    {p.students} student{p.students === 1 ? "" : "s"} · {p.tests} test{p.tests === 1 ? "" : "s"}
                  </span>
                </span>
                <span className="block h-1.5 rounded-full bg-tint overflow-hidden">
                  <span className={`block h-full rounded-full ${p.avg < 60 ? "bg-danger" : p.avg < 80 ? "bg-warning" : p.avg === 100 ? "bg-perfect" : "bg-success"}`} style={{ width: `${p.avg}%` }} />
                </span>
              </span>
              <span className="text-right text-[15px] font-semibold tabular-nums text-ink">{p.avg}%</span>
            </button>
          </li>
        ))}
      </ul>

      {course && (
        <Drawer
          title={course.label}
          sub={`Average ${course.avg}% · ${course.students} student${course.students === 1 ? "" : "s"} · ${course.tests} tests · lowest first`}
          onClose={() => setOpen(null)}
        >
          <ul className="divide-y divide-line">
            {course.people.map((s) => (
              <li key={s.userId} className="py-3">
                <div className="flex items-center gap-3">
                  <Avatar name={s.name} />
                  <Link href={`/admin/users/${s.userId}`} title={s.name} className="min-w-0 flex-1 [overflow-wrap:anywhere] sm:truncate text-[13.5px] font-medium text-ink hover:underline underline-offset-4">
                    {s.name}
                  </Link>
                  <span className="shrink-0 text-[12px] text-ink-muted">
                    {s.tests.length} test{s.tests.length === 1 ? "" : "s"}
                  </span>
                  <ScorePill pct={s.avg} />
                </div>
                <div className="mt-2 ml-0 sm:ml-11 flex flex-wrap gap-1.5">
                  {s.tests.map((t, i) => (
                    <Link
                      key={i}
                      href={`/admin/users/${s.userId}${t.resultId ? `?test=${t.resultId}` : ""}`}
                      title={`${t.where} · ${t.pct}% · ${shortDate(t.at)}: open this test`}
                      className={`max-w-full inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full text-[11.5px] hover:brightness-95 transition ${scoreTone(t.pct ?? 0)}`}
                    >
                      <span className="min-w-0 opacity-80 max-w-[170px] truncate">{t.where.split(" · ").pop()}</span>
                      <span className="font-semibold tabular-nums">{t.pct}%</span>
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </Drawer>
      )}
    </>
  );
}
