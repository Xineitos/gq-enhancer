import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Topics" };


// The old Topics list now lives under GQ Learning Paths (UI Engineer). Individual topic
// pages (/topics/[subject]/[topic]) are unchanged, so saved results still line up.
export default function TopicsPage() {
  redirect("/learning-paths?path=ui-engineer");
}
