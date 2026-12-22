export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { getAuthUser, getMyProfile } from "@/lib/auth";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import { cookies } from "next/headers";
import { THEME_COOKIE } from "@/lib/theme";

// Geist variable font (shadcn-style system): weights 400 body, 500 buttons, 600 headings.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  // Each page sets its own title ("Dashboard" -> "Dashboard · Code Prep"); pages without one get "Code Prep".
  title: { template: "%s · Code Prep", default: "Code Prep" },
  description: "Bite-size lessons, practice and scored tests for engineering and delivery courses.",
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
    isAdmin = profile?.role === 1;
  }
  const dark = (await cookies()).get(THEME_COOKIE)?.value === "dark";

  // overflow-x-clip on html and body: nothing can make the page scroll sideways on a phone (clip, not
  // hidden, so the sticky bars still stick). Large screens already clip inside #app-scroll.
  return (
    <html lang="en" className={`${geist.variable} overflow-x-clip${dark ? " dark" : ""}`}>
      <body className="font-sans bg-ground text-ink min-h-screen antialiased overflow-x-clip">
        {/* Signed in on large screens: a sidebar on the left; otherwise the top bar. */}
        <div className={`lg:flex ${user ? "lg:h-screen lg:overflow-clip" : ""}`}>
          <Navbar user={user} initialDark={dark} isAdmin={isAdmin} />
          {/* Signed in on large screens the sidebar runs the full height on the left and the content
              scrolls in its own panel beside it (lib/scroller.ts scrolls whichever is in use). */}
          <main className={`flex-1 min-w-0 ${user ? "pb-20 md:pb-0 lg:h-screen" : ""}`}>
            <div id="app-scroll" className={user ? "lg:h-full lg:overflow-y-auto lg:overflow-x-hidden lg:overscroll-contain lg:py-6" : ""}>
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
