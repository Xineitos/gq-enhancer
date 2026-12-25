"use client";

import Image from "next/image";
import { useState } from "react";
import DotField from "@/components/dot-field";

export interface Logo {
  name: string;
  /** public/logos/<logo>.svg (full colour) and <logo>-outline.svg */
  logo: string;
  /** Colours of the dots behind it. */
  colors: string[];
}

/** Outline logos. Pointing at one (or tapping it) fills in its colours, lifts it and shows its name over a field of dots. */
export default function LogoGrid({ items, label }: { items: Logo[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <ul
      aria-label={label}
      className="mt-10 grid flex-1 auto-rows-fr grid-cols-3 border-l border-t border-line"
      onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
    >
      {items.map(({ name, logo, colors }) => {
        const on = active === name;
        return (
          <li
            key={name}
            // Touch has no hover: a tap lights the cell and it stays lit until another is tapped.
            onPointerEnter={() => setActive(name)}
            className="relative flex min-h-[112px] items-center justify-center border-b border-r border-line sm:min-h-[132px]"
          >
            <DotField active={on} colors={colors} />
            <span
              aria-hidden
              className={`pointer-events-none absolute -inset-px border border-ink/25 transition-opacity duration-150 ${on ? "opacity-100" : "opacity-0"}`}
            />
            <div className="relative flex flex-col items-center gap-2">
              <span
                className={`relative block h-[42px] w-[42px] transition-transform duration-300 ease-in-out motion-reduce:transition-none ${on ? "" : "translate-y-4"}`}
              >
                {["-outline", ""].map((kind) => (
                  <Image
                    key={kind}
                    src={`/logos/${logo}${kind}.svg`}
                    alt=""
                    width={42}
                    height={42}
                    unoptimized
                    className={`absolute inset-0 h-full w-full transition-opacity duration-500 ease-in-out ${(kind === "") === on ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
              </span>
              <span className={`text-[13px] font-medium leading-6 text-ink transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}>{name}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
