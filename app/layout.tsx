export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import { createClient } from "@/lib/supabase/server";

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

  return (
    <html lang="en" className={montserrat.variable}>
      <body className="font-sans bg-ground text-ink min-h-screen antialiased">
        <Navbar user={user} />
        <main>{children}</main>
      </body>
    </html>
  );
}
