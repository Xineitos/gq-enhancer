import Link from "next/link";
import { learningPaths } from "@/lib/paths/data";
import { homePathId, pathTopicGroups } from "@/lib/pools/path-topics";
import { slugify } from "@/lib/pools/master";
import { customPathTopicSections, type CustomMasterPath } from "@/lib/custom-master-paths";

/**
 * Breadcrumb for a lesson or topic test: Learning Paths / Path / Skill area / Topic [/ tail]. All grey;
 * the page you're on is the dark, bold crumb.
 * The path is the one the topic was opened from (else its home path); inside a custom master path
 * the trail goes Learning Paths / Custom path / Skill area instead, and every link stays inside it.
 */
export default function TopicCrumbs({
  subject,
  slug,
  title,
  pathId,
  custom,
  titleHref,
  tail,
}: {
  subject: string;
  slug: string;
  title: string;
  pathId?: string;
  custom?: CustomMasterPath;
  /** Link for the topic crumb (the lesson) when a tail follows it */
  titleHref?: string;
  /** Last crumb after the topic, e.g. "Topic test" */
  tail?: string;
}) {
  const crumbs: { label: string; href?: string }[] = [];
  if (custom) {
    crumbs.push({ label: "Learning Paths", href: `/learning-paths?custom=${custom.id}` });
    crumbs.push({ label: custom.name, href: `/learning-paths?custom=${custom.id}&tab=topics` });
    const sec = customPathTopicSections(custom).find((s) => s.spec.topics.some((t) => t.subject === subject && t.slug === slug));
    if (sec) {
      crumbs.push({
        label: sec.spec.domain.name,
        href: `/learning-paths?custom=${custom.id}&tab=topics&domain=${sec.spec.path.id}.${sec.spec.domainSlug}`,
      });
    }
  } else {
    const pid = pathId ?? (learningPaths.some((p) => p.id === subject) ? subject : homePathId(subject));
    const path = learningPaths.find((p) => p.id === pid);
    crumbs.push({ label: "Learning Paths", href: `/learning-paths?path=${pid}` });
    if (path) {
      crumbs.push({ label: path.label, href: `/learning-paths?path=${path.id}` });
      const domain = pathTopicGroups(path).find((g) => g.topics.some((t) => t.subject === subject && t.slug === slug))?.domain;
      if (domain) crumbs.push({ label: domain, href: `/learning-paths?path=${path.id}&domain=${slugify(domain)}` });
    }
  }
  crumbs.push({ label: title, href: tail ? titleHref : undefined });
  if (tail) crumbs.push({ label: tail });

  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
      {crumbs.map((c, i) => (
        <span key={i} className="inline-flex min-w-0 max-w-full items-center gap-2 break-words">
          {i > 0 && <span aria-hidden>/</span>}
          {c.href ? (
            <Link href={c.href} className="hover:text-ink transition-colors">
              {c.label}
            </Link>
          ) : (
            // The page you're on: the strongest crumb.
            <span aria-current={i === crumbs.length - 1 ? "page" : undefined} className={i === crumbs.length - 1 ? "text-ink font-semibold" : "text-ink-muted"}>
              {c.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
