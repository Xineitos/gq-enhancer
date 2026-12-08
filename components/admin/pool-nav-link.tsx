"use client";

// A navigator row link (Question Bank / student pool) that shimmers while its page is loading,
// so a click gets instant feedback. The overlay is always rendered and only its opacity changes,
// so there's no layout shift.
import Link, { useLinkStatus } from "next/link";
import type { ReactNode } from "react";

function PendingShimmer() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 rounded-control bg-tint-active transition-opacity duration-150 ${
        pending ? "opacity-100 animate-pulse" : "opacity-0"
      }`}
    />
  );
}

export default function PoolNavLink({
  href,
  className,
  title,
  children,
}: {
  href: string;
  className?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`relative ${className ?? ""}`} title={title}>
      <PendingShimmer />
      {children}
    </Link>
  );
}
