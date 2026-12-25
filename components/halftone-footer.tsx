import type { ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/logo";
import { HalftoneWordmark } from "./halftone-wordmark";

export interface FooterColumn {
  title: string;
  /** icon: an SVG path on a 24 × 24 grid, drawn as an outline. */
  links: { label: string; href: string; icon: string }[];
}

export interface HalftoneFooterProps {
  wordmark: string;
  /** Who the site is for, beside the links. */
  note: ReactNode;
  columns: FooterColumn[];
  className?: string;
}

/**
 * The landing page's footer: its last dark band, with the links as cards like the sections above
 * (and the dock's icons), over the name in halftone dots.
 */
export function HalftoneFooter({ wordmark, note, columns, className = "" }: HalftoneFooterProps) {
  return (
    <footer className={`landing-band dark overflow-hidden bg-ground text-ink ${className}`}>
      <div className="mx-auto max-w-[1720px] px-4 pt-20 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="flex flex-col items-start">
            <Logo className="h-9" />
            <p className="mt-6 max-w-[20ch] text-balance headline text-[26px] leading-[1.15] text-ink sm:text-[34px]">{note}</p>
            <a
              href="#top"
              className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-[14px] font-medium text-ink transition-colors hover:border-primary hover:bg-tint-active lg:mt-auto"
            >
              Back to top <span aria-hidden>↑</span>
            </a>
          </div>

          <nav aria-label="Footer" className="grid gap-8">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[14px] font-medium text-ink-muted">{column.title}</h2>
                <ul className={`mt-3 grid gap-3 ${column.links.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group flex items-center gap-4 rounded-card border border-line bg-panel px-4 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-primary hover:bg-tint-active sm:px-5"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tint-active text-link transition-colors group-hover:bg-primary group-hover:text-on-solid">
                          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d={link.icon} />
                          </svg>
                        </span>
                        {link.label}
                        <span aria-hidden className="ml-auto text-ink-soft transition-transform group-hover:translate-x-1 group-hover:text-ink motion-reduce:transition-none">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <HalftoneWordmark text={wordmark} className="mt-16 headline text-ink sm:mt-24" />
    </footer>
  );
}
