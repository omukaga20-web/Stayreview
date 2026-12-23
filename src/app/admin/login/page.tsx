import Link from "next/link";
import { redirect } from "next/navigation";
import { login } from "@/app/admin/actions";
import { getAdminSession, isAdminAuthConfigured } from "@/lib/admin-auth";

export const instant = false;

type AdminLoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  if (await getAdminSession()) redirect("/admin");

  const { error } = await searchParams;
  const configured = isAdminAuthConfigured();

  return (
    <main className="console-page admin-login-page">
      <header className="console-header">
        <Link className="console-brand" href="/">
          <span className="console-brand-mark">S</span>
          <span>StayWorth</span>
        </Link>
        <Link className="admin-login-home" href="/">Back to home</Link>
      </header>

      <section className="admin-login-card">
        <p className="admin-login-eyebrow">RESTRICTED ACCESS</p>
        <h1>Admin sign in</h1>
        <p className="admin-login-intro">Sign in with the admin credentials configured for this deployment.</p>

        {!configured ? (
          <p className="admin-login-message" role="alert">
            Admin sign-in is not configured. Add ADMIN_EMAIL, ADMIN_PASSWORD, and
            ADMIN_SESSION_SECRET to the server environment.
          </p>
        ) : (
          <>
            {error === "invalid" && (
              <p className="admin-login-message" role="alert">
                The email or password is incorrect. Please try again.
              </p>
            )}
            <form className="admin-login-form" action={login}>
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  autoComplete="username"
                  maxLength={254}
                  required
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  maxLength={1024}
                  required
                />
              </label>
              <button type="submit">Sign in securely</button>
            </form>
          </>
        )}
      </section>
    </main>
  );
}
