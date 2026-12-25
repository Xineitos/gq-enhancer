import Image from "next/image";

/**
 * The Code Prep logo (icon and name) or the icon alone: black in light mode, white in dark mode.
 * CSS picks the one to show, so it follows the theme switch straight away. Size it with a height class.
 */
export default function Logo({ icon = false, className = "" }: { icon?: boolean; className?: string }) {
  const name = icon ? "icon" : "logo";
  const size = icon ? { width: 44, height: 44 } : { width: 145, height: 28 };
  return (
    <>
      <Image src={`/code-prep-${name}-black.png`} alt="Code Prep" {...size} loading="eager" className={`w-auto max-w-none dark:hidden ${className}`} />
      <Image src={`/code-prep-${name}-white.png`} alt="Code Prep" {...size} loading="eager" className={`hidden w-auto max-w-none dark:block ${className}`} />
    </>
  );
}
