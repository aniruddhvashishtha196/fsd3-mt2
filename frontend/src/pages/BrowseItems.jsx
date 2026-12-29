import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { deleteItem, getItems } from "../services/item.service";
import ItemList from "../components/ItemList";

export default function BrowseItems() {
  const location = useLocation();
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(location.state?.message || "");

  const loadItems = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await getItems({ search, reportType, category, status });
      setItems(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadItems(); }, [search, reportType, category, status]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report?")) return;
    try {
      await deleteItem(id);
      setItems((current) => current.filter((item) => item._id !== id));
      setNotice("Item report deleted.");
    } catch (err) {
      setError(err.message);
    }
  };

  const clearFilters = () => {
    setSearch(""); setReportType(""); setCategory(""); setStatus("");
  };

  return (
    <main className="page-container">
      <div className="page-heading">
        <p className="eyebrow">CAMPUS ITEM DIRECTORY</p>
        <h1>Browse Reports</h1>
        <p>Search reported belongings and explore lost and found items.</p>
      </div>
      {notice && <div className="alert success">{notice}</div>}
      {error && <div className="alert error">{error}</div>}
      <section className="filter-panel">
        <label className="search-field">⌕ <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by item name..." /></label>
        <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
          <option value="">All Types</option><option>Lost</option><option>Found</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"].map((x) => <option key={x}>{x}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Statuses</option><option>Open</option><option>Claimed</option><option>Returned</option>
        </select>
        <button className="btn secondary" onClick={clearFilters}>Clear</button>
      </section>
      <div className="results-line"><strong>{items.length} reports</strong><span>Most recent first</span></div>
      {loading ? <p className="muted">Loading reports...</p> : <ItemList items={items} onDelete={handleDelete} />}
      <footer className="site-footer">ABES Engineering College · Roll No: 2500320100196 · Aniruddh Vashishtha</footer>
    </main>
  );
}
