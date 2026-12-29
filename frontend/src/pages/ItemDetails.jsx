import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getItem, updateItem, deleteItem } from "../services/item.service";
import StatusBadge from "../components/StatusBadge";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getItem(id).then((result) => setItem(result.data)).catch((err) => setError(err.message));
  }, [id]);

  const changeStatus = async (status) => {
    setSaving(true);
    setError("");
    try {
      const result = await updateItem(id, { status });
      setItem(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const removeItem = async () => {
    if (!window.confirm("Delete this item report permanently?")) return;
    try {
      await deleteItem(id);
      navigate("/browse");
    } catch (err) {
      setError(err.message);
    }
  };

  if (error && !item) return <main className="page-container"><div className="alert error">{error}</div><Link to="/browse" className="text-link">← Back to reports</Link></main>;
  if (!item) return <main className="page-container"><p>Loading item details...</p></main>;

  const details = [
    ["Category", item.category], ["Location", item.location],
    ["Report Date", new Date(item.reportDate).toLocaleDateString()],
    ["Student Name", item.studentName], ["Roll Number", item.rollNumber],
    ["Contact Email", item.contactEmail]
  ];

  return (
    <main className="page-container narrow">
      <Link to="/browse" className="back-link">← Back to reports</Link>
      {error && <div className="alert error">{error}</div>}
      <article className="detail-card">
        <div className="detail-top"><span className={`type-tag ${item.reportType.toLowerCase()}`}>{item.reportType}</span><StatusBadge status={item.status} /></div>
        <h1>{item.itemName}</h1>
        <p className="detail-description">{item.description}</p>
        <div className="detail-grid">
          {details.map(([label, value]) => <div className="detail-field" key={label}><span>{label}</span><strong>{value}</strong></div>)}
        </div>
        <div className="status-controls">
          <h3>Update Item Status</h3>
          <p>Choose the current status of this report.</p>
          <div className="button-row">
            <button className="btn secondary" disabled={saving} onClick={() => changeStatus("Claimed")}>Mark Claimed</button>
            <button className="btn primary" disabled={saving} onClick={() => changeStatus("Returned")}>Mark Returned</button>
          </div>
          <button className="delete-link standalone" onClick={removeItem}>Delete this report</button>
        </div>
      </article>
      <footer className="site-footer">ABES Engineering College · Roll No: 2500320100196 · Aniruddh Vashishtha</footer>
    </main>
  );
}
