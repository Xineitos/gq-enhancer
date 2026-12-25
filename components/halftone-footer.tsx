import type { ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/logo";
import { HalftoneWordmark } from "./halftone-wordmark";

export interface HalftoneFooterProps {
  wordmark: string;
  /** Who the site is for, beside the links. */
  note: ReactNode;
  /** The page's sections. */
  links: { label: string; href: string }[];
  className?: string;
}

/**
 * The landing page's footer: its last dark band. The sections are set in the headline font, a
 * hairline apart, over the name in halftone dots. A hovered link turns to the headline's italic.
 */
export function HalftoneFooter({ wordmark, note, links, className = "" }: HalftoneFooterProps) {
  return (
    <footer className={`landing-band dark overflow-hidden bg-ground text-ink ${className}`}>
      <div className="mx-auto max-w-[1720px] px-4 pt-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col items-start">
            <Logo className="h-8" />
            <p className="mt-4 max-w-[24ch] text-balance headline text-[20px] leading-[1.2] text-ink sm:text-[24px]">{note}</p>
            <div className="mt-6 flex flex-wrap gap-3 lg:mt-auto">
              <Link
                href="/login"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-[14px] font-semibold text-on-solid transition-colors hover:bg-primary-hover"
              >
                Sign in <span aria-hidden>→</span>
              </Link>
              <a
                href="#top"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-[14px] font-medium text-ink transition-colors hover:bg-panel"
              >
                Back to top <span aria-hidden>↑</span>
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <ul className="border-t border-line">
              {links.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link href={link.href} className="group relative flex items-center justify-between gap-6 rounded-[4px] py-3">
                    {/* Both styles share one spot and cross-fade, so nothing moves around them. */}
                    <span className="headline grid text-[18px] leading-[1.3] sm:text-[20px] lg:text-[22px]">
                      <span className="col-start-1 row-start-1 transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0">{link.label}</span>
                      <em aria-hidden className="col-start-1 row-start-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                        {link.label}
                      </em>
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 shrink-0 -translate-x-1 text-ink-soft transition-[color,translate] duration-200 group-hover:translate-x-0 group-hover:text-link group-focus-visible:text-link motion-reduce:transition-none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.7}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M4 12h16M14 6l6 6-6 6" />
                    </svg>
                    {/* The hairline fills in from the left. */}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <HalftoneWordmark text={wordmark} className="mt-12 headline text-ink sm:mt-16" />
    </footer>
  );
}
