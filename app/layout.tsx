export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { getAuthUser, getMyProfile } from "@/lib/auth";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import { cookies } from "next/headers";
import { THEME_COLOR, THEME_COOKIE } from "@/lib/theme";
import { isAdminRole } from "@/lib/roles";

// Geist variable font (shadcn-style system): weights 400 body, 500 buttons, 600 headings.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  // Each page sets its own title ("Dashboard" -> "Dashboard · Code Prep"); pages without one get "Code Prep".
  title: { template: "%s · Code Prep", default: "Code Prep" },
  description: "Bite-size lessons, practice and scored tests for engineering and delivery courses.",
  // Browser tab: black or white to suit the computer's own light / dark setting. Browsers that ask for
  // /favicon.ico get the one in public. Phone home screens use apple (iPhone) and app/manifest.ts (Android).
  icons: {
    icon: [
      { url: "/tab-icon-black.png", type: "image/png", sizes: "96x96", media: "(prefers-color-scheme: light)" },
      { url: "/tab-icon-white.png", type: "image/png", sizes: "96x96", media: "(prefers-color-scheme: dark)" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getAuthUser();

  // Everyone can use dark mode; the choice lives in a cookie so the page renders in the right theme
  // straight away.
  let isAdmin = false;
  if (user) {
    const profile = await getMyProfile(user.id);
    isAdmin = isAdminRole(profile?.role);
  }
  const dark = (await cookies()).get(THEME_COOKIE)?.value === "dark";

  // overflow-x-clip on html and body: nothing can make the page scroll sideways on a phone (clip, not
  // hidden, so the sticky bars still stick). Large screens already clip inside #app-scroll.
  return (
    <html lang="en" className={`${geist.variable} overflow-x-clip${dark ? " dark" : ""}`}>
      <head>
        {/* Phone browser bar matches the top bar; the theme toggle in the navbar updates it. */}
        <meta name="theme-color" content={dark ? THEME_COLOR.dark : THEME_COLOR.light} />
      </head>
      <body className="font-sans bg-ground text-ink min-h-screen antialiased overflow-x-clip">
        {/* First thing a keyboard user reaches: jumps past the navigation. Hidden until focused. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-control focus:bg-panel focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ink focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          Skip to content
        </a>
        {/* Signed in on large screens: a sidebar on the left; otherwise the top bar. */}
        <div className={user ? "lg:flex lg:h-screen lg:overflow-clip" : ""}>
          <Navbar user={user} initialDark={dark} isAdmin={isAdmin} />
          {/* Signed in on large screens the sidebar runs the full height on the left and the content
              scrolls in its own panel beside it (lib/scroller.ts scrolls whichever is in use). */}
          <main id="main-content" tabIndex={-1} className={`flex-1 min-w-0 outline-none ${user ? "pb-20 md:pb-0 lg:h-screen" : ""}`}>
            <div id="app-scroll" className={user ? "lg:h-full lg:overflow-y-auto lg:overflow-x-hidden lg:overscroll-contain lg:py-6" : ""}>
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
