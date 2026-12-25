import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import { getAllActivity } from "@/lib/admin/overview";
import ActivityList from "./activity-list";

export const metadata: Metadata = { title: "Activity · Admin" };


// Admin → Activity: every test and challenge solve by a student, with search and filters.
export default async function ActivityPage() {
  await requireAdminPage();
  const rows = await getAllActivity();
  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="mb-6">
        <p className="eyebrow mb-2">Admin</p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">Activity</h1>
        <p className="text-sm text-ink-muted mt-1">Every test and challenge solve, newest first. Click one to open it.</p>
      </div>
      <ActivityList rows={rows} />
    </div>
  );
}
