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
      className={`text-sm font-medium transition-colors ${
        pathname.startsWith(href)
          ? "text-indigo-400"
          : "text-gray-400 hover:text-white"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="border-b border-gray-800 bg-gray-950/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href={user ? "/dashboard" : "/"}
            className="text-lg font-bold text-white tracking-tight"
          >
            Code <span className="text-indigo-400">Prep</span>
          </Link>

          {user && (
            <div className="flex items-center gap-6">
              {navLink("/topics", "Topics")}
              {navLink("/test", "Tests")}
              {navLink("/learning-paths", "GQ Learning Paths")}
              {navLink("/admin", "Admin")}

              <div className="relative" ref={dropdownRef}>
                <button onClick={() => setOpen(!open)} className="focus:outline-none">
                  {user.user_metadata?.avatar_url ? (
                    <Image
                      src={user.user_metadata.avatar_url}
                      alt="Profile"
                      width={34}
                      height={34}
                      className="rounded-full ring-2 ring-gray-700 hover:ring-indigo-500 transition-all"
                    />
                  ) : (
                    <div className="w-[34px] h-[34px] rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-semibold ring-2 ring-gray-700">
                      {user.email?.[0].toUpperCase()}
                    </div>
                  )}
                </button>

                {open && (
                  <div className="absolute right-0 top-11 bg-gray-900 border border-gray-800 rounded-xl shadow-xl w-48 py-1 overflow-hidden">
                    <div className="px-4 py-2 border-b border-gray-800">
                      <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-gray-800 transition-colors"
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
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Get Started
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
