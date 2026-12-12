import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

/** Only same-site paths ("/dashboard"), never "//other.site" or a full URL. */
function safeNext(next: string | null): string {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeNext(searchParams.get("next"));
  // Google/Supabase can send an error back instead of a code (e.g. the user cancelled).
  const providerError = searchParams.get("error_description") ?? searchParams.get("error");

  const cookieStore = await cookies();
  const response = NextResponse.redirect(`${origin}${next}`);
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          cookieStore.set(name, value, options);
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return response;
    // The exchange can fail even though the user is signed in — e.g. the callback URL was opened
    // twice (the code is single-use) or a session already exists. Don't send them back to log in.
    const { data } = await supabase.auth.getUser();
    if (data.user) return response;
    // Most common real failure: the PKCE code verifier cookie is missing because sign-in started on
    // a different address (www vs bare domain, preview vs production) than the one Supabase sent
    // the user back to. Logged so it shows up in the deployment logs.
    console.error("[auth/callback] code exchange failed:", error.message);
    return NextResponse.redirect(`${origin}/login?error=exchange`);
  }

  if (providerError) console.error("[auth/callback] provider error:", providerError);
  return NextResponse.redirect(`${origin}/login?error=${providerError ? "provider" : "nocode"}`);
}
