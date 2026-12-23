import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { logout } from "@/app/admin/actions";
import { getAdminSession } from "@/lib/admin-auth";

export default function AdminDashboard() {
  return (
    <Suspense fallback={<div className="console-page admin-loading">Loading admin console...</div>}>
      <AdminDashboardContent />
    </Suspense>
  );
}

async function AdminDashboardContent() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="console-page admin-page">
      <header className="console-header">
        <Link className="console-brand" href="/">
          <span className="console-brand-mark">S</span>
          <span>StayWorth</span>
        </Link>
        <nav className="console-nav" aria-label="Admin navigation">
          <Link href="/">Home</Link>
          <Link href="/member">Member desk</Link>
          <Link className="console-active" href="/admin">Admin console</Link>
        </nav>
        <form action={logout}>
          <button className="console-sign-out" type="submit">Sign out</button>
        </form>
      </header>

      <main className="admin-content">
        <div className="admin-heading">
          <h1>Admin console</h1>
          <p>
            Signed in as {session.email}. Metrics below are demo placeholders and are not connected to live data.
          </p>
        </div>

        <section className="admin-stats" aria-label="Platform statistics">
          <article>
            <strong>1,240</strong>
            <span>Total users</span>
          </article>
          <article>
            <strong>$6,200.00</strong>
            <span>Registration revenue</span>
          </article>
          <article>
            <strong>38</strong>
            <span>Reviews to moderate</span>
          </article>
          <article>
            <strong>9</strong>
            <span>Withdrawal requests</span>
          </article>
        </section>

        <section className="admin-settings">
          <h2>Settings <span>(editable by admins)</span></h2>
          <div className="settings-row">
            <span>Registration fee</span>
            <strong>$5.00</strong>
          </div>
          <div className="settings-row">
            <span>Reward per approved review</span>
            <strong>$1.00</strong>
          </div>
          <div className="settings-row">
            <span>Minimum withdrawal</span>
            <strong>$5.00</strong>
          </div>
        </section>
      </main>
    </div>
  );
}
