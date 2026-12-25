import Link from "next/link";
import { HalftoneWordmark } from "./halftone-wordmark";

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface HalftoneFooterProps {
  wordmark: string;
  /** Small line under the name, e.g. a copyright notice. */
  note?: string;
  columns: FooterColumn[];
  className?: string;
}

const linkStyle =
  "inline-block py-1 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

export function HalftoneFooter({ wordmark, note, columns, className = "" }: HalftoneFooterProps) {
  return (
    <footer
      className={`overflow-hidden bg-[#ebe7db] font-mono text-xs uppercase tracking-widest text-[#12120f] dark:bg-[#0e0e0c] dark:text-[#e9e4d6] ${className}`}
    >
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <p className="py-1 font-bold">{wordmark}</p>
            {note && <p className="max-w-[36ch] py-1 text-[#625f55] dark:text-[#918d81]">{note}</p>}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-8 md:gap-x-16">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="py-1 text-[#625f55] dark:text-[#918d81]">{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={linkStyle}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex justify-end border-t border-current/15 pt-4">
          <a href="#top" className={linkStyle}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>

      <HalftoneWordmark text={wordmark} className="mt-16 font-sans font-bold normal-case text-[#12120f] sm:mt-24 dark:text-[#e9e4d6]" />
    </footer>
  );
}
