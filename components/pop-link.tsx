import Link from "next/link";

/**
 * A card link that pops in with the rest of the page (.tile-pop), staggered by its grid position.
 * Clicking simply goes to the next page — whose own cards pop in the same way.
 */
export default function PopLink({
  href,
  className = "",
  pop,
  children,
}: {
  href: string;
  className?: string;
  /** Grid position: the card pops in this many steps after the page lands. */
  pop?: number;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={pop === undefined ? className : `${className} tile-pop`}
      style={pop === undefined ? undefined : { animationDelay: `${pop * 70}ms` }}
    >
      {children}
    </Link>
  );
}
