export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { getAuthUser, getMyProfile } from "@/lib/auth";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import { cookies } from "next/headers";
import { THEME_COOKIE } from "@/lib/theme";

// Variable font: the in-between weights (550 nav/CTA, 650 titles) are deliberate.
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Code Prep",
  description: "Prep for the UI Engineer GQ assessment — React & JavaScript",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getAuthUser();

  // Dark mode is only for users an admin has granted access to; their choice lives in a cookie so
  // the page renders in the right theme straight away. Without access the cookie is ignored.
  let darkModeAccess = false;
  if (user) {
    darkModeAccess = Boolean((await getMyProfile(user.id))?.dark_mode_access);
  }
  const dark = darkModeAccess && (await cookies()).get(THEME_COOKIE)?.value === "dark";

  return (
    <html lang="en" className={`${montserrat.variable}${dark ? " dark" : ""}`}>
      <body className="font-sans bg-ground text-ink min-h-screen antialiased">
        <Navbar user={user} darkModeAccess={darkModeAccess} initialDark={dark} />
        <main>{children}</main>
      </body>
    </html>
  );
}
