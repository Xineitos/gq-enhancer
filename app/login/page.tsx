import LoginForm from "./login-form";

// ?error= is set by app/auth/callback when sign-in didn't complete; the form shows why.
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <LoginForm errorCode={error} />;
}
