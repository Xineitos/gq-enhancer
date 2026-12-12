"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Shown when the sign-in round trip didn't complete (see app/auth/callback/route.ts).
const ERRORS: Record<string, string> = {
  exchange: "Sign-in didn't finish on this page. Please try again — and if it keeps happening, open the site from its usual address (not an old link or bookmark).",
  provider: "Google sign-in was cancelled or failed. Please try again.",
  nocode: "Sign-in didn't complete. Please try again.",
  auth: "Sign-in didn't complete. Please try again.",
};

/** The sign-in card. `errorCode` comes from ?error= after a failed round trip. */
export default function LoginForm({ errorCode }: { errorCode?: string }) {
  const supabase = createClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const error = errorCode ? ERRORS[errorCode] ?? ERRORS.auth : null;

  useEffect(() => {
    // Already signed in (e.g. the first attempt actually worked): go straight in.
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) router.replace("/dashboard");
    });
  }, [supabase, router]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-ground flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="bg-panel border border-line rounded-card p-8 text-center">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-ink mb-2">
              Code <span className="text-primary">Prep</span>
            </h1>
            <p className="text-ink-muted text-sm">
              Sign in to track your progress and prep for the UI Engineer assessment.
            </p>
          </div>

          {error && (
            <p role="alert" className="mb-4 rounded-[12px] border border-danger/30 bg-danger-tint px-3 py-2 text-[12px] text-ink text-left">
              {error}
            </p>
          )}

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-panel border border-line hover:bg-subtle disabled:opacity-60 text-ink font-semibold h-11 px-5 rounded-tag transition-colors text-sm"
          >
            <GoogleIcon />
            {loading ? "Redirecting..." : "Continue with Google"}
          </button>

          <p className="text-ink-soft text-xs mt-6">
            For Intellibus Academy team members and learners preparing for the GQ.
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}
