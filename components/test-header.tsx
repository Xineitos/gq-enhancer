import type { ReactNode } from "react";
import { TopicIcon } from "@/components/topic-icon";

/**
 * Header card for a test page (topic or master): the path badge and icon, the title, and the test's
 * facts as small chips — same card style as the rest of the app.
 */
export default function TestHeader({
  title,
  kicker,
  badge,
  text,
  iconName,
  chips,
  aside,
}: {
  title: string;
  /** Small label above the title, e.g. "Master test · UI Engineer" */
  kicker: ReactNode;
  /** Path colour classes for the icon tile */
  badge: string;
  text: string;
  /** Name the icon is picked from (domain or topic name) */
  iconName: string;
  chips: ReactNode[];
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden rounded-[22px] border border-line bg-panel p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-4 sm:gap-5">
        <span className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-[16px] border inline-flex items-center justify-center ${badge} ${text}`} aria-hidden>
          <TopicIcon name={iconName} className="w-6 h-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className={`text-[12px] font-semibold ${text}`}>{kicker}</p>
          <h1 className="text-[22px] sm:text-[26px] font-bold tracking-tight text-ink leading-tight break-words">{title}</h1>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {chips.map((c, i) => (
              <span key={i} className="text-[12px] text-ink-muted border border-line bg-subtle rounded-full px-2.5 py-0.5">
                {c}
              </span>
            ))}
          </div>
        </div>
        {aside}
      </div>
    </section>
  );
}
