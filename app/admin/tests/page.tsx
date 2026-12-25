import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Question bank · Admin" };


// The old Test browser showed the original fixed JavaScript / React tests, which students no longer
// get: every topic and master test is now drawn from the question pools. Those pools, for every
// course, are in the Question bank, so this address sends you there.
export default function AdminTestsPage() {
  redirect("/admin/question-bank");
}
