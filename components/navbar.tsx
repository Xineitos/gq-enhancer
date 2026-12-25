"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { AuthUser } from "@/lib/auth";
import Image from "next/image";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";

// Sidebar collapsed (icons only) or open, remembered in this browser.
const MINI_KEY = "sidebar-collapsed";
const subscribeMini = (cb: () => void) => {
  window.addEventListener(MINI_KEY, cb);
  return () => window.removeEventListener(MINI_KEY, cb);
};
const readMini = () => localStorage.getItem(MINI_KEY) === "1";

import { THEME_COLOR, THEME_COOKIE, THEME_COOKIE_MAX_AGE } from "@/lib/theme";

export default function Navbar({
  user,
  initialDark = false,
  isAdmin = false,
}: {
  user: AuthUser | null;
  initialDark?: boolean;
  /** Admins see the Admin link */
  isAdmin?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(initialDark);
  const mini = useSyncExternalStore(subscribeMini, readMini, () => false);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? THEME_COLOR.dark : THEME_COLOR.light);
    document.cookie = `${THEME_COOKIE}=${next ? "dark" : "light"}; path=/; max-age=${THEME_COOKIE_MAX_AGE}; samesite=lax`;
  }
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
      aria-current={pathname.startsWith(href) ? "page" : undefined}
      className={`whitespace-nowrap text-[13px] px-3 py-2 rounded-control transition-colors ${
        pathname.startsWith(href)
          ? "bg-tint-active text-primary font-medium"
          : "text-ink-muted font-medium hover:text-ink hover:bg-subtle"
      }`}
    >
      {label}
    </Link>
  );

  const items = [
    { href: "/dashboard", label: "Dashboard", short: "Dashboard", icon: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z" },
    { href: "/learning-paths", label: "Learning Paths", short: "Paths", icon: "M4 6h16M4 12h16M4 18h10M17 15l3 3-3 3" },
    { href: "/review", label: "Daily Review", short: "Review", icon: "M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" },
    { href: "/test", label: "Master Tests", short: "Master", icon: "M7 3h10v18H7zM10 8h4M10 12h4M10 16h2" },
    ...(isAdmin ? [{ href: "/admin", label: "Admin", short: "Admin", icon: "M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" }] : []),
  ];
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/") || (href === "/test" && pathname.startsWith("/test"));

  const toggleMini = () => {
    localStorage.setItem(MINI_KEY, mini ? "0" : "1");
    window.dispatchEvent(new Event(MINI_KEY));
  };

  const sidebar = user && (
    <aside className={`hidden lg:flex sticky top-0 h-screen shrink-0 transition-[width] duration-300 ease-out ${mini ? "w-[76px]" : "w-[240px]"}`}>
      <div className="flex-1 min-w-0 flex flex-col border-r border-line bg-panel px-3 py-6 overflow-hidden">
        <div className={`flex items-center ${mini ? "justify-center" : "justify-between pl-3"}`}>
          {/* Collapsed: just the expand button — no shortened logo. */}
          {!mini && (
            <Link href="/dashboard" className="text-lg font-bold text-ink tracking-tight whitespace-nowrap">
              Code <span className="text-primary">Prep</span>
            </Link>
          )}
          <button
            type="button"
            onClick={toggleMini}
            aria-label={mini ? "Expand sidebar" : "Collapse sidebar"}
            title={mini ? "Expand sidebar" : "Collapse sidebar"}
            className="w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-[10px] text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="3" y="4" width="18" height="16" rx="3" />
              <path d="M9 4v16" />
            </svg>
          </button>
        </div>

        <nav className="mt-8 flex flex-col gap-1" aria-label="Main">
          {items.map((it) => {
            const on = active(it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                aria-current={on ? "page" : undefined}
                title={mini ? it.label : undefined}
                className={`relative flex items-center gap-3 h-11 px-3 rounded-[14px] text-[14px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/20 ${mini ? "justify-center" : ""} ${
                  on ? "bg-tint-active text-ink font-semibold" : "text-ink-muted font-medium hover:text-ink hover:bg-subtle"
                }`}
              >
                {on && <span className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full bg-primary" aria-hidden />}
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={it.icon} />
                </svg>
                {!mini && <span className="whitespace-nowrap">{it.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-1">
          <button
              type="button"
              onClick={toggleTheme}
              role="switch"
              aria-checked={dark}
              title={mini ? (dark ? "Dark mode: on" : "Dark mode: off") : undefined}
              className={`flex items-center gap-3 h-11 px-3 rounded-[14px] text-[14px] font-medium transition-colors hover:bg-subtle ${mini ? "justify-center" : ""} ${dark && mini ? "text-ink" : "text-ink-muted hover:text-ink"}`}
            >
              <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
              {!mini && <span className="whitespace-nowrap">Dark mode</span>}
              {!mini && <span className={`ml-auto relative w-9 h-5 rounded-full transition-colors ${dark ? "bg-primary" : "bg-ink/15"}`} aria-hidden>
                <span className={`absolute top-[3px] w-[14px] h-[14px] rounded-full bg-panel shadow-sm transition-[left] duration-200 ${dark ? "left-[19px]" : "left-[3px]"}`} />
              </span>}
            </button>
          <Link
            href="/profile"
            title={mini ? "Profile" : undefined}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-[14px] transition-colors ${mini ? "justify-center px-0" : ""} ${active("/profile") ? "bg-tint-active" : "hover:bg-subtle"}`}
          >
            {user.user_metadata?.avatar_url ? (
              <Image src={user.user_metadata.avatar_url} alt="" width={32} height={32} className="rounded-full ring-2 ring-line" />
            ) : (
              <span className="w-8 h-8 shrink-0 rounded-full bg-primary flex items-center justify-center text-on-solid text-sm font-semibold">
                {user.email?.[0].toUpperCase()}
              </span>
            )}
            {!mini && <span className="min-w-0">
              <span className="block text-[13px] font-medium text-ink truncate">
                {(user.user_metadata?.full_name as string | undefined) ?? "Profile"}
              </span>
              <span className="block text-[11px] text-ink-muted truncate">{user.email}</span>
            </span>}
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            title={mini ? "Sign out" : undefined}
            className={`flex items-center gap-3 h-10 px-3 rounded-[14px] text-[13px] font-medium text-ink-muted hover:text-danger hover:bg-subtle transition-colors ${mini ? "justify-center" : ""}`}
          >
            <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" />
            </svg>
            {!mini && <span className="whitespace-nowrap">Sign out</span>}
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <>
    {sidebar}
    <nav className={`border-b border-line bg-panel sticky top-0 z-50 ${user ? "lg:hidden" : ""}`}>
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href={user ? "/dashboard" : "/"}
            className="text-lg font-bold text-ink tracking-tight whitespace-nowrap"
          >
            Code <span className="text-primary">Prep</span>
          </Link>

          {user && (
            <div className="flex items-center gap-1.5">
              {/* Tablets: text links. Phones use the bottom tab bar instead (below). */}
              <div className="hidden md:flex items-center gap-1">
                {navLink("/dashboard", "Dashboard")}
                {navLink("/learning-paths", "Learning Paths")}
                {navLink("/review", "Daily Review")}
                {navLink("/test", "Master Tests")}
                {isAdmin && navLink("/admin", "Admin")}
              </div>

              <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                  title={dark ? "Light mode" : "Dark mode"}
                  className="ml-1.5 w-9 h-9 inline-flex items-center justify-center rounded-control border border-line bg-panel text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
                >
                  {dark ? (
                    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden>
                      <circle cx="12" cy="12" r="4" />
                      <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                    </svg>
                  ) : (
                    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                    </svg>
                  )}
                </button>

              <div className="relative ml-2" ref={dropdownRef}>
                <button
                  onClick={() => setOpen(!open)}
                  aria-label="Account menu"
                  aria-expanded={open}
                  className="block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-panel"
                >
                  {user.user_metadata?.avatar_url ? (
                    <Image
                      src={user.user_metadata.avatar_url}
                      alt="Profile"
                      width={34}
                      height={34}
                      className="rounded-full ring-2 ring-line hover:ring-primary/30 transition-all"
                    />
                  ) : (
                    <div className="w-[34px] h-[34px] rounded-full bg-primary flex items-center justify-center text-on-solid text-sm font-semibold ring-2 ring-line">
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
              className="text-sm font-medium text-ink-muted hover:text-ink px-3 h-[39px] inline-flex items-center rounded-control transition-colors"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>

    {/* Phones: the main sections as a bottom tab bar with icons, so nothing runs off the screen.
        app/layout.tsx pads the page by the bar's height (pb-20) below md. */}
    {user && (
      <nav
        aria-label="Main"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-line bg-panel/95 backdrop-blur pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
          {items.map((it) => {
            const on = active(it.href);
            return (
              <li key={it.href}>
                <Link
                  href={it.href}
                  aria-current={on ? "page" : undefined}
                  className={`flex flex-col items-center justify-center gap-1 h-16 text-[11px] outline-none focus-visible:bg-subtle transition-colors ${
                    on ? "text-primary font-semibold" : "text-ink-muted font-medium hover:text-ink"
                  }`}
                >
                  <span className={`inline-flex items-center justify-center w-12 h-7 rounded-full transition-colors ${on ? "bg-tint-active" : ""}`}>
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d={it.icon} />
                    </svg>
                  </span>
                  <span className="truncate max-w-full px-1">{it.short}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    )}
    </>
  );
}
