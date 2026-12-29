import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";
import { getItems } from "../services/item.service";
import ItemList from "../components/ItemList";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getDashboardStats(), getItems()])
      .then(([dashboard, items]) => {
        setStats(dashboard);
        setRecent(items.data.slice(0, 3));
      })
      .catch((err) => setError(err.message));
  }, []);

  const cards = stats ? [
    ["Total Reports", stats.totalReports, "▤", "blue"],
    ["Lost Items", stats.totalLostItems, "⌕", "orange"],
    ["Found Items", stats.totalFoundItems, "✓", "green"],
    ["Open Reports", stats.totalOpenReports, "◷", "purple"],
    ["Returned Items", stats.totalReturnedItems, "↗", "teal"]
  ] : [];

  return (
    <main className="page-container">
      <section className="hero">
        <div>
          <p className="eyebrow">CAMPUS COMMUNITY PORTAL</p>
          <h1>Lost something? <span>Find it here.</span></h1>
          <p className="hero-copy">A shared space to report lost belongings, find reported items, and help campus items get back to their owners.</p>
          <div className="hero-actions">
            <Link to="/report" className="btn white">＋ Report an Item</Link>
            <Link to="/browse" className="btn outline-light">Browse Reports</Link>
          </div>
        </div>
        <div className="hero-art"><div className="art-circle">⌕</div><span className="art-dot dot-one">✓</span><span className="art-dot dot-two">✦</span></div>
      </section>

      {error && <div className="alert error">{error}</div>}
      <section className="section-block">
        <div className="section-heading"><div><p className="eyebrow">AT A GLANCE</p><h2>Portal Overview</h2></div></div>
        <div className="stats-grid">
          {cards.length ? cards.map(([label, value, icon, color]) => (
            <div className="stat-card" key={label}>
              <div className={`stat-icon ${color}`}>{icon}</div>
              <div><p>{label}</p><strong>{value}</strong></div>
            </div>
          )) : <p className="muted">Loading dashboard statistics...</p>}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading"><div><p className="eyebrow">LATEST ACTIVITY</p><h2>Recently Reported Items</h2></div><Link to="/browse" className="text-link">View all reports →</Link></div>
        <ItemList items={recent} />
      </section>
      <footer className="site-footer">© {new Date().getFullYear()} Campus Lost & Found Portal · ABES Engineering College · Roll No: 2500320100196 · Aniruddh Vashishtha</footer>
    </main>
  );
}
