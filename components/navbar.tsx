"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function Navbar({ user }: { user: User | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (pathname === "/login") return null;

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`text-[13px] px-3.5 py-2 rounded-control transition-colors ${
        pathname.startsWith(href)
          ? "bg-tint-active text-primary font-[550]"
          : "text-ink-muted font-medium hover:text-ink hover:bg-subtle"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="border-b border-line bg-panel sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href={user ? "/dashboard" : "/"}
            className="text-lg font-bold text-ink tracking-tight"
          >
            Code <span className="text-primary">Prep</span>
          </Link>

          {user && (
            <div className="flex items-center gap-1.5">
              {navLink("/test", "Tests")}
              {navLink("/learning-paths", "GQ Learning Paths")}
              {navLink("/admin", "Admin")}

              <div className="relative ml-3" ref={dropdownRef}>
                <button onClick={() => setOpen(!open)} className="focus:outline-none">
                  {user.user_metadata?.avatar_url ? (
                    <Image
                      src={user.user_metadata.avatar_url}
                      alt="Profile"
                      width={34}
                      height={34}
                      className="rounded-full ring-2 ring-line hover:ring-primary/30 transition-all"
                    />
                  ) : (
                    <div className="w-[34px] h-[34px] rounded-full bg-primary flex items-center justify-center text-white text-sm font-semibold ring-2 ring-line">
                      {user.email?.[0].toUpperCase()}
                    </div>
                  )}
                </button>

                {open && (
                  <div className="absolute right-0 top-11 bg-panel border border-line rounded-card shadow-card w-48 py-1 overflow-hidden">
                    <div className="px-4 py-2 border-b border-line">
                      <p className="text-xs text-ink-muted truncate">{user.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2.5 text-sm text-ink hover:bg-subtle transition-colors"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2.5 text-sm text-danger hover:bg-subtle transition-colors"
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {!user && (
            <Link
              href="/login"
              className="bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-3 h-[39px] inline-flex items-center rounded-control transition-colors"
            >
              Get started
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
