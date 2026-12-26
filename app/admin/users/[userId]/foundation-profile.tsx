import Link from "next/link";
import type { ReactNode } from "react";
import type { FoundationProfile, ScoreRow } from "@/lib/admin/foundation";
import type { Review, ReviewLookup, ReviewSummary, SkillChange, SkillScore } from "@/lib/admin/reviews";
import LinkReviews from "./link-reviews";

/**
 * Learner foundation profile (admin student page, "Foundation profile" tab).
 * Filled from the student's tests and the Academy feedback reviews (learner_reviews) where there is
 * data; everything else is a dashed "Not mapped yet" placeholder (stage, sprint, exit decision...).
 */

const tone = (p: number) => (p === 100 ? "text-perfect" : p >= 80 ? "text-success" : p >= 60 ? "text-warning" : "text-danger");
const bar = (p: number) => (p === 100 ? "bg-perfect" : p >= 80 ? "bg-success" : p >= 60 ? "bg-warning" : "bg-danger");
const STATUS_TEXT = { success: "text-success", warning: "text-warning", danger: "text-danger", muted: "text-ink-muted" };

function NotMapped({ short = false }: { short?: boolean }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-line px-2 py-0.5 text-[11px] text-ink-soft whitespace-nowrap">
      {short ? "Not mapped" : "Not mapped yet"}
    </span>
  );
}

const tone5 = (v: number) => (v >= 4.5 ? "text-perfect" : v >= 4 ? "text-success" : v >= 3 ? "text-warning" : "text-danger");
const bar5 = (v: number) => (v >= 4.5 ? "bg-perfect" : v >= 4 ? "bg-success" : v >= 3 ? "bg-warning" : "bg-danger");
const day = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

function Quote({ q }: { q: { text: string; by: string; at: string } | null }) {
  if (!q) return null;
  return (
    <span className="block mt-1 text-ink">
      &ldquo;{q.text.length > 220 ? q.text.slice(0, 217).trimEnd() + "…" : q.text}&rdquo;
      <span className="block text-[11px] text-ink-soft">{q.by} · {day(q.at)}</span>
    </span>
  );
}

/* Small stroke icons (24px grid), drawn in the current colour. */
const ICONS: Record<string, ReactNode> = {
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  flag: <path d="M6 21V4m0 1h10l-2 4 2 4H6" />,
  person: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
  people: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5" /><circle cx="17" cy="9" r="2.5" /><path d="M17 14c2.5 0 4 1.5 4.5 4" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>,
  check: <><circle cx="12" cy="12" r="8.5" /><path d="M8 12.5l2.5 2.5L16 9.5" /></>,
  trend: <path d="M4 17l6-6 4 4 6-7M15 8h5v5" />,
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z" />,
  alert: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5v5.5M12 16.5v.01" /></>,
  scale: <path d="M12 4v16M7 20h10M5 7h14M5 7l-3 6a3 3 0 006 0zM19 7l-3 6a3 3 0 006 0z" />,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  chat: <path d="M5 5h14a1.5 1.5 0 011.5 1.5v9A1.5 1.5 0 0119 17H10l-4.5 3.5V17H5a1.5 1.5 0 01-1.5-1.5v-9A1.5 1.5 0 015 5z" />,
  list: <><rect x="5" y="3.5" width="14" height="17" rx="2" /><path d="M9 9h6M9 13h6M9 17h3" /></>,
  bulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z" />,
  inbox: <path d="M3.5 13l2.5-8h12l2.5 8v5.5a1.5 1.5 0 01-1.5 1.5H5a1.5 1.5 0 01-1.5-1.5zM3.5 13h5l1 2.5h5l1-2.5h5" />,
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></>,
  sign: <path d="M12 3v18M6 6h11l2.5 2.5L17 11H6zM18 13H8l-2.5 2.5L8 18h10z" />,
  doc: <><path d="M7 3.5h7l4 4V20a.5.5 0 01-.5.5h-10A.5.5 0 017 20z" /><path d="M14 3.5V8h4M10 12h5M10 15.5h5" /></>,
};

function Icon({ name, className = "w-5 h-5" }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICONS[name]}
    </svg>
  );
}

function Card({ title, sub, children, className = "" }: { title: string; sub?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-[22px] border border-line bg-panel p-4 sm:p-6 ${className}`}>
      <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
      {sub && <p className="text-[12px] text-ink-muted mt-0.5">{sub}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Row({ icon, label, children }: { icon: keyof typeof ICONS; label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-line last:border-0">
      <span className="text-ink-muted"><Icon name={icon} /></span>
      <span className="text-[13px] text-ink-muted shrink-0">{label}</span>
      <span className="ml-auto text-right text-[13px] text-ink min-w-0">{children}</span>
    </div>
  );
}

function ScoreLine({ row }: { row: ScoreRow }) {
  const up = row.after - row.before;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 py-1.5">
      <span className="text-[13px] text-ink truncate" title={row.label}>{row.label}</span>
      <span className="flex items-center gap-2 text-[12px] tabular-nums">
        <span className="text-ink-muted w-9 text-right">{row.before}%</span>
        <span className="relative w-24 sm:w-32 h-1.5 rounded-full bg-subtle overflow-hidden">
          <span className="absolute inset-y-0 left-0 rounded-full bg-ink-soft/40" style={{ width: `${row.before}%` }} />
          <span className={`absolute inset-y-0 left-0 rounded-full ${bar(row.after)}`} style={{ width: `${row.after}%`, opacity: 0.9 }} />
        </span>
        <span className={`w-9 font-semibold ${tone(row.after)}`}>{row.after}%</span>
        <span className={`w-8 text-[11px] ${up > 0 ? "text-success" : up < 0 ? "text-danger" : "text-ink-soft"}`}>
          {up > 0 ? `↑${up}` : up < 0 ? `↓${-up}` : "–"}
        </span>
      </span>
    </div>
  );
}

function SkillLine({ label, s }: { label: string; s: SkillChange | null }) {
  if (!s)
    return (
      <div className="flex items-center justify-between py-1.5">
        <span className="text-[13px] text-ink">{label}</span>
        <NotMapped short />
      </div>
    );
  const up = s.before !== null ? Math.round((s.after - s.before) * 10) / 10 : 0;
  return (
    <div className="flex items-center justify-between gap-3 py-1.5" title={`From: ${s.source} (${s.n} review${s.n === 1 ? "" : "s"})`}>
      <span className="text-[13px] text-ink truncate">{label}</span>
      <span className="flex items-center gap-2 text-[12px] tabular-nums">
        <span className="text-ink-muted w-7 text-right">{s.before ?? "–"}</span>
        <span className="relative w-16 sm:w-20 h-1.5 rounded-full bg-subtle overflow-hidden">
          <span className={`absolute inset-y-0 left-0 rounded-full ${bar5(s.after)}`} style={{ width: `${(s.after / 5) * 100}%` }} />
        </span>
        <span className={`w-12 font-semibold ${tone5(s.after)}`}>{s.after} / 5</span>
        <span className={`w-8 text-[11px] ${up > 0 ? "text-success" : up < 0 ? "text-danger" : "text-ink-soft"}`}>
          {up > 0 ? `↑${up}` : up < 0 ? `↓${-up}` : "–"}
        </span>
      </span>
    </div>
  );
}

const SOFT_SKILLS = ["GQ baseline", "Learning ability", "Resourcefulness", "Communication", "Problem-solving", "Confidence", "Team behaviour", "Work discipline", "Evidence quality"];

const FOUNDATION_SKILLS: { name: string; icon: keyof typeof ICONS }[] = [
  { name: "Self-awareness", icon: "person" },
  { name: "Resourcefulness", icon: "bulb" },
  { name: "Task intake", icon: "inbox" },
  { name: "Definition of done", icon: "target" },
  { name: "Checklist thinking", icon: "list" },
  { name: "Blocker judgment", icon: "sign" },
  { name: "Evidence-based delivery", icon: "doc" },
  { name: "Communication discipline", icon: "chat" },
  { name: "Personal habits", icon: "person" },
];

function MapCard({ icon, title, children }: { icon: keyof typeof ICONS; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-[16px] border border-line bg-panel p-4">
      <span className="w-10 h-10 rounded-full bg-tint text-primary inline-flex items-center justify-center shrink-0"><Icon name={icon} /></span>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold text-primary">{title}</p>
        <div className="mt-1 text-[12px] text-ink-muted leading-[1.5]">{children}</div>
      </div>
    </div>
  );
}

export default function FoundationProfileView({
  profile: p,
  name,
  initials,
  email,
  joined,
  userId,
  lookup,
  reviews: r,
}: {
  profile: FoundationProfile;
  name: string;
  initials: string;
  email: string;
  joined: string;
  userId: string;
  lookup: ReviewLookup;
  reviews: ReviewSummary | null;
}) {
  const readyAns = r?.latest("How ready are they for interviews or client work?") ?? null;
  const takes = r?.latest("What would it take for them to be ready?") ?? null;
  const recommend = r?.latest("What do you recommend?") ?? null;
  const soon = r?.latest("How soon should someone act?") ?? null;
  const change = r?.latest("One practical change that would help them contribute more") ?? null;
  const linked = lookup.reviews.some((x) => x.user_id === userId);
  return (
    <div className="space-y-5 animate-panel-in">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-[22px] font-bold text-ink">Learner foundation profile</h2>
          <p className="text-[13px] text-ink-muted">Foundation readiness, progress and next steps. Filled from their tests where the app has the data.</p>
        </div>
        <p className="text-[12px] text-ink-soft inline-flex items-center gap-2"><NotMapped short /> = no data for this yet</p>
      </div>

      {/* Where the review data comes from */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-line bg-panel px-4 py-3 text-[13px]">
        {lookup.missing ? (
          <span className="text-ink-muted">
            Feedback reviews aren&apos;t set up yet: run migration <code className="text-ink">025_learner_reviews.sql</code>, then{" "}
            <code className="text-ink">node scripts/import-reviews.mjs</code> with the form exports.
          </span>
        ) : r ? (
          <span className="text-ink-muted">
            From <span className="text-ink font-medium">{r.leadCount} lead review{r.leadCount === 1 ? "" : "s"}</span> and{" "}
            <span className="text-ink font-medium">{r.peerCount} peer review{r.peerCount === 1 ? "" : "s"}</span>
            {lookup.reviews[0] && <> for <span className="text-ink">{lookup.reviews[0].person}</span></>}, plus their tests.
          </span>
        ) : (
          <span className="text-ink-muted">No feedback reviews match this name. Link them if the forms spell it differently.</span>
        )}
        {!lookup.missing && <LinkReviews userId={userId} people={r ? [] : lookup.unlinked} linked={linked} />}
      </div>

      {/* Top row: identity, readiness, scorecard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-12 gap-5">
        <Card title="Identity + coach" className="2xl:col-span-3">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-14 h-14 rounded-full bg-primary text-on-solid text-[18px] font-bold inline-flex items-center justify-center ring-4 ring-tint shrink-0">{initials}</span>
            <div className="min-w-0">
              <p className="text-[17px] font-bold text-ink truncate" title={name}>{name}</p>
              <p className="text-[12px] text-ink-muted truncate" title={email}>{email} · joined {joined}</p>
            </div>
          </div>
          <Row icon="calendar" label="Team">{r?.team ?? <NotMapped />}</Row>
          <Row icon="flag" label="Current stage"><NotMapped /></Row>
          <Row icon="person" label="Coach (primary lead)">{r?.coach ?? <NotMapped />}</Row>
          <Row icon="people" label="Mentor (support lead)">{r?.mentor ?? <NotMapped />}</Row>
          <Row icon="star" label="Track">{r?.latest("Track or main stack")?.text ?? <NotMapped />}</Row>
          <Row icon="clock" label="Foundation sprint"><NotMapped /></Row>
        </Card>

        <Card title="Foundation readiness" className="2xl:col-span-5">
          <Row icon="target" label="Foundation readiness">
            {p.readiness ? (
              <span className={`text-[16px] font-semibold ${tone(p.readiness.pct)}`}>
                {p.readiness.pct === 100 ? "Ready" : "In progress"} · {p.readiness.pct}%
                <span className="block text-[11px] font-normal text-ink-muted">
                  {p.readiness.mastered} of {p.readiness.total} topics at 100% in their paths
                </span>
              </span>
            ) : (
              <span className="text-ink-muted">Not started</span>
            )}
          </Row>
          <Row icon="check" label="Status">
            <span className={`font-semibold ${STATUS_TEXT[p.status.tone]}`}>{p.status.label}</span>
            <span className="block text-[11px] text-ink-muted">{p.status.why}</span>
          </Row>
          <Row icon="people" label="Lead's view">
            {r?.latestLead?.status ? (
              <>
                <span className={`font-semibold ${r.latestLead.status === "On track" ? "text-success" : r.latestLead.status === "At risk" ? "text-danger" : "text-warning"}`}>
                  {r.latestLead.status}
                </span>
                <span className="block text-[11px] text-ink-muted">{r.latestLead.reviewer} · {day(r.latestLead.submitted_at)}</span>
              </>
            ) : (
              <NotMapped />
            )}
          </Row>
          <Row icon="trend" label="Primary growth area">
            {p.growthArea ? (
              <>
                {p.growthArea.name} <span className={tone(p.growthArea.avg)}>· {p.growthArea.avg}%</span>
                <span className="block text-[11px] text-ink-muted">{p.growthArea.course}, lowest average best score</span>
              </>
            ) : (
              <span className="text-ink-muted">Needs two topics tried in an area</span>
            )}
          </Row>
          <Row icon="star" label="Biggest improvement">
            {p.improvement ? (
              <Link href={p.improvement.href} className="hover:underline">
                {p.improvement.title} <span className="text-success">{p.improvement.from}% → {p.improvement.to}%</span>
                <span className="block text-[11px] text-ink-muted">{p.improvement.course}</span>
              </Link>
            ) : (
              <span className="text-ink-muted">No retakes yet</span>
            )}
          </Row>
          <Row icon="alert" label="Main remaining gap">
            {p.gap ? (
              <Link href={p.gap.href} className="hover:underline">
                {p.gap.title}{" "}
                <span className={p.gap.best !== undefined ? tone(p.gap.best) : "text-danger"}>
                  {p.gap.best !== undefined ? `· ${p.gap.best}%` : "· missed in a master test"}
                </span>
                <span className="block text-[11px] text-ink-muted">{p.gap.course}</span>
              </Link>
            ) : (
              <span className="text-ink-muted">{p.started ? "Nothing open" : "—"}</span>
            )}
          </Row>
          <Row icon="flag" label="Interview / client readiness">
            {readyAns ? (
              <>
                <span className={`font-semibold ${readyAns.text === "Ready now" ? "text-success" : readyAns.text === "Nearly ready" ? "text-primary" : readyAns.text === "Not yet" ? "text-danger" : "text-warning"}`}>{readyAns.text}</span>
                <span className="block text-[11px] text-ink-muted">{readyAns.by} · {day(readyAns.at)}</span>
              </>
            ) : (
              <NotMapped />
            )}
          </Row>
          <div className="mt-3 flex items-center gap-3 rounded-[14px] border border-primary/20 bg-tint px-4 py-3">
            <span className="text-primary"><Icon name="scale" className="w-6 h-6" /></span>
            <span className="text-[14px] font-semibold text-ink">Exit decision</span>
            <span className="ml-auto"><NotMapped /></span>
          </div>
        </Card>

        <Card title="Updated scorecard" sub="First attempt → latest attempt of every topic they've tried" className="lg:col-span-2 2xl:col-span-4">
          {p.overall ? (
            <>
              <ScoreLine row={p.overall} />
              {p.perCourse.map((r) => (
                <ScoreLine key={r.label} row={r} />
              ))}
            </>
          ) : (
            <p className="text-[13px] text-ink-muted py-1.5">No topic tests yet.</p>
          )}
          <div className="mt-3 pt-3 border-t border-line">
            <p className="text-[11px] text-ink-soft mb-1">Lead reviews, first → latest (out of 5). These are often different leads (primary, then support), so a change can be a difference of opinion. Hover a row for the question.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-1 gap-x-6">
              {SOFT_SKILLS.map((s) => (
                <SkillLine key={s} label={s} s={r?.scorecard[s] ?? null} />
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Foundation skills: none are recorded yet */}
      <Card title="Foundation skills profile" sub="Average of every lead and peer rating for the matching question. Hover a skill for the question.">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 2xl:grid-cols-9 gap-3">
          {FOUNDATION_SKILLS.map((s) => {
            const v: SkillScore | null = r?.foundation[s.name] ?? null;
            return (
              <div key={s.name} className="rounded-[14px] border border-line p-3" title={v ? `From: ${v.source} (${v.n} rating${v.n === 1 ? "" : "s"})` : undefined}>
                <div className="flex items-center gap-2 text-ink-muted">
                  <Icon name={s.icon} className="w-4 h-4" />
                  <span className="text-[12px] text-ink truncate">{s.name}</span>
                </div>
                {v ? (
                  <p className={`mt-2 text-[14px] font-semibold tabular-nums ${tone5(v.score)}`}>
                    {v.score} / 5 <span className="text-[11px] font-normal text-ink-soft">· {v.n}</span>
                  </p>
                ) : (
                  <div className="mt-2"><NotMapped short /></div>
                )}
                <div className="mt-2 h-1 rounded-full bg-subtle overflow-hidden">
                  {v && <div className={`h-full rounded-full ${bar5(v.score)}`} style={{ width: `${(v.score / 5) * 100}%` }} />}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Development map */}
      <Card title="Development map">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-3">
          <MapCard icon="star" title="Strength">
            {p.strength ? (
              <>
                Tests: {p.strength.name} <span className={tone(p.strength.avg)}>{p.strength.avg}%</span> ({p.strength.course})
              </>
            ) : (
              "Tests: needs two areas with two topics tried"
            )}
            <Quote q={r?.latest("One thing they do well, with a recent example") ?? null} />
          </MapCard>
          <MapCard icon="trend" title="Known gap">
            {p.growthArea ? (
              <>
                Tests: {p.growthArea.name} <span className={tone(p.growthArea.avg)}>{p.growthArea.avg}%</span> ({p.growthArea.course})
              </>
            ) : (
              "Tests: not enough yet"
            )}
            <Quote q={r?.latest("Technical strengths or gaps you've noticed") ?? null} />
          </MapCard>
          <MapCard icon="eye" title="Blind spot">
            {p.blindSpots.length ? (
              <>
                Passed the topic test, then missed it in a master:{" "}
                {p.blindSpots.slice(0, 3).map((b, i) => (
                  <span key={b.href}>
                    {i > 0 && ", "}
                    <Link href={b.href} className="text-ink hover:underline">{b.title}</Link>
                  </span>
                ))}
                {p.blindSpots.length > 3 && ` +${p.blindSpots.length - 3} more`}
              </>
            ) : (
              "None: nothing passed and then missed in a master test"
            )}
          </MapCard>
          <MapCard icon="chat" title="Communication">
            {r?.communication ? (
              <span title={`From: ${r.communication.source}`}>
                Shares updates clearly: <span className={`font-semibold ${tone5(r.communication.score)}`}>{r.communication.score} / 5</span> ({r.communication.n} ratings)
              </span>
            ) : (
              <NotMapped />
            )}
            <Quote q={change} />
          </MapCard>
          <MapCard icon="list" title="Next coaching move">
            {recommend && (
              <span className="block text-ink">
                {recommend.text}
                {soon && <span className="text-ink-muted"> · {soon.text}</span>}
                <span className="block text-[11px] text-ink-soft">{recommend.by} · {day(recommend.at)}</span>
              </span>
            )}
            {p.gap ? (
              <span className="block mt-1">
                Retake the <Link href={p.gap.href} className="text-ink hover:underline">{p.gap.title}</Link> topic test
              </span>
            ) : (
              !recommend && <NotMapped />
            )}
          </MapCard>
          <div className="flex gap-3 rounded-[16px] border border-primary/25 bg-tint p-4">
            <span className="w-10 h-10 rounded-full bg-primary text-on-solid inline-flex items-center justify-center shrink-0"><Icon name="flag" /></span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-primary">Next stage placement</p>
              {readyAns ? (
                <div className="mt-1 text-[12px] text-ink-muted leading-[1.5]">
                  <span className="text-ink font-medium">{readyAns.text}</span> for interviews or client work.
                  {takes && <Quote q={takes} />}
                </div>
              ) : (
                <div className="mt-1"><NotMapped /></div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {r && <FeedbackCard reviews={lookup.reviews} concerns={r.concerns} />}
    </div>
  );
}

const QUOTES: [string, string][] = [
  ["One thing they do well, with a recent example", "Does well"],
  ["Technical strengths or gaps you've noticed", "Strengths / gaps"],
  ["One practical change that would help them contribute more", "One change"],
  ["What would it take for them to be ready?", "To be ready"],
  ["What could the Academy do to help this learner?", "Academy could"],
  ["What could the Academy do to help this person or the team work better?", "Academy could"],
  ["What's driving this? Choose all that apply", "Driving this"],
  ["What do you recommend?", "Recommends"],
];

/** Every review, newest first, with concerns flagged at the top. */
function FeedbackCard({ reviews, concerns }: { reviews: Review[]; concerns: ReviewSummary["concerns"] }) {
  const rows = [...reviews].sort((a, b) => b.submitted_at.localeCompare(a.submitted_at));
  return (
    <Card title="Feedback" sub="Every review that mentions them, newest first. Admins only.">
      {concerns.length > 0 && (
        <div className="mb-4 rounded-[14px] border border-danger/25 bg-danger-tint px-4 py-3 space-y-2">
          <p className="text-[12px] font-semibold text-danger">Flagged for the Academy</p>
          {concerns.map((c, i) => (
            <p key={i} className="text-[13px] text-ink">
              {c.text}
              <span className="block text-[11px] text-ink-muted">{c.by} · {day(c.at)}</span>
            </p>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-3">
        {rows.map((x) => (
          <div key={x.id} className="rounded-[14px] border border-line p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-ink truncate">{x.reviewer}</p>
                <p className="text-[11px] text-ink-muted">
                  {x.kind === "lead" ? x.reviewer_role ?? "Lead" : "Peer"} · {x.team} · {day(x.submitted_at)}
                  {x.status && <> · {x.status}</>}
                </p>
              </div>
              {x.avg !== null && <span className={`shrink-0 text-[13px] font-semibold tabular-nums ${tone5(Number(x.avg))}`}>{Number(x.avg)} / 5</span>}
            </div>
            <dl className="mt-2 space-y-1.5">
              {QUOTES.filter(([q]) => x.answers[q]).map(([q, label]) => (
                <div key={q} className="text-[12px] leading-[1.5]">
                  <dt className="inline text-ink-soft">{label}: </dt>
                  <dd className="inline text-ink">{x.answers[q]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Card>
  );
}
