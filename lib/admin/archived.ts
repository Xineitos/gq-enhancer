// Archived students (migration 024: profiles.archived_at). Server-only: reads with the service-role client.
// Before the migration runs the column doesn't exist: nobody counts as archived and `ready` is false,
// so the admin page can say the migration is needed instead of failing.

import { cache } from "react";
import { createAdminClient } from "@/lib/supabase/admin";

export const getArchived = cache(async (): Promise<{ ready: boolean; at: Map<string, string> }> => {
  const { data, error } = await createAdminClient().from("profiles").select("id, archived_at").not("archived_at", "is", null);
  if (error) return { ready: false, at: new Map() };
  return { ready: true, at: new Map((data ?? []).map((p) => [p.id as string, p.archived_at as string])) };
});
