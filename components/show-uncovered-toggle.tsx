"use client";

// "Show uncovered topics" checkbox on the Learning Paths page. Off by default; the choice lives in
// the URL (?uncovered=1) so the server page can render with or without GQ-gap topics.
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

export default function ShowUncoveredToggle({ hiddenCount }: { hiddenCount: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();
  const checked = searchParams.get("uncovered") === "1";

  function toggle() {
    const params = new URLSearchParams(searchParams.toString());
    if (checked) params.delete("uncovered");
    else params.set("uncovered", "1");
    const qs = params.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  }

  return (
    <label className={`inline-flex items-center gap-2 text-xs text-gray-400 cursor-pointer select-none ${pending ? "opacity-60" : ""}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={toggle}
        className="h-3.5 w-3.5 rounded border-gray-600 bg-gray-900 accent-orange-400"
      />
      Show uncovered topics
      {hiddenCount > 0 && <span className="text-gray-600">({hiddenCount} not covered by the GQ yet)</span>}
    </label>
  );
}
