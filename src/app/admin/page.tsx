import Link from "next/link";

export default function AdminDashboard() {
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
      </header>

      <main className="admin-content">
        <div className="admin-heading">
          <h1>Admin console</h1>
          <p>Access is provisioned manually. Every action is permission-checked on the server.</p>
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
