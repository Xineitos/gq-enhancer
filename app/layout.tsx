export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import { createClient } from "@/lib/supabase/server";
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
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Dark mode is only for users an admin has granted access to; their choice lives in a cookie so
  // the page renders in the right theme straight away. Without access the cookie is ignored.
  let darkModeAccess = false;
  if (user) {
    const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
    darkModeAccess = Boolean((profile as { dark_mode_access?: boolean } | null)?.dark_mode_access);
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
