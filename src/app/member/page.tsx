import Link from "next/link";

const menuItems = [
  "Overview",
  "Explore hotels",
  "My reviews",
  "Submit review",
  "Rewards wallet",
  "Withdrawals",
  "Transactions",
  "Profile",
  "Support",
];

export default function MemberDashboard() {
  return (
    <div className="console-page">
      <header className="console-header">
        <Link className="console-brand" href="/">
          <span className="console-brand-mark">S</span>
          <span>StayWorth</span>
        </Link>
        <nav className="console-nav" aria-label="Member navigation">
          <Link href="/">Home</Link>
          <Link href="/#hotels">Explore hotels</Link>
          <Link className="console-active" href="/member">Member desk</Link>
          <Link href="/admin">Admin</Link>
        </nav>
      </header>

      <div className="member-layout">
        <aside className="member-sidebar" aria-label="Member menu">
          {menuItems.map((item, index) => (
            <button className={index === 0 ? "member-menu-active" : ""} key={item} type="button">
              {item}
            </button>
          ))}
        </aside>

        <main className="member-content">
          <div className="welcome-row">
            <div>
              <h1>Welcome back, <strong>Sample Member</strong></h1>
              <p>Membership: <span>Active</span></p>
            </div>
          </div>

          <section className="balance-card">
            <p>Available balance</p>
            <h2>$12.00</h2>
            <div className="balance-actions">
              <span>$3.00 pending</span>
              <button type="button">Request withdrawal</button>
            </div>
          </section>

          <section className="member-stats" aria-label="Member statistics">
            <article>
              <strong>$27.00</strong>
              <span>Total earned</span>
            </article>
            <article>
              <strong>27</strong>
              <span>Approved reviews</span>
            </article>
            <article>
              <strong>3</strong>
              <span>Pending reviews</span>
            </article>
            <article>
              <strong>1</strong>
              <span>Rejected reviews</span>
            </article>
          </section>

          <section className="recent-card">
            <h2>Recent transactions</h2>
            <div className="recent-table">
              <span>Review reward</span>
              <span className="positive">+$1.00</span>
              <span>Approved Dec 21</span>
            </div>
            <div className="recent-table">
              <span>Hotel stay review</span>
              <span className="positive">+$2.00</span>
              <span>Approved Dec 18</span>
            </div>
            <div className="recent-table">
              <span>Withdrawal</span>
              <span>-$15.00</span>
              <span>Completed Dec 12</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
