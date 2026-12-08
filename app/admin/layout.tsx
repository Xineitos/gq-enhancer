import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== 1) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-12 h-12 rounded-full bg-danger-tint border border-danger/40 flex items-center justify-center mx-auto mb-5">
            <svg className="w-5 h-5 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M5.07 19H19a2 2 0 001.75-2.96l-6.94-12a2 2 0 00-3.5 0l-6.94 12A2 2 0 005.07 19z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-ink mb-2">Access Denied</h1>
          <p className="text-sm text-ink-muted mb-6">You don&apos;t have access to this section.</p>
          <Link
            href="/dashboard"
            className="text-sm text-primary hover:text-primary transition-colors"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
