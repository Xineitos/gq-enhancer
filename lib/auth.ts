// Signed-in user for server components and actions, shared by everything rendering one request.
//
// getClaims verifies the session JWT locally with the project's ES256 signing keys (fetched once and
// cached), so it doesn't make the network round trip getUser makes to the auth server. `cache` means
// the root layout, admin layout and page reuse one check instead of each doing their own.
// The proxy (proxy.ts) already refreshes the session cookie on every request.

import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

export interface AuthUser {
  id: string;
  email?: string;
  user_metadata: { avatar_url?: string; full_name?: string; [key: string]: unknown };
}

export const getAuthUser = cache(async (): Promise<AuthUser | null> => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) return null;
  const c = data.claims;
  return { id: c.sub, email: c.email, user_metadata: (c.user_metadata ?? {}) as AuthUser["user_metadata"] };
});

/** The signed-in user's profile row (role, dark mode access). Shared by both layouts. */
export const getMyProfile = cache(async (userId: string) => {
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  return data as { role?: number; dark_mode_access?: boolean } | null;
});
